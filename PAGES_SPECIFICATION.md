# Especificação e Manual de Páginas - Aprende Brincando! 🎓🎨

Este documento fornece a especificação detalhada de todas as páginas da plataforma educativa **Aprende Brincando!**, cobrindo o conteúdo pedagógico, opções de jogo, mecânicas de interação, descrição de botões e estado de acessibilidade.

---

## 📋 Índice de Páginas

1. [Página Inicial - Hub Portal (`index.html`)](#1-página-inicial---hub-portal-indexhtml)
2. [Módulo: Aprende as Horas (`horas.html`)](#2-módulo-aprende-as-horas-horashtml)
3. [Módulo: Dias da Semana (`dias.html`)](#3-módulo-dias-da-semana-diashtml)
4. [Módulo: Os Meses do Ano (`meses.html`)](#4-módulo-os-meses-do-ano-meseshtml)
5. [Módulo: Estações do Ano (`estacoes.html`)](#5-módulo-estações-do-ano-estacoeshtml)
6. [Módulo: Modo Exame Geral (`exame.html`)](#6-módulo-modo-exame-geral-examehtml)
7. [Componentes Globais & Janelas Modais](#7-componentes-globais--janelas-modais)

---

## 1. Página Inicial - Hub Portal (`index.html`)

### 🎯 Objetivo & Conceito Pedagógico
O Portal Educativo serve como o centro de comando e hub de navegação para a criança. Apresenta o progresso acumulado, atalhos visuais para os 5 módulos educativos e badges de progresso dinâmicos.

### 🖼️ Estrutura Visual & Layout
- **Barra Superior (`.portal-top-bar`):** Botão de perfil ativo no canto superior esquerdo (`🐻 Aprendiz ⚙️`), logótipo centrado (`🎨 Aprende Brincando!`) e barra de 7 ícones com navegação rápida.
- **Hero Banner (`.portal-hero`):** Cartão de boas-vindas personalizado com o nome da criança ativa, ícone comemorativo e contadores rápidos de estrelas e pontuação total.
- **Grelha de Módulos (`.portal-grid`):** 5 cartões interativos em efeito *glassmorphism*:
  1. ⏰ *Aprende as Horas!*
  2. 📅 *Dias da Semana!*
  3. 🗓️ *Os Meses do Ano!*
  4. 🍂 *Estações do Ano!*
  5. 📝 *Modo Exame Geral!*

### ⚙️ Opções & Mecânicas
- **Alternância de Perfis de Criança:** Clique no botão de perfil no topo para abrir o seletor e criar ou selecionar perfis de utilizador isolados.
- **Badges de Estado Dinâmicos:**
  - `🔴 Por Iniciar`: Módulo com pontuação igual a 0.
  - `🟡 Em Curso`: Módulo em progresso.
  - `🟢 Completa`: Módulo com pontuação igual ou superior ao objetivo pedagógico.

### 🔘 Descrição de Botões & Ações
| Botão / Elemento | Localização | Ação / Mecânica |
| :--- | :--- | :--- |
| `🐻 Aprendiz ⚙️` | Topo Esquerdo | Abre o modal de gestão de perfis de crianças e troca de utilizador. |
| `🎨 Aprende Brincando!` | Topo Centro | Regressa à página inicial (`index.html`). |
| `🥇 Quadro de Honra` | Barra Navegação | Abre a tabela classificativa com o ranking dos melhores alunos. |
| `🚀 Jogar Agora!` | Cartões de Módulo | Redireciona a criança diretamente para a página do módulo selecionado. |

---

## 2. Módulo: Aprende as Horas (`horas.html`)

### 🎯 Objetivo & Conceito Pedagógico
Ensinar a leitura analógica e digital de horas em Português Europeu, abordando a diferença entre os ponteiros (Hora Vermelho / Minuto Azul), horários AM (1h a 12h) e PM (13h a 24h).

### 🖼️ Estrutura Visual & Layout
- **Painel Esquerdo (Relógio Interativo):**
  - **Relógio Analógico HTML5 Canvas:** Mostrador com ponteiro vermelho (curto) e azul (longo), números de 1 a 12 (AM) e 13 a 24 (PM em modo tarde).
  - **Crachá de Período:** `☀️ Manhã / AM (01:00 - 12:00)` ou `🌙 Tarde / PM (13:00 - 24:00)`.
  - **Mostrador Digital LED:** Caixa escura com indicação numérica `03:00` e botão de pronúncia em áudio.
- **Painel Direito (Painel de Controlo & Desafios):**
  - **Caixa de Instruções (`📖 Como ler as Horas?`):** Guia pedagógico explicativo das cores dos ponteiros.
  - **Caixa de Desafio Atual (`🎯 Desafio Atual`):** Instruções para ajustar os ponteiros para a hora pedida (ex: `18:15 (6:15 da tarde)`).

### ⚙️ Opções & Modos de Jogo
1. **🎯 Treino Interativo:** Arraste livre dos ponteiros no relógio com atualização em tempo real do relógio digital e conversão de voz em Português Europeu.
2. **❓ Adivinha a Hora:** Quiz de escolha múltipla onde é apresentado um relógio analógico e a criança escolhe a opção correta.
3. **⚡ Desafio 60s:** Contagem decrescente com temporizador de 60 segundos para acertar o máximo de horas possíveis.

### 🔘 Descrição de Botões & Ações
| Botão / Elemento | Localização | Ação / Mecânica |
| :--- | :--- | :--- |
| `Mudar para PM 🌙` | Topo do Relógio | Alterna entre o modo Manhã/AM e Tarde/PM, atualizando os números do relógio. |
| `🔊 Pronunciar` | Painel Digital | Ativa a sintetização de voz Web Audio em pt-PT para ler a hora atual em voz alta. |
| `✨ Verificar Resposta!` | Painel Desafio | Compara a posição atual dos ponteiros com a hora exigida no desafio e atribui 10 pontos. |
| `🎯 Treino Interativo` | Barra de Modos | Ativa o modo de exploração livre do relógio. |
| `❓ Adivinha a Hora` | Barra de Modos | Inicia o quiz de escolha múltipla de horas. |
| `⚡ Desafio 60s` | Barra de Modos | Arranca com o cronómetro de 60 segundos. |

---

## 3. Módulo: Dias da Semana (`dias.html`)

### 🎯 Objetivo & Conceito Pedagógico
Ensinar os 7 dias da semana, a distinção entre dias úteis (Segunda a Sexta) e fim de semana (Sábado e Domingo), e a sequência temporal lógica (ontem, hoje e amanhã).

### 🖼️ Estrutura Visual & Layout
- **Lista Visual dos 7 Dias (`#daysList`):** Cartões coloridos ordenados de Segunda-feira a Domingo, com ícones representativos (ex: 💼 Segunda, 🎨 Sexta, 🍦 Domingo).
- **Painel de Quiz & Desafios:** Caixa de perguntas com botões interativos de resposta e faixa de feedback pedagógico com explicações passo-a-passo.

### ⚙️ Mecânicas & Exercícios
- **Leitura em Voz Alta:** Clique em qualquer cartão de dia para ouvir o seu nome pronunciado em voz alta em Português Europeu.
- **Quiz Adaptativo:** Perguntas sequenciais sobre a ordem dos dias (ex: *"Qual é o 1º dia útil?"*, *"Que dia vem a seguir a Sexta-feira?"*).
- **Explicações Pedagógicas:** Em caso de erro, o sistema exibe uma explicação estruturada de 3 passos para ensinar o conceito.

### 🔘 Descrição de Botões & Ações
| Botão / Elemento | Localização | Ação / Mecânica |
| :--- | :--- | :--- |
| Cartões de Dia (`.day-card`) | Lista dos Dias | Reproduz a pronúncia em áudio do dia selecionado. |
| Opções do Quiz (`.quiz-option-btn`) | Painel de Quiz | Seleciona a opção de resposta ao desafio. |
| `🔍 Verificar Resposta` | Base do Quiz | Valida a resposta selecionada. |
| `Próxima Pergunta ➔` | Banner Feedback | Avança para a pergunta seguinte do quiz. |

---

## 4. Módulo: Os Meses do Ano (`meses.html`)

### 🎯 Objetivo & Conceito Pedagógico
Apresentar os 12 meses do ano (Janeiro a Dezembro), o número de dias de cada mês (30, 31 ou 28/29 em Fevereiro) e as festividades associadas a cada época do ano.

### 🖼️ Estrutura Visual & Layout
- **Grelha dos 12 Meses (`.months-grid`):** 12 cartões organizados com o número do mês, ícone representativo (ex: 🎆 Janeiro, 🎄 Dezembro) e o número exato de dias.
- **Painel de Desafios dos Meses:** Perguntas de escolha múltipla focadas na contagem de dias e meses festivos.

### 🔘 Descrição de Botões & Ações
| Botão / Elemento | Localização | Ação / Mecânica |
| :--- | :--- | :--- |
| Cartões de Mês (`.month-card`) | Grelha de Meses | Reproduz áudio do nome do mês e destaca detalhes de dias e festividades. |
| `🔍 Verificar Resposta` | Painel de Quiz | Valida a opção de resposta escolhida no quiz dos meses. |

---

## 5. Módulo: Estações do Ano (`estacoes.html`)

### 🎯 Objetivo & Conceito Pedagógico
Ensinar as 4 estações do ano em Portugal (Primavera 🌸, Verão ☀️, Outono 🍂, Inverno ❄️), as suas características climatéricas e a associação de meses a cada estação.

### 🖼️ Estrutura Visual & Layout
- **Grelha das 4 Estações (`.seasons-grid`):** 4 cartões com ilustrações temáticas, clima característico (ex: *"Quente e Sol"* no Verão) e intervalo de meses.
- **Quiz de Clima & Festas:** Desafios sobre roupas adequadas a cada estação e fenómenos naturais.

### 🔘 Descrição de Botões & Ações
| Botão / Elemento | Localização | Ação / Mecânica |
| :--- | :--- | :--- |
| Cartões de Estação (`.season-card`) | Grelha de Estações | Ativa o som característico e pronuncia o nome da estação. |
| `🔍 Verificar Resposta` | Painel de Quiz | Valida a opção do quiz sobre o clima e estações. |

---

## 6. Módulo: Modo Exame Geral (`exame.html`)

### 🎯 Objetivo & Conceito Pedagógico
Avaliação global pedagógica abrangendo 40 perguntas sequenciais que combinam Horas, Dias, Meses e Estações. Atribui uma nota percentual final e gera um relatório detalhado.

### 🖼️ Estrutura Visual & Layout
- **Barra de Progresso do Exame (`.exame-progress-bar`):** Indicador percentual de 0% a 100% e contador `Pergunta X de 40`.
- **Cartão da Pergunta (`.question-card`):** Pergunta em destaque com botões de opção.
- **Relatório Final (`.final-report-card`):** Apresentado após a 40ª pergunta com a nota percentual (ex: `95%`), número de acertos/erros, tempo total e crachá de classificação (*Excelente*, *Muito Bom*, *A Praticar*).

### 🔘 Descrição de Botões & Ações
| Botão / Elemento | Localização | Ação / Mecânica |
| :--- | :--- | :--- |
| `Seguinte ➔` | Cartão de Pergunta | Avança para a pergunta seguinte do exame. |
| `🔄 Refazer Exame` | Relatório Final | Reinicia a prova de 40 perguntas. |
| `🏠 Voltar ao Hub` | Relatório Final | Regressa à página inicial (`index.html`). |

---

## 7. Componentes Globais & Janelas Modais

### 🥇 Janela Modal: Quadro de Honra (`#leaderboardModal`)
- **Descrição:** Tabela classificativa que ordena todas as crianças registadas pela sua pontuação acumulada total e desempenho no Modo Exame.
- **Botão de Acesso:** `🥇 Quadro de Honra` na barra de navegação.

### 🐻 Janela Modal: Gestão de Perfis de Crianças (`#profilesModal`)
- **Descrição:** Permite criar novos perfis de criança com avatares de animais (🦁 Leão, 🐼 Panda, 🦊 Raposa, 🐰 Coelho), alternar o utilizador ativo ou apagar perfis.
- **Botão de Acesso:** `🐻 Aprendiz ⚙️` no canto superior esquerdo da barra principal.

### 🏆 Notificação Toast de Conquistas (`#achievementToast`)
- **Descrição:** Banner emergente que desliza do canto superior direito com efeito sonoro de festa sempre que a criança desbloqueia uma nova medalha pedagógica.
