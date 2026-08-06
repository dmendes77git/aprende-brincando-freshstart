# Arquitetura Técnica - Aprende Brincando (`AprendeBrincando-v2`) 📐🎨

Este documento especifica a arquitetura técnica, organização de ficheiros, padrões de design e convenções de código adotadas na plataforma educativa **Aprende Brincando!**.

---

## 🏛️ Estrutura de Diretórios do Projeto

```
AprendeBrincando-v2/
│
├── index.html                  # Portal Principal / Hub de Módulos
├── horas.html                  # Módulo: Aprende as Horas (Relógio Analógico/Digital)
├── dias.html                   # Módulo: Dias da Semana & Dias Úteis vs Fim de Semana
├── meses.html                  # Módulo: Meses do Ano (12 Meses & Feriados)
├── estacoes.html               # Módulo: Estações do Ano (Clima & Épocas Festivas)
├── exame.html                  # Módulo: Modo Exame Geral (40 Perguntas Sequenciais)
│
├── components/                 # Componentes HTML Reutilizáveis (Partials)
│   ├── header.html             # Top bar container com marca e slots dinâmicos
│   ├── navigation.html         # Barra de navegação unificada e botão Quadro de Honra
│   ├── footer.html             # Rodapé unificado da aplicação
│   └── profile.html            # Widget de perfil do utilizador (criança ativa)
│
├── css/                        # Arquitetura CSS Modular (14 Ficheiros Domínio)
│   ├── variables.css           # Tokens CSS (:root), cores, tipografia e sombras
│   ├── base.css                # Resets base, tipo de letra e barra de scroll customizada
│   ├── layout.css              # Contentores (.app-container), grelhas e fundo dinâmico
│   ├── navigation.css          # Estilos do cabeçalho, hiperligações e widget de perfil
│   ├── cards.css               # Efeito glassmorphism, cartões de módulo e pontuação
│   ├── buttons.css             # Botões interativos, tabs e efeitos shimmer
│   ├── modals.css              # Modais (Quadro de Honra, Perfis e Medalhas)
│   ├── utilities.css           # Classes utilitárias (.hidden, .flex-center, etc.)
│   ├── portal.css              # Estilos do portal (Hero banner e grelha principal)
│   ├── horas.css               # Relógio analógico, digital e quiz de Horas
│   ├── dias.css                # Ordenação de dias e cartões semanais
│   ├── meses.css               # Grelha dos 12 meses e contagem de dias
│   ├── estacoes.css            # As 4 estações do ano e quizzes de clima
│   └── exame.css               # Wizard de exame, progresso e relatório final
│
├── js/                         # Arquitetura JavaScript Desacoplada (3 Camadas)
│   ├── core/                   # Motores de Dados & Injeção Core
│   │   ├── storage.js          # Gestor de escopos de chave LocalStorage por perfil
│   │   ├── layout.js           # Carregador de componentes HTML (sessionStorage cached)
│   │   ├── audio.js            # Sintetizador Web Audio API e voz em pt-PT
│   │   ├── fireworks.js        # Motor Canvas de partículas de celebração
│   │   ├── achievements.js     # Motor de medalhas e verificação de conquistas
│   │   └── profiles.js         # Gestão de perfis de crianças (window.profiles)
│   │
│   ├── ui/                     # Controladores de Interface & Notificações
│   │   ├── modal.js            # Gestor de janelas modais e sobreposições
│   │   ├── toast.js            # Notificações Toast globais (window.toast)
│   │   ├── navigation.js       # Gestor da navegação e destaque do link ativo
│   │   └── accessibility.js    # Controlo de acessibilidade, focos e tecla Escape
│   │
│   └── modules/                # Controladores de Jogos & Quizzes Pedagógicos
│       ├── horas.js            # Motor interativo do relógio e quiz de Horas
│       ├── dias.js             # Lógica de ordenação dos dias da semana
│       ├── meses.js            # Lógica dos 12 meses e quizzes
│       ├── estacoes.js         # Lógica das 4 estações e clima
│       └── exame.js            # Desafio sequencial de 40 perguntas e relatório
│
├── assets/                     # Recursos Multimédia, Ícones e Imagens
│
├── README.md                   # Documentação Geral e Guia de Execução
└── ARCHITECTURE.md             # Especificação Técnica de Arquitetura (Este ficheiro)
```

---

## ⚙️ Padrões de Design & Princípios de Engenharia

### 1. **Component-Driven Ingestion (0ms Latency)**
- Componentes reutilizáveis em `components/*.html` são carregados dinamicamente via `js/core/layout.js`.
- Utilização de `sessionStorage` em cache para que transições de página carreguem a UI instantaneamente sem latência de rede.

### 2. **Modular CSS Bundle Strategy**
- Toda a estilização está encapsulada por domínios em 14 ficheiros em `css/`.
- O ficheiro master `style.css` consolida o bundle via `@import` preservando retrocompatibilidade total com a tag `<link rel="stylesheet" href="style.css">`.

### 3. **Single Responsibility Principle (SRP)**
- `storage.js`: Apenas resolve chaves de persistência por utilizador.
- `navigation.js`: Apenas controla navegação e links ativos.
- `toast.js`: Apenas gere notificações e avisos emergentes.
- `accessibility.js`: Apenas gere atalhos de teclado e acessibilidade.

---

## ⚡ Acessibilidade (a11y) & Performance

- **ARIA Landmarks**: Elementos semânticos com `role="banner"`, `role="navigation"`, `role="main"`, `role="contentinfo"`, `role="dialog"`, e `aria-live="polite"`.
- **Keyboard Traps & Escape**: Fecho universal de janelas modais ao premir a tecla `Escape`.
- **Deferred Scripting**: Carregamento de scripts com atributo `defer` garantindo parsing imediato do DOM.
