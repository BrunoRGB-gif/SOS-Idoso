*** Settings ***
Resource    resources/sos_idoso_keywords.robot
Test Setup    Abrir Sistema
Test Teardown    Fechar Sistema

*** Test Cases ***
CT01 - Deve abrir historico de ocorrencias pela area da equipe
    Entrar Como Cuidador
    Click Element    css:button[data-nav="history"]
    Wait Until Page Contains    Hist    ${TIMEOUT}
    Page Should Contain    Ocorr

CT02 - Deve abrir detalhe de uma ocorrencia quando houver registro
    Entrar Como Cuidador
    Click Element    css:button[data-nav="history"]
    Wait Until Page Contains    Hist    ${TIMEOUT}
    ${total_ocorrencias}=    Get Element Count    css:button[data-view-occurrence]
    IF    ${total_ocorrencias} > 0
        Click Element    css:button[data-view-occurrence]
        Wait Until Page Contains    Detalhe    ${TIMEOUT}
    ELSE
        Page Should Contain    Nenhuma
    END
