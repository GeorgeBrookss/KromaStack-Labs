# KromaStack Labs: landing page

Landing page da KromaStack Labs desenvolvida em **React 18 + Vite 5** a partir dos layouts do Figma (desktop 1440px, desktop 2560px, mobile 320px, menu mobile e modal de 4 etapas) e do Style Guide (paleta, tipografia, logotipo, ícones e componentes).

---

## 1. Pré-requisitos

| Ferramenta | Versão | Como conferir |
|---|---|---|
| Node.js | 18 ou superior (recomendado: 20 LTS ou 22 LTS) | `node -v` |
| npm | 9 ou superior (já vem com o Node) | `npm -v` |

Se não tiver o Node instalado, baixe a versão LTS em <https://nodejs.org>.

## 2. Instalação passo a passo

1. **Descompacte** o arquivo `kromastack-labs.zip` em uma pasta de sua preferência.
2. **Abra um terminal** dentro da pasta do projeto:
   ```bash
   cd kromastack-labs
   ```
3. **Instale as dependências:**
   ```bash
   npm install
   ```
4. **Rode o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```
5. **Abra no navegador** o endereço exibido no terminal, normalmente <http://localhost:5173>.

As alterações nos arquivos de `src/` aparecem no navegador na hora (hot reload).

## 3. Scripts disponíveis

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento com hot reload |
| `npm run build` | Gera a versão de produção otimizada na pasta `dist/` |
| `npm run preview` | Serve localmente o conteúdo de `dist/` para conferir o build |

## 4. Publicação (deploy)

O resultado de `npm run build` é um site estático (pasta `dist/`), que pode ser publicado em qualquer hospedagem estática:

- **Vercel / Netlify:** importe o repositório. Comando de build: `npm run build`. Pasta de saída: `dist`.
- **Hospedagem comum (cPanel, S3, etc.):** rode `npm run build` e envie o conteúdo de `dist/` para a raiz do site.

## 5. Estrutura de pastas

```
kromastack-labs/
├── index.html                  # HTML base (metadados, favicon)
├── package.json
├── vite.config.js
├── .env.example                # Variável do endpoint do formulário
├── public/
│   └── favicon.png
└── src/
    ├── main.jsx                # Ponto de entrada: fontes + estilos globais
    ├── App.jsx                 # Monta a página e controla o modal
    ├── assets/                 # Imagens extraídas do layout
    │   ├── brand/              # Logotipo
    │   ├── hero/               # Fotos e cursor da composição do hero
    │   ├── services/           # Ilustrações dos cards de serviço
    │   ├── process/            # Ilustrações dos cards de processo
    │   └── cta/                # Balão de conversa
    ├── components/
    │   ├── layout/             # Header (com menu mobile) e Footer
    │   ├── sections/           # Hero, About, Services, Process, Cases, ContactCta
    │   ├── modal/ProjectModal/ # Modal "Conte sua ideia" + Stepper
    │   └── ui/                 # Button, Icon, Logo, SectionTitle
    ├── data/
    │   └── content.js          # TODO o texto do site (editar aqui)
    ├── hooks/                  # useFocusTrap, useBodyScrollLock
    ├── services/
    │   └── submitProject.js    # Envio do formulário
    └── styles/
        ├── tokens.css          # Design tokens do Style Guide
        └── global.css          # Reset e estilos base
```

Cada componente tem seu próprio arquivo `*.module.css` (CSS Modules), então os estilos não vazam de um componente para outro.

## 6. Design system

Os tokens estão em `src/styles/tokens.css`:

- **Cores:** turquoise `#23E7D3`, royal-blue `#2362E7`, mint-cream `#F7FFFE`, ash-grey `#C1D1CF`, slate-grey `#748B91`, iron-grey `#4C5759`, carbon-black `#171F22`.
- **Fontes:** *Stack Sans Headline* (títulos) e *Stack Sans Text* (textos). Elas são instaladas via npm (`@fontsource-variable/...`) e servidas pelo próprio site, sem depender do Google Fonts.
- **Escala tipográfica:** Headline 32/40, 28/32, 24/32 · Title 22/28, 16/24, 14/20 · Body 16/24, 14/20, 12/16.
- **Componentes do Style Guide:**
  - **Botão contorno:** fica preenchido no hover.
  - **Botão texto:** ganha fundo cinza no hover.
  - **Card de case:** muda de fundo no hover.
  - **Campo de texto:** tem os estados padrão, foco (azul) e preenchido.

## 7. Responsividade

| Faixa | Comportamento |
|---|---|
| ≥ 1440px | Frame de 1440px centralizado, como no layout de 2560px. O bloco azul do hero termina na borda do frame. |
| 1024–1439px | Layout desktop. O container de 1104px vai encolhendo e a composição do hero escala proporcionalmente. |
| 768–1023px | Hero empilhado (visual acima do texto). Serviços em 3 colunas, processo em 3, cases em 2. |
| < 768px | Layout mobile do Figma: menu hambúrguer, tudo em 1 coluna e tipografia reduzida. |

A composição do hero (fotos, caixa de seleção e cursor) é posicionada em unidades proporcionais ao frame do Figma (`cqw`), por isso mantém a mesma composição em qualquer largura.

## 8. Como editar o conteúdo

- **Textos:** edite `src/data/content.js`.
- **Imagens dos cases:** importe a imagem em `content.js` e preencha o campo `image` do case. Com `image: null`, aparece o placeholder cinza do layout.
- **E-mail e LinkedIn do rodapé:** edite `social` em `content.js`.

## 9. Formulário "Conte sua ideia"

O modal tem 4 etapas (Projeto, Ideia, Objetivo e Contato), com validação de campo vazio, navegação por teclado, foco preso dentro do modal, `Esc` para fechar e clique fora para fechar.

Ao clicar em **Enviar projeto**, os dados chegam por **e-mail** no endereço definido em `social.email` (`src/data/content.js`), via [FormSubmit](https://formsubmit.co), que é gratuito e não exige backend. O e-mail chega com o assunto "Novo projeto pelo site KromaStack Labs" e uma tabela com Tipo de projeto, Ideia, Objetivo e Contato.

### Ativação (obrigatória, uma única vez)

1. Publique o site (ou rode `npm run dev`) e envie um projeto de teste pelo formulário.
2. O FormSubmit manda um e-mail de **ativação** para o endereço de destino. Procure também no spam e na aba Promoções.
3. Clique no link de confirmação. A partir daí, todos os envios chegam normalmente.

Enquanto a ativação não for feita, o formulário mostra a mensagem de erro em vez de "Projeto enviado!".

### Usar outro serviço

Copie `.env.example` para `.env` e preencha `VITE_PROJECT_ENDPOINT` com a URL que vai receber os dados em POST JSON (Formspree, Getform, API própria). Em hospedagens como Vercel e Netlify, cadastre também a variável no painel e faça um novo deploy.

## 10. Decisões tomadas onde o layout era ambíguo ou incompleto

| Ponto | Decisão |
|---|---|
| Botão da etapa 4: "Enviar projeto" (desktop) × "Avançar" (mobile) | "Enviar projeto" nos dois, porque é a ação final. |
| Títulos dos cases: nomes reais (desktop) × "Título" (mobile) | Nomes reais em todos os tamanhos. |
| Não existe tela pós-envio no layout | Foi criada uma confirmação mínima no próprio modal, com os mesmos componentes. |
| Placeholders dos campos diziam literalmente "Placeholder" | Substituídos por dicas reais de preenchimento (editáveis em `content.js`). |
| Não existe estado de erro no layout | Mensagem curta abaixo do campo, usando a borda de foco do Style Guide. |
| Overlay do modal 100% preto no layout | Preto a 85%, para manter o contexto da página atrás. |
| Erros de texto do layout ("Portólio", "agência especializado") | **Mantidos como no layout.** Há comentários em `content.js` indicando a correção sugerida. |
| Tablet (768–1023px) sem layout | Interpolação entre desktop e mobile (ver seção 7). |

## 11. Assets em alta resolução

As fotos e ilustrações foram recortadas dos PNGs exportados do Figma em 1x, então podem parecer levemente suaves em telas retina. Para máxima nitidez, exporte do Figma em **2x (PNG/WebP)** ou **SVG** e substitua os arquivos em `src/assets/`, mantendo os mesmos nomes. Não é preciso mudar código.
