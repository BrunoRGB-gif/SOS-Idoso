const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { DatabaseSync } = require("node:sqlite");

const PORT = Number(process.env.PORT || 3000);
const ROOT = __dirname;
const DEFAULT_DATA_DIR = path.join(ROOT, "data");
const DATA_DIR = process.env.DATA_DIR || process.env.RAILWAY_VOLUME_MOUNT_PATH || DEFAULT_DATA_DIR;
const DB_PATH = process.env.DATABASE_PATH || path.join(DATA_DIR, "sos-idoso.sqlite");

fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });

const db = new DatabaseSync(DB_PATH);
db.exec("PRAGMA foreign_keys = ON;");

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL CHECK(role IN ('caregiver', 'doctor')),
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS elders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    owner_user_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    age INTEGER NOT NULL,
    conditions TEXT NOT NULL,
    risks TEXT NOT NULL,
    emergency_contact TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (owner_user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS care_team (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    elder_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    email TEXT,
    role_label TEXT NOT NULL,
    phone TEXT NOT NULL,
    linked_user_id INTEGER,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (elder_id) REFERENCES elders(id) ON DELETE CASCADE,
    FOREIGN KEY (linked_user_id) REFERENCES users(id) ON DELETE SET NULL
  );

  CREATE TABLE IF NOT EXISTS occurrences (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    elder_id INTEGER NOT NULL,
    instruction_id TEXT NOT NULL,
    severity TEXT NOT NULL,
    symptoms TEXT NOT NULL,
    actions TEXT NOT NULL,
    outcome TEXT NOT NULL,
    recorded_by_user_id INTEGER NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (elder_id) REFERENCES elders(id) ON DELETE CASCADE,
    FOREIGN KEY (recorded_by_user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS anonymous_occurrences (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    problem_type TEXT NOT NULL,
    matched_instruction_id TEXT NOT NULL,
    severity TEXT NOT NULL,
    triage_json TEXT NOT NULL,
    actions_json TEXT NOT NULL,
    got_help TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS first_aid_searches (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    elder_id INTEGER,
    query TEXT NOT NULL,
    matched_instruction_id TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (elder_id) REFERENCES elders(id) ON DELETE SET NULL
  );

  CREATE TABLE IF NOT EXISTS help_requests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    elder_id INTEGER,
    requester_user_id INTEGER NOT NULL,
    matched_instruction_id TEXT,
    urgency TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'open' CHECK(status IN ('open', 'in_progress', 'closed')),
    description TEXT NOT NULL,
    latitude REAL,
    longitude REAL,
    accuracy REAL,
    assigned_doctor_user_id INTEGER,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (elder_id) REFERENCES elders(id) ON DELETE SET NULL,
    FOREIGN KEY (requester_user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (assigned_doctor_user_id) REFERENCES users(id) ON DELETE SET NULL
  );

  CREATE TABLE IF NOT EXISTS help_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    request_id INTEGER NOT NULL,
    sender_user_id INTEGER NOT NULL,
    message TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (request_id) REFERENCES help_requests(id) ON DELETE CASCADE,
    FOREIGN KEY (sender_user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    token_hash TEXT NOT NULL UNIQUE,
    expires_at TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );
`);

try {
  db.exec("ALTER TABLE users ADD COLUMN profile_type TEXT NOT NULL DEFAULT 'family';");
} catch (error) {
  // Coluna ja existe.
}

for (const statement of [
  "ALTER TABLE elders ADD COLUMN cpf TEXT;",
  "ALTER TABLE elders ADD COLUMN allergies TEXT NOT NULL DEFAULT '';",
  "ALTER TABLE elders ADD COLUMN medications TEXT NOT NULL DEFAULT '';",
  "ALTER TABLE elders ADD COLUMN blood_type TEXT NOT NULL DEFAULT '';",
  "ALTER TABLE occurrences ADD COLUMN problem_type TEXT NOT NULL DEFAULT '';",
  "ALTER TABLE occurrences ADD COLUMN triage_json TEXT NOT NULL DEFAULT '{}';",
  "ALTER TABLE occurrences ADD COLUMN notified_json TEXT NOT NULL DEFAULT '[]';",
  "ALTER TABLE occurrences ADD COLUMN observations TEXT NOT NULL DEFAULT '';",
  "ALTER TABLE occurrences ADD COLUMN source_mode TEXT NOT NULL DEFAULT 'authenticated';",
]) {
  try {
    db.exec(statement);
  } catch (error) {
    // Coluna ja existe.
  }
}

db.exec(`
  UPDATE users
  SET profile_type = CASE
    WHEN role = 'doctor' THEN 'doctor'
    WHEN email = 'cuidado@sosidoso.app' THEN 'caregiver'
    WHEN lower(profile_type) = 'user' THEN 'family'
    WHEN profile_type IS NULL OR profile_type = '' THEN 'family'
    ELSE profile_type
  END
`);

seedDatabase();

const server = http.createServer(async (request, response) => {
  try {
    const url = new URL(request.url, `http://${request.headers.host || "localhost"}`);

    if (url.pathname.startsWith("/api/")) {
      await handleApi(request, response, url);
      return;
    }

    serveStatic(request, response, url);
  } catch (error) {
    json(response, 500, { error: "Erro interno no servidor." });
  }
});

server.listen(PORT, () => {
  console.log(`SOS Idoso rodando em http://localhost:${PORT}`);
});

async function handleApi(request, response, url) {
  const session = getSessionFromRequest(request);
  const currentUser = session ? getUserBySessionToken(session) : null;

  if (request.method === "GET" && url.pathname === "/api/bootstrap") {
    json(response, 200, buildBootstrapPayload(currentUser));
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/register") {
    const body = await readJsonBody(request);
    const name = String(body.name || "").trim();
    const email = normalizeEmail(body.email);
    const password = String(body.password || "");
    const profileType = normalizeProfileType(body.profileType);
    const role = profileType === "doctor" ? "doctor" : "caregiver";

    if (!name || !email || password.length < 6) {
      json(response, 400, { error: "Preencha nome, e-mail e senha valida." });
      return;
    }

    if (findUserByEmail(email)) {
      json(response, 409, { error: "Ja existe uma conta com esse e-mail." });
      return;
    }

    const passwordHash = hashPassword(password);
    db.prepare(
      "INSERT INTO users (name, email, password_hash, role, profile_type) VALUES (?, ?, ?, ?, ?)",
    ).run(name, email, passwordHash, role, profileType);

    const user = findUserByEmail(email);
    linkPendingCareTeam(user);
    createSession(response, user.id);
    json(response, 201, buildBootstrapPayload(user));
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/login") {
    const body = await readJsonBody(request);
    const email = normalizeEmail(body.email);
    const password = String(body.password || "");
    const user = findUserByEmail(email);

    if (!user || !verifyPassword(password, user.password_hash)) {
      json(response, 401, { error: "E-mail ou senha inválidos." });
      return;
    }

    linkPendingCareTeam(user);
    createSession(response, user.id);
    json(response, 200, buildBootstrapPayload(user));
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/logout") {
    if (session) {
      db.prepare("DELETE FROM sessions WHERE token_hash = ?").run(hashToken(session));
    }
    clearSession(response);
    json(response, 200, { ok: true });
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/anonymous-occurrences") {
    const body = await readJsonBody(request);
    const problemType = String(body.problemType || "").trim();
    const matchedInstructionId = String(body.matchedInstructionId || "").trim();
    const severity = String(body.severity || "").trim();
    const triageJson = JSON.stringify(body.triage || {});
    const actionsJson = JSON.stringify(body.actions || []);
    const gotHelp = String(body.gotHelp || "").trim();

    if (!problemType || !matchedInstructionId || !severity || !gotHelp) {
      json(response, 400, { error: "Preencha os dados da ocorrência anônima." });
      return;
    }

    db.prepare(`
      INSERT INTO anonymous_occurrences
      (problem_type, matched_instruction_id, severity, triage_json, actions_json, got_help, created_at)
      VALUES (?, ?, ?, ?, ?, ?, datetime('now'))
    `).run(problemType, matchedInstructionId, severity, triageJson, actionsJson, gotHelp);

    json(response, 201, { ok: true });
    return;
  }

  if (!currentUser) {
    json(response, 401, { error: "Sessão inválida ou expirada." });
    return;
  }

  if (request.method === "GET" && url.pathname === "/api/admin/overview") {
    if (!isAdmin(currentUser)) {
      json(response, 403, { error: "Acesso restrito ao painel administrativo." });
      return;
    }

    json(response, 200, buildAdminOverview());
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/elders") {
    if (currentUser.role === "doctor" || isAdmin(currentUser)) {
      json(response, 403, { error: "Este perfil não pode cadastrar idosos por este painel." });
      return;
    }

    const body = await readJsonBody(request);
    const elderId = body.elderId === "" || body.elderId == null ? null : Number(body.elderId);
    const name = String(body.name || "").trim();
    const age = Number(body.age || 0);
    const conditions = String(body.conditions || "").trim() || "Nenhuma informada";
    const risks = String(body.risks || "").trim() || "Nenhum risco informado";
    const emergencyContact = String(body.emergencyContact || "").trim();
    const cpf = String(body.cpf || "").trim();
    const allergies = String(body.allergies || "").trim();
    const medications = String(body.medications || "").trim();
    const bloodType = String(body.bloodType || "").trim();

    if (!name || age < 1 || !emergencyContact) {
      json(response, 400, { error: "Preencha nome, idade e contato prioritário do perfil." });
      return;
    }

    if (elderId != null) {
      if (!userCanAccessElder(currentUser.id, elderId)) {
        json(response, 403, { error: "Você não possui acesso a esse perfil." });
        return;
      }

      db.prepare(`
        UPDATE elders
        SET
          name = ?,
          age = ?,
          conditions = ?,
          risks = ?,
          emergency_contact = ?,
          cpf = ?,
          allergies = ?,
          medications = ?,
          blood_type = ?
        WHERE id = ?
      `).run(
        name,
        age,
        conditions,
        risks,
        emergencyContact,
        cpf,
        allergies,
        medications,
        bloodType,
        elderId,
      );
    } else {
      const result = db
        .prepare(
          "INSERT INTO elders (owner_user_id, name, age, conditions, risks, emergency_contact, cpf, allergies, medications, blood_type) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
        )
        .run(currentUser.id, name, age, conditions, risks, emergencyContact, cpf, allergies, medications, bloodType);

      db.prepare(
        "INSERT INTO care_team (elder_id, name, email, role_label, phone, linked_user_id) VALUES (?, ?, ?, ?, ?, ?)",
      ).run(
        result.lastInsertRowid,
        currentUser.name,
        currentUser.email,
        currentUser.profileType === "family" ? "Responsável familiar" : currentUser.profileType === "nurse" ? "Enfermeiro responsável" : "Cuidador responsável",
        "",
        currentUser.id,
      );
    }

    json(response, 201, buildBootstrapPayload(currentUser));
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/care-team") {
    if (currentUser.role === "doctor" || isAdmin(currentUser)) {
      json(response, 403, { error: "Este perfil não pode editar a rede autorizada." });
      return;
    }

    const body = await readJsonBody(request);
    const elderId = Number(body.elderId);
    const name = String(body.name || "").trim();
    const roleLabel = String(body.role || "").trim();
    const phone = String(body.phone || "").trim();
    const email = normalizeEmail(body.email || "");

    if (!userCanAccessElder(currentUser.id, elderId)) {
      json(response, 403, { error: "Você não possui acesso a esse idoso." });
      return;
    }

    if (!name || !roleLabel || !phone) {
      json(response, 400, { error: "Preencha nome, papel e telefone." });
      return;
    }

    const linkedUser = email ? findUserByEmail(email) : null;
    db.prepare(
      "INSERT INTO care_team (elder_id, name, email, role_label, phone, linked_user_id) VALUES (?, ?, ?, ?, ?, ?)",
    ).run(elderId, name, email || null, roleLabel, phone, linkedUser?.id || null);

    json(response, 201, buildBootstrapPayload(currentUser));
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/occurrences") {
    if (currentUser.role === "doctor" || isAdmin(currentUser)) {
      json(response, 403, { error: "Este perfil não pode registrar ocorrências por este painel." });
      return;
    }

    const body = await readJsonBody(request);
    const elderId = Number(body.elderId);
    const instructionId = String(body.instructionId || "").trim();
    const severity = String(body.severity || "").trim();
    const symptoms = String(body.symptoms || "").trim();
    const actions = String(body.actions || "").trim();
    const outcome = String(body.outcome || "").trim();
    const problemType = String(body.problemType || instructionId).trim();
    const triageJson = JSON.stringify(body.triage || {});
    const notifiedJson = JSON.stringify(body.notified || []);
    const observations = String(body.observations || "").trim();
    const sourceMode = String(body.sourceMode || "authenticated").trim();

    if (!userCanAccessElder(currentUser.id, elderId)) {
      json(response, 403, { error: "Você não possui acesso a esse idoso." });
      return;
    }

    if (!instructionId || !severity || !symptoms || !actions || !outcome) {
      json(response, 400, { error: "Preencha todos os campos da ocorrência." });
      return;
    }

    db.prepare(
      "INSERT INTO occurrences (elder_id, instruction_id, severity, symptoms, actions, outcome, recorded_by_user_id, problem_type, triage_json, notified_json, observations, source_mode) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
    ).run(elderId, instructionId, severity, symptoms, actions, outcome, currentUser.id, problemType, triageJson, notifiedJson, observations, sourceMode);

    json(response, 201, buildBootstrapPayload(currentUser));
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/searches") {
    if (currentUser.role === "doctor" || isAdmin(currentUser)) {
      json(response, 403, { error: "Este perfil não registra buscas de primeiros socorros por este fluxo." });
      return;
    }

    const body = await readJsonBody(request);
    const elderId = body.elderId === "" || body.elderId == null
      ? null
      : Number(body.elderId);
    const query = String(body.query || "").trim();
    const matchedInstructionId = String(body.matchedInstructionId || "").trim();

    if (elderId != null && !userCanAccessElder(currentUser.id, elderId)) {
      json(response, 403, { error: "Você não possui acesso a esse idoso." });
      return;
    }

    if (!query || !matchedInstructionId) {
      json(response, 400, { error: "Informe o relato e o tipo de orientacao encontrada." });
      return;
    }

    db.prepare(`
      INSERT INTO first_aid_searches (user_id, elder_id, query, matched_instruction_id, created_at)
      VALUES (?, ?, ?, ?, datetime('now'))
    `).run(currentUser.id, elderId, query, matchedInstructionId);

    json(response, 201, buildBootstrapPayload(currentUser));
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/help-requests") {
    if (isAdmin(currentUser)) {
      json(response, 403, { error: "Painel administrativo não abre pedidos médicos." });
      return;
    }

    const body = await readJsonBody(request);
    const elderId = body.elderId === "" || body.elderId == null
      ? null
      : Number(body.elderId);
    const urgency = String(body.urgency || "media").trim();
    const description = String(body.description || "").trim();
    const matchedInstructionId = String(body.matchedInstructionId || "").trim();
    const latitude = body.latitude == null ? null : Number(body.latitude);
    const longitude = body.longitude == null ? null : Number(body.longitude);
    const accuracy = body.accuracy == null ? null : Number(body.accuracy);

    if (elderId != null && !userCanAccessElder(currentUser.id, elderId)) {
      json(response, 403, { error: "Você não possui acesso a esse idoso." });
      return;
    }

    if (!description) {
      json(response, 400, { error: "Descreva o caso para abrir o pedido." });
      return;
    }

    db.prepare(`
      INSERT INTO help_requests
      (elder_id, requester_user_id, matched_instruction_id, urgency, status, description, latitude, longitude, accuracy, created_at, updated_at)
      VALUES (?, ?, ?, ?, 'open', ?, ?, ?, ?, datetime('now'), datetime('now'))
    `).run(
      elderId,
      currentUser.id,
      matchedInstructionId || null,
      urgency,
      description,
      Number.isFinite(latitude) ? latitude : null,
      Number.isFinite(longitude) ? longitude : null,
      Number.isFinite(accuracy) ? accuracy : null,
    );

    json(response, 201, buildBootstrapPayload(currentUser));
    return;
  }

  const claimMatch = request.method === "POST"
    ? url.pathname.match(/^\/api\/help-requests\/(\d+)\/claim$/)
    : null;

  if (claimMatch) {
    if (currentUser.role !== "doctor") {
      json(response, 403, { error: "Somente médicos podem assumir pedidos." });
      return;
    }

    const requestId = Number(claimMatch[1]);
    db.prepare(`
      UPDATE help_requests
      SET assigned_doctor_user_id = ?, status = 'in_progress', updated_at = datetime('now')
      WHERE id = ?
    `).run(currentUser.id, requestId);

    json(response, 200, buildBootstrapPayload(currentUser));
    return;
  }

  const statusMatch = request.method === "POST"
    ? url.pathname.match(/^\/api\/help-requests\/(\d+)\/status$/)
    : null;

  if (statusMatch) {
    const requestId = Number(statusMatch[1]);
    const body = await readJsonBody(request);
    const status = String(body.status || "").trim();

    if (!["open", "in_progress", "closed"].includes(status)) {
      json(response, 400, { error: "Status inválido para o pedido." });
      return;
    }

    if (!userCanViewHelpRequest(currentUser, requestId)) {
      json(response, 403, { error: "Você não possui acesso a esse pedido." });
      return;
    }

    db.prepare(`
      UPDATE help_requests
      SET status = ?, updated_at = datetime('now')
      WHERE id = ?
    `).run(status, requestId);

    json(response, 200, buildBootstrapPayload(currentUser));
    return;
  }

  const messageMatch = request.method === "POST"
    ? url.pathname.match(/^\/api\/help-requests\/(\d+)\/messages$/)
    : null;

  if (messageMatch) {
    const requestId = Number(messageMatch[1]);
    const body = await readJsonBody(request);
    const message = String(body.message || "").trim();

    if (!message) {
      json(response, 400, { error: "A mensagem não pode ficar vazia." });
      return;
    }

    if (!userCanViewHelpRequest(currentUser, requestId)) {
      json(response, 403, { error: "Você não possui acesso a esse pedido." });
      return;
    }

    const helpRequest = getHelpRequestById(requestId);
    if (!helpRequest) {
      json(response, 404, { error: "Pedido não encontrado." });
      return;
    }

    db.prepare(
      "INSERT INTO help_messages (request_id, sender_user_id, message, created_at) VALUES (?, ?, ?, datetime('now'))",
    ).run(requestId, currentUser.id, message);

    if (currentUser.role === "doctor" && !helpRequest.assignedDoctorUserId) {
      db.prepare(`
        UPDATE help_requests
        SET assigned_doctor_user_id = ?, status = 'in_progress', updated_at = datetime('now')
        WHERE id = ?
      `).run(currentUser.id, requestId);
    } else {
      db.prepare("UPDATE help_requests SET updated_at = datetime('now') WHERE id = ?").run(requestId);
    }

    json(response, 201, buildBootstrapPayload(currentUser));
    return;
  }

  json(response, 404, { error: "Rota não encontrada." });
}

function serveStatic(request, response, url) {
  const target = url.pathname === "/" ? "/index.html" : url.pathname;
  const safePath = path
    .normalize(target)
    .replace(/^(\.\.[/\\])+/, "")
    .replace(/^[/\\]+/, "");
  const filePath = path.join(ROOT, safePath);

  if (!filePath.startsWith(ROOT)) {
    response.writeHead(403).end("Forbidden");
    return;
  }

  fs.readFile(filePath, (error, fileBuffer) => {
    if (error) {
      response.writeHead(404).end("Not found");
      return;
    }

    response.writeHead(200, {
      "Content-Type": contentTypeFor(filePath),
      "Cache-Control": "no-cache",
    });
    response.end(fileBuffer);
  });
}

function buildBootstrapPayload(user) {
  if (!user) {
    return {
      user: null,
      elders: [],
      careTeam: [],
      occurrences: [],
      searches: [],
      helpRequests: [],
      helpMessages: [],
    };
  }

  const elders = getVisibleElders(user);
  const elderIds = elders.map((elder) => elder.id);
  const searches = getSearchesForUser(user, elderIds);
  const helpRequests = getHelpRequestsForUser(user);
  const requestIds = helpRequests.map((request) => request.id);

  return {
    user: sanitizeUser(user),
    elders,
    careTeam: elderIds.length ? getCareTeamByElders(elderIds) : [],
    occurrences: elderIds.length ? getOccurrencesByElders(elderIds) : [],
    searches,
    helpRequests,
    helpMessages: requestIds.length ? getHelpMessagesByRequestIds(requestIds) : [],
  };
}

function buildAdminOverview() {
  const users = db
    .prepare(`
      SELECT id, name, email, role, profile_type AS profileType, created_at AS createdAt
      FROM users
      ORDER BY created_at DESC
    `)
    .all();

  const elders = db
    .prepare(`
      SELECT
        e.id,
        e.name,
        e.age,
        e.conditions,
        e.risks,
        e.emergency_contact AS emergencyContact,
        owner.name AS ownerName
      FROM elders e
      JOIN users owner ON owner.id = e.owner_user_id
      ORDER BY e.created_at DESC
    `)
    .all();

  const occurrenceStats = db
    .prepare(`
      SELECT instruction_id AS instructionId, COUNT(*) AS total
      FROM occurrences
      GROUP BY instruction_id
      ORDER BY total DESC, instruction_id ASC
    `)
    .all();

  const anonymousStats = db
    .prepare(`
      SELECT matched_instruction_id AS instructionId, COUNT(*) AS total
      FROM anonymous_occurrences
      GROUP BY matched_instruction_id
      ORDER BY total DESC, matched_instruction_id ASC
    `)
    .all();

  return {
    users,
    elders,
    metrics: {
      userCount: users.length,
      elderCount: elders.length,
      occurrenceCount: db.prepare("SELECT COUNT(*) AS count FROM occurrences").get().count,
      anonymousOccurrenceCount: db.prepare("SELECT COUNT(*) AS count FROM anonymous_occurrences").get().count,
      openHelpRequestCount: db.prepare("SELECT COUNT(*) AS count FROM help_requests WHERE status != 'closed'").get().count,
    },
    occurrenceStats,
    anonymousStats,
  };
}

function getVisibleElders(user) {
  if (isAdmin(user)) {
    return db
      .prepare(`
        SELECT
          e.id,
          e.name,
          e.age,
          e.conditions,
          e.risks,
          e.emergency_contact AS emergencyContact,
          e.cpf,
          e.allergies,
          e.medications,
          e.blood_type AS bloodType
        FROM elders e
        ORDER BY e.name COLLATE NOCASE
      `)
      .all();
  }

  if (user.role === "doctor") {
    return db
      .prepare(`
        SELECT DISTINCT
          e.id,
          e.name,
          e.age,
          e.conditions,
          e.risks,
          e.emergency_contact AS emergencyContact,
          e.cpf,
          e.allergies,
          e.medications,
          e.blood_type AS bloodType
        FROM elders e
        LEFT JOIN care_team ct ON ct.elder_id = e.id
        LEFT JOIN help_requests hr ON hr.elder_id = e.id
        WHERE ct.linked_user_id = ? OR hr.assigned_doctor_user_id = ?
        ORDER BY e.name COLLATE NOCASE
      `)
      .all(user.id, user.id);
  }

  return db
    .prepare(`
      SELECT DISTINCT
        e.id,
        e.name,
        e.age,
        e.conditions,
        e.risks,
        e.emergency_contact AS emergencyContact,
        e.cpf,
        e.allergies,
        e.medications,
        e.blood_type AS bloodType
      FROM elders e
      LEFT JOIN care_team ct ON ct.elder_id = e.id
      WHERE e.owner_user_id = ? OR ct.linked_user_id = ?
      ORDER BY e.name COLLATE NOCASE
    `)
    .all(user.id, user.id);
}

function getCareTeamByElders(elderIds) {
  const placeholders = elderIds.map(() => "?").join(", ");
  return db
    .prepare(`
      SELECT id, elder_id AS elderId, name, email, role_label AS role, phone, linked_user_id AS linkedUserId
      FROM care_team
      WHERE elder_id IN (${placeholders})
      ORDER BY created_at DESC
    `)
    .all(...elderIds);
}

function getOccurrencesByElders(elderIds) {
  const placeholders = elderIds.map(() => "?").join(", ");
  return db
    .prepare(`
      SELECT
        o.id,
        o.elder_id AS elderId,
        o.instruction_id AS instructionId,
        o.severity,
        o.symptoms,
        o.actions,
        o.outcome,
        o.problem_type AS problemType,
        o.triage_json AS triageJson,
        o.notified_json AS notifiedJson,
        o.observations,
        o.source_mode AS sourceMode,
        o.created_at AS timestamp,
        u.name AS recordedByName,
        u.role AS recordedByRole,
        u.profile_type AS recordedByProfileType
      FROM occurrences o
      JOIN users u ON u.id = o.recorded_by_user_id
      WHERE o.elder_id IN (${placeholders})
      ORDER BY o.created_at DESC
    `)
    .all(...elderIds);
}

function getSearchesForUser(user, elderIds) {
  if (isAdmin(user)) {
    return db
      .prepare(`
        SELECT
          fs.id,
          fs.user_id AS userId,
          fs.elder_id AS elderId,
          e.name AS elderName,
          fs.query,
          fs.matched_instruction_id AS matchedInstructionId,
          fs.created_at AS createdAt,
          u.name AS recordedByName,
          u.profile_type AS recordedByProfileType
        FROM first_aid_searches fs
        LEFT JOIN elders e ON e.id = fs.elder_id
        JOIN users u ON u.id = fs.user_id
        ORDER BY fs.created_at DESC
      `)
      .all();
  }

  if (user.role === "doctor") {
    if (!elderIds.length) {
      return [];
    }

    const placeholders = elderIds.map(() => "?").join(", ");
    return db
      .prepare(`
        SELECT
          fs.id,
          fs.user_id AS userId,
          fs.elder_id AS elderId,
          e.name AS elderName,
          fs.query,
          fs.matched_instruction_id AS matchedInstructionId,
          fs.created_at AS createdAt,
          u.name AS recordedByName,
          u.profile_type AS recordedByProfileType
        FROM first_aid_searches fs
        LEFT JOIN elders e ON e.id = fs.elder_id
        JOIN users u ON u.id = fs.user_id
        WHERE fs.elder_id IN (${placeholders})
        ORDER BY fs.created_at DESC
      `)
      .all(...elderIds);
  }

  return db
    .prepare(`
      SELECT DISTINCT
        fs.id,
        fs.user_id AS userId,
        fs.elder_id AS elderId,
        e.name AS elderName,
        fs.query,
        fs.matched_instruction_id AS matchedInstructionId,
        fs.created_at AS createdAt,
        u.name AS recordedByName,
        u.profile_type AS recordedByProfileType
      FROM first_aid_searches fs
      LEFT JOIN elders e ON e.id = fs.elder_id
      LEFT JOIN care_team ct ON ct.elder_id = fs.elder_id
      JOIN users u ON u.id = fs.user_id
      WHERE fs.user_id = ? OR e.owner_user_id = ? OR ct.linked_user_id = ?
      ORDER BY fs.created_at DESC
    `)
    .all(user.id, user.id, user.id);
}

function getHelpRequestsForUser(user) {
  if (isAdmin(user)) {
    return db
      .prepare(`
        SELECT
          hr.id,
          hr.elder_id AS elderId,
          e.name AS elderName,
          hr.requester_user_id AS requesterUserId,
          requester.name AS requesterName,
          hr.matched_instruction_id AS matchedInstructionId,
          hr.urgency,
          hr.status,
          hr.description,
          hr.latitude,
          hr.longitude,
          hr.accuracy,
          hr.assigned_doctor_user_id AS assignedDoctorUserId,
          doctor.name AS assignedDoctorName,
          hr.created_at AS createdAt,
          hr.updated_at AS updatedAt
        FROM help_requests hr
        LEFT JOIN elders e ON e.id = hr.elder_id
        JOIN users requester ON requester.id = hr.requester_user_id
        LEFT JOIN users doctor ON doctor.id = hr.assigned_doctor_user_id
        ORDER BY hr.updated_at DESC
      `)
      .all();
  }

  if (user.role === "doctor") {
    return db
      .prepare(`
        SELECT DISTINCT
          hr.id,
          hr.elder_id AS elderId,
          e.name AS elderName,
          hr.requester_user_id AS requesterUserId,
          requester.name AS requesterName,
          hr.matched_instruction_id AS matchedInstructionId,
          hr.urgency,
          hr.status,
          hr.description,
          hr.latitude,
          hr.longitude,
          hr.accuracy,
          hr.assigned_doctor_user_id AS assignedDoctorUserId,
          doctor.name AS assignedDoctorName,
          hr.created_at AS createdAt,
          hr.updated_at AS updatedAt
        FROM help_requests hr
        LEFT JOIN elders e ON e.id = hr.elder_id
        LEFT JOIN care_team ct ON ct.elder_id = hr.elder_id
        JOIN users requester ON requester.id = hr.requester_user_id
        LEFT JOIN users doctor ON doctor.id = hr.assigned_doctor_user_id
        WHERE ct.linked_user_id = ? OR hr.assigned_doctor_user_id = ?
        ORDER BY hr.updated_at DESC
      `)
      .all(user.id, user.id);
  }

  return db
    .prepare(`
      SELECT DISTINCT
        hr.id,
        hr.elder_id AS elderId,
        e.name AS elderName,
        hr.requester_user_id AS requesterUserId,
        requester.name AS requesterName,
        hr.matched_instruction_id AS matchedInstructionId,
        hr.urgency,
        hr.status,
        hr.description,
        hr.latitude,
        hr.longitude,
        hr.accuracy,
        hr.assigned_doctor_user_id AS assignedDoctorUserId,
        doctor.name AS assignedDoctorName,
        hr.created_at AS createdAt,
        hr.updated_at AS updatedAt
      FROM help_requests hr
      LEFT JOIN elders e ON e.id = hr.elder_id
      LEFT JOIN care_team ct ON ct.elder_id = hr.elder_id
      JOIN users requester ON requester.id = hr.requester_user_id
      LEFT JOIN users doctor ON doctor.id = hr.assigned_doctor_user_id
      WHERE hr.requester_user_id = ? OR e.owner_user_id = ? OR ct.linked_user_id = ?
      ORDER BY hr.updated_at DESC
    `)
    .all(user.id, user.id, user.id);
}

function getHelpMessagesByRequestIds(requestIds) {
  const placeholders = requestIds.map(() => "?").join(", ");
  return db
    .prepare(`
      SELECT
        hm.id,
        hm.request_id AS requestId,
        hm.message,
        hm.created_at AS createdAt,
        sender.id AS senderUserId,
        sender.name AS senderName,
        sender.role AS senderRole,
        sender.profile_type AS senderProfileType
      FROM help_messages hm
      JOIN users sender ON sender.id = hm.sender_user_id
      WHERE hm.request_id IN (${placeholders})
      ORDER BY hm.created_at ASC
    `)
    .all(...requestIds);
}

function getHelpRequestById(requestId) {
  return db
    .prepare(`
      SELECT
        hr.id,
        hr.elder_id AS elderId,
        hr.requester_user_id AS requesterUserId,
        hr.assigned_doctor_user_id AS assignedDoctorUserId,
        hr.status
      FROM help_requests hr
      WHERE hr.id = ?
      LIMIT 1
    `)
    .get(requestId);
}

function userCanViewHelpRequest(user, requestId) {
  if (isAdmin(user)) {
    return Boolean(getHelpRequestById(requestId));
  }

  if (user.role === "doctor") {
    const result = db
      .prepare(`
        SELECT hr.id
        FROM help_requests hr
        LEFT JOIN care_team ct ON ct.elder_id = hr.elder_id
        WHERE hr.id = ? AND (
          ct.linked_user_id = ? OR
          hr.assigned_doctor_user_id = ?
        )
        LIMIT 1
      `)
      .get(requestId, user.id, user.id);

    return Boolean(result);
  }

  const result = db
    .prepare(`
      SELECT hr.id
      FROM help_requests hr
      LEFT JOIN elders e ON e.id = hr.elder_id
      LEFT JOIN care_team ct ON ct.elder_id = hr.elder_id
      WHERE hr.id = ? AND (
        hr.requester_user_id = ? OR
        e.owner_user_id = ? OR
        ct.linked_user_id = ?
      )
      LIMIT 1
    `)
    .get(requestId, user.id, user.id, user.id);

  return Boolean(result);
}

function userCanAccessElder(userId, elderId) {
  const user = db
    .prepare("SELECT id, profile_type AS profileType FROM users WHERE id = ? LIMIT 1")
    .get(userId);

  if (isAdmin(user)) {
    return true;
  }

  const result = db
    .prepare(`
      SELECT e.id
      FROM elders e
      LEFT JOIN care_team ct ON ct.elder_id = e.id
      WHERE e.id = ? AND (e.owner_user_id = ? OR ct.linked_user_id = ?)
      LIMIT 1
    `)
    .get(elderId, userId, userId);

  return Boolean(result);
}

function getUserBySessionToken(token) {
  return db
    .prepare(`
      SELECT u.id, u.name, u.email, u.role, u.profile_type AS profileType
      FROM sessions s
      JOIN users u ON u.id = s.user_id
      WHERE s.token_hash = ? AND datetime(s.expires_at) > datetime('now')
      LIMIT 1
    `)
    .get(hashToken(token));
}

function findUserByEmail(email) {
  return db
    .prepare("SELECT id, name, email, role, profile_type AS profileType, password_hash FROM users WHERE email = ? LIMIT 1")
    .get(email);
}

function createSession(response, userId) {
  const token = crypto.randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();

  db.prepare("INSERT INTO sessions (user_id, token_hash, expires_at) VALUES (?, ?, ?)")
    .run(userId, hashToken(token), expiresAt);

  response.setHeader(
    "Set-Cookie",
    `sid=${token}; HttpOnly; Path=/; Max-Age=${30 * 24 * 60 * 60}; SameSite=Lax`,
  );
}

function clearSession(response) {
  response.setHeader(
    "Set-Cookie",
    "sid=; HttpOnly; Path=/; Max-Age=0; SameSite=Lax",
  );
}

function seedDatabase() {
  const totalUsers = db.prepare("SELECT COUNT(*) AS count FROM users").get().count;
  if (totalUsers > 0) {
    ensureAdminSeed();
    return;
  }

  const caregiverHash = hashPassword("123456");
  const doctorHash = hashPassword("123456");
  const adminHash = hashPassword("123456");

  db.prepare("INSERT INTO users (name, email, password_hash, role, profile_type) VALUES (?, ?, ?, ?, ?)")
    .run("Ana Paula", "cuidado@sosidoso.app", caregiverHash, "caregiver", "caregiver");
  db.prepare("INSERT INTO users (name, email, password_hash, role, profile_type) VALUES (?, ?, ?, ?, ?)")
    .run("Dr. Marcelo", "medico@sosidoso.app", doctorHash, "doctor", "doctor");
  db.prepare("INSERT INTO users (name, email, password_hash, role, profile_type) VALUES (?, ?, ?, ?, ?)")
    .run("Admin SOS", "admin@sosidoso.app", adminHash, "caregiver", "admin");
}

function ensureAdminSeed() {
  if (findUserByEmail("admin@sosidoso.app")) {
    return;
  }

  db.prepare("INSERT INTO users (name, email, password_hash, role, profile_type) VALUES (?, ?, ?, ?, ?)")
    .run("Admin SOS", "admin@sosidoso.app", hashPassword("123456"), "caregiver", "admin");
}

function linkPendingCareTeam(user) {
  db.prepare(
    "UPDATE care_team SET linked_user_id = ? WHERE linked_user_id IS NULL AND lower(email) = lower(?)",
  ).run(user.id, user.email);
}

function readJsonBody(request) {
  return new Promise((resolve, reject) => {
    let raw = "";

    request.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 1_000_000) {
        request.destroy();
        reject(new Error("Payload muito grande."));
      }
    });

    request.on("end", () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (error) {
        reject(new Error("JSON inválido."));
      }
    });

    request.on("error", reject);
  });
}

function getSessionFromRequest(request) {
  const cookieHeader = request.headers.cookie || "";
  const cookies = Object.fromEntries(
    cookieHeader
      .split(";")
      .map((part) => part.trim())
      .filter(Boolean)
      .map((part) => {
        const separator = part.indexOf("=");
        return [part.slice(0, separator), decodeURIComponent(part.slice(separator + 1))];
      }),
  );

  return cookies.sid || null;
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

function verifyPassword(password, storedValue) {
  const [salt, hash] = String(storedValue).split(":");
  const candidate = crypto.scryptSync(password, salt, 64).toString("hex");
  return crypto.timingSafeEqual(Buffer.from(hash, "hex"), Buffer.from(candidate, "hex"));
}

function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

function normalizeProfileType(profileType) {
  const normalized = String(profileType || "").trim().toLowerCase();
  const aliases = {
    medico: "doctor",
    enfermeiro: "nurse",
    cuidador: "caregiver",
    familiar: "family",
    usuario: "family",
    user: "family",
  };
  const resolved = aliases[normalized] || normalized;
  if (["doctor", "caregiver", "family", "nurse", "admin"].includes(resolved)) {
    return resolved;
  }
  return "caregiver";
}

function isAdmin(user) {
  return Boolean(user && user.profileType === "admin");
}

function sanitizeUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    profileType: user.profileType || (user.role === "doctor" ? "doctor" : "caregiver"),
  };
}

function contentTypeFor(filePath) {
  const extension = path.extname(filePath).toLowerCase();
  const types = {
    ".html": "text/html; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
  };

  return types[extension] || "application/octet-stream";
}

function json(response, statusCode, payload) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
  });
  response.end(JSON.stringify(payload));
}
