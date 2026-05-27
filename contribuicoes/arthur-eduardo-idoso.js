function idadeDentroDoLimite(valor) {
  const idade = Number(valor);
  return Number.isInteger(idade) && idade >= 1 && idade <= 130;
}

document.addEventListener("submit", (event) => {
  if (event.target.id !== "elderForm") {
    return;
  }

  const idade = event.target.querySelector('input[name="age"]')?.value;
  if (!idadeDentroDoLimite(idade)) {
    event.preventDefault();
    event.stopImmediatePropagation();
    window.alert("Informe uma idade entre 1 e 130 anos para o perfil do idoso.");
  }
}, true);

document.addEventListener("sosidoso:rendered", (event) => {
  if (event.detail.screen !== "elder-form") {
    return;
  }

  const ageInput = document.querySelector('input[name="age"]');
  if (ageInput) {
    ageInput.min = "1";
    ageInput.max = "130";
  }
});
