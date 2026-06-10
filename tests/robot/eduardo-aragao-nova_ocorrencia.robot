*** Settings ***
Resource    resources/sos_idoso_keywords.robot
Test Setup    Abrir Sistema
Test Teardown    Fechar Sistema

*** Test Cases ***
CT01 - Deve salvar ocorrencia autenticada no historico
    Criar Conta Familiar Nova
    ${stamp}=    Get Current Date    result_format=%H%M%S%f
    Cadastrar Idoso Com Dados    Idoso Ocorrencia ${stamp}    78
    Iniciar Triagem Autenticada
    Responder Triagem Com Nao
    Clicar Por Css    button[data-orientation-next]
    Wait Until Page Contains    Quem pode ser avisado    ${TIMEOUT}
    Clicar Primeiro Botao Com Texto    Continuar
    Salvar Ocorrencia Autenticada
    Page Should Contain    Hist

CT02 - Deve exigir resposta sobre ajuda antes de salvar ocorrencia
    Criar Conta Familiar Nova
    ${stamp}=    Get Current Date    result_format=%H%M%S%f
    Cadastrar Idoso Com Dados    Idoso Validacao ${stamp}    78
    Iniciar Triagem Autenticada
    Responder Triagem Com Nao
    Clicar Por Css    button[data-orientation-next]
    Clicar Primeiro Botao Com Texto    Continuar
    Element Should Be Visible    css:button[data-final-help="sim"]
    Page Should Not Contain    Salvar no historico
