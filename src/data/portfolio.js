export const education = [
  {
    year: '2022 – Aug 2026',
    title: 'B.S. Information Technology',
    sub: 'De La Salle University – Dasmariñas',
    logo: {
      src: '/DLSU-Dasmariñas_Seal.png',
      placeholder: 'DLSU-D',
      alt: 'De La Salle University – Dasmariñas logo',
    },
    details: [
      'Specialization in Web Development',
      'First Honors — 3.80 / 4.00 GPA',
      'Director of Technical and Media Management, CSCSSG',
      'Press Communications Office, DLSU-D University Student Government',
    ],
  },
]

export const experience = [
  {
    year: '2026',
    title: 'Software Quality Assurance Analyst Intern',
    sub: 'Global Dominion Financing Inc. (GDFI)',
    logo: {
      src: '/GDFI.jpg',
      placeholder: 'GDFI',
      alt: 'Global Dominion Financing Inc. logo',
    },
    details: [
      'Quality Assurance & Requirements Validation: Reviewed Business Requirement Documents (BRDs) and participated in User Acceptance Testing (UAT) to validate system enhancements, vendor deliverables, and business requirements before production deployment.',
      'System Testing & Defect Identification: Executed system validation activities for Loan Origination Systems (LOS) and Loan Management Systems (LMS), identified defects, documented reproduction steps, and assisted in verifying fixes.',
      'Defect Reporting & Retesting: Reported defects discovered during UAT and system validation, coordinated with relevant teams on issue resolution, and verified fixes before production deployment.',
      'Test Validation & Release Readiness: Assisted in validating system enhancements and vendor deliverables to ensure compliance with business requirements before release.',
      'Process Improvement & Technical Analysis: Researched technology solutions and process optimization strategies to improve business workflows and support continuous system enhancements.',
      'Application Development & Automation: Developed and deployed an internal ticketing system using Microsoft Power Apps to streamline issue tracking, support requests, and operational workflows.',
      'System Monitoring & IT Operations: Supported and monitored Loan Origination Systems (LOS) and Loan Management Systems (LMS), assisting in maintaining system availability and resolving production-related issues.',
    ],
  },
]

export const stack = [
  {
    label: 'Languages',
    pills: ['TypeScript', 'Python', 'SQL', 'JavaScript', 'Dart', 'Java', 'C#'],
  },

  {
    label: 'Backend & Infra',
    pills: ['Git', 'GitHub', 'GitHub Actions', 'Android Studio', 'Figma', 'Vercel', 'Netlify'],
  },
  {
    label: 'DevOps & Cloud Technologies',
    pills: ['Docker', 'Kubernetes', 'AWS', 'Kubectl', 'Minikube', 'GitHub Actions', 'CI/CD Concepts', 'AWS Cloud Fundamentals', 'Jira'],
  },
  {
    label: 'QA & Testing Tools',
    pills: ['Playwright', 'Postman', 'Jira', 'Zephyr', 'Test Case Design', 'Defect Tracking', 'API Testing', 'Functional Testing', 'Regression Testing', 'Smoke Testing', 'User Acceptance Testing (UAT)'],
  },
    {
    label: 'Automation',
    pills: [
      { name: 'Zapier', icon: 'zapier' },
      { name: 'Make', icon: 'make' },
      { name: 'n8n', icon: 'n8n' },
      { name: 'Power Automate', icon: 'powerautomate' },
    ],
  }
]


export const projects = [
  {
    num: '01',
    category: 'cloud',
    name: 'Monetary Intelligence Ledger Organizer (MILO)',
    desc: 'A full-featured budgeting application with cloud-based backend integration.',
    image: '/project_thumbnails/MILO.png',
    tags: ['Flutter', 'Dart', 'Firebase', 'OCR', 'AI', 'GitHub'],
    link: 'https://play.google.com/store/apps/details?id=com.gforce.milo_app&fbclid=IwY2xjawR1XxFleHRuA2FlbQIxMABicmlkETE0TFRqTVFCNzZ4NFV5VHBSc3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHoYeAKWxSmyLL_QgfDjKByanBwc78PRYo1WQyN_lLOblNMYxNYxyXq9Dj0_p_aem_fMjokd5wc_RadH-olRjVeA#',
  },
  {
    num: '02',
    category: 'cloud',
    name: 'OpsTicket DevOps Deployment',
    desc: 'Containerized and deployed a full-stack ticketing application using Docker, Kubernetes, and Minikube. Managed frontend/backend services, configured networking, and resolved deployment and connectivity issues through troubleshooting and log analysis.',
    image: '/project_thumbnails/docker-logo.png',
    tags: ['Docker', 'Kubernetes', 'Minikube', 'React', 'Node.js', 'Linux'],
    link: 'https://github.com/Hertis-Garcia/OpsTicket',
  },
  {
    num: '03',
    category: 'cloud',
    name: 'Cross-Platform Automation Toolkit',
    desc: 'Developed Bash and Batch scripts to automate system administration, backups, log management, monitoring, and deployment tasks across Linux and Windows environments, reducing manual effort and improving operational efficiency.',
    image: '/project_thumbnails/linux-logo.png',
    tags: ['Bash', 'Batch Scripting', 'Linux', 'Windows', 'Automation', 'DevOps'],
    link: '#',
  },
  {
    num: '04',
    category: 'qa',
    name: 'QA-Shop Test Automation Framework',
    desc: 'Developed an end-to-end test automation framework using Playwright and TypeScript. Automated E-Commerce workflows, implemented Page Object Model components, and executed regression testing.',
    image: '/project_thumbnails/qa-shop.png',
    tags: ['Playwright', 'TypeScript', 'JavaScript', 'Node.js', 'Git'],
    link: 'https://github.com/Hertis-Garcia/QA-Shop',
  },
  {
    num: '05',
    category: 'qa',
    name: 'Software Testing Documentation & Workflow Management',
    desc: 'Created and maintained test plans, test cases, defect reports, and test data while managing testing workflows and defect tracking through Jira and Trello.',
    image: '/project_thumbnails/jira-logo.png',
    tags: ['Jira', 'QA Testing'],
    link: 'https://dariusforworkgarcia.atlassian.net/jira/software/projects/KAN/list?jql=project+%3D+KAN+ORDER+BY+cf%5B10019%5D+ASC&atlOrigin=eyJpIjoiZjYyZjE1NzNkNjAyNDUwZWFmMmRjNDAyY2Q2N2I1ZWMiLCJwIjoiaiJ9',
  },
  {
    num: '06',
    category: 'qa',
    name: 'M.I.L.O. Financial Management Application System Testing Documentation',
    desc: 'Developed and tested a Flutter-based budgeting application with Firebase, OCR receipt scanning, AI chatbot integration, and cloud-based data management.',
    image: '/project_thumbnails/MILO-test.png',
    tags: ['Google Docs', 'QA Testing', 'Test Documentation'],
    link: 'https://docs.google.com/document/d/1m9JxIMF4TNOavrIrRmE34pQLsLVMPBDYyQs8z9eASmc/edit?usp=sharing',
  },
    {
    num: '07',
    category: 'automation',
    name: 'AI-Powered Automated Content Moderation and Social Media Publishing',
    desc: 'Automated MP3 and MP4 transcription, AI-powered harmful content detection, and moderation workflows triggered by Google Drive uploads. Integrated automated publishing to Facebook, Instagram, and LinkedIn while preventing flagged content from being posted.',
    image: '/project_thumbnails/zapier-logo.png',
    tags: ['Zapier', 'Google Drive', 'OpenAI API', 'Facebook', 'Instagram', 'LinkedIn'],
    link: 'https://canva.link/my4dtccrfbeb7hm',
  },
      {
    num: '08',
    category: 'automation',
    name: 'Automated Job Hunting Tracker',
    desc: 'Developed a two-step job hunting automation that collects daily job alert notifications from LinkedIn and JobStreet through Gmail and automatically logs them into Google Sheets. Centralizes job opportunities, minimizes manual tracking, and streamlines the job search process.',
    image: '/project_thumbnails/job-tracker.png',
    tags: ['Zapier', 'Gmail', 'Google Sheets', 'LinkedIn', 'JobStreet'],
    link: 'https://canva.link/gjly35vfa9892oo',
  },
        {
    num: '09',
    category: 'qa',
    name: 'Automation Testing for OpsTicket Ticketing System',
    desc: '-	Developed a Playwright-based automation framework using the Page Object Model (POM) to validate ticketing workflows, including login, ticket creation, assignment, and management, through functional, smoke, regression, and cross-browser testing.',
    image: '/project_thumbnails/playwright-logo.png',
    tags: ['Playwright', 'TypeScript', 'JavaScript', 'Node.js', 'Git', 'Jira', 'Linux'],
    link: 'https://github.com/Hertis-Garcia/OpsTicket',
  },
        {
    num: '10',
    category: 'automation',
    name: 'Automated Xero Financial Reporting and Asana Task Management',
    desc: 'Developed an automated workflow using Make to retrieve transaction-level financial data from Xero, generate CSV reports matching the manually downloaded Account Transactions report, and automatically upload the generated file as an attachment to completed Asana tasks.',
    image: '/project_thumbnails/make-logo.jpg',
    tags: ['Make', 'Xero API', 'Asana API', 'CSV', 'Workflow Automation'],
    link: 'https://us2.make.com/public/shared-scenario/6mCVwerYuTw/integration-asana-xero-tools-google-s',
  },
          {
    num: '11',
    category: 'automation',
    name: 'GDFI – Internal Ticketing System',
    desc: 'Developed an internal ticketing system for Global Dominion Financing Inc. (GDFI) to streamline production defect reporting and issue tracking. Integrated Power Automate workflows to send automated notifications to administrators, assigned personnel, and ticket submitters regarding ticket assignments, processing status, and updates, improving communication and issue resolution visibility.',
    image: '/project_thumbnails/gdfi-logo.png',
    tags: ['Microsoft Power Apps', 'Power Automate', 'SharePoint'],
    link: 'https://apps.powerapps.com/play/e/12e3e801-473a-e408-adf1-bc4d82de728c/a/bc5ef022-5a57-4eb0-87b3-67871427b938?tenantId=08195d68-0190-47b8-8344-b172f23ce9c5&hint=ca51599d-3253-45bb-9d3a-30aae9e7bcfb&sourcetime=1796296409632',
  },
];


export const socials = [
  {
    label: 'GitHub',
    href: 'https://github.com/Hertis-Garcia',
    newTab: true,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/darius-john-garcia',
    newTab: true,
  },
  {
    label: 'Email',
    href: 'mailto:darius.forworkgarcia@gmail.com',
    newTab: false,
  },
  {
    label: 'Resume',
    href: 'https://canva.link/a2kmw1wm2mswxbb',
    newTab: true,
  },
];

export const certifications = [
  {
    title: 'The Complete 2026 Software Testing Bootcamp',
    issuer: 'Udemy — Tarek Roshdy, Nezam Academy',
    image: '/certs/testingbootcamp.jpg',
    link: '',
  },
  {
    title: 'Software QA Manual Testing',
    issuer: 'MST CONNECT Educational Consultancy',
    image: '/certs/bootcamp.jpg',
    link: '',
  },
  {
    title: 'SQL (Intermediate)',
    issuer: 'HackerRank',
    image: '/certs/sql-intermediate.jpg',
    link: '',
  },
  {
    title: 'SQL (Basic)',
    issuer: 'HackerRank',
    image: '/certs/sql-basic.jpg',
    link: '',
  },
  {
    title: 'Foundational C# with Microsoft',
    issuer: 'freeCodeCamp — Microsoft',
    image: '/certs/foundational-csharp.png',
    link: 'https://freecodecamp.org/certification/hertisgarcia/foundational-c-sharp-with-microsoft',
  },
  {
    title: 'Google Chrome DevTools',
    issuer: 'Curso',
    image: '/certs/google-chrome-dev-tools.jpg',
    link: '',
  },
  {
    title: 'Cyber Threat Management',
    issuer: 'Cisco Networking Academy',
    image: '/certs/cyber-threat-management.png',
    link: '',
  },
  {
    title: 'Endpoint Security',
    issuer: 'Cisco Networking Academy',
    image: '/certs/endpoint-security.png',
    link: '',
  },
  {
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    image: '/certs/intro-to-cybersecurity.png',
    link: '',
  },
    {
    title: 'Zapier Automation Training',
    issuer: 'Tara AI Community',
    image: '/certs/zapier-cert.png',
    link: '',
  },
      {
    title: 'Make.com Automation Training',
    issuer: 'Tara AI Community',
    image: '/certs/make-cert.png',
    link: '',
  },
        {
    title: 'n8n Automation Training',
    issuer: 'Tara AI Community',
    image: '/certs/n8n-cert.png',
    link: '',
  },
]


