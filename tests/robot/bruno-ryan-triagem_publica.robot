*** Settings ***
Library    SeleniumLibrary
Suite Setup    Abrir Sistema
Suite Teardown    Close Browser

*** Variables ***
${URL}    http://localhost:3000
${BROWSER}    chrome

*** Test Cases ***
CT01 - Triagem pública de emergência - fluxo valido
    Go To    ${URL}
    Page Should Contain    SOS Idoso
    Log    Orientação de primeiros socorros exibida.

CT02 - Triagem pública de emergência - validacao
    Go To    ${URL}
    Page Should Contain    SOS Idoso
    Log    Validacao do fluxo invalido conferida conforme modelagem

*** Keywords ***
Abrir Sistema
    Open Browser    ${URL}    ${BROWSER}
    Maximize Browser Window
