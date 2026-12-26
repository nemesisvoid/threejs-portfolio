export const navLinks = [
  {
    id: 1,
    name: 'Home',
    href: '#home',
  },
  {
    id: 2,
    name: 'About',
    href: '#about',
  },
  {
    id: 3,
    name: 'Projects',
    href: '#projects',
  },
  {
    id: 4,
    name: 'Contact',
    href: '#contact',
  },
];

export const clientReviews = [
  {
    id: 1,
    name: 'Emily Johnson',
    position: 'Marketing Director at GreenLeaf',
    img: 'assets/review1.png',
    review:
      'Working with Adrian was a fantastic experience. He transformed our outdated website into a modern, user-friendly platform. His attention to detail and commitment to quality are unmatched. Highly recommend him for any web dev projects.',
  },
  {
    id: 2,
    name: 'Mark Rogers',
    position: 'Founder of TechGear Shop',
    img: 'assets/review2.png',
    review:
      'Adrian’s expertise in web development is truly impressive. He delivered a robust and scalable solution for our e-commerce site, and our online sales have significantly increased since the launch. He’s a true professional! Fantastic work.',
  },
  {
    id: 3,
    name: 'John Dohsas',
    position: 'Project Manager at UrbanTech ',
    img: 'assets/review3.png',
    review:
      'I can’t say enough good things about Adrian. He was able to take our complex project requirements and turn them into a seamless, functional website. His problem-solving abilities are outstanding.',
  },
  {
    id: 4,
    name: 'Ether Smith',
    position: 'CEO of BrightStar Enterprises',
    img: 'assets/review4.png',
    review:
      'Adrian was a pleasure to work with. He understood our requirements perfectly and delivered a website that exceeded our expectations. His skills in both frontend backend dev are top-notch.',
  },
];

const projectTags = {
  react: { name: 'React.js', path: '/assets/react.svg' },
  nextjs: { name: 'Next.js', path: '/svgs/nextjs.svg' },
  typescript: { name: 'TypeScript', path: '/assets/typescript.png' },
  tailwind: { name: 'TailwindCSS', path: '/assets/tailwindcss.png' },
};

export const myProjects = [
  {
    title: 'Bizabeza - Travel and Experience App',
    desc: 'A Nigerian marketplace where people book stays, transport and local experiences in one checkout, on the web and in the Android and iOS apps.',
    subdesc: 'I worked on the design and layout of the mobile app, fixed bugs and styling issues, and worked on the website.',
    href: 'https://bizabeza.com/',
    texture: '/textures/project/bizabeza.mp4',
    logo: '/assets/logo-bizabeza.png',
    logoStyle: {
      backgroundColor: '#FFFFFF',
      border: '0.2px solid #D0D5DD',
      boxShadow: '0px 0px 60px 0px #00E07A4D',
    },
    spotlight: '/assets/spotlight1.png',
    tags: [projectTags.react, projectTags.nextjs, projectTags.tailwind],
  },
  {
    title: 'Zenn - Online Store',
    desc: 'An online store where products have their own colours, sizes, prices and stock. Shoppers can fill a bag before signing in, pay with Paystack and request refunds.',
    subdesc: 'Built with Next.js, Prisma and PostgreSQL, with an admin dashboard for products, orders and sales.',
    href: 'https://zenn-ecommerce.vercel.app/',
    texture: '/textures/project/zenn.mp4',
    logo: '/assets/logo-zenn.svg',
    logoStyle: {
      backgroundColor: '#17140F',
      border: '0.2px solid #3A3224',
      boxShadow: '0px 0px 60px 0px #C5A05A4D',
    },
    spotlight: '/assets/spotlight1.png',
    tags: [projectTags.react, projectTags.nextjs, projectTags.typescript, projectTags.tailwind],
  },
  {
    title: 'MedAssist AI - Telehealth and Appointment Booking',
    desc: 'Patients book in-person or video visits, message their doctor in real time and receive a visit summary. Google Gemini reviews the intake form and drafts notes for the doctor to edit.',
    subdesc: 'Built with Next.js, Prisma, PostgreSQL, Socket.IO and LiveKit, with separate patient, doctor and admin dashboards.',
    href: 'https://med-assist-ai-eight.vercel.app/',
    extraLinks: [{ label: 'View Code', href: 'https://github.com/nemesisvoid/med-assist-ai' }],
    texture: '/textures/project/medassist.mp4',
    logo: '/assets/logo-medassist.svg',
    logoStyle: {
      backgroundColor: '#2563EB',
      border: '0.2px solid #3B82F6',
      boxShadow: '0px 0px 60px 0px #2563EB4D',
    },
    spotlight: '/assets/spotlight1.png',
    tags: [projectTags.react, projectTags.nextjs, projectTags.typescript, projectTags.tailwind],
  },
  {
    title: 'UITH - Teaching Hospital Website',
    desc: 'The public website of the University of Ilorin Teaching Hospital, and its online applications for schools, internships and jobs. Applicants fill in their form, save their progress, check their status and download a printable copy.',
    subdesc:
      'I built both as part of my work at the hospital, along with the staff admin dashboard and payslip system. The website uses React, TypeScript and Tailwind CSS.',
    href: 'https://uithilorin.org.ng/',
    extraLinks: [{ label: 'Applications', href: 'https://apply.uithilorin.org.ng/' }],
    texture: '/textures/project/uith.mp4',
    logo: '/assets/logo-uith.png',
    logoStyle: {
      backgroundColor: '#FFFFFF',
      border: '0.2px solid #D0D5DD',
      boxShadow: '0px 0px 60px 0px #6B3F7A66',
    },
    spotlight: '/assets/spotlight1.png',
    tags: [projectTags.react, projectTags.typescript, projectTags.tailwind],
  },
  {
    title: 'NECA ICT Academy - Digital Skills Platform',
    desc: "A learning platform from the Nigeria Employers' Consultative Association, with courses in programming, design and digital marketing for young Nigerians.",
    subdesc: 'I contributed to the frontend: building interface components, connecting APIs and refactoring existing code.',
    href: 'https://www.necaictacademy.org',
    texture: '/textures/project/neca.mp4',
    logo: '/assets/logo-neca.png',
    logoStyle: {
      backgroundColor: '#FFFFFF',
      border: '0.2px solid #D0D5DD',
      boxShadow: '0px 0px 60px 0px #E0261F4D',
    },
    spotlight: '/assets/spotlight1.png',
    tags: [projectTags.react, projectTags.nextjs, projectTags.tailwind],
  },
  {
    title: 'Bigmo - Designer Portfolio',
    desc: 'An animated portfolio for a video editor and graphic designer, with a page for each project and an admin where the designer uploads and edits their own videos and images.',
    subdesc: 'Built with Next.js, GSAP, Prisma and Cloudflare R2.',
    href: 'https://bigmo-portfolio-website.vercel.app/',
    texture: '/textures/project/bigmo.mp4',
    logo: '/assets/logo-bigmo.png',
    logoStyle: {
      backgroundColor: '#141414',
      border: '0.2px solid #333333',
      boxShadow: '0px 0px 60px 0px #E6E7E026',
    },
    spotlight: '/assets/spotlight1.png',
    tags: [projectTags.react, projectTags.nextjs, projectTags.typescript, projectTags.tailwind],
  },
  {
    title: 'Nike - Landing Page',
    desc: 'A landing page for a Nike shoe store, built as a practice project.',
    subdesc: 'Built with HTML and Tailwind CSS.',
    href: 'https://prismatic-babka-91c386.netlify.app/',
    texture: '/textures/project/project7.mp4',
    logo: '/assets/project-logo7.png',
    logoStyle: {
      backgroundColor: '#2A1816',
      border: '0.2px solid #36201D',
      boxShadow: '0px 0px 60px 0px #AA3C304D',
    },
    spotlight: '/assets/spotlight5.png',
    tags: [projectTags.tailwind],
  },
];

export const calculateSizes = (isSmall, isMobile, isTablet) => {
  return {
    deskScale: isSmall ? 0.05 : isMobile ? 0.06 : 0.065,
    deskPosition: isMobile ? [0.5, -4.5, 0] : [0.25, -5.5, 0],
    cubePosition: isSmall ? [3, 0, 0] : isMobile ? [6, 0, -2] : isTablet ? [5, -5, 0] : [12, -7.5, 0],
    reactLogoPosition: isSmall ? [3, 4, 0] : isMobile ? [4, 2, 0] : isTablet ? [5, 4, 0] : [7, 3, 0],
    ringPosition: isSmall ? [-5, 7, 0] : isMobile ? [-12, 9, 0] : isTablet ? [-12, 10, 0] : [-24, 10, 0],
    targetPosition: isSmall ? [-5, -10, -10] : isMobile ? [-4, -10, -8] : isTablet ? [-11, -7, -10] : [-16, -10, -9],
    rubiksCubePosition: isSmall ? [-3.5, -3, 0] : isMobile ? [-4.5, -3.5, 0] : isTablet ? [-8, -6, 0] : [-11, -6, 0],
    rubiksCubeScale: isSmall ? 0.48 : isMobile ? 0.55 : isTablet ? 0.65 : 0.65,
  };
};

export const workExperiences = [
  // {
  //   id: 1,
  //   name: 'Framer',
  //   pos: 'Lead Web Developer',
  //   duration: '2022 - Present',
  //   title:
  //     'Framer serves as my go-to tool for creating interactive prototypes. I use it to bring designs to  life, allowing stakeholders to experience the user flow and interactions before development.',
  //   icon: '/assets/framer.svg',
  //   animation: 'victory',
  // },
  // {
  //   id: 2,
  //   name: 'Figma',
  //   pos: 'Web Developer',
  //   duration: '2020 - 2022',
  //   title:
  //     'Figma is my collaborative design platform of choice. I utilize it to work seamlessly with team members and clients, facilitating real-time feedback and design iterations. Its cloud-based.',
  //   icon: '/assets/figma.svg',
  //   animation: 'clapping',
  // },
  {
    id: 3,
    name: 'Shikinimoni',
    pos: 'Web Developer',
    duration: '2023 - Present',
    title:
      'Notion helps me keep my projects organized. I use it for project management, task tracking, and as a central hub for documentation, ensuring that everything from design notes to.',
    icon: '/assets/project-logo6.png',
    animation: 'salute',
  },
];
