# Aprende Brincando! 🎨 (Suíte Educativa Interativa)

Um portal educativo e interativo projetado para crianças e estudantes aprenderem **Horas**, **Dias da Semana**, **Meses** e **Estações do Ano** em **Português Europeu (`pt-PT`)**.

![Aprende Brincando](https://img.shields.io/badge/Language-Portuguese%20%28pt--PT%29-blue)
![Architecture](https://img.shields.io/badge/Architecture-Modular%20Components-emerald)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 🎨 Módulos Educativos

1. ⏰ **Aprende as Horas!** (`horas.html`)
   - Relógio analógico e digital Canvas interativo com ponteiros arrastáveis, voz `pt-PT`, modo treino, quiz "Adivinha a Hora" e desafio contra o relógio (60s).
2. 📅 **Aprende os Dias da Semana** (`dias.html`)
   - Ordenação dos 7 dias da semana, distinção entre dias úteis e fim de semana, pronúncia e quizzes interativos.
3. 🗓️ **Aprende os Meses do Ano** (`meses.html`)
   - Os 12 meses do ano, calendário de 30/31 dias, feriados e épocas festivas.
4. 🍂 **Aprende as Estações do Ano** (`estacoes.html`)
   - As 4 estações (Primavera 🌸, Verão ☀️, Outono 🍁, Inverno ❄️), clima, características e quizzes visuais.
5. 🎓 **Modo Exame Geral** (`exame.html`)
   - Desafio global sequencial de 40 perguntas (10 de cada módulo) com relatório final pedagógico, estatísticas e revisão guiada.

---

## 🏗️ Arquitetura de Componentes Reutilizáveis

A aplicação utiliza uma arquitetura limpa de injeção dinâmica de componentes via **`web/js/layout.js`**:

* 🧩 **`header.html`** – Estrutura do cabeçalho principal com logótipo e slots dinâmicos.
* 🧭 **`navigation.html`** – Barra de navegação unificada e botão do Quadro de Honra.
* 👤 **`profile.html`** – Widget do perfil ativo e seletor rápido de crianças.
* 🦶 **`footer.html`** – Rodapé unificado da aplicação.

---

## 🎨 Sistema Estilístico Modular (CSS)

A folha de estilos foi desmistificada e dividida em 12 módulos focados em **`web/css/`**:

| Ficheiro CSS | Descrição / Responsabilidade |
| :--- | :--- |
| `css/variables.css` | Variáveis `:root`, cores, tipografia e reset base |
| `css/layout.css` | Contentores principais (`.app-container`), fundo dinâmico e grelhas |
| `css/navigation.css` | Barra de navegação, marca e widget de perfil |
| `css/buttons.css` | Botões principais/secundários, seletores de modo e efeitos *shimmer* |
| `css/cards.css` | Cartões *glassmorphism*, cartões de módulo e marcas de estado |
| `css/modals.css` | Modais (Quadro de Honra, Perfis, Medalhas e notificações *Toast*) |
| `css/portal.css` | Layout da página inicial (*Hero banner* e portal de módulos) |
| `css/horas.css` | Relógios analógico/digital, ponteiros e quiz de Horas |
| `css/dias.css` | Ordenação dos 7 dias e distinção dias úteis / fim de semana |
| `css/meses.css` | Grelha dos 12 meses, contagem de dias (30/31) e festividades |
| `css/estacoes.css` | As 4 estações do ano e quizzes climáticos |
| `css/exame.css` | Exame geral de 40 perguntas, barra de progresso e relatório final |

O ficheiro master **`web/style.css`** atua como o bundle principal importando todos os 12 módulos via `@import`.

---

## 🚀 Como Executar Localmente

Execute o servidor HTTP local na pasta `web`:
```powershell
python -m http.server 8000 --directory web
```
E aceda a **`http://localhost:8000`** no seu navegador!

---

## 🐍 Aplicação Desktop Kivy (Python)
Localizada na raiz (`time_teacher_app.py`):
```powershell
python time_teacher_app.py
```

---

## 📄 Licença
Distribuído sob a licença MIT. Veja `LICENSE` para mais detalhes.
