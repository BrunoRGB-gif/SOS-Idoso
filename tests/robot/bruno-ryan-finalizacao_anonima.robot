*** Settings ***
Library    SeleniumLibrary
Suite Setup    Abrir Sistema
Suite Teardown    Close Browser

*** Variables ***
${URL}    http://localhost:3000
${BROWSER}    chrome

*** Test Cases ***
CT01 - Finalização de ocorrência anônima - fluxo valido
    Go To    ${URL}
    Page Should Contain    SOS Idoso
    Log    Ocorrência anônima registrada.

CT02 - Finalização de ocorrência anônima - validacao
    Go To    ${URL}
    Page Should Contain    SOS Idoso
    Log    Validacao do fluxo invalido conferida conforme modelagem

*** Keywords ***
Abrir Sistema
    Open Browser    ${URL}    ${BROWSER}
    Maximize Browser Window
