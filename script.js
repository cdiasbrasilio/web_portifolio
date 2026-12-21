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
    liveUrl: 'galeria-imoveis.html',
    linkLabelKey: 'projectsGalleryLink',
    repoUrl: '',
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
    projectsGalleryLink: 'Ver fotos',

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
      'Separação modular de fluxos, visualização de carteira e preparação para integração com API e Banco de Dados.',
    aboutHeroTag: 'Full Stack Software Developer • Python, JavaScript, C# & SQL',
    aboutHeroTitle: "Trajetória em <span class='highlight'>Engenharia de Software</span>, Dados & Confiabilidade",
    aboutHeroSubtitle:
      'Como construo aplicações web, APIs e rotinas de sustentação com foco em estabilidade operacional, clareza arquitetural e impacto real em produção.',
    aboutSummaryTitle: 'Resumo',
    aboutSummaryP1:
      'Sou estudante de Análise e Desenvolvimento de Sistemas (Estácio) baseado em Lisboa, com atuação que une confiabilidade de sistemas em ambiente corporativo e desenvolvimento full stack orientado a dados.',
    aboutSummaryP2:
      'Na Cedis Consultores em Sistemas de Informação (Systems Reliability & Support), atuo no diagnóstico de bugs em C# e JavaScript, testes unitários, publicação em IIS e manutenção de bases SQL Server (SSMS), garantindo continuidade operacional e alinhamento técnico com clientes.',
    aboutSummaryP3:
      'Como Software Developer Freelancer, desenho e entrego soluções sob medida usando Python (Flask, FastAPI, Django), JavaScript/React e bancos relacionais (PostgreSQL, SQL Server). No catálogo prático, isso aparece em produtos como o Comparador de Faturas e Tarifas (lógica de cálculo e leitura comercial), o Studio NM (SPA em React e Tailwind CSS focada em conversão) e a Gestão de Imóveis de curta e longa duração (com galeria visual para preservar o código privado).',
    aboutExpTitle: 'Experiência Técnica',
    aboutExpSubtitle:
      'Atuação focada exclusivamente em engenharia de software, confiabilidade de aplicações e dados.',
    expCedisMeta: 'Fev 2026 – Atual • Sintra, Portugal',
    expCedisDesc:
      'Diagnóstico e resolução de bugs em C# e JavaScript, testes unitários, publicação em IIS e manutenção de bases SQL Server (SSMS), garantindo estabilidade e alinhamento técnico com clientes.',
    expFreelancerMeta: 'Mar 2025 – Atual • Lisboa, Portugal',
    expFreelancerDesc:
      'Desenvolvimento de aplicações web full stack, APIs em Python (Flask/FastAPI), interfaces em React, manipulação de dados e sistemas de gestão com arquitetura limpa e bases relacionais.',
    aboutEduTitle: 'Formação & Certificações',
    aboutEduSubtitle:
      'Graduação, formações concluídas e trilhas em andamento (fácil de expandir com novos cursos).',
    eduDegreeMeta: 'Previsão 2027 • Graduação',
    eduDegreeTitle: 'Análise e Desenvolvimento de Sistemas',
    eduDegreeDesc:
      'Estácio — Graduação focada em engenharia de software, modelagem de dados, arquitetura de sistemas e boas práticas.',
    eduWebMeta: 'Concluído • 2025',
    eduWebTitle: 'Web Developer',
    eduWebDesc:
      'ProgBR — Formação prática em desenvolvimento web full stack, JavaScript, APIs e fundamentos de aplicações.',
    eduCloudMeta: 'Em curso • Cloud',
    eduCloudTitle: 'AWS Certified Cloud Practitioner',
    eduCloudDesc:
      'Trilha de fundamentos de nuvem AWS: arquitetura, segurança, IAM, redes, custos e modelos de serviço.',
    tagUnitTests: 'Testes unitários',
    tagInProgress: 'Em andamento',
    tagCompleted: 'Concluído',
    projectsPageTitle: "Portfólio de <span class='highlight'>Projetos</span>",

    contactHeading: "Vamos <span class='highlight'>conversar</span>",
    contactChannelsTitle: 'Canais diretos',
    contactChannelsSubtitle:
      'Escolha o canal mais prático para oportunidades em Engenharia de Software, Dados ou freelas.',
    contactEmailDesc: 'Resposta direta para propostas, entrevistas e detalhes de projeto.',
    contactLinkedinDesc: 'Histórico profissional, recomendações e networking técnico.',
    contactGithubDesc: 'Repositórios públicos, experimentos e código de projetos.',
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
    projectsGalleryLink: 'View screenshots',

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
      'Modular workflow separation, portfolio overview, and API-ready structure with database integration.',
    aboutHeroTag: 'Full Stack Software Developer • Python, JavaScript, C# & SQL',
    aboutHeroTitle: "Journey in <span class='highlight'>Software Engineering</span>, Data & Reliability",
    aboutHeroSubtitle:
      'How I build web applications, APIs, and support workflows focused on operational stability, architectural clarity, and real production impact.',
    aboutSummaryTitle: 'Summary',
    aboutSummaryP1:
      'I am a Systems Analysis and Development student (Estácio) based in Lisbon, combining enterprise reliability engineering with data-driven full-stack development.',
    aboutSummaryP2:
      'At Cedis Consultores em Sistemas de Informação (Systems Reliability & Support), I handle C# and JavaScript bug diagnostics, unit testing, IIS deployments, and SQL Server (SSMS) maintenance to keep operations stable and aligned with clients.',
    aboutSummaryP3:
      'As a Freelance Software Developer, I design and deliver tailored solutions with Python (Flask, FastAPI, Django), JavaScript/React, and relational databases (PostgreSQL, SQL Server). In practice, this shows up in projects like the Invoice & Tariff Comparator (calculation logic and commercial clarity), Studio NM (React & Tailwind CSS SPA built for conversion), and Short & Long-Term Property Management (with a screenshot gallery to keep private code protected).',
    aboutExpTitle: 'Technical Experience',
    aboutExpSubtitle:
      'Focused exclusively on software engineering, application reliability, and data.',
    expCedisMeta: 'Feb 2026 – Present • Sintra, Portugal',
    expCedisDesc:
      'C# and JavaScript bug diagnostics, unit testing, IIS deployments, and SQL Server (SSMS) maintenance, ensuring stability and technical alignment with clients.',
    expFreelancerMeta: 'Mar 2025 – Present • Lisbon, Portugal',
    expFreelancerDesc:
      'Full-stack web applications, Python APIs (Flask/FastAPI), React interfaces, data handling, and management systems with clean architecture and relational databases.',
    aboutEduTitle: 'Education & Certifications',
    aboutEduSubtitle:
      'Degree, completed programs, and tracks in progress (easy to expand with new courses).',
    eduDegreeMeta: 'Expected 2027 • Degree',
    eduDegreeTitle: 'Systems Analysis and Development',
    eduDegreeDesc:
      'Estácio — Degree focused on software engineering, data modeling, system architecture, and development best practices.',
    eduWebMeta: 'Completed • 2025',
    eduWebTitle: 'Web Developer',
    eduWebDesc:
      'ProgBR — Hands-on program in full-stack web development, JavaScript, APIs, and application fundamentals.',
    eduCloudMeta: 'In progress • Cloud',
    eduCloudTitle: 'AWS Certified Cloud Practitioner',
    eduCloudDesc:
      'AWS cloud fundamentals track: architecture, security, IAM, networking, billing, and service models.',
    tagUnitTests: 'Unit testing',
    tagInProgress: 'In progress',
    tagCompleted: 'Completed',
    projectsPageTitle: "Portfolio of <span class='highlight'>Projects</span>",

    contactHeading: "Let's <span class='highlight'>talk</span>",
    contactChannelsTitle: 'Direct channels',
    contactChannelsSubtitle:
      'Pick the most convenient channel for Software Engineering, Data, or freelance opportunities.',
    contactEmailDesc: 'Direct replies for roles, interviews, and project scope.',
    contactLinkedinDesc: 'Work history, recommendations, and technical networking.',
    contactGithubDesc: 'Public repositories, experiments, and project code.',
  },
};

function createLink(href, label) {
  const anchor = document.createElement('a');
  anchor.href = href;
  anchor.className = 'project-link';

  if (/^https?:\/\//i.test(href)) {
    anchor.target = '_blank';
    anchor.rel = 'noreferrer';
  }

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
      const liveLabel =
        project.linkLabelKey && dict[project.linkLabelKey]
          ? dict[project.linkLabelKey]
          : dict.projectsLiveLink;
      linksWrapper.appendChild(createLink(project.liveUrl, liveLabel));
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

    if (key === 'heroTitle' || key === 'aboutHeroTitle' || key === 'projectsPageTitle' || key === 'contactHeading') {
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