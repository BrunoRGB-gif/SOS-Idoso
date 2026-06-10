*** Settings ***
Resource    resources/sos_idoso_keywords.robot
Test Setup    Abrir Sistema
Test Teardown    Fechar Sistema

*** Test Cases ***
CT01 - Deve chegar na tela de finalizacao do fluxo anonimo
    Iniciar Triagem Publica Por Texto    Meu avo esta com falta de ar e muito cansado.
    Responder Triagem Com Nao
    Continuar Ate Finalizacao
    Element Should Be Visible    css:button[data-final-help="sim"]

CT02 - Deve voltar para tela inicial quando ajuda foi confirmada
    Iniciar Triagem Publica Por Texto    Minha avo caiu no banheiro e sente dor na perna.
    Responder Triagem Com Nao
    Continuar Ate Finalizacao
    Clicar Por Css    button[data-final-help="sim"]
    Wait Until Page Contains    Descreva o que aconteceu    ${TIMEOUT}
