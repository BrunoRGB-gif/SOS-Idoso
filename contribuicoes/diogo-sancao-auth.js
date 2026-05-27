function validarEmailEquipe(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || "").trim());
}

document.addEventListener("submit", (event) => {
  if (!["loginForm", "registerForm"].includes(event.target.id)) {
    return;
  }

  const email = event.target.querySelector('input[name="email"]')?.value;
  if (!validarEmailEquipe(email)) {
    event.preventDefault();
    event.stopImmediatePropagation();
    window.alert("Informe um e-mail valido para acessar a rede de cuidado.");
  }
}, true);

document.addEventListener("sosidoso:rendered", (event) => {
  if (event.detail.screen !== "auth") {
    return;
  }

  const form = document.querySelector("#loginForm, #registerForm");
  if (form && !form.dataset.contribuicaoDiogo) {
    form.dataset.contribuicaoDiogo = "validacao-auth";
  }
});
