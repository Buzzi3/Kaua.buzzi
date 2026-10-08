# KauãOS — Portfólio Interativo

Portfólio pessoal apresentado como uma área de trabalho de sistema operacional. Cada aplicação abre em sua própria janela dentro do desktop; o Kauã Lab guarda ideias no navegador.

## Tecnologias

- HTML5, CSS3 e JavaScript sem frameworks.
- PHP para validar e encaminhar o formulário de contato.
- MySQL não é necessário para as funcionalidades atuais.

## Estrutura

```text
.
├── index.html
├── css/style.css
├── js/script.js
├── php/contato.php
├── README.md
└── .gitignore
```

O conteúdo das aplicações fica em templates separados no `index.html`; o JavaScript instancia cada um em uma janela independente.

## Como abrir

Para explorar o desktop, abra `index.html` em um navegador moderno. O relógio, janelas e Kauã Lab funcionam sem servidor. As ideias do laboratório ficam guardadas no armazenamento local do navegador.

## Formulário PHP com XAMPP

1. Coloque a pasta do projeto dentro de `htdocs` (por exemplo, `C:\xampp\htdocs\Kaua.buzzi`).
2. Inicie Apache pelo painel do XAMPP e acesse `http://localhost/Kaua.buzzi/`.
3. O destinatário padrão é `buzzikaua@gmail.com`. Se necessário, configure a variável de ambiente `PORTFOLIO_CONTACT_EMAIL` para usar outro endereço.
4. Configure o PHP/servidor local para envio de e-mail (por exemplo, SMTP no `php.ini` ou uma ferramenta local de captura de e-mail). Reinicie o Apache após alterar a configuração.
5. Faça um envio de teste. Sem destinatário e transporte de e-mail configurados, o endpoint responde com erro claro em vez de declarar envio bem-sucedido.

O endpoint aceita POST com `nome`, `email` e `mensagem`, valida os campos e devolve JSON. O PHP precisa ter envio de e-mail configurado para entregar as mensagens. Nenhuma senha ou credencial deve ser salva no repositório. Para um projeto público, acrescente proteção contra spam e configure SMTP autenticado no servidor.

## Como personalizar

- Altere textos e os templates de conteúdo em `index.html`.
- Personalize cores, espaçamentos e responsividade em `css/style.css`.
- A lógica de janelas, terminal, formulário e laboratório está organizada em `js/script.js`.
- Atualize links e endereço de contato no template da aplicação Contato antes de publicar.

## Git e GitHub

Crie um repositório vazio no GitHub e, no terminal, dentro da pasta do projeto, execute:

```bash
git init
git add .
git commit -m "feat: cria portfólio interativo"
git branch -M main
git remote add origin URL_DO_REPOSITORIO
git push -u origin main
```

Substitua `URL_DO_REPOSITORIO` pela URL do repositório criado. O `.gitignore` evita incluir dependências, arquivos temporários e configurações locais.
