const termosCriticosBruno = ["nao respira", "sem respirar", "roxo", "inconsciente", "dor no peito"];

function contemTermoCritico(texto) {
  const normalizado = String(texto || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

  return termosCriticosBruno.some((termo) => normalizado.includes(termo));
}

document.addEventListener("submit", (event) => {
  if (event.target.id !== "homeSearchForm") {
    return;
  }

  const relato = event.target.querySelector('textarea[name="query"]')?.value || "";
  if (contemTermoCritico(relato)) {
    const confirmar = window.confirm("O relato possui sinais criticos. Deseja continuar a triagem agora?");
    if (!confirmar) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }
}, true);

document.addEventListener("sosidoso:rendered", (event) => {
  if (event.detail.screen !== "home") {
    return;
  }

  const textarea = document.querySelector('textarea[name="query"]');
  if (textarea && !textarea.dataset.contribuicaoBruno) {
    textarea.dataset.contribuicaoBruno = "triagem-critica";
    textarea.placeholder += " Ex.: nao respira, esta roxo ou sente dor no peito.";
  }
});
