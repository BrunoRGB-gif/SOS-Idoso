function confirmarRegistroCritico(botao) {
  const tela = botao.closest(".screen-card");
  const texto = tela?.textContent || "";
  return !texto.toLowerCase().includes("grave") || window.confirm("Confirmar registro de uma ocorrencia critica?");
}

document.addEventListener("click", (event) => {
  const botaoSalvar = event.target.closest("[data-save-flow-occurrence]");
  const botaoPedido = event.target.closest("[data-request-medical]");

  if (!botaoSalvar && !botaoPedido) {
    return;
  }

  const botao = botaoSalvar || botaoPedido;
  if (!confirmarRegistroCritico(botao)) {
    event.preventDefault();
    event.stopImmediatePropagation();
  }
}, true);

document.addEventListener("sosidoso:rendered", (event) => {
  if (event.detail.screen !== "final") {
    return;
  }

  document.querySelectorAll("[data-save-flow-occurrence], [data-request-medical]").forEach((button) => {
    button.dataset.contribuicaoEduardoAragao = "confirmacao-ocorrencia";
  });
});
