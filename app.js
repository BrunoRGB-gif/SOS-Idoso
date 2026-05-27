const CASES = {
  queda: {
    id: "queda",
    label: "Queda",
    urgency: "alta",
    intro: "Use este fluxo quando o idoso caiu, bateu a cabeça ou não consegue levantar.",
    triage: [
      { key: "cannotStand", question: "Não consegue levantar ou apoiar o peso?" },
      { key: "hasDeformity", question: "Há deformidade, inchaço forte ou suspeita de fratura?" },
      { key: "hitHead", question: "Bateu a cabeça na queda?" },
      { key: "isConscious", question: "A pessoa está consciente?" },
      { key: "isBreathing", question: "Está respirando normalmente?" },
    ],
    steps: [
      "Mantenha a pessoa calma e evite levantar sem avaliar a dor e a respiração.",
      "Se houver suspeita de fratura, não force movimentos.",
      "Observe dor intensa, tontura, vômitos ou confusão após a queda.",
    ],
  },
  desmaio: {
    id: "desmaio",
    label: "Desmaio",
    urgency: "alta",
    intro: "Use este fluxo quando a pessoa desmaiou ou teve perda breve de consciência.",
    triage: [
      { key: "wokeUp", question: "Recuperou a consciência em até 1 minuto?" },
      { key: "chestPain", question: "Tem dor no peito ou falta de ar junto com o desmaio?" },
      { key: "seizureLike", question: "Teve tremores, convulsão ou rigidez no corpo?" },
      { key: "newConfusion", question: "Continua muito confuso ou desorientado após acordar?" },
      { key: "isBreathing", question: "Está respirando normalmente?" },
    ],
    steps: [
      "Deite a pessoa de lado se estiver respirando.",
      "Afrouxe roupas apertadas e observe a respiração.",
      "Não ofereça comida, bebida ou remédio até recuperar bem a consciência.",
    ],
  },
  "falta-de-ar": {
    id: "falta-de-ar",
    label: "Falta de ar",
    urgency: "critica",
    intro: "Use este fluxo quando o idoso estiver com respiração difícil, cansaço extremo ou chiado.",
    triage: [
      { key: "canSpeakFullSentences", question: "Consegue falar frases completas?" },
      { key: "lipsPurple", question: "Os lábios ou pontas dos dedos estão arroxeados?" },
      { key: "chestPain", question: "Existe dor no peito junto com a falta de ar?" },
      { key: "worseningFast", question: "A falta de ar está piorando rapidamente?" },
      { key: "isBreathing", question: "A respiração está muito fraca ou irregular?" },
    ],
    steps: [
      "Mantenha a pessoa sentada ou em posição mais confortável para respirar.",
      "Afrouxe roupas apertadas e reduza esforços.",
      "Observe se há lábios arroxeados, piora rápida ou fala entrecortada.",
    ],
  },
  "dor-no-peito": {
    id: "dor-no-peito",
    label: "Dor no peito",
    urgency: "critica",
    intro: "Use este fluxo para dor, aperto ou pressão no peito.",
    triage: [
      { key: "painMoreThan10Min", question: "A dor no peito já dura mais de 10 minutos?" },
      { key: "hasShortnessBreath", question: "Há falta de ar, cansaço intenso ou dificuldade para respirar?" },
      { key: "painRadiatesOrSweating", question: "A dor vai para braço, costas, mandíbula ou vem com suor frio?" },
      { key: "isConscious", question: "A pessoa está consciente?" },
      { key: "isBreathing", question: "Está respirando normalmente?" },
    ],
    steps: [
      "Interrompa qualquer esforço e mantenha a pessoa em repouso.",
      "Observe se há suor frio, falta de ar, náusea ou dor irradiada.",
      "Não deixe a pessoa ir sozinha ao hospital.",
    ],
  },
  engasgo: {
    id: "engasgo",
    label: "Engasgo",
    urgency: "alta",
    intro: "Use este fluxo quando a pessoa não consegue falar, tossir ou respirar direito.",
    triage: [
      { key: "canCough", question: "Consegue tossir com força?" },
      { key: "canSpeak", question: "Consegue falar ou emitir som?" },
      { key: "turnedPurple", question: "Está ficando arroxeado(a)?" },
      { key: "isBreathing", question: "Consegue respirar minimamente?" },
      { key: "isConscious", question: "Continua consciente?" },
    ],
    steps: [
      "Se ainda conseguir tossir, incentive a tosse forte.",
      "Se não resolver, aplique tapas firmes entre as escápulas.",
      "Se piorar ou parar de respirar, ligue 192 imediatamente.",
    ],
  },
  "confusao-mental": {
    id: "confusao-mental",
    label: "Confusão mental",
    urgency: "alta",
    intro: "Use este fluxo para mudança repentina de comportamento, fala alterada ou desorientação.",
    triage: [
      { key: "speechChanged", question: "A fala está enrolada ou difícil de entender?" },
      { key: "armWeakness", question: "Existe fraqueza ou dormência em um lado do corpo?" },
      { key: "facialDroop", question: "A boca está torta ou o rosto está assimétrico?" },
      { key: "hitHead", question: "Isso aconteceu após uma batida na cabeça ou queda?" },
      { key: "isConscious", question: "A pessoa está acordada e responde quando você chama?" },
    ],
    steps: [
      "Mantenha a pessoa em local seguro e tranquilo.",
      "Observe fala enrolada, fraqueza em um lado do corpo e piora rápida.",
      "Não ofereça remédios por conta própria.",
    ],
  },
  outro: {
    id: "outro",
    label: "Outro",
    urgency: "media",
    intro: "Use este fluxo quando o caso não se encaixar nas opções anteriores.",
    triage: [
      { key: "isConscious", question: "A pessoa está consciente?" },
      { key: "isBreathing", question: "Está respirando normalmente?" },
      { key: "hasBleeding", question: "Existe sangramento?" },
      { key: "hasSeverePain", question: "A dor está muito intensa?" },
      { key: "worseningFast", question: "A situação está piorando rapidamente?" },
    ],
    steps: [
      "Observe consciência, respiração, dor e sangramento.",
      "Evite movimentar a pessoa sem necessidade.",
      "Se houver piora rápida, ligue 192.",
    ],
  },
};

const REQUEST_STATUS = {
  open: "Aberto",
  in_progress: "Em atendimento",
  closed: "Encerrado",
};

const state = {
  user: null,
  elders: [],
  careTeam: [],
  occurrences: [],
  searches: [],
  helpRequests: [],
  helpMessages: [],
  adminOverview: null,
  screen: "home",
  authMode: "login",
  selectedElderId: null,
  selectedOccurrenceId: null,
  selectedRequestId: null,
  flow: null,
};

const refs = {};
let toastTimerId = null;

document.addEventListener("DOMContentLoaded", init);

async function init() {
  cacheRefs();
  bindEvents();
  await refreshBootstrap();
}

function cacheRefs() {
  refs.root = document.getElementById("screenRoot");
  refs.headerActions = document.getElementById("headerActions");
  refs.toast = document.getElementById("toast");
}

function bindEvents() {
  document.addEventListener("click", handleClick);
  document.addEventListener("submit", handleSubmit);
}

async function refreshBootstrap() {
  try {
    const payload = await api("/api/bootstrap");
    applyBootstrap(payload);
    if (isAdmin()) {
      await loadAdminOverview();
    }
    state.screen = "home";
    render();
  } catch (error) {
    showToast(error.message);
  }
}

function applyBootstrap(payload) {
  const previousElderId = state.selectedElderId;
  const previousOccurrenceId = state.selectedOccurrenceId;
  const previousRequestId = state.selectedRequestId;

  state.user = payload.user || null;
  state.elders = Array.isArray(payload.elders) ? payload.elders : [];
  state.careTeam = Array.isArray(payload.careTeam) ? payload.careTeam : [];
  state.occurrences = (payload.occurrences || []).map(normalizeOccurrence);
  state.searches = (payload.searches || []).map(normalizeSearch);
  state.helpRequests = Array.isArray(payload.helpRequests) ? payload.helpRequests : [];
  state.helpMessages = Array.isArray(payload.helpMessages) ? payload.helpMessages : [];

  if (!state.user) {
    state.selectedElderId = null;
    state.selectedOccurrenceId = null;
    state.selectedRequestId = null;
    state.adminOverview = null;
    return;
  }

  state.selectedElderId = state.elders.some((item) => item.id === previousElderId)
    ? previousElderId
    : state.elders[0]?.id || null;
  state.selectedOccurrenceId = state.occurrences.some((item) => item.id === previousOccurrenceId)
    ? previousOccurrenceId
    : state.occurrences[0]?.id || null;
  state.selectedRequestId = state.helpRequests.some((item) => item.id === previousRequestId)
    ? previousRequestId
    : state.helpRequests[0]?.id || null;
}

async function loadAdminOverview() {
  state.adminOverview = await api("/api/admin/overview");
}

function handleClick(event) {
  const nav = event.target.closest("[data-nav]");
  if (nav) {
    event.preventDefault();
    void navigate(nav.dataset.nav);
    return;
  }

  const startPublic = event.target.closest("[data-start-public]");
  if (startPublic) {
    startFlow("public");
    return;
  }

  const homeProblem = event.target.closest("[data-home-problem]");
  if (homeProblem) {
    startFlow("public");
    chooseProblem(homeProblem.dataset.homeProblem);
    return;
  }

  const startAuthFlow = event.target.closest("[data-start-auth-flow]");
  if (startAuthFlow) {
    startFlow("authenticated", state.selectedElderId);
    return;
  }

  const selectProblem = event.target.closest("[data-select-problem]");
  if (selectProblem) {
    chooseProblem(selectProblem.dataset.selectProblem);
    return;
  }

  const triageAnswer = event.target.closest("[data-triage-answer]");
  if (triageAnswer) {
    answerTriage(triageAnswer.dataset.triageAnswer, triageAnswer.dataset.triageValue === "true");
    return;
  }

  const orientationNext = event.target.closest("[data-orientation-next]");
  if (orientationNext) {
    continueFromOrientation();
    return;
  }

  const shareLocation = event.target.closest("[data-share-location]");
  if (shareLocation) {
    void shareCurrentLocation();
    return;
  }

  const finalHelp = event.target.closest("[data-final-help]");
  if (finalHelp) {
    setFinalHelp(finalHelp.dataset.finalHelp);
    return;
  }

  const saveFlow = event.target.closest("[data-save-flow-occurrence]");
  if (saveFlow) {
    void saveFlowOccurrence();
    return;
  }

  const requestMedical = event.target.closest("[data-request-medical]");
  if (requestMedical) {
    void createHelpRequestFromFlow();
    return;
  }

  const elderButton = event.target.closest("[data-view-elder]");
  if (elderButton) {
    state.selectedElderId = Number(elderButton.dataset.viewElder);
    render();
    return;
  }

  const occurrenceButton = event.target.closest("[data-view-occurrence]");
  if (occurrenceButton) {
    state.selectedOccurrenceId = Number(occurrenceButton.dataset.viewOccurrence);
    state.screen = "occurrence-detail";
    render();
    return;
  }

  const requestButton = event.target.closest("[data-view-request]");
  if (requestButton) {
    state.selectedRequestId = Number(requestButton.dataset.viewRequest);
    const request = selectedRequest();
    if (request?.elderId) {
      state.selectedElderId = request.elderId;
    }
    render();
    return;
  }

  const contactButton = event.target.closest("[data-toggle-contact]");
  if (contactButton) {
    toggleNotifiedContact(Number(contactButton.dataset.toggleContact));
    return;
  }

  const claimRequest = event.target.closest("[data-claim-request]");
  if (claimRequest) {
    void claimMedicalRequest(Number(claimRequest.dataset.claimRequest));
    return;
  }

  const closeRequest = event.target.closest("[data-close-request]");
  if (closeRequest) {
    void updateMedicalRequestStatus(Number(closeRequest.dataset.closeRequest), "closed");
    return;
  }

  if (event.target.closest("[data-logout]")) {
    void logout();
  }
}

function handleSubmit(event) {
  if (event.target.id === "loginForm") {
    event.preventDefault();
    void submitLogin(event.target);
    return;
  }

  if (event.target.id === "homeSearchForm") {
    event.preventDefault();
    submitHomeSearch(event.target);
    return;
  }

  if (event.target.id === "registerForm") {
    event.preventDefault();
    void submitRegister(event.target);
    return;
  }

  if (event.target.id === "elderForm") {
    event.preventDefault();
    void submitElder(event.target);
    return;
  }

  if (event.target.id === "careTeamForm") {
    event.preventDefault();
    void submitCareTeam(event.target);
    return;
  }

  if (event.target.id === "requestReplyForm") {
    event.preventDefault();
    void submitRequestReply(event.target);
  }
}

function render() {
  renderHeader();
  refs.root.innerHTML = renderScreen();
  document.dispatchEvent(
    new CustomEvent("sosidoso:rendered", {
      detail: {
        screen: state.screen,
        user: state.user,
      },
    }),
  );
}

function renderHeader() {
  if (!state.user) {
    refs.headerActions.innerHTML = `
      <button type="button" class="button button-soft header-login-button" data-nav="auth">Área da equipe</button>
    `;
    return;
  }

  if (isAdmin()) {
    refs.headerActions.innerHTML = `
      <button type="button" class="button button-soft" data-nav="admin">Painel administrativo</button>
      <button type="button" class="button button-primary" data-logout>Sair</button>
    `;
    return;
  }

  if (isDoctor()) {
    refs.headerActions.innerHTML = `
      <button type="button" class="button button-soft" data-nav="doctor">Painel médico</button>
      <button type="button" class="button button-primary" data-logout>Sair</button>
    `;
    return;
  }

  refs.headerActions.innerHTML = `
    <button type="button" class="button button-soft" data-nav="dashboard">Área da equipe</button>
    <button type="button" class="button button-primary" data-logout>Sair</button>
  `;
}

function renderScreen() {
  switch (state.screen) {
    case "auth":
      return renderAuthScreen();
    case "case-select":
      return renderCaseSelectScreen();
    case "triage":
      return renderTriageScreen();
    case "orientation":
      return renderOrientationScreen();
    case "contacts":
      return renderContactsScreen();
    case "final":
      return renderFinalScreen();
    case "dashboard":
      return renderDashboardScreen();
    case "elder-form":
      return renderElderFormScreen();
    case "history":
      return renderHistoryScreen();
    case "occurrence-detail":
      return renderOccurrenceDetailScreen();
    case "doctor":
      return renderDoctorScreen();
    case "admin":
      return renderAdminScreen();
    default:
      return renderHomeScreen();
  }
}

function renderHomeScreen() {
  return `
    <section class="hero-card hero-card-home">
      <div class="hero-home-copy">
        <p class="hero-kicker">Ajuda imediata para situações com idosos</p>
        <h1>Descreva o que aconteceu e receba a orientação inicial certa.</h1>
        <p class="hero-copy">Uma entrada direta para triagem rápida, primeiros socorros e encaminhamento imediato quando houver risco.</p>
      </div>

      <div class="hero-home-panel">
        <form id="homeSearchForm" class="home-search-form">
          <label class="field home-search-field">
            <span>Sua emergência aqui</span>
            <div class="home-search-shell">
              <span class="search-mark" aria-hidden="true">+</span>
              <textarea
                name="query"
                placeholder="Ex.: minha avó caiu no banheiro, está consciente, sente dor forte e não consegue levantar."
              ></textarea>
            </div>
          </label>
          <div class="hero-actions hero-actions-home">
            <button type="submit" class="button button-danger">Analisar agora</button>
          </div>
        </form>

        <div class="home-shortcuts">
          <p class="home-shortcuts-title">Atalhos rápidos</p>
          <div class="home-shortcuts-grid">
            <button type="button" class="shortcut-pill" data-home-problem="queda">Queda</button>
            <button type="button" class="shortcut-pill" data-home-problem="desmaio">Desmaio</button>
            <button type="button" class="shortcut-pill" data-home-problem="falta-de-ar">Falta de ar</button>
            <button type="button" class="shortcut-pill" data-home-problem="dor-no-peito">Dor no peito</button>
            <button type="button" class="shortcut-pill" data-home-problem="engasgo">Engasgo</button>
            <button type="button" class="shortcut-pill" data-home-problem="confusao-mental">Confusão mental</button>
          </div>
        </div>
      </div>
    </section>
    <section class="home-bottom-strip">
      <div class="home-bottom-card">
        <strong>Em caso de urgência real</strong>
        <span>Ligue 192 imediatamente se houver falta de ar, dor no peito, perda de consciência, sangramento importante ou piora rápida.</span>
      </div>
      <a class="button button-danger" href="tel:192">Ligar 192</a>
    </section>
  `;
}

function renderAuthScreen() {
  return `
    <section class="form-card">
      <div class="section-head">
        <div>
          <p class="eyebrow">Área da equipe</p>
          <h2>${state.authMode === "login" ? "Entrar na rede de cuidado" : "Criar acesso da equipe"}</h2>
        </div>
        <button type="button" class="button button-soft" data-nav="home">Voltar</button>
      </div>
      <p class="muted">Acesso reservado para familiar responsável, cuidador, enfermeiro e médico vinculados ao idoso.</p>
      <div class="hero-actions">
        <button type="button" class="button ${state.authMode === "login" ? "button-primary" : "button-soft"}" data-nav="auth-login">Login</button>
        <button type="button" class="button ${state.authMode === "register" ? "button-primary" : "button-soft"}" data-nav="auth-register">Criar conta</button>
      </div>
      ${
        state.authMode === "login"
          ? `
            <form id="loginForm" class="field-group">
              <label class="field">Email<input type="email" name="email" required /></label>
              <label class="field">Senha<input type="password" name="password" required /></label>
              <button type="submit" class="button button-primary">Entrar</button>
              <span class="field-note">Demo: cuidado@sosidoso.app / 123456 e medico@sosidoso.app / 123456.</span>
            </form>
          `
          : `
            <form id="registerForm" class="field-group">
              <label class="field">Nome completo<input type="text" name="name" required /></label>
              <label class="field">Email<input type="email" name="email" required /></label>
              <label class="field">Senha<input type="password" name="password" minlength="6" required /></label>
              <label class="field">
                Perfil
                <select name="profileType" required>
                  <option value="family">Familiar responsável</option>
                  <option value="caregiver">Cuidador</option>
                  <option value="nurse">Enfermeiro</option>
                  <option value="doctor">Médico</option>
                </select>
              </label>
              <button type="submit" class="button button-primary">Criar conta</button>
            </form>
          `
      }
    </section>
  `;
}

function renderCaseSelectScreen() {
  const flowTitle = state.flow?.access === "authenticated"
    ? `Nova ocorrência${selectedElder() ? ` - ${escapeHtml(selectedElder().name)}` : ""}`
    : "Tela de emergência";
  return `
    <section class="screen-card">
      <p class="eyebrow">${escapeHtml(flowTitle)}</p>
      <h2>O que está acontecendo?</h2>
      <p class="muted">Escolha a situação principal para iniciar a triagem rápida.</p>
      <div class="choice-grid">
        ${Object.values(CASES)
          .map(
            (item) => `
              <button type="button" class="choice-button" data-select-problem="${item.id}">
                <strong>${escapeHtml(item.label)}</strong>
                <span>${escapeHtml(item.intro)}</span>
              </button>
            `,
          )
          .join("")}
      </div>
      <div class="flow-actions">
        <button type="button" class="button button-soft" data-nav="${state.flow?.access === "authenticated" ? "dashboard" : "home"}">Voltar</button>
      </div>
    </section>
  `;
}

function renderTriageScreen() {
  const triageSteps = getTriageSteps();
  const step = triageSteps[state.flow.triageIndex];
  const progress = ((state.flow.triageIndex + 1) / triageSteps.length) * 100;
  return `
    <section class="screen-card">
      <p class="eyebrow">Triagem rápida</p>
      <div class="progress-stack">
        <div class="inline-row">
          <h2>${escapeHtml(CASES[state.flow.problemId].label)}</h2>
          <span class="badge">Passo ${state.flow.triageIndex + 1} de ${triageSteps.length}</span>
        </div>
        <div class="progress-bar"><div class="progress-fill" style="width:${progress}%"></div></div>
      </div>
      <div class="question-card">
        <h3>${escapeHtml(step.question)}</h3>
        <p class="muted">Responda de forma simples para o sistema orientar o próximo passo.</p>
        <div class="yesno-grid">
          <button type="button" class="button button-primary" data-triage-answer="${step.key}" data-triage-value="true">Sim</button>
          <button type="button" class="button button-soft" data-triage-answer="${step.key}" data-triage-value="false">Não</button>
        </div>
      </div>
    </section>
  `;
}

function renderOrientationScreen() {
  const elder = flowElder();
  const result = state.flow.result;
  return `
    <section class="screen-card screen-card-focus ${result.severity === "critica" ? "alert" : ""}">
      <div class="section-head">
        <div>
          <p class="eyebrow">Orientação de primeiros socorros</p>
          <h2>O que fazer agora</h2>
        </div>
        <span class="badge ${result.severity === "critica" ? "badge-danger" : "badge-success"}">${escapeHtml(result.label)}</span>
      </div>
      <div class="list-stack orientation-steps">
        ${result.steps.map((step, index) => `<div class="step-card step-card-numbered"><strong>${index + 1}</strong><span>${escapeHtml(step)}</span></div>`).join("")}
      </div>
      <div class="screen-card status-card ${result.shouldCallEmergency ? "alert" : "success"}">
        <strong>${result.shouldCallEmergency ? "Situação grave - chame ajuda imediatamente." : "Continue observando e siga o passo a passo."}</strong>
        <p>${escapeHtml(result.alert)}</p>
      </div>
      ${elder ? renderElderMedicalBox(elder) : ""}
      <div class="flow-actions orientation-actions">
        <a class="button button-danger" href="tel:192">Ligar 192</a>
        <button type="button" class="button button-soft" data-share-location>Compartilhar localização</button>
        <button type="button" class="button button-primary" data-orientation-next>Continuar</button>
      </div>
    </section>
  `;
}

function renderContactsScreen() {
  const elder = flowElder();
  const contacts = elder ? careTeamForElder(elder.id) : [];
  return `
    <section class="screen-card">
      <p class="eyebrow">Notificação de contatos</p>
      <h2>Quem pode ser avisado agora?</h2>
      <p class="muted">Marque quem foi notificado e use os botões de ação rápida se precisar.</p>
      ${
        contacts.length
          ? `
            <div class="list-stack">
              ${contacts
                .map(
                  (contact) => `
                    <article class="record-card">
                      <div class="record-row">
                        <div>
                          <strong>${escapeHtml(contact.name)}</strong>
                          <div class="muted">${escapeHtml(contact.role)}</div>
                        </div>
                        <span class="badge">${state.flow.notifiedIds.includes(contact.id) ? "Notificado" : "Pendente"}</span>
                      </div>
                      <div class="flow-actions">
                        <a class="button button-soft" href="tel:${escapeHtml(contact.phone || "")}">Ligar</a>
                        <button type="button" class="button ${state.flow.notifiedIds.includes(contact.id) ? "button-primary" : "button-soft"}" data-toggle-contact="${contact.id}">${state.flow.notifiedIds.includes(contact.id) ? "Marcar como não notificado" : "Marcar como notificado"}</button>
                      </div>
                    </article>
                  `,
                )
                .join("")}
            </div>
          `
          : `<div class="record-card"><p class="empty-state">Nenhum contato cadastrado para este idoso.</p></div>`
      }
      <div class="flow-actions">
        <button type="button" class="button button-soft" data-nav="orientation">Voltar</button>
        <button type="button" class="button button-primary" data-nav="final">Continuar</button>
      </div>
    </section>
  `;
}

function renderFinalScreen() {
  const flow = state.flow;
  const isAuthenticatedFlow = flow.access === "authenticated";
  return `
    <section class="screen-card screen-card-focus">
      <p class="eyebrow">Finalização</p>
      <h2>Você conseguiu ajuda?</h2>
      <div class="hero-actions choice-toggle-row">
        <button type="button" class="button ${flow.gotHelp === "sim" ? "button-primary" : "button-soft"}" data-final-help="sim">Sim</button>
        <button type="button" class="button ${flow.gotHelp === "nao" ? "button-primary" : "button-soft"}" data-final-help="nao">Ainda não</button>
      </div>
      ${
        flow.gotHelp === "nao"
          ? `
            <div class="list-stack final-support-grid">
              <div class="step-card action-card-row">
                <div>
                  <strong>Ligar novamente</strong>
                  <span class="muted">Acione o 192 se a situação continuar grave ou piorar.</span>
                </div>
                <a class="button button-danger" href="tel:192">Ligar 192</a>
              </div>
              <div class="step-card action-card-row">
                <div>
                  <strong>Ver orientações novamente</strong>
                  <span class="muted">Volte para revisar o passo a passo e os sinais de alerta.</span>
                </div>
                <button type="button" class="button button-soft" data-nav="orientation">Voltar para orientação</button>
              </div>
              ${
                isAuthenticatedFlow
                  ? `<div class="step-card action-card-row">
                       <div>
                         <strong>Salvar no histórico</strong>
                         <span class="muted">Registre esta emergência no perfil do idoso.</span>
                       </div>
                       <button type="button" class="button button-primary" data-save-flow-occurrence>Salvar ocorrência</button>
                     </div>
                     <div class="step-card action-card-row">
                       <div>
                         <strong>Falar com médico</strong>
                         <span class="muted">Abra um pedido para atendimento pela plataforma.</span>
                       </div>
                       <button type="button" class="button button-soft" data-request-medical>Pedir ajuda médica</button>
                     </div>`
                  : ""
              }
            </div>
          `
          : ""
      }
    </section>
  `;
}

function renderDashboardScreen() {
  const elder = selectedElder();
  const recentOccurrences = occurrencesForSelectedElder().slice(0, 3);
  const recentRequests = requestsForSelectedElder().slice(0, 4);
  const request = selectedRequest();
  return `
    <section class="hero-card">
      <p class="eyebrow">Área da equipe</p>
      <div class="hero-grid">
        <div class="action-grid">
          <h1>${escapeHtml(state.user.name)}</h1>
          <p class="hero-copy">Centralize o cuidado do idoso, registre o que aconteceu e compartilhe o acompanhamento com médico, enfermeiro e família.</p>
          <div class="hero-actions">
            <button type="button" class="button button-danger" data-start-auth-flow="true">Nova ocorrência</button>
            <button type="button" class="button button-soft" data-nav="elder-form">Adicionar idoso</button>
            <button type="button" class="button button-soft" data-nav="history">Histórico</button>
          </div>
        </div>
        <div class="screen-card">
          <p class="eyebrow">Status recentes</p>
          <div class="stats-grid">
            <div class="stat-card"><strong>${state.elders.length}</strong><span>idosos cadastrados</span></div>
            <div class="stat-card"><strong>${state.occurrences.length}</strong><span>ocorrências</span></div>
            <div class="stat-card"><strong>${state.helpRequests.filter((item) => item.status !== "closed").length}</strong><span>pedidos em aberto</span></div>
            <div class="stat-card"><strong>${state.searches.length}</strong><span>primeiros socorros vistos</span></div>
          </div>
        </div>
      </div>
    </section>
    <section class="dashboard-grid">
      <article class="panel-card span-4">
        <div class="section-head">
          <div>
            <p class="eyebrow">Idosos cadastrados</p>
            <h2>Lista de idosos</h2>
          </div>
        </div>
        ${renderElderList()}
      </article>
      <article class="panel-card span-4">
        <p class="eyebrow">Resumo do idoso</p>
        <h2>${elder ? escapeHtml(elder.name) : "Selecione um idoso"}</h2>
        ${elder ? renderElderDetails(elder) : '<p class="empty-state">Cadastre ou selecione um idoso para continuar.</p>'}
      </article>
      <article class="panel-card span-4">
        <p class="eyebrow">Rede de cuidado</p>
        <h2>${elder ? `Equipe de ${escapeHtml(elder.name)}` : "Selecione um idoso"}</h2>
        ${elder ? renderCareTeamPanel(elder) : '<p class="empty-state">Escolha um idoso para liberar acesso para médico, enfermeiro e família.</p>'}
      </article>
      <article class="panel-card span-6">
        <p class="eyebrow">Últimas ocorrências</p>
        <h2>Histórico recente</h2>
        ${recentOccurrences.length ? renderOccurrenceCards(recentOccurrences) : '<p class="empty-state">Nenhuma ocorrência registrada ainda.</p>'}
      </article>
      <article class="panel-card span-6">
        <p class="eyebrow">Status recentes</p>
        <h2>Pedidos médicos</h2>
        ${recentRequests.length ? renderRequestCards(recentRequests) : '<p class="empty-state">Nenhum pedido médico aberto no momento.</p>'}
      </article>
      <article class="panel-card span-6">
        <p class="eyebrow">Pedido selecionado</p>
        <h2>${request ? escapeHtml(request.elderName || request.requesterName) : "Escolha um pedido"}</h2>
        ${request ? renderTeamRequestDetail(request) : '<p class="empty-state">Abra um pedido para acompanhar a conversa com o médico.</p>'}
      </article>
      <article class="panel-card span-6">
        <p class="eyebrow">Primeiros socorros</p>
        <h2>Buscas salvas</h2>
        ${selectedSearches().length ? renderSearchCards(selectedSearches().slice(0, 4)) : '<p class="empty-state">Nenhum primeiro socorro salvo para este idoso.</p>'}
      </article>
    </section>
  `;
}

function renderElderFormScreen() {
  const profile = selectedElder();
  return `
    <section class="form-card">
      <div class="section-head">
        <div>
          <p class="eyebrow">Cadastro do idoso</p>
          <h2>${profile ? "Atualizar idoso" : "Adicionar idoso"}</h2>
        </div>
        <button type="button" class="button button-soft" data-nav="dashboard">Voltar</button>
      </div>
      <form id="elderForm" class="field-group">
        <input type="hidden" name="elderId" value="${escapeAttribute(profile?.id || "")}" />
        <div class="form-grid">
          <label class="field">Nome<input type="text" name="name" placeholder="Ex.: Maria de Lourdes" value="${escapeAttribute(profile?.name || "")}" required /></label>
          <label class="field">Idade<input type="number" name="age" min="1" max="130" placeholder="79" value="${escapeAttribute(profile?.age || "")}" required /></label>
        </div>
        <div class="form-grid">
          <label class="field">CPF (opcional)<input type="text" name="cpf" value="${escapeAttribute(profile?.cpf || "")}" /></label>
          <label class="field">Tipo sanguíneo<input type="text" name="bloodType" placeholder="Ex.: O+" value="${escapeAttribute(profile?.bloodType || "")}" /></label>
        </div>
        <label class="field">Doenças<textarea name="conditions" placeholder="Ex.: diabetes, hipertensão">${escapeHtml(profile?.conditions || "")}</textarea></label>
        <label class="field">Alergias<textarea name="allergies" placeholder="Ex.: dipirona">${escapeHtml(profile?.allergies || "")}</textarea></label>
        <label class="field">Medicamentos<textarea name="medications" placeholder="Ex.: metformina 850 mg">${escapeHtml(profile?.medications || "")}</textarea></label>
        <label class="field">Observações gerais<textarea name="risks" placeholder="Ex.: quedas frequentes, usa andador">${escapeHtml(profile?.risks || "")}</textarea></label>
        <label class="field">Contato de emergência<textarea name="emergencyContact" placeholder="Ex.: Ana - (11) 99999-0000" required>${escapeHtml(profile?.emergencyContact || "")}</textarea></label>
        <button type="submit" class="button button-primary">Salvar</button>
      </form>
    </section>
  `;
}

function renderHistoryScreen() {
  const elder = selectedElder();
  const list = elder ? occurrencesForSelectedElder() : state.occurrences;
  return `
    <section class="screen-card">
      <div class="section-head">
        <div>
          <p class="eyebrow">Histórico</p>
          <h2>${elder ? `Ocorrências de ${escapeHtml(elder.name)}` : "Histórico de ocorrências"}</h2>
        </div>
        <button type="button" class="button button-soft" data-nav="dashboard">Voltar</button>
      </div>
      ${list.length ? renderOccurrenceCards(list) : '<p class="empty-state">Nenhuma ocorrência registrada ainda.</p>'}
    </section>
  `;
}

function renderOccurrenceDetailScreen() {
  const occurrence = selectedOccurrence();
  if (!occurrence) {
    return `
      <section class="screen-card">
        <p class="empty-state">Ocorrência não encontrada.</p>
        <button type="button" class="button button-soft" data-nav="history">Voltar</button>
      </section>
    `;
  }

  return `
    <section class="screen-card">
      <div class="section-head">
        <div>
          <p class="eyebrow">Detalhe da ocorrência</p>
          <h2>${escapeHtml(labelForCase(occurrence.instructionId))}</h2>
        </div>
        <button type="button" class="button button-soft" data-nav="history">Voltar</button>
      </div>
      <div class="record-grid">
        <div class="summary-card">
          <strong>Data e hora</strong>
          <span>${escapeHtml(formatDate(occurrence.timestamp))}</span>
        </div>
        <div class="summary-card">
          <strong>Gravidade</strong>
          <span>${escapeHtml(occurrence.severity)}</span>
        </div>
      </div>
      <div class="list-stack">
        <div class="record-card"><strong>Tipo de problema</strong><span>${escapeHtml(occurrence.problemType || labelForCase(occurrence.instructionId))}</span></div>
        <div class="record-card"><strong>Respostas da triagem</strong>${renderTriageSummary(occurrence.triage, occurrence.instructionId)}</div>
        <div class="record-card"><strong>Ações realizadas</strong><span>${escapeHtml(occurrence.actions)}</span></div>
        <div class="record-card"><strong>Quem foi notificado</strong>${renderNotifiedList(occurrence.notified)}</div>
        <div class="record-card"><strong>Observações</strong><span>${escapeHtml(occurrence.observations || occurrence.symptoms)}</span></div>
        <div class="record-card"><strong>Resultado</strong><span>${escapeHtml(occurrence.outcome)}</span></div>
      </div>
    </section>
  `;
}

function renderDoctorScreen() {
  const request = selectedRequest();
  return `
    <section class="hero-card">
      <p class="eyebrow">Painel médico</p>
      <div class="hero-grid">
        <div class="action-grid">
          <h1>${escapeHtml(state.user.name)}</h1>
          <p class="hero-copy">Acompanhe a fila clínica, assuma casos e consulte o histórico liberado.</p>
        </div>
        <div class="screen-card">
          <p class="eyebrow">Resumo</p>
          <div class="stats-grid">
            <div class="stat-card"><strong>${state.helpRequests.filter((item) => item.status === "open").length}</strong><span>pedidos aguardando</span></div>
            <div class="stat-card"><strong>${state.helpRequests.filter((item) => item.assignedDoctorUserId === state.user.id).length}</strong><span>casos sob responsabilidade</span></div>
            <div class="stat-card"><strong>${state.elders.length}</strong><span>idosos visíveis</span></div>
            <div class="stat-card"><strong>${state.searches.length}</strong><span>primeiros socorros registrados</span></div>
          </div>
        </div>
      </div>
    </section>
    <section class="dashboard-grid">
      <article class="panel-card span-5">
        <p class="eyebrow">Fila clínica</p>
        <h2>Pedidos da plataforma</h2>
        ${state.helpRequests.length ? renderRequestCards(state.helpRequests) : '<p class="empty-state">Nenhum pedido médico encontrado.</p>'}
      </article>
      <article class="panel-card span-7">
        <p class="eyebrow">Caso selecionado</p>
        <h2>${request ? escapeHtml(request.elderName || request.requesterName) : "Selecione um pedido"}</h2>
        ${request ? renderDoctorRequestDetail(request) : '<p class="empty-state">Escolha um pedido para ver detalhes e responder.</p>'}
      </article>
      <article class="panel-card span-6">
        <p class="eyebrow">Histórico de ocorrências</p>
        <h2>${flowElder() ? escapeHtml(flowElder().name) : "Selecione um idoso"}</h2>
        ${selectedElder() ? renderOccurrenceCards(occurrencesForSelectedElder()) : '<p class="empty-state">Selecione um idoso na fila para ver o histórico.</p>'}
      </article>
      <article class="panel-card span-6">
        <p class="eyebrow">Primeiros socorros pesquisados</p>
        <h2>Buscas relacionadas</h2>
        ${selectedElder() ? renderSearchCards(selectedSearches()) : '<p class="empty-state">Selecione um idoso para ver as buscas salvas.</p>'}
      </article>
    </section>
  `;
}

function renderAdminScreen() {
  const overview = state.adminOverview;
  if (!overview) {
    return `
      <section class="screen-card">
        <p class="empty-state">Carregando painel administrativo...</p>
      </section>
    `;
  }

  return `
    <section class="screen-card">
      <p class="eyebrow">Painel administrativo</p>
      <h2>Controle de acesso e relatórios</h2>
      <div class="stats-grid">
        <div class="stat-card"><strong>${overview.metrics.userCount}</strong><span>usuários</span></div>
        <div class="stat-card"><strong>${overview.metrics.elderCount}</strong><span>idosos</span></div>
        <div class="stat-card"><strong>${overview.metrics.occurrenceCount}</strong><span>ocorrências</span></div>
        <div class="stat-card"><strong>${overview.metrics.anonymousOccurrenceCount}</strong><span>ocorrências anônimas</span></div>
      </div>
      <div class="admin-grid">
        <article class="panel-card span-6">
          <p class="eyebrow">Usuários</p>
          <h2>Lista de usuários</h2>
          <div class="list-stack">
            ${overview.users.map((user) => `<div class="record-card"><strong>${escapeHtml(user.name)}</strong><span>${escapeHtml(user.email)}</span><small>${escapeHtml(user.profileType)} | ${escapeHtml(formatDate(user.createdAt))}</small></div>`).join("")}
          </div>
        </article>
        <article class="panel-card span-6">
          <p class="eyebrow">Idosos</p>
          <h2>Cadastros ativos</h2>
          <div class="list-stack">
            ${overview.elders.map((elder) => `<div class="record-card"><strong>${escapeHtml(elder.name)}</strong><span>${escapeHtml(String(elder.age))} anos | Responsável: ${escapeHtml(elder.ownerName)}</span><small>${escapeHtml(elder.conditions)}</small></div>`).join("")}
          </div>
        </article>
        <article class="panel-card span-6">
          <p class="eyebrow">Tipos mais comuns</p>
          <h2>Ocorrências autenticadas</h2>
          <div class="list-stack">
            ${overview.occurrenceStats.map((item) => `<div class="record-card"><strong>${escapeHtml(labelForCase(item.instructionId))}</strong><span>${escapeHtml(String(item.total))} registros</span></div>`).join("") || '<p class="empty-state">Nenhum dado ainda.</p>'}
          </div>
        </article>
        <article class="panel-card span-6">
          <p class="eyebrow">Registros anônimos</p>
          <h2>Fluxo sem cadastro</h2>
          <div class="list-stack">
            ${overview.anonymousStats.map((item) => `<div class="record-card"><strong>${escapeHtml(labelForCase(item.instructionId))}</strong><span>${escapeHtml(String(item.total))} registros</span></div>`).join("") || '<p class="empty-state">Nenhum dado ainda.</p>'}
          </div>
        </article>
      </div>
    </section>
  `;
}

async function navigate(screen) {
  switch (screen) {
    case "home":
      state.flow = null;
      state.screen = "home";
      render();
      return;
    case "auth":
      state.authMode = "login";
      state.screen = "auth";
      render();
      return;
    case "auth-login":
      state.authMode = "login";
      state.screen = "auth";
      render();
      return;
    case "auth-register":
      state.authMode = "register";
      state.screen = "auth";
      render();
      return;
    case "dashboard":
      if (!state.user) {
        await navigate("auth");
        return;
      }
      if (isDoctor()) {
        await navigate("doctor");
        return;
      }
      if (isAdmin()) {
        await navigate("admin");
        return;
      }
      state.screen = "dashboard";
      render();
      return;
    case "doctor":
      if (!isDoctor()) {
        state.screen = defaultScreenForUser();
      } else {
        state.screen = "doctor";
      }
      render();
      return;
    case "admin":
      if (!isAdmin()) {
        state.screen = defaultScreenForUser();
        render();
        return;
      }
      if (!state.adminOverview) {
        await loadAdminOverview();
      }
      state.screen = "admin";
      render();
      return;
    case "elder-form":
      if (!state.user || isDoctor() || isAdmin()) {
        state.screen = defaultScreenForUser();
      } else {
        state.screen = "elder-form";
      }
      render();
      return;
    case "history":
      if (!state.user || isDoctor() || isAdmin()) {
        state.screen = defaultScreenForUser();
      } else {
        state.screen = "history";
      }
      render();
      return;
    case "case-select":
    case "triage":
    case "orientation":
    case "contacts":
    case "final":
      if (!state.flow) {
        state.screen = defaultScreenForUser();
      } else {
        state.screen = screen;
      }
      render();
      return;
    case "occurrence-detail":
      state.screen = state.selectedOccurrenceId ? "occurrence-detail" : "history";
      render();
      return;
    default:
      state.screen = defaultScreenForUser();
      render();
  }
}

function startFlow(access, elderId = null) {
  if (access === "authenticated") {
    if (!state.user) {
      state.authMode = "login";
      state.screen = "auth";
      render();
      return;
    }

    if (isDoctor() || isAdmin()) {
      showToast("Este painel não abre ocorrências para pacientes.");
      return;
    }

    const resolvedElderId = Number(elderId || state.selectedElderId || state.elders[0]?.id || 0);
    if (!resolvedElderId) {
      showToast("Cadastre um idoso antes de abrir uma nova ocorrência.");
      state.screen = "elder-form";
      render();
      return;
    }

    state.selectedElderId = resolvedElderId;
    state.flow = {
      access: "authenticated",
      elderId: resolvedElderId,
      problemId: null,
      triageIndex: 0,
      triage: {},
      result: null,
      notifiedIds: [],
      gotHelp: "",
      location: null,
      searchSaved: false,
    };
  } else {
    state.flow = {
      access: "public",
      elderId: null,
      problemId: null,
      triageIndex: 0,
      triage: {},
      result: null,
      notifiedIds: [],
      gotHelp: "",
      location: null,
      searchSaved: false,
    };
  }

  state.screen = "case-select";
  render();
}

function submitHomeSearch(form) {
  const formData = new FormData(form);
  const query = String(formData.get("query") || "").trim();

  if (!query) {
    showToast("Descreva rapidamente o que está acontecendo.");
    return;
  }

  const matchedCase = matchCaseFromQuery(query);
  startFlow("public");
  chooseProblem(matchedCase);
}

function chooseProblem(problemId) {
  if (!state.flow) {
    return;
  }

  state.flow.problemId = CASES[problemId] ? problemId : "outro";
  state.flow.triageIndex = 0;
  state.flow.triage = {};
  state.flow.result = null;
  state.flow.notifiedIds = [];
  state.flow.gotHelp = "";
  state.flow.location = null;
  state.screen = "triage";
  render();
}

function answerTriage(key, value) {
  if (!state.flow) {
    return;
  }

  const triageSteps = getTriageSteps();
  state.flow.triage[key] = value;

  if (state.flow.triageIndex < triageSteps.length - 1) {
    state.flow.triageIndex += 1;
    render();
    return;
  }

  state.flow.result = buildFlowResult();
  state.screen = "orientation";
  render();
  void persistSearchFromFlow();
}

function continueFromOrientation() {
  if (!state.flow?.result) {
    showToast("Conclua a triagem antes de continuar.");
    return;
  }

  if (state.flow.access === "authenticated" && flowElder()) {
    state.screen = "contacts";
  } else {
    state.screen = "final";
  }
  render();
}

async function shareCurrentLocation() {
  if (!state.flow) {
    return;
  }

  if (!navigator.geolocation) {
    showToast("Geolocalização não está disponível neste dispositivo.");
    return;
  }

  try {
    const position = await new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, reject, {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      });
    });

    state.flow.location = {
      latitude: position.coords.latitude,
      longitude: position.coords.longitude,
      accuracy: position.coords.accuracy,
    };
    showToast("Localização compartilhada para este atendimento.");
  } catch (error) {
    showToast("Não foi possível acessar a localização.");
  }
}

function setFinalHelp(answer) {
  if (!state.flow) {
    return;
  }

  state.flow.gotHelp = answer;

  if (answer === "sim") {
    state.flow = null;
    state.screen = "home";
    render();
    return;
  }

  render();
}

function toggleNotifiedContact(contactId) {
  if (!state.flow) {
    return;
  }

  if (state.flow.notifiedIds.includes(contactId)) {
    state.flow.notifiedIds = state.flow.notifiedIds.filter((item) => item !== contactId);
  } else {
    state.flow.notifiedIds = [...state.flow.notifiedIds, contactId];
  }

  render();
}

async function persistSearchFromFlow() {
  if (!state.user || !state.flow || state.flow.access !== "authenticated" || state.flow.searchSaved || !state.flow.problemId) {
    return;
  }

  const currentScreen = state.screen;

  try {
    const payload = await api("/api/searches", {
      method: "POST",
      body: {
        elderId: state.flow.elderId,
        query: labelForCase(state.flow.problemId),
        matchedInstructionId: state.flow.problemId,
      },
    });

    state.flow.searchSaved = true;
    applyBootstrap(payload);
    state.screen = currentScreen;
    render();
  } catch (error) {
    showToast(error.message);
  }
}

async function saveAnonymousOccurrence() {
  if (!state.flow?.result) {
    showToast("Conclua a triagem antes de registrar.");
    return;
  }

  if (!state.flow.gotHelp) {
    showToast("Informe se você conseguiu ajuda antes de finalizar.");
    return;
  }

  try {
    await api("/api/anonymous-occurrences", {
      method: "POST",
      body: {
        problemType: labelForCase(state.flow.problemId),
        matchedInstructionId: state.flow.problemId,
        severity: state.flow.result.severity,
        triage: state.flow.triage,
        actions: state.flow.result.steps,
        gotHelp: state.flow.gotHelp,
      },
    });

    state.flow = null;
    state.screen = "home";
    render();
    showToast("Ocorrência anônima registrada.");
  } catch (error) {
    showToast(error.message);
  }
}

async function saveFlowOccurrence() {
  if (!state.user) {
    await navigate("auth");
    return;
  }

  if (!state.flow?.result || !state.flow.elderId) {
    showToast("Selecione um idoso e conclua a triagem antes de salvar.");
    return;
  }

  if (!state.flow.gotHelp) {
    showToast("Informe se você conseguiu ajuda antes de salvar.");
    return;
  }

  try {
    const occurrencePayload = buildOccurrencePayload();
    const payload = await api("/api/occurrences", {
      method: "POST",
      body: occurrencePayload,
    });

    applyBootstrap(payload);
    state.selectedElderId = occurrencePayload.elderId;
    state.selectedOccurrenceId = state.occurrences.find(
      (item) => item.elderId === occurrencePayload.elderId && item.instructionId === occurrencePayload.instructionId,
    )?.id || state.occurrences[0]?.id || null;
    state.flow = null;
    state.screen = "history";
    render();
    showToast("Ocorrência salva no histórico.");
  } catch (error) {
    showToast(error.message);
  }
}

async function createHelpRequestFromFlow() {
  if (!state.user) {
    await navigate("auth");
    return;
  }

  if (!state.flow?.result) {
    showToast("Conclua a triagem antes de pedir ajuda médica.");
    return;
  }

  try {
    const requestPayload = buildHelpRequestPayload();
    const payload = await api("/api/help-requests", {
      method: "POST",
      body: requestPayload,
    });

    applyBootstrap(payload);
    state.selectedElderId = requestPayload.elderId || state.selectedElderId;
    state.selectedRequestId = state.helpRequests[0]?.id || null;
    state.flow = null;
    state.screen = defaultScreenForUser();
    render();
    showToast("Pedido médico enviado para a plataforma.");
  } catch (error) {
    showToast(error.message);
  }
}

async function claimMedicalRequest(requestId) {
  try {
    const payload = await api(`/api/help-requests/${requestId}/claim`, {
      method: "POST",
    });

    applyBootstrap(payload);
    state.selectedRequestId = requestId;
    const request = selectedRequest();
    if (request?.elderId) {
      state.selectedElderId = request.elderId;
    }
    state.screen = "doctor";
    render();
    showToast("Caso assumido pelo médico.");
  } catch (error) {
    showToast(error.message);
  }
}

async function updateMedicalRequestStatus(requestId, status) {
  try {
    const payload = await api(`/api/help-requests/${requestId}/status`, {
      method: "POST",
      body: { status },
    });

    applyBootstrap(payload);
    state.selectedRequestId = requestId;
    state.screen = defaultScreenForUser();
    render();
    showToast(status === "closed" ? "Pedido encerrado." : "Status do pedido atualizado.");
  } catch (error) {
    showToast(error.message);
  }
}

async function logout() {
  try {
    await api("/api/logout", { method: "POST" });
  } catch (error) {
    showToast(error.message);
  }

  state.user = null;
  state.elders = [];
  state.careTeam = [];
  state.occurrences = [];
  state.searches = [];
  state.helpRequests = [];
  state.helpMessages = [];
  state.adminOverview = null;
  state.flow = null;
  state.selectedElderId = null;
  state.selectedOccurrenceId = null;
  state.selectedRequestId = null;
  state.authMode = "login";
  state.screen = "home";
  render();
}

async function submitLogin(form) {
  const formData = new FormData(form);

  try {
    const payload = await api("/api/login", {
      method: "POST",
      body: {
        email: formData.get("email"),
        password: formData.get("password"),
      },
    });

    applyBootstrap(payload);
    if (isAdmin()) {
      await loadAdminOverview();
    }
    state.flow = null;
    state.screen = defaultScreenForUser();
    render();
    showToast("Login realizado com sucesso.");
  } catch (error) {
    showToast(error.message);
  }
}

async function submitRegister(form) {
  const formData = new FormData(form);

  try {
    const payload = await api("/api/register", {
      method: "POST",
      body: {
        name: formData.get("name"),
        email: formData.get("email"),
        password: formData.get("password"),
        profileType: formData.get("profileType"),
      },
    });

    applyBootstrap(payload);
    if (isAdmin()) {
      await loadAdminOverview();
    }
    state.flow = null;
    state.screen = defaultScreenForUser();
    render();
    showToast("Conta criada com sucesso.");
  } catch (error) {
    showToast(error.message);
  }
}

async function submitElder(form) {
  const formData = new FormData(form);

  try {
    const payload = await api("/api/elders", {
      method: "POST",
      body: {
        elderId: formData.get("elderId") || null,
        name: formData.get("name"),
        age: Number(formData.get("age")),
        cpf: formData.get("cpf"),
        conditions: formData.get("conditions"),
        allergies: formData.get("allergies"),
        medications: formData.get("medications"),
        bloodType: formData.get("bloodType"),
        risks: formData.get("risks"),
        emergencyContact: formData.get("emergencyContact"),
      },
    });

    applyBootstrap(payload);
    const requestedId = Number(formData.get("elderId") || 0);
    state.selectedElderId = state.elders.find((item) => item.id === requestedId)
      ?.id || state.elders.find((item) => item.name === String(formData.get("name") || "").trim())?.id || state.elders[0]?.id || null;
    state.screen = "dashboard";
    render();
    if (!requestedId) {
      form.reset();
    }
    showToast(requestedId ? "Perfil atualizado com sucesso." : "Idoso cadastrado com sucesso.");
  } catch (error) {
    showToast(error.message);
  }
}

async function submitCareTeam(form) {
  const formData = new FormData(form);
  const elderId = Number(formData.get("elderId") || 0);

  try {
    const payload = await api("/api/care-team", {
      method: "POST",
      body: {
        elderId,
        name: formData.get("name"),
        role: formData.get("role"),
        phone: formData.get("phone"),
        email: formData.get("email"),
      },
    });

    applyBootstrap(payload);
    state.selectedElderId = elderId || state.selectedElderId;
    render();
    form.reset();
    showToast("Pessoa adicionada a rede de cuidado.");
  } catch (error) {
    showToast(error.message);
  }
}

async function submitRequestReply(form) {
  const request = selectedRequest();
  if (!request) {
    showToast("Selecione um pedido para responder.");
    return;
  }

  const formData = new FormData(form);
  const message = String(formData.get("message") || "").trim();

  if (!message) {
    showToast("Digite a resposta antes de enviar.");
    return;
  }

  try {
    const payload = await api(`/api/help-requests/${request.id}/messages`, {
      method: "POST",
      body: { message },
    });

    applyBootstrap(payload);
    state.selectedRequestId = request.id;
    state.screen = defaultScreenForUser();
    render();
    form.reset();
    showToast("Mensagem enviada para a conversa.");
  } catch (error) {
    showToast(error.message);
  }
}

function buildFlowResult() {
  const flow = state.flow;
  const base = CASES[flow?.problemId] || CASES.outro;
  const triage = flow?.triage || {};
  const steps = [...base.steps];
  let severity = base.urgency;
  let shouldCallEmergency = base.urgency === "critica";
  let alert = "Observe a evolução e procure ajuda se houver piora do quadro.";

  if (triage.isBreathing === false) {
    severity = "critica";
    shouldCallEmergency = true;
    steps.unshift("Acione o SAMU 192 imediatamente e mantenha a via aérea livre.");
    steps.push("Se souber fazer suporte básico, inicie compressão torácica até a chegada da ajuda.");
    alert = "Ausência de respiração exige atendimento emergencial imediato.";
  }

  if (triage.isConscious === false && triage.isBreathing !== false) {
    severity = "critica";
    shouldCallEmergency = true;
    steps.unshift("Deite a pessoa de lado, proteja a cabeça e observe a respiração.");
    alert = "Alteração de consciência em idoso é situação de urgência.";
  }

  switch (base.id) {
    case "queda":
      if (triage.hitHead) {
        severity = severity === "critica" ? "critica" : "alta";
        steps.push("Observe sonolência, vômitos, fala alterada ou dor de cabeça forte após a batida.");
      }
      if (triage.cannotStand || triage.hasDeformity) {
        severity = "alta";
        shouldCallEmergency = true;
        steps.push("Não tente colocar a pessoa em pé. Mantenha apoiada e evite movimentos bruscos.");
        alert = "Queda com incapacidade para levantar ou suspeita de fratura precisa de avaliação urgente.";
      }
      break;
    case "desmaio":
      if (triage.wokeUp === false || triage.chestPain || triage.seizureLike || triage.newConfusion) {
        severity = "critica";
        shouldCallEmergency = true;
      }
      if (triage.seizureLike) {
        steps.push("Afaste objetos ao redor e proteja a cabeça sem segurar os movimentos.");
      }
      if (triage.wokeUp === false) {
        alert = "Se a consciência não retornar rapidamente, acione ajuda médica imediata.";
      } else if (triage.chestPain || triage.newConfusion) {
        alert = "Desmaio com dor no peito, falta de ar ou confusão persistente é situação grave.";
      }
      break;
    case "falta-de-ar":
      severity = "critica";
      shouldCallEmergency = true;
      if (triage.canSpeakFullSentences === false || triage.lipsPurple || triage.worseningFast) {
        steps.push("Não deixe a pessoa caminhar ou fazer esforço. Mantenha sentada e monitore a respiração.");
      }
      if (triage.chestPain) {
        steps.push("Dor no peito com falta de ar aumenta o risco de emergência cardíaca.");
      }
      alert = "Falta de ar em idoso pede atendimento imediato, principalmente se estiver piorando.";
      break;
    case "dor-no-peito":
      severity = "critica";
      shouldCallEmergency = true;
      if (triage.painMoreThan10Min || triage.hasShortnessBreath || triage.painRadiatesOrSweating) {
        steps.push("Mantenha a pessoa em repouso absoluto e organize atendimento emergencial imediato.");
      }
      alert = "Dor no peito com duração prolongada, falta de ar ou suor frio pode indicar infarto.";
      break;
    case "engasgo":
      if (triage.canCough === false || triage.canSpeak === false || triage.turnedPurple || triage.isBreathing === false) {
        severity = "critica";
        shouldCallEmergency = true;
        steps.push("Alterne tapas nas costas e compressões abdominais se não houver alívio rápido.");
        alert = "Engasgo com incapacidade para tossir, falar ou respirar exige ajuda imediata.";
      } else {
        severity = "alta";
        alert = "Se a tosse parar de funcionar ou a respiração piorar, ligue 192.";
      }
      break;
    case "confusao-mental":
      if (triage.speechChanged || triage.armWeakness || triage.facialDroop) {
        severity = "critica";
        shouldCallEmergency = true;
        steps.push("Anote o horário em que os sinais começaram e não ofereça comida, bebida ou remédios.");
        alert = "Fala alterada, boca torta ou fraqueza em um lado do corpo sugerem AVC.";
      } else if (triage.hitHead) {
        severity = "alta";
        shouldCallEmergency = true;
        alert = "Confusão após batida na cabeça precisa de avaliação urgente.";
      }
      break;
    default:
      if (triage.hasBleeding) {
        severity = "alta";
        steps.push("Faça compressão direta no sangramento com pano limpo sem retirar o primeiro curativo.");
      }
      if (triage.hasSeverePain) {
        severity = "alta";
        steps.push("Evite movimentos desnecessários e organize avaliação médica o quanto antes.");
      }
      if (triage.worseningFast) {
        severity = "critica";
        shouldCallEmergency = true;
        alert = "Piora rápida do quadro exige atendimento de emergência.";
      }
  }

  const label = shouldCallEmergency
    ? "Situação grave"
    : severity === "alta"
      ? "Atenção imediata"
      : "Acompanhamento inicial";

  return {
    severity,
    label,
    intro: base.intro,
    steps: [...new Set(steps)],
    alert,
    shouldCallEmergency,
  };
}

function buildTriageSummary(triage = {}, caseId = state.flow?.problemId) {
  const knownSteps = getTriageSteps(caseId);
  const entries = knownSteps
    .filter((step) => Object.prototype.hasOwnProperty.call(triage, step.key))
    .map((step) => `${step.question}: ${triage[step.key] ? "Sim" : "Não"}`);

  const knownKeys = new Set(knownSteps.map((step) => step.key));
  Object.entries(triage)
    .filter(([key]) => !knownKeys.has(key))
    .forEach(([key, value]) => {
      entries.push(`${humanizeKey(key)}: ${value ? "Sim" : "Não"}`);
    });

  return entries.length ? entries.join(" | ") : "Triagem não registrada.";
}

function buildOccurrencePayload() {
  const elder = flowElder();
  const notified = careTeamForElder(state.flow.elderId)
    .filter((contact) => state.flow.notifiedIds.includes(contact.id))
    .map((contact) => ({
      id: contact.id,
      name: contact.name,
      role: contact.role,
      phone: contact.phone || "",
      email: contact.email || "",
    }));

  return {
    elderId: state.flow.elderId,
    instructionId: state.flow.problemId,
    severity: state.flow.result.severity,
    symptoms: `${labelForCase(state.flow.problemId)}. ${buildTriageSummary(state.flow.triage, state.flow.problemId)}`,
    actions: state.flow.result.steps.join(" "),
    outcome: state.flow.gotHelp === "sim"
      ? "Ajuda obtida durante o fluxo de emergência."
      : "Ajuda ainda não confirmada ao finalizar o fluxo.",
    problemType: labelForCase(state.flow.problemId),
    triage: state.flow.triage,
    notified,
    observations: [
      elder ? `Idoso selecionado: ${elder.name}.` : "",
      state.flow.location ? `Localização compartilhada com precisão aproximada de ${Math.round(state.flow.location.accuracy || 0)} metros.` : "",
    ].filter(Boolean).join(" "),
    sourceMode: state.flow.access,
  };
}

function buildHelpRequestPayload() {
  return {
    elderId: state.flow.elderId || null,
    urgency: state.flow.result.severity,
    description: [
      `${labelForCase(state.flow.problemId)}.`,
      buildTriageSummary(state.flow.triage, state.flow.problemId),
      state.flow.result.alert,
      state.flow.gotHelp === "nao" ? "A pessoa ainda não conseguiu ajuda." : "A pessoa informou que conseguiu apoio inicial.",
    ].join(" "),
    matchedInstructionId: state.flow.problemId,
    latitude: state.flow.location?.latitude ?? null,
    longitude: state.flow.location?.longitude ?? null,
    accuracy: state.flow.location?.accuracy ?? null,
  };
}

function selectedElder() {
  return state.elders.find((item) => item.id === state.selectedElderId) || null;
}

function getTriageSteps(caseId = state.flow?.problemId) {
  return CASES[caseId]?.triage || CASES.outro.triage || [];
}

function flowElder() {
  const request = selectedRequest();
  const candidateId = request?.elderId || state.flow?.elderId || state.selectedElderId;
  return state.elders.find((item) => item.id === candidateId) || null;
}

function selectedOccurrence() {
  return state.occurrences.find((item) => item.id === state.selectedOccurrenceId) || null;
}

function selectedRequest() {
  return state.helpRequests.find((item) => item.id === state.selectedRequestId) || null;
}

function occurrencesForSelectedElder() {
  const elder = selectedElder();
  if (!elder) {
    return [];
  }
  return state.occurrences.filter((item) => item.elderId === elder.id);
}

function requestsForSelectedElder() {
  const elder = selectedElder();
  if (!elder) {
    return state.helpRequests;
  }
  return state.helpRequests.filter((item) => item.elderId === elder.id);
}

function careTeamForElder(elderId) {
  const contacts = state.careTeam.filter((item) => item.elderId === elderId);
  if (contacts.length) {
    return contacts;
  }

  const elder = state.elders.find((item) => item.id === elderId);
  if (!elder?.emergencyContact) {
    return [];
  }

  return [{
    id: Number(`-${elderId}`),
    elderId,
    name: elder.emergencyContact,
    role: "Contato de emergência",
    phone: extractPhone(elder.emergencyContact),
    email: "",
  }];
}

function selectedSearches() {
  const elder = selectedElder();
  if (!elder) {
    return state.searches;
  }
  return state.searches.filter((item) => item.elderId === elder.id);
}

function renderElderList() {
  if (!state.elders.length) {
    return '<p class="empty-state">Nenhum idoso cadastrado ainda.</p>';
  }

  return `
    <div class="list-stack">
      ${state.elders.map((elder) => `
        <article class="record-card ${state.selectedElderId === elder.id ? "is-active" : ""}">
          <div class="record-row">
            <div>
              <strong>${escapeHtml(elder.name)}</strong>
              <div class="muted">${escapeHtml(formatAgeLabel(elder.age))}</div>
            </div>
            <span class="badge">${escapeHtml(labelForRisk(elder.risks))}</span>
          </div>
          <button type="button" class="button button-soft" data-view-elder="${elder.id}">
            ${state.selectedElderId === elder.id ? "Selecionado" : "Abrir perfil"}
          </button>
        </article>
      `).join("")}
    </div>
  `;
}

function renderElderDetails(elder) {
  return `
    <div class="list-stack">
      <dl class="summary-list">
        <div>
          <dt>Nome</dt>
          <dd>${escapeHtml(elder.name)}</dd>
        </div>
        <div>
          <dt>Idade</dt>
          <dd>${escapeHtml(formatAgeLabel(elder.age))}</dd>
        </div>
        <div>
          <dt>Doenças</dt>
          <dd>${escapeHtml(elder.conditions || "Nenhuma informada")}</dd>
        </div>
        <div>
          <dt>Alergias</dt>
          <dd>${escapeHtml(elder.allergies || "Nenhuma informada")}</dd>
        </div>
        <div>
          <dt>Medicamentos</dt>
          <dd>${escapeHtml(elder.medications || "Nenhum informado")}</dd>
        </div>
        <div>
          <dt>Tipo sanguíneo</dt>
          <dd>${escapeHtml(elder.bloodType || "Não informado")}</dd>
        </div>
        <div>
          <dt>Contato de emergência</dt>
          <dd>${escapeHtml(elder.emergencyContact || "Não informado")}</dd>
        </div>
      </dl>
      <div class="flow-actions">
        <button type="button" class="button button-danger" data-start-auth-flow="true">Nova ocorrência</button>
        <button type="button" class="button button-soft" data-nav="history">Ver histórico</button>
      </div>
    </div>
  `;
}

function renderOccurrenceCards(items) {
  return `
    <div class="list-stack">
      ${items.map((occurrence) => `
        <article class="record-card ${state.selectedOccurrenceId === occurrence.id ? "is-active" : ""}">
          <div class="record-row">
            <div>
              <strong>${escapeHtml(occurrence.problemType || labelForCase(occurrence.instructionId))}</strong>
              <div class="muted">${escapeHtml(formatDate(occurrence.timestamp))}</div>
            </div>
            <span class="badge ${occurrence.severity === "critica" ? "badge-danger" : ""}">${escapeHtml(occurrence.severity)}</span>
          </div>
          <p>${escapeHtml(occurrence.observations || occurrence.symptoms || "Sem observações adicionais.")}</p>
          <button type="button" class="button button-soft" data-view-occurrence="${occurrence.id}">Ver detalhes</button>
        </article>
      `).join("")}
    </div>
  `;
}

function renderRequestCards(items) {
  return `
    <div class="list-stack">
      ${items.map((request) => `
        <article class="record-card ${state.selectedRequestId === request.id ? "is-active" : ""}">
          <div class="record-row">
            <div>
              <strong>${escapeHtml(request.elderName || request.requesterName)}</strong>
              <div class="muted">${escapeHtml(labelForCase(request.matchedInstructionId))}</div>
            </div>
            <span class="badge ${request.status === "closed" ? "badge-success" : request.urgency === "critica" ? "badge-danger" : ""}">
              ${escapeHtml(REQUEST_STATUS[request.status] || request.status)}
            </span>
          </div>
          <p>${escapeHtml(request.description)}</p>
          <button type="button" class="button button-soft" data-view-request="${request.id}">Abrir pedido</button>
        </article>
      `).join("")}
    </div>
  `;
}

function renderSearchCards(items) {
  return `
    <div class="list-stack">
      ${items.map((search) => `
        <article class="record-card">
          <strong>${escapeHtml(search.query)}</strong>
          <span>${escapeHtml(labelForCase(search.matchedInstructionId))}</span>
          <small>${escapeHtml(formatDate(search.createdAt))}</small>
        </article>
      `).join("")}
    </div>
  `;
}

function renderElderMedicalBox(elder) {
  return `
    <div class="panel-card">
      <p class="eyebrow">Dados do idoso</p>
      <h3>${escapeHtml(elder.name)}</h3>
      <dl class="summary-list">
        <div>
          <dt>Doenças</dt>
          <dd>${escapeHtml(elder.conditions || "Nenhuma informada")}</dd>
        </div>
        <div>
          <dt>Alergias</dt>
          <dd>${escapeHtml(elder.allergies || "Nenhuma informada")}</dd>
        </div>
        <div>
          <dt>Medicamentos</dt>
          <dd>${escapeHtml(elder.medications || "Nenhum informado")}</dd>
        </div>
        <div>
          <dt>Contato de emergência</dt>
          <dd>${escapeHtml(elder.emergencyContact || "Não informado")}</dd>
        </div>
      </dl>
    </div>
  `;
}

function renderCareTeamPanel(elder) {
  const contacts = state.careTeam.filter((item) => item.elderId === elder.id);
  return `
    <div class="list-stack">
      ${
        contacts.length
          ? contacts.map((contact) => `
              <article class="record-card">
                <div class="record-row">
                  <div>
                    <strong>${escapeHtml(contact.name)}</strong>
                    <div class="muted">${escapeHtml(contact.role)}</div>
                  </div>
                  <span class="badge">${contact.linkedUserId ? "Com acesso" : contact.email ? "Convite pendente" : "Contato"}</span>
                </div>
                <span>${escapeHtml(contact.phone || "Telefone não informado")}</span>
                ${contact.email ? `<small>${escapeHtml(contact.email)}</small>` : ""}
              </article>
            `).join("")
          : '<p class="empty-state">Nenhuma pessoa vinculada ainda.</p>'
      }
      <form id="careTeamForm" class="field-group">
        <input type="hidden" name="elderId" value="${escapeAttribute(elder.id)}" />
        <div class="form-grid">
          <label class="field">Nome<input type="text" name="name" placeholder="Ex.: Dr. Marcelo" required /></label>
          <label class="field">
            Papel
            <select name="role" required>
              <option value="Familiar">Familiar</option>
              <option value="Cuidador">Cuidador</option>
              <option value="Enfermeiro">Enfermeiro</option>
              <option value="Médico">Médico</option>
              <option value="Outro profissional">Outro profissional</option>
            </select>
          </label>
        </div>
        <div class="form-grid">
          <label class="field">Telefone<input type="text" name="phone" placeholder="(11) 99999-0000" required /></label>
          <label class="field">E-mail da conta (opcional)<input type="email" name="email" placeholder="Se esta pessoa também entrar no sistema" /></label>
        </div>
        <button type="submit" class="button button-primary">Adicionar a rede</button>
        <span class="field-note">Se o e-mail estiver cadastrado, o acesso ao idoso será liberado automaticamente.</span>
      </form>
    </div>
  `;
}

function renderRequestDetail(request, options = {}) {
  const elder = request.elderId ? state.elders.find((item) => item.id === request.elderId) : null;
  const messages = state.helpMessages.filter((item) => item.requestId === request.id);
  const canClaim = Boolean(options.canClaim);
  const canClose = Boolean(options.canClose);

  return `
    <div class="list-stack">
      <div class="record-card">
        <div class="record-row">
          <strong>${escapeHtml(request.elderName || request.requesterName)}</strong>
          <span class="badge ${request.urgency === "critica" ? "badge-danger" : ""}">${escapeHtml(request.urgency)}</span>
        </div>
        <span>${escapeHtml(request.description)}</span>
        <small>Solicitante: ${escapeHtml(request.requesterName)} | Status: ${escapeHtml(REQUEST_STATUS[request.status] || request.status)}</small>
        ${request.assignedDoctorName ? `<small>Médico responsável: ${escapeHtml(request.assignedDoctorName)}</small>` : ""}
      </div>
      ${elder ? renderElderMedicalBox(elder) : ""}
      <div class="record-card">
        <strong>Localização</strong>
        <span>${request.latitude != null && request.longitude != null
          ? escapeHtml(`${request.latitude.toFixed(5)}, ${request.longitude.toFixed(5)} | precisão ${Math.round(request.accuracy || 0)} m`)
          : "Não compartilhada"}</span>
      </div>
      ${
        canClaim || canClose
          ? `<div class="flow-actions">
               ${canClaim ? `<button type="button" class="button button-primary" data-claim-request="${request.id}">Assumir caso</button>` : ""}
               ${canClose ? `<button type="button" class="button button-success" data-close-request="${request.id}">Encerrar pedido</button>` : ""}
             </div>`
          : ""
      }
      <div class="record-card">
        <strong>Conversa da equipe</strong>
        ${messages.length
          ? `<div class="list-stack">${messages.map((message) => `
              <div class="step-card">
                <strong>${escapeHtml(message.senderName)}</strong>
                <span>${escapeHtml(message.message)}</span>
                <small>${escapeHtml(formatDate(message.createdAt))}</small>
              </div>
            `).join("")}</div>`
          : '<span class="muted">Nenhuma mensagem neste pedido.</span>'}
      </div>
      ${request.status !== "closed"
        ? `
          <form id="requestReplyForm" class="field-group">
            <label class="field">Mensagem para a equipe<textarea name="message" placeholder="Escreva a atualização ou orientação para este caso..." required></textarea></label>
            <button type="submit" class="button button-primary">Enviar mensagem</button>
          </form>
        `
        : ""}
    </div>
  `;
}

function renderTeamRequestDetail(request) {
  return renderRequestDetail(request);
}

function renderDoctorRequestDetail(request) {
  const canClaim = !request.assignedDoctorUserId && request.status !== "closed";
  const canClose = request.assignedDoctorUserId === state.user.id && request.status !== "closed";
  return renderRequestDetail(request, { canClaim, canClose });
}

function renderTriageSummary(triage, caseId = state.flow?.problemId) {
  const knownSteps = getTriageSteps(caseId);
  const entries = knownSteps
    .filter((step) => Object.prototype.hasOwnProperty.call(triage || {}, step.key))
    .map((step) => `<span>${escapeHtml(step.question)}: <strong>${triage[step.key] ? "Sim" : "Não"}</strong></span>`);

  const knownKeys = new Set(knownSteps.map((step) => step.key));
  Object.entries(triage || {})
    .filter(([key]) => !knownKeys.has(key))
    .forEach(([key, value]) => {
      entries.push(`<span>${escapeHtml(humanizeKey(key))}: <strong>${value ? "Sim" : "Não"}</strong></span>`);
    });

  return entries.length
    ? `<div class="list-stack">${entries.map((item) => `<div>${item}</div>`).join("")}</div>`
    : '<span class="muted">Triagem não registrada.</span>';
}

function renderNotifiedList(notified) {
  if (!Array.isArray(notified) || !notified.length) {
    return '<span class="muted">Ninguém foi notificado neste registro.</span>';
  }

  return `
    <div class="list-stack">
      ${notified.map((item) => {
        if (typeof item === "number") {
          const contact = state.careTeam.find((entry) => entry.id === item);
          return `<span>${escapeHtml(contact?.name || `Contato ${item}`)}</span>`;
        }
        return `<span>${escapeHtml(item.name || item.role || "Contato registrado")}</span>`;
      }).join("")}
    </div>
  `;
}

function defaultScreenForUser(user = state.user) {
  if (!user) {
    return "home";
  }
  if (isAdmin(user)) {
    return "admin";
  }
  if (isDoctor(user)) {
    return "doctor";
  }
  return "dashboard";
}

function isAdmin(user = state.user) {
  return Boolean(user && user.profileType === "admin");
}

function isDoctor(user = state.user) {
  return Boolean(user && (user.role === "doctor" || user.profileType === "doctor"));
}

function normalizeOccurrence(item) {
  return {
    ...item,
    triage: safeJson(item.triageJson, {}),
    notified: safeJson(item.notifiedJson, []),
  };
}

function normalizeSearch(item) {
  return { ...item };
}

function safeJson(value, fallback) {
  if (value == null || value === "") {
    return fallback;
  }

  if (typeof value === "object") {
    return value;
  }

  try {
    return JSON.parse(value);
  } catch (error) {
    return fallback;
  }
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function escapeAttribute(value) {
  return escapeHtml(value).replaceAll("`", "&#96;");
}

function formatDate(value) {
  if (!value) {
    return "Agora";
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return String(value);
  }

  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(date);
}

function labelForCase(caseId) {
  return CASES[caseId]?.label || String(caseId || "Outro");
}

function labelForRisk(risks) {
  const text = String(risks || "").trim();
  if (!text) {
    return "Sem riscos";
  }
  return text.length > 20 ? `${text.slice(0, 20)}...` : text;
}

function formatAgeLabel(age) {
  const numericAge = Number(age);
  if (!Number.isFinite(numericAge) || numericAge <= 0) {
    return "Idade não informada";
  }
  return `${numericAge} anos`;
}

function humanizeKey(value) {
  return String(value || "")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replaceAll("-", " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^./, (letter) => letter.toUpperCase());
}

function matchCaseFromQuery(query) {
  const normalized = String(query || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

  const keywordMap = [
    { id: "queda", terms: ["caiu", "queda", "escorregou", "levantar", "fratura", "chao"] },
    { id: "desmaio", terms: ["desmaiou", "desmaio", "apagou", "inconsciente"] },
    { id: "falta-de-ar", terms: ["falta de ar", "nao consegue respirar", "respirar", "chiado", "sufocando"] },
    { id: "dor-no-peito", terms: ["dor no peito", "aperto no peito", "peito", "infarto"] },
    { id: "engasgo", terms: ["engasgou", "engasgo", "nao consegue falar", "obstrucao"] },
    { id: "confusao-mental", terms: ["confuso", "confusao", "fala enrolada", "desorientado", "avc"] },
  ];

  const match = keywordMap.find((entry) => entry.terms.some((term) => normalized.includes(term)));
  return match?.id || "outro";
}

function extractPhone(value) {
  const digits = String(value || "").replace(/\D+/g, "");
  return digits ? `+${digits}` : "";
}

function showToast(message) {
  if (!refs.toast) {
    return;
  }

  refs.toast.textContent = message;
  refs.toast.classList.add("is-visible");
  window.clearTimeout(toastTimerId);
  toastTimerId = window.setTimeout(() => {
    refs.toast.classList.remove("is-visible");
  }, 3200);
}

async function api(url, options = {}) {
  const headers = { ...(options.headers || {}) };
  const requestOptions = {
    method: options.method || "GET",
    credentials: "same-origin",
    headers,
  };

  if (options.body !== undefined) {
    requestOptions.body = JSON.stringify(options.body);
    requestOptions.headers["Content-Type"] = "application/json";
  }

  const response = await fetch(url, requestOptions);
  const contentType = response.headers.get("content-type") || "";
  const payload = contentType.includes("application/json")
    ? await response.json()
    : null;

  if (!response.ok) {
    throw new Error(payload?.error || "Não foi possível processar a solicitação.");
  }

  return payload;
}
