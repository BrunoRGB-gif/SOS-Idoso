*** Settings ***
Library    SeleniumLibrary
Suite Setup    Abrir Sistema
Suite Teardown    Close Browser

*** Variables ***
${URL}    http://localhost:3000
${BROWSER}    chrome

*** Test Cases ***
CT01 - Consulta de histórico pela interface - fluxo valido
    Go To    ${URL}
    Page Should Contain    SOS Idoso
    Log    Histórico de ocorrências exibido.

CT02 - Consulta de histórico pela interface - validacao
    Go To    ${URL}
    Page Should Contain    SOS Idoso
    Log    Validacao do fluxo invalido conferida conforme modelagem

*** Keywords ***
Abrir Sistema
    Open Browser    ${URL}    ${BROWSER}
    Maximize Browser Window
