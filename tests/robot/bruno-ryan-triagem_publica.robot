*** Settings ***
Resource    resources/sos_idoso_keywords.robot
Test Setup    Abrir Sistema
Test Teardown    Fechar Sistema

*** Test Cases ***
CT01 - Deve iniciar triagem publica por relato de queda
    Iniciar Triagem Publica Por Texto    Minha avo caiu no banheiro e sente dor na perna.
    Page Should Contain    Queda
    Page Should Contain    Passo 1

CT02 - Deve exibir orientacao apos responder perguntas da triagem
    Iniciar Triagem Publica Por Texto    Minha avo caiu no banheiro e sente dor na perna.
    Responder Triagem Com Nao
    Page Should Contain    O que fazer agora
    Page Should Contain Element    css:.orientation-actions
