// Navegação mobile + overlay + acessibilidade
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('mainNav') || document.querySelector('.nav');
const navOverlay = document.getElementById('navOverlay');

function setNavState(isOpen) {
  if (!nav) return;
  nav.classList.toggle('open', isOpen);
  if (navOverlay) {
    navOverlay.classList.toggle('open', isOpen);
    navOverlay.setAttribute('aria-hidden', String(!isOpen));
  }
  if (navToggle) {
    navToggle.setAttribute('aria-expanded', String(isOpen));
  }
}

if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const isOpen = !nav.classList.contains('open');
    setNavState(isOpen);
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setNavState(false));
  });
}

if (navOverlay) {
  navOverlay.addEventListener('click', () => setNavState(false));
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    setNavState(false);
  }
});

// Ano automático no rodapé
const yearSpan = document.getElementById('year');
if (yearSpan) {
  yearSpan.textContent = String(new Date().getFullYear());
}

// Catálogo de projetos (foco em desenvolvimento e produtos)
const projects = [
  {
    titleKey: 'project3_title',
    metaKey: 'project3_meta',
    descriptionKey: 'project3_description',
    highlightKey: 'project3_highlight',
    tags: ['React', 'Vite', 'Tailwind CSS', 'JavaScript'],
    liveUrl: '',
    repoUrl: 'https://github.com/cdiasbrasilio',
  },
  {
    titleKey: 'project2_title',
    metaKey: 'project2_meta',
    descriptionKey: 'project2_description',
    highlightKey: 'project2_highlight',
    tags: ['React', 'Tailwind CSS', 'JavaScript'],
    liveUrl: 'https://studio-nm.vercel.app/',
    repoUrl: 'https://github.com/cdiasbrasilio/studio_nm',
  },
  {
    titleKey: 'project1_title',
    metaKey: 'project1_meta',
    descriptionKey: 'project1_description',
    highlightKey: 'project1_highlight',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
    liveUrl: 'https://cdiasbrasilio.github.io/invoinceAndTariffComparator/',
    repoUrl: 'https://github.com/cdiasbrasilio/invoinceAndTariffComparator',
  },
  {
    titleKey: 'project0_title',
    metaKey: 'project0_meta',
    descriptionKey: 'project0_description',
    highlightKey: 'project0_highlight',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
    liveUrl: 'https://cdiasbrasilio.com',
    repoUrl: 'https://github.com/cdiasbrasilio/web_portifolio',
  },
];

// Idioma e dicionário
const STORAGE_KEY = 'portfolio_lang';
let currentLang = localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'pt';

const translations = {
  pt: {
    navHome: 'Início',
    navAbout: 'Sobre',
    navProjects: 'Projetos',
    navSkills: 'Skills',
    navContact: 'Contato',

    heroTag: 'Full Stack Software Developer • Python, JavaScript, C# & SQL',
    heroTitle: "Olá, eu sou <span class='highlight'>Cristiano Brasilio</span>.",
    heroSubtitle:
      'Desenvolvedor focado em soluções full stack orientadas a dados, combinando APIs e web apps em Python (Flask, FastAPI), interfaces em React e bases relacionais (SQL Server, PostgreSQL)',
    btnProjects: 'Ver projetos',
    btnContact: 'Entrar em contato',
    btnMoreAbout: 'Ver trajetória completa',
    btnAllProjects: 'Ver todos os projetos',
    heroAvailable: 'Disponível para oportunidades em Engenharia de Software & Dados.',

    cardLocationTitle: 'Baseado em',
    cardLocationText: 'Lisboa, Portugal',
    cardCurrentTitle: 'Atuação atual (Tech)',
    cardCurrentText: 'Cedis - Consultoria de Informática e Software & Freelancer',
    cardExpTitle: 'Experiência',
    cardExpText: 'Desenvolvimento Full Stack, Confiabilidade & Dados',
    cardStackTitle: 'Stacks principais',

    expTitle: 'Experiência em Desenvolvimento, Dados & Confiabilidade',
    expSubtitle:
      'Desenvolvedor de software e wep aplicações com confiabilidade de sistemas, dados e entrega de soluções.',
    expCedisText:
      'Diagnóstico e resolução de bugs em C# e JavaScript, testes unitários, publicação em IIS e manutenção de bases SQL Server (SSMS), garantindo estabilidade e alinhamento técnico com clientes',
    projectTagUnitTests: 'Testes unitários',

    expFreelancerText:
      'Desenvolvimento de aplicações web full stack, APIs em Python (Flask/FastAPI), manipulação de dados e sistemas de gestão com arquitetura limpa, foco em UX e bases relacionais.',

    aboutTitle: 'Sobre mim',
    aboutP1:
      'Estudante de Análise e Desenvolvimento de Sistemas com atuação focada em engenharia de software, confiabilidade de aplicações e automação de processos.',
    aboutP2:
      'Na Cedis Consultores em Sistemas de Informação (Systems Reliability & Support), atuo no diagnóstico de erros em C# e JavaScript, testes unitários, publicação em IIS e manutenção de bases relacionais no SQL Server (SSMS).',
    aboutP3:
      'Como Software Developer Freelancer, projeto e entrego aplicações web, landing pages SPA e sistemas de gestão com foco em arquitetura limpa, performance e experiência do utilizador.',

    projectsTitle: 'Projetos em destaque',
    projectsSubtitle:
      'Inclui portfólio pessoal, comparador de tarifas, landing page para nail designer e gestão de imóveis (curta e longa duração).',
    projectsGitHubLink: 'Código no GitHub',
    projectsLiveLink: 'Ver projeto',

    skillsTitle: 'Skills técnicas',
    skillsLanguages: 'Linguagens',
    skillsFullStack: 'Full Stack',
    skillsFrameworks: 'Frameworks',
    skillsDataCloud: 'Dados & Infra',
    skillsTools: 'Ferramentas',
    skillsPractice: 'Práticas',
    skillsOther: 'Outros',
    skillsBestPractices: 'Boas práticas de UI/UX',
    skillsTeamwork: 'Trabalho em equipe',
    skillsComunication: 'Comunicação assertiva',

    contactTitle: 'Contato',
    contactText:
      'Curtiu meu trabalho ou quer conversar sobre alguma oportunidade técnica? Ficarei feliz em falar com você.',
    contactEmail: 'Email:',
    contactLinkedin: 'LinkedIn:',
    contactGithub: 'GitHub:',

    footerRights: 'Cristiano Brasilio. Todos os direitos reservados.',
    footerBuilt: 'HTML5, CSS3 & JavaScript • GitHub Pages',

    project0_title: 'Portfólio Pessoal',
    project0_meta: 'Projeto pessoal • 2025–2026 • Em evolução',
    project0_description:
      'Site pessoal multi-página concebido para apresentar experiência técnica, arquitetura limpa e catálogo de projetos.',
    project0_highlight:
      'Desenvolvido com HTML5, CSS3 e JavaScript modular, com alternância de idioma e acessibilidade.',

    project1_title: 'Comparador de Faturas e Tarifas',
    project1_meta: 'Projeto aplicado • 2026',
    project1_description:
      'Aplicação web para comparar faturas e tarifas de energia e gás, apoiando análises comerciais e otimização de custos.',
    project1_highlight:
      'Foco em lógica de cálculo, clareza de leitura e interface responsiva.',

    project2_title: 'Studio NM',
    project2_meta: 'Projeto comercial • 2026',
    project2_description:
      'Landing Page SPA desenvolvida com React e Tailwind CSS, voltada à conversão de agendamentos e identidade visual de estética.',
    project2_highlight:
      'Arquitetura responsiva com foco em performance, hierarquia visual e conversão.',

    project3_title: 'Gestão de Imóveis (Curta e Longa Duração)',
    project3_meta: 'Frontend em desenvolvimento • 2026',
    project3_description:
      'Interface web para gestão de propriedades de curta duração (alojamento local/temporada) e longa duração (estudantes/contratos).',
    project3_highlight:
      'Separação modular de fluxos, visualização de carteira e preparação para integração com API.',
  },

  en: {
    navHome: 'Home',
    navAbout: 'About',
    navProjects: 'Projects',
    navSkills: 'Skills',
    navContact: 'Contact',

    heroTag: 'Full Stack Software Developer • Python, JavaScript, C# & SQL',
    heroTitle: "Hello, I'm <span class='highlight'>Cristiano Brasilio</span>.",
    heroSubtitle:
      'Developer focused on data-driven full-stack solutions, combining APIs and web apps in Python (Flask, FastAPI), interfaces in React, and relational databases (SQL Server, PostgreSQL)',
    btnProjects: 'View projects',
    btnContact: 'Get in touch',
    btnMoreAbout: 'View full background',
    btnAllProjects: 'View all projects',
    heroAvailable: 'Open to Software Engineering & Data opportunities.',

    cardLocationTitle: 'Based in',
    cardLocationText: 'Lisbon, Portugal',
    cardCurrentTitle: 'Current roles (Tech)',
    cardCurrentText: 'Cedis - IT and Software Consulting & Freelancer',
    cardExpTitle: 'Experience',
    cardExpText: 'Full Stack Development, Reliability & Data',
    cardStackTitle: 'Core stacks',

    expTitle: 'Development, Data & Reliability Experience',
    expSubtitle:
      'Software developer and web applications with system reliability, data, and solution delivery.',

    expCedisText:
      'Bug diagnostics and resolution in C# and JavaScript, unit testing, IIS deployment, and SQL Server (SSMS) maintenance, ensuring stability and technical alignment with clients.',
    projectTagUnitTests: 'Unit testing',

    expFreelancerText:
      'Full stack web application development, Python APIs (Flask/FastAPI), data manipulation, and management systems with clean architecture, UX focus, and relational databases.',

    aboutTitle: 'About me',
    aboutP1:
      'Systems Analysis and Development student focused on software engineering, application reliability, and workflow automation.',
    aboutP2:
      'At Cedis Consultores em Sistemas de Informação (Systems Reliability & Support), I handle C# and JavaScript bug diagnostics, unit testing, IIS deployments, and SQL Server (SSMS) maintenance.',
    aboutP3:
      'As a Freelance Software Developer, I build web apps, SPA landing pages, and management tools with clean architecture and strong UX.',

    projectsTitle: 'Featured projects',
    projectsSubtitle:
      'Includes personal portfolio, tariff comparator, nail designer landing page, and short/long-term property management.',
    projectsGitHubLink: 'Code on GitHub',
    projectsLiveLink: 'Live project',

    skillsTitle: 'Technical skills',
    skillsLanguages: 'Languages',
    skillsFullStack: 'Full Stack',
    skillsFrameworks: 'Frameworks',
    skillsDataCloud: 'Data & Infra',
    skillsTools: 'Tools',
    skillsPractice: 'Practices',
    skillsOther: 'Other',
    skillsBestPractices: 'UI/UX best practices',
    skillsTeamwork: 'Teamwork',
    skillsComunication: 'Assertive communication',

    contactTitle: 'Contact',
    contactText:
      'Interested in my work or want to discuss a technical role? I would be glad to connect.',
    contactEmail: 'Email:',
    contactLinkedin: 'LinkedIn:',
    contactGithub: 'GitHub:',

    footerRights: 'Cristiano Brasilio. All rights reserved.',
    footerBuilt: 'HTML5, CSS3 & JavaScript • GitHub Pages',

    project0_title: 'Personal Portfolio',
    project0_meta: 'Personal project • 2025–2026 • Active',
    project0_description:
      'Multi-page personal website built to highlight engineering experience, clean architecture, and projects.',
    project0_highlight:
      'Built with HTML5, CSS3, and modular JavaScript, including bilingual toggle and accessibility.',

    project1_title: 'Invoice & Tariff Comparator',
    project1_meta: 'Applied project • 2026',
    project1_description:
      'Web app to compare energy and gas invoices and tariffs, supporting commercial analysis and cost optimization.',
    project1_highlight:
      'Focused on calculation logic, scannability, and responsive layout.',

    project2_title: 'Studio NM',
    project2_meta: 'Commercial project • 2026',
    project2_description:
      'SPA landing page built with React and Tailwind CSS, focused on booking conversion and brand identity.',
    project2_highlight:
      'Responsive architecture designed for performance, visual hierarchy, and conversion.',

    project3_title: 'Property Management (Short & Long Term)',
    project3_meta: 'Frontend in progress • 2026',
    project3_description:
      'Web interface for managing short-term rentals and long-term student/lease properties.',
    project3_highlight:
      'Modular workflow separation, portfolio overview, and API-ready structure.',
  },
};

function createLink(href, label) {
  const anchor = document.createElement('a');
  anchor.href = href;
  anchor.className = 'project-link';
  anchor.target = '_blank';
  anchor.rel = 'noreferrer';

  const text = document.createElement('span');
  text.textContent = label;

  const arrow = document.createElement('span');
  arrow.setAttribute('aria-hidden', 'true');
  arrow.textContent = '↗';

  anchor.append(text, arrow);
  return anchor;
}

function loadProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  const dict = translations[currentLang];
  grid.replaceChildren();

  projects.forEach((project) => {
    const card = document.createElement('article');
    card.className = 'project-card';

    const content = document.createElement('div');

    const meta = document.createElement('p');
    meta.className = 'project-meta';
    meta.textContent = dict[project.metaKey] || '';

    const title = document.createElement('h3');
    title.className = 'project-title';
    title.textContent = dict[project.titleKey] || '';

    const description = document.createElement('p');
    description.className = 'project-desc';
    description.textContent = dict[project.descriptionKey] || '';

    const highlight = document.createElement('p');
    highlight.className = 'project-highlight';
    highlight.textContent = dict[project.highlightKey] || '';

    const tagsWrapper = document.createElement('div');
    tagsWrapper.className = 'project-tags';
    project.tags.forEach((tagName) => {
      const tag = document.createElement('span');
      tag.className = 'project-tag';
      tag.textContent = tagName;
      tagsWrapper.appendChild(tag);
    });

    content.append(meta, title, description, highlight, tagsWrapper);

    const linksWrapper = document.createElement('div');
    linksWrapper.className = 'project-links';

    if (project.liveUrl && project.liveUrl.trim() !== '' && project.liveUrl !== '#') {
      linksWrapper.appendChild(createLink(project.liveUrl, dict.projectsLiveLink));
    }
    if (project.repoUrl && project.repoUrl.trim() !== '') {
      linksWrapper.appendChild(createLink(project.repoUrl, dict.projectsGitHubLink));
    }

    card.append(content, linksWrapper);
    grid.appendChild(card);
  });
}

function applyTranslations(lang) {
  currentLang = lang === 'en' ? 'en' : 'pt';
  localStorage.setItem(STORAGE_KEY, currentLang);

  const dict = translations[currentLang];
  document.documentElement.lang = currentLang === 'en' ? 'en' : 'pt-BR';

  document.querySelectorAll('[data-translate]').forEach((el) => {
    const key = el.getAttribute('data-translate');
    if (!key || !(key in dict)) return;

    if (key === 'heroTitle') {
      el.innerHTML = dict[key];
    } else if (key === 'footerRights') {
      const year = yearSpan ? yearSpan.textContent : String(new Date().getFullYear());
      el.textContent = `© ${year} ${dict[key]}`;
    } else {
      el.textContent = dict[key];
    }
  });

  loadProjects();

  const langToggle = document.getElementById('lang-toggle');
  if (langToggle) {
    langToggle.textContent = currentLang === 'pt' ? '🇺🇸' : '🇵🇹';
    langToggle.setAttribute(
      'aria-label',
      currentLang === 'pt' ? 'Switch language to English' : 'Mudar idioma para Português'
    );
  }
}

const langToggleBtn = document.getElementById('lang-toggle');
if (langToggleBtn) {
  langToggleBtn.addEventListener('click', () => {
    applyTranslations(currentLang === 'pt' ? 'en' : 'pt');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  applyTranslations(currentLang);
});