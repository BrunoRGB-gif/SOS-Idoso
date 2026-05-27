# Guia de commits - Grupo 4

Este guia serve para cada integrante subir a propria parte no repositorio principal e na Wiki sem atrapalhar os commits dos colegas.

Repositorio principal:

```text
https://github.com/BrunoRGB-gif/SOS-Idoso.git
```

Repositorio da Wiki:

```text
https://github.com/BrunoRGB-gif/SOS-Idoso.wiki.git
```

## Regra principal

Cada aluno deve fazer commit apenas dos arquivos da propria entrega.

No zip, as entregas individuais ficam dentro de `pacotes_grupo_4/`. Cada aluno primeiro copia o proprio pacote para os lugares corretos do projeto e depois faz o commit. Isso evita que um aluno fique com arquivos nao rastreados dos outros e tenha problema ao executar `git pull`.

Cada integrante tem agora tres tipos de entrega:

1. Um arquivo de contribuicao real no corpo do sistema, dentro de `contribuicoes/`.
2. Arquivos de teste no Postman e no Robot Framework.
3. Uma pagina propria da Wiki.

Antes de cada pessoa comitar, ela deve atualizar o repositorio com:

```powershell
git pull --rebase origin main
```

Na Wiki, deve atualizar com:

```powershell
git pull --rebase origin master
```

## Ordem recomendada

1. Bruno sobe primeiro o projeto base completo.
2. Diogo sobe os arquivos dele.
3. Arthur sobe os arquivos dele.
4. Bruno sobe a parte individual dele.
5. Eduardo Aragao sobe os arquivos dele.
6. Gabriel sobe os arquivos dele.
7. Eduardo Roriz sobe os arquivos dele.

Essa ordem evita confusao e deixa o historico de commits facil de explicar para o professor.

## Passo 0 - Bruno sobe o projeto base completo

Este passo deve ser feito uma unica vez, antes dos commits individuais.

No repositorio principal:

```powershell
cd C:\Users\Bruno\SOS
git pull --rebase origin main
git add .gitignore app.js index.html grupo4-contribuicoes.js iniciar-localhost.bat logo-sos-idoso.svg package.json README.md server.js styles.css LINKS_FINAIS_GRUPO_4.md GUIA_COMMITS_GRUPO_4.md
git commit -m "Adiciona base completa do projeto SOS Idoso"
git push origin main
```

Na Wiki:

```powershell
cd C:\Users\Bruno\SOS\__wiki__
git pull --rebase origin master
git add Home.md "#-Plano-de-Qualidade.md" "Histórias‐de‐Usuário.md" "Objetivos-Específicos.md" "Regras-de-Negócio-(RdN).md" Requisitos.md
git commit -m "Atualiza base da Wiki do projeto"
git push origin master
```

Se aparecer "nothing to commit", nao tem problema. Significa que essa parte ja estava atualizada.

## Diogo - DE SOUSA SANCAO, DIOGO

Arquivos do repositorio principal:

```text
tests/postman/diogo-sancao.postman_collection.json
tests/robot/diogo-sancao-login_area_equipe.robot
tests/robot/diogo-sancao-cadastro_conta.robot
contribuicoes/diogo-sancao-auth.js
```

Comandos:

```powershell
cd C:\Users\Bruno\SOS
git pull --rebase origin main
Copy-Item -Path pacotes_grupo_4\diogo-sancao\codigo\* -Destination . -Recurse -Force
git add contribuicoes/diogo-sancao-auth.js tests/postman/diogo-sancao.postman_collection.json tests/robot/diogo-sancao-login_area_equipe.robot tests/robot/diogo-sancao-cadastro_conta.robot
git commit -m "Adiciona testes do Diogo Sancao"
git push origin main
```

Wiki:

```text
__wiki__/Diogo-Sancao-Entrega-de-Testes.md
```

Comandos:

```powershell
cd C:\Users\Bruno\SOS\__wiki__
git pull --rebase origin master
Copy-Item -Path ..\pacotes_grupo_4\diogo-sancao\wiki\* -Destination . -Recurse -Force
git add Diogo-Sancao-Entrega-de-Testes.md
git commit -m "Adiciona Wiki de testes do Diogo Sancao"
git push origin master
```

## Arthur - EDUARDO FERREIRA DE SOUZA, ARTHUR

Arquivos do repositorio principal:

```text
tests/postman/arthur-eduardo.postman_collection.json
tests/robot/arthur-eduardo-cadastro_idoso.robot
tests/robot/arthur-eduardo-rede_cuidado.robot
contribuicoes/arthur-eduardo-idoso.js
```

Comandos:

```powershell
cd C:\Users\Bruno\SOS
git pull --rebase origin main
Copy-Item -Path pacotes_grupo_4\arthur-eduardo\codigo\* -Destination . -Recurse -Force
git add contribuicoes/arthur-eduardo-idoso.js tests/postman/arthur-eduardo.postman_collection.json tests/robot/arthur-eduardo-cadastro_idoso.robot tests/robot/arthur-eduardo-rede_cuidado.robot
git commit -m "Adiciona testes do Arthur Eduardo"
git push origin main
```

Wiki:

```text
__wiki__/Arthur-Eduardo-Entrega-de-Testes.md
```

Comandos:

```powershell
cd C:\Users\Bruno\SOS\__wiki__
git pull --rebase origin master
Copy-Item -Path ..\pacotes_grupo_4\arthur-eduardo\wiki\* -Destination . -Recurse -Force
git add Arthur-Eduardo-Entrega-de-Testes.md
git commit -m "Adiciona Wiki de testes do Arthur Eduardo"
git push origin master
```

## Bruno - RYAN GOMES BARBOSA, BRUNO

Arquivos do repositorio principal:

```text
tests/postman/bruno-ryan.postman_collection.json
tests/robot/bruno-ryan-triagem_publica.robot
tests/robot/bruno-ryan-finalizacao_anonima.robot
contribuicoes/bruno-ryan-triagem.js
```

Comandos:

```powershell
cd C:\Users\Bruno\SOS
git pull --rebase origin main
Copy-Item -Path pacotes_grupo_4\bruno-ryan\codigo\* -Destination . -Recurse -Force
git add contribuicoes/bruno-ryan-triagem.js tests/postman/bruno-ryan.postman_collection.json tests/robot/bruno-ryan-triagem_publica.robot tests/robot/bruno-ryan-finalizacao_anonima.robot
git commit -m "Adiciona testes do Bruno Ryan"
git push origin main
```

Wiki:

```text
__wiki__/Bruno-Ryan-Entrega-de-Testes.md
```

Comandos:

```powershell
cd C:\Users\Bruno\SOS\__wiki__
git pull --rebase origin master
Copy-Item -Path ..\pacotes_grupo_4\bruno-ryan\wiki\* -Destination . -Recurse -Force
git add Bruno-Ryan-Entrega-de-Testes.md
git commit -m "Adiciona Wiki de testes do Bruno Ryan"
git push origin master
```

## Eduardo Aragao - MENDES ARAGAO, EDUARDO

Arquivos do repositorio principal:

```text
tests/postman/eduardo-aragao.postman_collection.json
tests/robot/eduardo-aragao-nova_ocorrencia.robot
tests/robot/eduardo-aragao-pedido_medico.robot
contribuicoes/eduardo-aragao-ocorrencia.js
```

Comandos:

```powershell
cd C:\Users\Bruno\SOS
git pull --rebase origin main
Copy-Item -Path pacotes_grupo_4\eduardo-aragao\codigo\* -Destination . -Recurse -Force
git add contribuicoes/eduardo-aragao-ocorrencia.js tests/postman/eduardo-aragao.postman_collection.json tests/robot/eduardo-aragao-nova_ocorrencia.robot tests/robot/eduardo-aragao-pedido_medico.robot
git commit -m "Adiciona testes do Eduardo Aragao"
git push origin main
```

Wiki:

```text
__wiki__/Eduardo-Aragao-Entrega-de-Testes.md
```

Comandos:

```powershell
cd C:\Users\Bruno\SOS\__wiki__
git pull --rebase origin master
Copy-Item -Path ..\pacotes_grupo_4\eduardo-aragao\wiki\* -Destination . -Recurse -Force
git add Eduardo-Aragao-Entrega-de-Testes.md
git commit -m "Adiciona Wiki de testes do Eduardo Aragao"
git push origin master
```

## Gabriel - MENDONCA DA COSTA, GABRIEL

Arquivos do repositorio principal:

```text
tests/postman/gabriel-mendonca.postman_collection.json
tests/robot/gabriel-mendonca-painel_medico_assumir.robot
tests/robot/gabriel-mendonca-resposta_medica.robot
contribuicoes/gabriel-mendonca-medico.js
```

Comandos:

```powershell
cd C:\Users\Bruno\SOS
git pull --rebase origin main
Copy-Item -Path pacotes_grupo_4\gabriel-mendonca\codigo\* -Destination . -Recurse -Force
git add contribuicoes/gabriel-mendonca-medico.js tests/postman/gabriel-mendonca.postman_collection.json tests/robot/gabriel-mendonca-painel_medico_assumir.robot tests/robot/gabriel-mendonca-resposta_medica.robot
git commit -m "Adiciona testes do Gabriel Mendonca"
git push origin main
```

Wiki:

```text
__wiki__/Gabriel-Mendonca-Entrega-de-Testes.md
```

Comandos:

```powershell
cd C:\Users\Bruno\SOS\__wiki__
git pull --rebase origin master
Copy-Item -Path ..\pacotes_grupo_4\gabriel-mendonca\wiki\* -Destination . -Recurse -Force
git add Gabriel-Mendonca-Entrega-de-Testes.md
git commit -m "Adiciona Wiki de testes do Gabriel Mendonca"
git push origin master
```

## Eduardo Roriz - HELER DE OLIVEIRA RORIZ, EDUARDO

Arquivos do repositorio principal:

```text
tests/postman/eduardo-roriz.postman_collection.json
tests/robot/eduardo-roriz-historico_ocorrencias.robot
tests/robot/eduardo-roriz-logout_interface.robot
contribuicoes/eduardo-roriz-sessao.js
```

Comandos:

```powershell
cd C:\Users\Bruno\SOS
git pull --rebase origin main
Copy-Item -Path pacotes_grupo_4\eduardo-roriz\codigo\* -Destination . -Recurse -Force
git add contribuicoes/eduardo-roriz-sessao.js tests/postman/eduardo-roriz.postman_collection.json tests/robot/eduardo-roriz-historico_ocorrencias.robot tests/robot/eduardo-roriz-logout_interface.robot
git commit -m "Adiciona testes do Eduardo Roriz"
git push origin main
```

Wiki:

```text
__wiki__/Eduardo-Roriz-Entrega-de-Testes.md
```

Comandos:

```powershell
cd C:\Users\Bruno\SOS\__wiki__
git pull --rebase origin master
Copy-Item -Path ..\pacotes_grupo_4\eduardo-roriz\wiki\* -Destination . -Recurse -Force
git add Eduardo-Roriz-Entrega-de-Testes.md
git commit -m "Adiciona Wiki de testes do Eduardo Roriz"
git push origin master
```

## Conferencia antes de enviar o formulario

Depois que todos derem push, abrir:

```text
https://github.com/BrunoRGB-gif/SOS-Idoso/commits/main
```

Conferir se aparecem commits dos 6 integrantes.

Depois abrir:

```text
https://github.com/BrunoRGB-gif/SOS-Idoso.wiki.git
```

Ou a aba Wiki do GitHub, e conferir se as 6 paginas aparecem.

Por fim, cada integrante deve copiar seu proprio bloco do arquivo:

```text
LINKS_FINAIS_GRUPO_4.md
```
