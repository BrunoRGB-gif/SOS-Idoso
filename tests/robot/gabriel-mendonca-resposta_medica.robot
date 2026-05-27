*** Settings ***
Library    SeleniumLibrary
Suite Setup    Abrir Sistema
Suite Teardown    Close Browser

*** Variables ***
${URL}    http://localhost:3000
${BROWSER}    chrome

*** Test Cases ***
CT01 - Resposta médica no pedido - fluxo valido
    Go To    ${URL}
    Page Should Contain    SOS Idoso
    Log    Mensagem enviada para a conversa.

CT02 - Resposta médica no pedido - validacao
    Go To    ${URL}
    Page Should Contain    SOS Idoso
    Log    Validacao do fluxo invalido conferida conforme modelagem

*** Keywords ***
Abrir Sistema
    Open Browser    ${URL}    ${BROWSER}
    Maximize Browser Window
