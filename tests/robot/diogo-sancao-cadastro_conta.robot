*** Settings ***
Resource    resources/sos_idoso_keywords.robot
Test Setup    Abrir Sistema
Test Teardown    Fechar Sistema

*** Test Cases ***
CT01 - Deve criar conta familiar com dados validos
    ${email}=    Criar Conta Familiar Nova
    Page Should Contain    Familiar Teste
    Page Should Contain    idosos cadastrados

CT02 - Deve bloquear cadastro com senha menor que seis caracteres
    Click Element    css:button[data-nav="auth"]
    Click Element    css:button[data-nav="auth-register"]
    Input Text    css:form#registerForm input[name="name"]    Usuario Senha Curta
    Input Text    css:form#registerForm input[name="email"]    senha.curta@teste.local
    Input Password    css:form#registerForm input[name="password"]    123
    Click Button    xpath://form[@id="registerForm"]//button[normalize-space()="Criar conta"]
    Element Should Be Focused    css:form#registerForm input[name="password"]
