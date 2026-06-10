*** Settings ***
Resource    resources/sos_idoso_keywords.robot
Test Setup    Abrir Sistema
Test Teardown    Fechar Sistema

*** Test Cases ***
CT01 - Deve adicionar medico na rede de cuidado do idoso
    Criar Conta Familiar Nova
    ${stamp}=    Get Current Date    result_format=%H%M%S%f
    Cadastrar Idoso Com Dados    Idoso Rede ${stamp}    82
    Adicionar Pessoa Na Rede    Dr Rede ${stamp}    61977776666
    Page Should Contain    Dr Rede ${stamp}

CT02 - Deve bloquear rede de cuidado sem telefone
    Criar Conta Familiar Nova
    ${stamp}=    Get Current Date    result_format=%H%M%S%f
    Cadastrar Idoso Com Dados    Idoso Rede Validacao ${stamp}    76
    Click Element    css:button[data-view-elder]
    Input Text    css:form#careTeamForm input[name="name"]    Cuidador Sem Telefone
    Select From List By Value    css:form#careTeamForm select[name="role"]    Cuidador
    Submit Form    css:form#careTeamForm
    Page Should Contain Element    css:form#careTeamForm input[name="phone"]:invalid
