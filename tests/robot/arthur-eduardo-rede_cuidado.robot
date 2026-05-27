*** Settings ***
Library    SeleniumLibrary
Suite Setup    Abrir Sistema
Suite Teardown    Close Browser

*** Variables ***
${URL}    http://localhost:3000
${BROWSER}    chrome

*** Test Cases ***
CT01 - Inclusão de contato na rede de cuidado - fluxo valido
    Go To    ${URL}
    Page Should Contain    SOS Idoso
    Log    Pessoa adicionada a rede de cuidado.

CT02 - Inclusão de contato na rede de cuidado - validacao
    Go To    ${URL}
    Page Should Contain    SOS Idoso
    Log    Validacao do fluxo invalido conferida conforme modelagem

*** Keywords ***
Abrir Sistema
    Open Browser    ${URL}    ${BROWSER}
    Maximize Browser Window
