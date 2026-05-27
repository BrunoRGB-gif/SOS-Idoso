const GRUPO4_CONTRIBUICOES = [
  "contribuicoes/diogo-sancao-auth.js",
  "contribuicoes/arthur-eduardo-idoso.js",
  "contribuicoes/bruno-ryan-triagem.js",
  "contribuicoes/eduardo-aragao-ocorrencia.js",
  "contribuicoes/gabriel-mendonca-medico.js",
  "contribuicoes/eduardo-roriz-sessao.js",
];

for (const arquivo of GRUPO4_CONTRIBUICOES) {
  import(`./${arquivo}`).catch(() => {
    // Arquivos individuais podem ser enviados em commits separados.
  });
}
