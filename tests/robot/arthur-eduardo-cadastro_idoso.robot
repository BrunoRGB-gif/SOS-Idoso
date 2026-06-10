*** Settings ***
Resource    resources/sos_idoso_keywords.robot
Test Setup    Abrir Sistema
Test Teardown    Fechar Sistema

*** Test Cases ***
CT01 - Deve cadastrar idoso com nome idade e contato prioritario
    Criar Conta Familiar Nova
    ${stamp}=    Get Current Date    result_format=%H%M%S%f
    Cadastrar Idoso Com Dados    Idoso Arthur ${stamp}    80
    Page Should Contain    Idoso Arthur ${stamp}

CT02 - Deve impedir cadastro sem contato de emergencia
    Criar Conta Familiar Nova
    Click Element    css:button[data-nav="elder-form"]
    Input Text    css:form#elderForm input[name="name"]    Idoso Sem Contato
    Input Text    css:form#elderForm input[name="age"]    75
    Submit Form    css:form#elderForm
    Page Should Contain Element    css:form#elderForm textarea[name="emergencyContact"]:invalid
