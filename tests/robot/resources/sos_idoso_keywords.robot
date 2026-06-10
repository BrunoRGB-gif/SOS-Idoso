*** Settings ***
Library    SeleniumLibrary
Library    DateTime

*** Variables ***
${URL}          http://localhost:3000
${BROWSER}      chrome
${TIMEOUT}      10s

*** Keywords ***
Abrir Sistema
    Open Browser    ${URL}    ${BROWSER}
    Maximize Browser Window
    Set Window Size    1366    900
    Wait Until Page Contains    SOS Idoso    ${TIMEOUT}

Fechar Sistema
    Close Browser

Clicar Por Css
    [Arguments]    ${selector}
    Wait Until Element Is Visible    css:${selector}    ${TIMEOUT}
    Execute Javascript    document.querySelector(`${selector}`).scrollIntoView({block: "center"});
    Execute Javascript    document.querySelector(`${selector}`).click();

Clicar Primeiro Botao Com Texto
    [Arguments]    ${texto}
    Execute Javascript    [...document.querySelectorAll("button")].find((button) => button.textContent.trim() === `${texto}`).scrollIntoView({block: "center"});
    Execute Javascript    [...document.querySelectorAll("button")].find((button) => button.textContent.trim() === `${texto}`).click();

Entrar Como Cuidador
    Click Element    css:button[data-nav="auth"]
    Wait Until Element Is Visible    css:form#loginForm input[name="email"]    ${TIMEOUT}
    Input Text    css:form#loginForm input[name="email"]    cuidado@sosidoso.app
    Input Password    css:form#loginForm input[name="password"]    123456
    Submit Form    css:form#loginForm
    Wait Until Page Contains    Ana Paula    ${TIMEOUT}

Entrar Como Medico
    Click Element    css:button[data-nav="auth"]
    Wait Until Element Is Visible    css:form#loginForm input[name="email"]    ${TIMEOUT}
    Input Text    css:form#loginForm input[name="email"]    medico@sosidoso.app
    Input Password    css:form#loginForm input[name="password"]    123456
    Submit Form    css:form#loginForm
    Wait Until Page Contains    Dr. Marcelo    ${TIMEOUT}

Criar Conta Familiar Nova
    ${stamp}=    Get Current Date    result_format=%Y%m%d%H%M%S%f
    ${email}=    Set Variable    familiar.${stamp}@teste.local
    Click Element    css:button[data-nav="auth"]
    Wait Until Element Is Visible    css:button[data-nav="auth-register"]    ${TIMEOUT}
    Click Element    css:button[data-nav="auth-register"]
    Wait Until Element Is Visible    css:form#registerForm input[name="name"]    ${TIMEOUT}
    Input Text    css:form#registerForm input[name="name"]    Familiar Teste ${stamp}
    Input Text    css:form#registerForm input[name="email"]    ${email}
    Input Password    css:form#registerForm input[name="password"]    123456
    Select From List By Value    css:form#registerForm select[name="profileType"]    family
    Submit Form    css:form#registerForm
    Wait Until Page Contains    Familiar Teste    ${TIMEOUT}
    RETURN    ${email}

Cadastrar Idoso Com Dados
    [Arguments]    ${nome}    ${idade}=79
    Wait Until Element Is Visible    css:button[data-nav="elder-form"]    ${TIMEOUT}
    Click Element    css:button[data-nav="elder-form"]
    Wait Until Element Is Visible    css:form#elderForm input[name="name"]    ${TIMEOUT}
    Input Text    css:form#elderForm input[name="name"]    ${nome}
    Input Text    css:form#elderForm input[name="age"]    ${idade}
    Input Text    css:form#elderForm textarea[name="conditions"]    Hipertensao controlada
    Input Text    css:form#elderForm textarea[name="risks"]    Risco de queda
    Input Text    css:form#elderForm textarea[name="emergencyContact"]    Ana - 61999999999
    Submit Form    css:form#elderForm
    Wait Until Page Contains    ${nome}    ${TIMEOUT}

Selecionar Primeiro Idoso
    Wait Until Element Is Visible    css:button[data-view-elder]    ${TIMEOUT}
    Click Element    css:button[data-view-elder]

Adicionar Pessoa Na Rede
    [Arguments]    ${nome}=Dr. Teste Rede    ${telefone}=61988887777
    Selecionar Primeiro Idoso
    Wait Until Element Is Visible    css:form#careTeamForm input[name="name"]    ${TIMEOUT}
    Input Text    css:form#careTeamForm input[name="name"]    ${nome}
    Select From List By Index    css:form#careTeamForm select[name="role"]    1
    Input Text    css:form#careTeamForm input[name="phone"]    ${telefone}
    Input Text    css:form#careTeamForm input[name="email"]    medico@sosidoso.app
    Submit Form    css:form#careTeamForm
    Wait Until Page Contains    ${nome}    ${TIMEOUT}

Iniciar Triagem Publica Por Texto
    [Arguments]    ${texto}
    Wait Until Element Is Visible    css:form#homeSearchForm textarea[name="query"]    ${TIMEOUT}
    Input Text    css:form#homeSearchForm textarea[name="query"]    ${texto}
    Submit Form    css:form#homeSearchForm
    Wait Until Page Contains    Triagem    ${TIMEOUT}

Iniciar Triagem Autenticada
    Wait Until Element Is Visible    css:button[data-start-auth-flow]    ${TIMEOUT}
    Clicar Por Css    button[data-start-auth-flow]
    Wait Until Page Contains    acontecendo    ${TIMEOUT}
    Click Element    css:button[data-select-problem="queda"]
    Wait Until Page Contains    Triagem    ${TIMEOUT}

Responder Triagem Com Nao
    FOR    ${i}    IN RANGE    5
        Wait Until Element Is Visible    css:button[data-triage-value="false"]    ${TIMEOUT}
        Clicar Por Css    button[data-triage-value="false"]
    END
    Wait Until Page Contains    O que fazer agora    ${TIMEOUT}

Continuar Ate Finalizacao
    Wait Until Element Is Visible    css:button[data-orientation-next]    ${TIMEOUT}
    Clicar Por Css    button[data-orientation-next]
    Wait Until Element Is Visible    css:button[data-final-help="sim"]    ${TIMEOUT}

Salvar Ocorrencia Autenticada
    Clicar Por Css    button[data-final-help="nao"]
    Wait Until Element Is Visible    css:button[data-save-flow-occurrence]    ${TIMEOUT}
    Clicar Por Css    button[data-save-flow-occurrence]
    Run Keyword And Ignore Error    Alert Should Be Present    action=ACCEPT
    Wait Until Page Contains    salva    ${TIMEOUT}

Pedir Ajuda Medica
    Clicar Por Css    button[data-final-help="nao"]
    Wait Until Element Is Visible    css:button[data-request-medical]    ${TIMEOUT}
    Clicar Por Css    button[data-request-medical]
    Run Keyword And Ignore Error    Alert Should Be Present    action=ACCEPT
    Wait Until Page Contains    Pedido    ${TIMEOUT}
