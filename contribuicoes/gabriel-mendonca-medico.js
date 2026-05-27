function atualizarBotaoResposta(form) {
  const campo = form.querySelector('textarea[name="message"]');
  const botao = form.querySelector('button[type="submit"]');
  if (!campo || !botao) {
    return;
  }

  botao.disabled = campo.value.trim().length < 5;
}

document.addEventListener("input", (event) => {
  const form = event.target.closest("#requestReplyForm");
  if (form) {
    atualizarBotaoResposta(form);
  }
});

document.addEventListener("sosidoso:rendered", () => {
  const form = document.querySelector("#requestReplyForm");
  if (form) {
    form.dataset.contribuicaoGabriel = "validacao-resposta-medica";
    atualizarBotaoResposta(form);
  }
});
