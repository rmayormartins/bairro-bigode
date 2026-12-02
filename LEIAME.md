# Bairro dos Bigodes

Jogo em pixel art para crianças de 8 a 11 anos, em duas fases:

- **Fase 1: Passeio pelo bairro.** Questionário "Como eu uso as tecnologias digitais" (8 blocos, 8 lugares, 8 minijogos).
- **Fase 2: Vila Digital.** "Escala de Competência Emocional Digital para Crianças" (3 situações com 3 perguntas cada, 3 minijogos, revisão com estrelas e perfil final).

## Publicar no GitHub Pages

1. Crie um repositório e envie o arquivo `index.html` para a raiz.
2. Em Settings > Pages, escolha a branch `main` e a pasta `/ (root)`.
3. O jogo fica em `https://SEU-USUARIO.github.io/SEU-REPOSITORIO/`.

Links úteis para mandar à turma:

- `.../?fase=1` abre direto a Fase 1.
- `.../?fase=2` abre direto a Fase 2.
- Sem parâmetro, a tela inicial mostra as duas fases.

## Antes de usar com as crianças

Abra o `index.html` em um editor de texto e ajuste o bloco `CONFIG`, logo no início do código:

- `pinPainel`: troque o PIN da área do pesquisador (padrão `2468`).
- `assentimento` e `assentimento2`: textos de assentimento das duas fases (use a redação aprovada pelo CEP).
- `fases`: `[1, 2]` mostra as duas; `[2]` só a Fase 2.
- `encadearFases`: ao fim da Fase 1, oferece seguir direto para a Fase 2 com o mesmo gatinho.
- `feedback`: quando o Bit mostra as estrelas e a mensagem de cada resposta da Fase 2.
  - `'final'` (padrão): só depois que a criança respondeu as 9 perguntas, numa revisão por situação. Assim o feedback não influencia as respostas seguintes.
  - `'imediato'`: logo depois de cada resposta, como no rascunho da escala. Nesse modo a criança não pode voltar e trocar uma resposta já comentada.
  - `'nenhum'`: sem estrelas nem mensagens.
- `endpoint`: URL do Google Apps Script para mandar as respostas para a planilha (veja abaixo).

A chave de pontuação e as mensagens de feedback da Fase 2 ficam em `FASE2`, no mesmo arquivo (campos `pontos` e `fb` de cada pergunta).

### Ajustes em relação ao documento da escala (v12)

- Pergunta 5: a chave estava invertida. Agora "Respirar fundo ou fazer outra coisa" vale 2 e "Fingir que não aconteceu" vale 1.
- Pergunta 7: "Envergonhado" passou a valer 1 e "Cansado" passou a valer 0.
- Situação 2: o texto agora apresenta a amiga citada na pergunta 6 ("Você descobre que foi retirado(a) do grupo da sua amiga. Você pergunta o que aconteceu, mas ninguém responde.").
- Opções de emoção: todas usam carinhas de gato na mesma cor (no documento, só algumas tinham emoji).
- Pergunta 9: "Postar comentário positivos" corrigido para "Postar comentários positivos".
- O feedback passou a aparecer no final da fase (veja `feedback` acima).

## Onde ficam as respostas

- Cada resposta fica guardada no navegador do aparelho em que a criança jogou.
- Para baixar: abra o endereço com `?painel` no final (ou toque em "área do pesquisador" na tela inicial), digite o PIN e baixe o CSV de cada fase (abre direto no Excel).
- Baixe os CSVs de cada aparelho antes de limpar o navegador.

## Google Sheets (respostas de todos os aparelhos numa planilha só)

A planilha "Bairro dos Bigodes: Respostas" já tem as abas `fase1_questionario`, `fase2_escala` e `dicionario` (o que significa cada coluna). Para ligar o jogo a ela:

1. Abra a planilha e vá em **Extensões > Apps Script**.
2. Apague o código que aparece, cole todo o conteúdo de `apps-script.gs` e clique em **Salvar**.
3. Clique em **Implantar > Nova implantação**. Em "Selecionar tipo" (engrenagem), escolha **App da Web**.
   - Executar como: **Eu**
   - Quem pode acessar: **Qualquer pessoa**
4. Clique em **Implantar** e depois em **Autorizar acesso**. O Google avisa que o app não foi verificado (é o seu próprio script): clique em **Avançado**, depois em **Acessar (não seguro)** e em **Permitir**.
5. Copie a **URL do app da Web** (termina em `/exec`). Para conferir, abra essa URL no navegador: deve aparecer "Bairro dos Bigodes: planilha conectada".
6. No `index.html`, procure `endpoint: ''` e cole a URL entre as aspas: `endpoint: 'https://script.google.com/macros/s/.../exec'`.
7. Suba o `index.html` atualizado no GitHub.
8. Teste: abra o jogo com `?teste&fase=2&situacao=3`, responda as 3 perguntas e vá até o fim. Em poucos segundos aparece uma linha na aba `fase2_escala` com `teste` = 1. Depois apague essa linha.

Se um dia você mudar o código do Apps Script, faça **Implantar > Gerenciar implantações > editar (lápis) > Versão: Nova versão > Implantar**. Assim a URL continua a mesma.

Cada resposta completa vai para a aba da sua fase. Registros repetidos (mesmo `id`) são ignorados. O jogo também guarda uma cópia no aparelho: se a internet cair, use **Reenviar tudo** na área do pesquisador.

Para baixar um CSV da planilha: abra a aba e use **Arquivo > Fazer download > Valores separados por vírgula (.csv)**.

## Códigos no CSV

Comum às duas fases (a aba `dicionario` da planilha descreve cada coluna):

- `data` e `hora`: quando a criança terminou (dd/mm/aaaa e hh:mm), como no jogo Trilha Emocional.

- `participante` liga as duas fases da mesma criança quando ela joga em sequência no mesmo aparelho. Se jogar em dias diferentes, use `nome` e `ano_escolar`.
- `completo` = 1 quando chegou ao fim. Sessões interrompidas ficam com 0 e só são guardadas no aparelho.
- `PULOU` = a criança tocou em "Prefiro pular". `teste` = 1 quando o jogo foi aberto com `?teste`.

Fase 1:

- Colunas `q1` a `q37` com a numeração do questionário original (não existe `q5`).
- Múltipla escolha vira uma coluna por opção: 1 = marcou, 0 = não marcou.
- `NA` = não se aplica (q11 e q12 quando a criança marca só "Não usamos na escola").

Fase 2:

- `idade`: perguntada na ficha da Fase 2 (vem da Fase 1 quando a criança joga em sequência).
- `e1` a `e9`: letra escolhida (A, B, C ou D), como `Q1` a `Q9` no jogo Trilha Emocional. `e1_pts` a `e9_pts`: pontos (2, 1 ou 0), como `Q1 Ponto`.
- `pts_consciencia` (situação 1), `pts_regulacao` (situação 2), `pts_empatia` (situação 3), cada um de 0 a 6, `pts_total` (0 a 18, como `Score Total`) e `percentual` (`pts_total` sobre 18).
- `respondidas`: quantas das 9 perguntas foram respondidas.
- `modo_feedback`: `final`, `imediato` ou `nenhum`, conforme o modo usado naquela aplicação.
- Como os pontos ficam separados da letra, dá para recalcular tudo no Excel se a chave mudar.

## Testar

- `?teste` marca as respostas como teste.
- `?teste&bloco=5` começa direto no bloco 5 da Fase 1.
- `?teste&fase=2&situacao=3` começa direto na situação 3 da Fase 2.
