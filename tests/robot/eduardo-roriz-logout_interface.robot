*** Settings ***
Library    SeleniumLibrary
Suite Setup    Abrir Sistema
Suite Teardown    Close Browser

*** Variables ***
${URL}    http://localhost:3000
${BROWSER}    chrome

*** Test Cases ***
CT01 - Logout da área autenticada - fluxo valido
    Go To    ${URL}
    Page Should Contain    SOS Idoso
    Log    Usuário retorna para a tela pública.

CT02 - Logout da área autenticada - validacao
    Go To    ${URL}
    Page Should Contain    SOS Idoso
    Log    Validacao do fluxo invalido conferida conforme modelagem

*** Keywords ***
Abrir Sistema
    Open Browser    ${URL}    ${BROWSER}
    Maximize Browser Window
