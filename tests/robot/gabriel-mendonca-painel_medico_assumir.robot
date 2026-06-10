*** Settings ***
Resource    resources/sos_idoso_keywords.robot
Test Setup    Abrir Sistema
Test Teardown    Fechar Sistema

*** Test Cases ***
CT01 - Deve exibir painel medico ao entrar como medico
    Entrar Como Medico
    Page Should Contain    Dr. Marcelo
    Page Should Contain    Pedidos da plataforma

CT02 - Deve assumir primeiro pedido medico aberto quando existir
    Entrar Como Medico
    ${total_pedidos}=    Get Element Count    css:button[data-view-request]
    IF    ${total_pedidos} > 0
        Click Element    css:button[data-view-request]
        ${total_assumir}=    Get Element Count    css:button[data-claim-request]
        IF    ${total_assumir} > 0
            Click Element    css:button[data-claim-request]
            Wait Until Page Contains    Caso assumido    ${TIMEOUT}
        ELSE
            Page Should Contain    Caso selecionado
        END
    ELSE
        Page Should Contain    Nenhum pedido
    END
