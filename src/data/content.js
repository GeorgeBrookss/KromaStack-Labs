/**
 * Todo o conteúdo textual do site fica aqui, para edição sem mexer nos componentes.
 * Textos reproduzidos exatamente como no layout do Figma.
 */
import svcLanding from '../assets/services/svc-landing.png';
import svcWebsites from '../assets/services/svc-websites.png';
import svcProdutos from '../assets/services/svc-produtos.png';
import procDescoberta from '../assets/process/proc-descoberta.png';
import procUx from '../assets/process/proc-ux.png';
import procUi from '../assets/process/proc-ui.png';
import procAlinhamento from '../assets/process/proc-alinhamento.png';
import procDev from '../assets/process/proc-dev.png';
import caseBurgerama from '../assets/cases/case-burgerama.png';
import caseButeco from '../assets/cases/case-boteco.png';
import caseLygia from '../assets/cases/case-lygia.png';
import caseGeorge from '../assets/cases/case-george.png';


export const navLinks = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Processo', href: '#processo' },
  { label: 'Cases', href: '#cases' },
];

export const contactLink = { label: 'Contato', href: '#contato' };

export const hero = {
  description:
    'Da pesquisa à implementação, desenvolvemos experiências digitais que unem usabilidade, performance e escalabilidade para impulsionar produtos e negócios.',
  cta: 'Iniciar um projeto',
};

export const about = {
  title: 'A KromaStack Labs',
  paragraphs: [
    'A KromaStack Labs é uma agência especializada em UX/UI Design e Front-end Development. Combinamos estratégia, pesquisa, design de interfaces e desenvolvimento para criar experiências digitais únicas.',
    'Desenvolvemos desde SaaS com foco em performance e resultado, até landing pages com foco em refatoração e conversão. Acreditamos que um bom produto precisa resolver problemas reais, oferecer uma experiência consistente e gerar resultados para o negócio.',
  ],
};

export const services = {
  title: 'Serviços',
  items: [
    { icon: svcLanding, title: 'Landing Pages', description: 'Páginas estratégicas para apresentar produtos e converter visitantes' },
    { icon: svcWebsites, title: 'Websites', description: 'Sites institucionais modernos e personalizados' },
    { icon: svcProdutos, title: 'Produtos Digitais', description: 'SaaS, dashboards e plataformas web' },
  ],
};

export const process = {
  title: 'Processo',
  steps: [
    { icon: procDescoberta, title: '01. Descoberta', intro: 'Entendemos:', items: ['negócio', 'usuários', 'objetivos'] },
    { icon: procUx, title: '02. UX Design', intro: 'Criamos:', items: ['arquitetura', 'fluxos', 'wireframes'] },
    { icon: procUi, title: '03. UI Design', intro: 'Criamos:', items: ['interface', 'protótipo', 'componentes'] },
    { icon: procAlinhamento, title: '04. Alinhamento', intro: 'Revisamos com você:', items: ['fluxos', 'protótipo de alta fidelidade'] },
    { icon: procDev, title: '05. Desenvolvimento', intro: 'Transformamos em:', items: ['código', 'implementação', 'produto funcionando'] },
  ],
};

export const cases = {
  title: 'Cases',
  items: [
    { title: 'Burgerama', description: 'Desenvolvimento e renovação completa da identidade visual do site oficial, com modernização da interface e aprimoramento da experiência do usuário. O projeto contemplou melhorias no front-end, implementação de novas funcionalidades, otimização da navegação e atualização dos elementos visuais, garantindo uma presença digital mais moderna, atrativa e alinhada à identidade da marca.', price: 'R$ 2000 - 2500', image: caseBurgerama },
    { title: 'Buteco da Skina', description: 'Atuação na manutenção e evolução de um site institucional desenvolvido com React e Vite para um restaurante, com gerenciamento de reservas por meio de formulários integrados ao EmailJS. O projeto envolveu correções e melhorias no front-end, suporte técnico aos usuários, treinamento da equipe para utilização do CMS Headless Contentful e manutenção contínua da aplicação em produção, garantindo estabilidade, eficiência e uma boa experiência de navegação.', price: 'R$ 1000 - 1260', image: caseButeco },
    { title: 'Portólio | Lygia Magalhães', description: 'Desenvolvimento completo de um portfólio profissional, desde a concepção visual até a implementação e publicação da aplicação. O projeto contemplou a criação de uma interface personalizada, organização e apresentação de projetos, configuração de domínio próprio com hospedagem paga e aplicação de técnicas de SEO para otimização nos mecanismos de busca, fortalecendo a presença digital e a visibilidade profissional da marca.', price: 'R$ 300 - 520', image: caseLygia },
  ],
};

export const contactCta = {
  title: 'Vamos criar algo juntos?',
  description:
    'Tem uma ideia, produto ou negócio que precisa de uma experiência digital melhor? Conte um pouco sobre o seu projeto e entraremos em contato para entender como podemos ajudar.',
  cta: 'Conte sua ideia',
};

export const social = {
  email: 'mailto:contatokromastack@gmail.com',
  linkedin: 'https://www.linkedin.com/company/kromastack-labs',
};

export const footer = {
  copyright: '© 2026, KromaStack Labs',
};

export const projectForm = {
  title: 'Conte sua ideia',
  steps: [
    { id: 'projeto', label: 'Projeto', question: 'Qual tipo de projeto você precisa?', placeholder: 'Ex.: landing page, site institucional, SaaS, dashboard…' },
    { id: 'ideia', label: 'Ideia', question: 'Conte sobre sua ideia', placeholder: 'O que você quer construir e para quem?' },
    { id: 'objetivo', label: 'Objetivo', question: 'Qual seu objetivo?', placeholder: 'Ex.: aumentar conversões, lançar um MVP, modernizar o site…' },
    { id: 'contato', label: 'Contato', question: 'Como podemos entrar em contato?', placeholder: 'Seu nome, e-mail e/ou WhatsApp' },
  ],
  back: 'Voltar',
  next: 'Avançar',
  submit: 'Enviar projeto',
  sending: 'Enviando…',
  required: 'Preencha este campo para continuar.',
  success: {
    title: 'Projeto enviado!',
    text: 'Recebemos sua ideia. Em breve entraremos em contato para conversar sobre o projeto.',
    close: 'Fechar',
  },
  error: 'Não foi possível enviar agora. Verifique sua conexão e tente novamente.',
};
