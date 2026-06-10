*** Settings ***
Resource    resources/sos_idoso_keywords.robot
Test Setup    Abrir Sistema
Test Teardown    Fechar Sistema

*** Test Cases ***
CT01 - Deve entrar na area da equipe com credenciais validas
    Entrar Como Cuidador
    Page Should Contain    Ana Paula
    Page Should Contain Element    css:button[data-start-auth-flow]

CT02 - Deve exibir erro para senha invalida
    Click Element    css:button[data-nav="auth"]
    Input Text    css:form#loginForm input[name="email"]    cuidado@sosidoso.app
    Input Password    css:form#loginForm input[name="password"]    senhaerrada
    Submit Form    css:form#loginForm
    Wait Until Page Contains    senha    ${TIMEOUT}
