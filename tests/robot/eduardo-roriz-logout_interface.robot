*** Settings ***
Resource    resources/sos_idoso_keywords.robot
Test Setup    Abrir Sistema
Test Teardown    Fechar Sistema

*** Test Cases ***
CT01 - Deve encerrar sessao e voltar para area publica
    Entrar Como Cuidador
    Click Element    css:button[data-logout]
    Alert Should Be Present    action=ACCEPT
    Wait Until Page Contains    Descreva o que aconteceu    ${TIMEOUT}
    Element Should Be Visible    css:button[data-nav="auth"]

CT02 - Deve ocultar botoes da area logada depois do logout
    Entrar Como Cuidador
    Click Element    css:button[data-logout]
    Alert Should Be Present    action=ACCEPT
    Wait Until Page Contains    Descreva o que aconteceu    ${TIMEOUT}
    Page Should Not Contain Element    css:button[data-logout]
