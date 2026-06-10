*** Settings ***
Resource    resources/sos_idoso_keywords.robot
Test Setup    Abrir Sistema
Test Teardown    Fechar Sistema

*** Test Cases ***
CT01 - Deve enviar mensagem medica quando houver pedido selecionado
    Entrar Como Medico
    ${total_pedidos}=    Get Element Count    css:button[data-view-request]
    IF    ${total_pedidos} > 0
        Click Element    css:button[data-view-request]
        Wait Until Element Is Visible    css:form#requestReplyForm textarea[name="message"]    ${TIMEOUT}
        Input Text    css:form#requestReplyForm textarea[name="message"]    Orientacao registrada pelo medico no teste automatizado.
        Click Button    xpath://form[@id="requestReplyForm"]//button[normalize-space()="Enviar mensagem"]
        Wait Until Page Contains    Mensagem enviada    ${TIMEOUT}
    ELSE
        Page Should Contain    Nenhum pedido
    END

CT02 - Deve exigir mensagem antes de enviar resposta medica
    Entrar Como Medico
    ${total_pedidos}=    Get Element Count    css:button[data-view-request]
    IF    ${total_pedidos} > 0
        Click Element    css:button[data-view-request]
        Wait Until Element Is Visible    css:form#requestReplyForm textarea[name="message"]    ${TIMEOUT}
        Click Button    xpath://form[@id="requestReplyForm"]//button[normalize-space()="Enviar mensagem"]
        Element Should Be Focused    css:form#requestReplyForm textarea[name="message"]
    ELSE
        Page Should Contain    Nenhum pedido
    END
