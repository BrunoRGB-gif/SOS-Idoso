document.addEventListener("click", (event) => {
  const botaoLogout = event.target.closest("[data-logout]");
  if (!botaoLogout) {
    return;
  }

  const confirmar = window.confirm("Deseja sair da area autenticada do SOS Idoso?");
  if (!confirmar) {
    event.preventDefault();
    event.stopImmediatePropagation();
  }
}, true);

document.addEventListener("sosidoso:rendered", (event) => {
  if (!event.detail.user) {
    return;
  }

  document.querySelectorAll("[data-logout]").forEach((button) => {
    button.dataset.contribuicaoEduardoRoriz = "confirmacao-logout";
  });
});
