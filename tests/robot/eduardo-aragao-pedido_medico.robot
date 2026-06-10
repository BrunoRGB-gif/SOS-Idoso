*** Settings ***
Resource    resources/sos_idoso_keywords.robot
Test Setup    Abrir Sistema
Test Teardown    Fechar Sistema

*** Test Cases ***
CT01 - Deve abrir pedido medico a partir de ocorrencia autenticada
    Criar Conta Familiar Nova
    ${stamp}=    Get Current Date    result_format=%H%M%S%f
    Cadastrar Idoso Com Dados    Idoso Pedido ${stamp}    81
    Iniciar Triagem Autenticada
    Responder Triagem Com Nao
    Clicar Por Css    button[data-orientation-next]
    Clicar Primeiro Botao Com Texto    Continuar
    Pedir Ajuda Medica
    Page Should Contain    Pedidos

CT02 - Deve manter botao de pedido medico disponivel quando ajuda nao foi conseguida
    Criar Conta Familiar Nova
    ${stamp}=    Get Current Date    result_format=%H%M%S%f
    Cadastrar Idoso Com Dados    Idoso Pedido Botao ${stamp}    82
    Iniciar Triagem Autenticada
    Responder Triagem Com Nao
    Clicar Por Css    button[data-orientation-next]
    Clicar Primeiro Botao Com Texto    Continuar
    Clicar Por Css    button[data-final-help="nao"]
    Element Should Be Visible    css:button[data-request-medical]
