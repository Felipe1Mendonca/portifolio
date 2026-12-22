Felipe Mendonça Cavalcanti — Portfólio

Repositório do portfólio acadêmico e técnico de Felipe Mendonça Cavalcanti (Ciência da Computação — CESAR School), estruturado em múltiplas páginas HTML estáticas com folhas de estilo e scripts separados.

Arquitetura do Projeto

.
├── index.html                                  # Apresentação, interesses interativos e contato
├── projetos.html                               # Projetos práticos e links externos
├── certificados.html                           # Certificações e cursos complementares
├── styles.css                                  # Animações, tokens visuais e enquadramento
├── script.js                                   # Revelação por scroll, filtros e cópia de e-mail
└── Retrato Profissional de Terno e Gravata_2.png



Visão Geral das Páginas

index.html: reúne o bloco Sobre mim com retrato, o seletor de 4 áreas de interesse (Desenvolvimento de jogos, Estrutura de banco de dados, Cybersegurança e Computação em nuvem) e os canais diretos de contato (e-mail com cópia rápida, LinkedIn e GitHub).

projetos.html: apresenta o Monitoramento de Poluição Hídrica — Rio Capibaribe (Arduino + sensores), acessível no repositório RIObeirinhos, e Shift in the Depths (Bitsy), com acesso direto ao jogo no itch.io.

certificados.html: lista CISSA Connect: Riscos e boas práticas de segurança em IA (CISSA / CESAR School) e JavaScript Essentials 1 (Cisco Networking Academy & OpenEDG JS Institute).

Identidade Visual e Interatividade

Paleta: fundo escuro (#000000 / #111111) com acentos em laranja institucional (#FF5A00 e #FF7A29) e tipografia Inter.

Estilos (styles.css): transições de foco/hover, animações de entrada (fadeUp), estados de destaque/redução em cartões e suporte a prefers-reduced-motion.

Comportamento (script.js): uso de IntersectionObserver para revelar seções, alternância de aria-pressed nos interesses, atualização da barra de status e cópia do e-mail via Clipboard API com fallback.

Execução Local e Deploy

Mantenha todos os arquivos .html, .css, .js e a imagem Retrato Profissional de Terno e Gravata_2.png no mesmo diretório.

Sirva a pasta com um servidor HTTP local (ex.: python -m http.server ou extensão Live Server) para evitar restrições de origem em testes de navegador.

Para publicar no GitHub Pages, envie o conteúdo da raiz para a branch configurada e aguarde a conclusão do build.
