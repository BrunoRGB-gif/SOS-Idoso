# SOS Idoso

Aplicação full-stack em JavaScript para primeiros socorros com área autenticada da equipe de cuidado do idoso.

## O que o produto faz

- Central pública de orientações para `engasgo`, `queda`, `pressão alta` e `hipoglicemia`.
- Cadastro real de usuários com perfil de `familiar responsável`, `cuidador`, `enfermeiro` ou `médico`.
- Login com sessão no servidor.
- Cadastro de idosos com histórico individual.
- Rede autorizada por idoso para compartilhar acesso com familiar, enfermeiro, cuidador e médico.
- Registro persistente de ocorrências com sintomas, primeiros socorros aplicados e evolução do caso.
- Histórico consultável por familiares e cuidadores autorizados e por médicos vinculados.
- Pedido de ajuda médica pela plataforma com fila para o painel do médico.
- Captura de localização para anexar ao pedido de ajuda.
- Interface responsiva para celular, tablet e desktop.

## Stack

- Frontend: HTML, CSS e JavaScript puro.
- Backend: Node.js com servidor HTTP em JavaScript.
- Banco: SQLite server-side usando `node:sqlite`.

## Como rodar localmente

1. Entre em `C:\Users\Bruno\SOS`.
2. Execute:

```powershell
npm start
```

3. Abra [http://localhost:3000](http://localhost:3000).

## Fluxo principal

1. A tela pública fica aberta para qualquer pessoa pesquisar uma situação e receber orientação imediata.
2. A área autenticada fica reservada para a equipe de cuidado do idoso.
3. O familiar responsável cadastra o idoso e libera acesso para médico, enfermeiro ou outros membros da família pela rede de cuidado.

## Contas demo iniciais

- Cuidadora: `cuidado@sosidoso.app` / `123456`
- Médico: `medico@sosidoso.app` / `123456`

Também é possível criar novas contas pelo próprio formulário de cadastro da interface.

## Estrutura principal

- [`server.js`](./server.js): servidor HTTP, autenticação, API e banco SQLite.
- [`index.html`](./index.html): estrutura da aplicação.
- [`styles.css`](./styles.css): identidade visual e responsividade.
- [`app.js`](./app.js): interface do cliente e integração com a API.

## Persistência

- O banco local fica em `data/sos-idoso.sqlite`.
- Em produção, o caminho do banco pode ser alterado com `DATABASE_PATH` ou `DATA_DIR`.
- Os dados deixam de ficar presos ao navegador do usuário e passam a existir no servidor da aplicação.
- Para escala maior, a evolução natural é migrar para PostgreSQL.

## Deploy no Railway

1. Suba este projeto para um repositório no GitHub.
2. No Railway, crie um projeto novo e conecte esse repositório.
3. Adicione um volume persistente e monte em `/data`.
4. Defina a variável de ambiente `DATA_DIR=/data`.
5. O Railway vai detectar o `package.json` e iniciar com `npm start`.
6. Depois do deploy, abra a URL pública gerada pelo Railway.

Observações importantes:

- A aplicação já respeita `PORT`, então o Railway injeta a porta automaticamente.
- O Node está fixado em `24.x` no `package.json`, porque esse projeto usa `node:sqlite`.
- Se você quiser um caminho explícito para o banco, pode usar `DATABASE_PATH=/data/sos-idoso.sqlite`.

## Fontes das orientações de primeiros socorros

- [American Red Cross - Adult & Child Choking](https://www.redcross.org/take-a-class/resources/learn-first-aid/adult-child-choking)
- [CDC - Treatment of Low Blood Sugar](https://www.cdc.gov/diabetes/treatment/treatment-low-blood-sugar-hypoglycemia.html)
- [American Heart Association - When To Call 911](https://www.heart.org/en/health-topics/high-blood-pressure/understanding-blood-pressure-readings/when-to-call-911-for-high-blood-pressure)
- [NHS - Head injury and concussion](https://www.nhs.uk/conditions/head-injury-and-concussion/)
- [British Red Cross - Broken bone](https://www.redcross.org.uk/first-aid/learn-first-aid/broken-bone)
