window.PORTFOLIO_DATA = {
  typingTitles: [
    'Full-Stack / MERN Stack Web Developer',
    'AI & Deep Learning Enthusiast',
    'Robotic Automation Explorer',
    'BCA Student @ Srinivas University',
  ],

  skills: [
    {
      category: 'Frontend Development',
      badge: 'UI & Web',
      items: ['HTML', 'CSS', 'JavaScript'],
    },
    {
      category: 'Backend Development',
      badge: 'Server & APIs',
      items: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication'],
    },
    {
      category: 'Databases',
      badge: 'Data Layer',
      items: ['MongoDB', 'Mongoose', 'Firebase', 'SQL', 'MySQL'],
    },
    {
      category: 'Programming Languages',
      badge: 'Core CS',
      items: ['Python', 'Java', 'C', 'C++'],
    },
    {
      category: 'AI / ML',
      badge: 'Deep Learning',
      items: ['TensorFlow', 'Keras', 'OpenCV', 'NumPy', 'Pandas', 'CNN', 'Object Detection'],
    },
    {
      category: 'Automation',
      badge: 'RPA',
      items: ['UiPath RPA', 'Power Automate'],
    },
    {
      category: 'Development Tools',
      badge: 'Workflow',
      items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Jupyter Notebook', 'Google Colab'],
    },
  ],

  experiences: [
    {
      role: '6th Semester Internship & Practical Development (In Progress)',
      organization: 'BCA — Srinivas University ICIS, Pandeshwar, Mangalore',
      duration: '6th Semester • Expected Graduation 2027',
      location: 'Mangalore, India',
      responsibilities: [
        'Currently in the 6th semester completing hands-on academic and internship-track software development.',
        'Building practical full-stack web applications using HTML, CSS, JavaScript, Node.js, Express.js, Python, and SQL/MongoDB.',
        'Actively seeking software development, MERN stack, AI/ML, and automation internship or entry-level opportunities.',
      ],
      technologies: ['MERN Stack', 'Python', 'SQL', 'Git & GitHub', 'AI / ML', 'RPA'],
    },
  ],

  projects: [
    {
      id: 'studyhub-notelib',
      title: 'StudyHub / NoteLib',
      category: 'fullstack',
      categoryLabel: 'Full-Stack & Web',
      image: '/assets/images/project-studyhub.svg',
      shortDescription:
        'A centralized academic resource and study-notes library platform designed to help students organize, search, and access subject materials cleanly.',
      overview:
        'StudyHub / NoteLib streamlines how students browse and manage study notes across semesters and technical subjects with clean navigation and structured categorization.',
      highlights: [
        'Structured subject and semester-based note organization',
        'Fast keyword search and category filtering for academic resources',
        'Clean, responsive reading and resource-access interface',
        'Built with modular web architecture and database-ready design',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
      githubUrl: 'https://github.com/sahalmohammed753-blip/StudyHub',
      liveUrl: '',
    },
    {
      id: 'personal-portfolio-website',
      title: 'Personal Portfolio Website',
      category: 'fullstack',
      categoryLabel: 'Full-Stack & Web',
      image: '/assets/images/project-portfolio.svg',
      shortDescription:
        'A responsive, dark-navy themed developer portfolio featuring project filtering, individual project views, resume preview, contact API, and visitor analytics.',
      overview:
        'Built for Mohammed Sahal K to showcase Full-Stack / MERN skills, AI/ML work, Robotic Automation specialization, and certifications. Powered by an Express.js backend with MongoDB support and local JSON fallback.',
      highlights: [
        'Dark and light theme switching with persisted user preference',
        'Interactive project filtering, quick modal view, and dedicated project pages',
        'Functional contact form API and privacy-friendly first-party visitor analytics',
        'SEO metadata, JSON-LD structured data, and custom 404 handling',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose'],
      githubUrl: '',
      liveUrl: '/',
    },
    {
      id: 'ai-object-detection-system',
      title: 'AI Object Detection System',
      category: 'ai-ml',
      categoryLabel: 'AI & Deep Learning',
      image: '/assets/images/project-object-detection.svg',
      shortDescription:
        'A computer vision system leveraging deep learning and OpenCV to detect, localize, and label objects from visual inputs with bounding boxes.',
      overview:
        'Designed around real-time and image-based object detection pipelines using Python, OpenCV, and Deep Learning frameworks.',
      highlights: [
        'Frame preprocessing and bounding-box visualization with OpenCV',
        'Deep learning inference pipeline for multi-object localization',
        'Modular Python workflow compatible with Jupyter Notebook and Google Colab',
      ],
      technologies: ['Python', 'OpenCV', 'TensorFlow', 'Deep Learning', 'Object Detection', 'NumPy'],
      githubUrl: '',
      liveUrl: '',
    },
    {
      id: 'image-classification-projects',
      title: 'Image Classification Projects',
      category: 'ai-ml',
      categoryLabel: 'AI & Deep Learning',
      image: '/assets/images/project-image-classification.svg',
      shortDescription:
        'Deep learning image classification experiments built with Convolutional Neural Networks (CNNs), TensorFlow, and Keras for multi-class visual recognition.',
      overview:
        'A collection of image classification workflows covering dataset preprocessing, CNN model architecture design, training evaluation, and prediction visualization.',
      highlights: [
        'Image preprocessing, normalization, and augmentation pipelines',
        'CNN architecture experiments built using TensorFlow and Keras',
        'Data analysis and performance tracking with NumPy and Pandas',
      ],
      technologies: ['Python', 'TensorFlow', 'Keras', 'CNN', 'NumPy', 'Pandas', 'Google Colab'],
      githubUrl: '',
      liveUrl: '',
    },
    {
      id: 'personal-expense-analyzer',
      title: 'Personal Expense Analyzer',
      category: 'tools',
      categoryLabel: 'Analytics & Tools',
      image: '/assets/images/project-expense-analyzer.svg',
      shortDescription:
        'An expense tracking and spending analysis tool that categorizes transactions and visualizes monthly financial patterns clearly.',
      overview:
        'Helps users log daily expenses, group spending by category, and monitor budget targets through clean charts and structured summaries.',
      highlights: [
        'Expense entry, categorization, and summary calculations',
        'Visual breakdown of spending habits across categories',
        'Filterable transaction history with responsive layout',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'MongoDB', 'Pandas'],
      githubUrl: '',
      liveUrl: '',
    },
    {
      id: 'ecommerce-website',
      title: 'E-commerce Website',
      category: 'fullstack',
      categoryLabel: 'Full-Stack & Web',
      image: '/assets/images/project-ecommerce.svg',
      shortDescription:
        'A full-stack online storefront featuring product listings, category browsing, shopping cart management, and JWT-secured backend APIs.',
      overview:
        'Built around modern full-stack patterns with RESTful endpoints, Mongoose data modeling, and responsive product and checkout flows.',
      highlights: [
        'Product catalog browsing with dynamic filtering and detail views',
        'Cart state management and structured order workflow',
        'REST API architecture with Express.js, MongoDB, and JWT Authentication',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'JWT Authentication'],
      githubUrl: '',
      liveUrl: '',
    },
  ],

  certifications: [
    {
      title: 'Python Certification',
      issuer: 'freeCodeCamp',
      date: '2025',
      notes: 'Completed Python programming course covering syntax, control structures, functions, and problem-solving exercises.',
    },
    {
      title: 'Introduction to Data Analysis using Microsoft Excel',
      issuer: 'Coursera',
      date: 'May 2025',
      notes: 'Learned data analysis techniques, formulas, functions, and visualization tools in Excel.',
    },
    {
      title: 'Business Analysis Process Management',
      issuer: 'Coursera',
      date: 'May 2025',
      notes: 'Studied business process modeling, analysis techniques, and process improvement strategies.',
    },
    {
      title: 'Introduction to AI in Azure',
      issuer: 'Microsoft',
      date: 'Jun 2025',
      notes: 'Acquired foundational knowledge of artificial intelligence concepts and Azure AI services.',
    },
    {
      title: 'C++ Programming – Beginners',
      issuer: 'Infosys Springboard',
      date: 'Mar 2025',
      notes: 'Completed foundational C++ programming course covering basic syntax, control structures, and problem-solving concepts.',
    },
    {
      title: 'Programming in C',
      issuer: 'Infosys Springboard',
      date: 'Nov 2024',
      notes: 'Gained knowledge of C programming fundamentals including data types, functions, and memory concepts.',
    },
  ],

  achievements: [],

  services: [
    {
      title: 'Website Development',
      description: 'Responsive, SEO-ready websites tailored for personal brands, portfolios, and businesses.',
    },
    {
      title: 'Frontend Development',
      description: 'Clean, accessible user interfaces built with semantic HTML, modern CSS, and interactive JavaScript.',
    },
    {
      title: 'Backend Development',
      description: 'Structured server-side applications using Node.js, Express.js, and secure JWT authentication.',
    },
    {
      title: 'Full-Stack Development',
      description: 'End-to-end MERN stack web applications connecting intuitive frontends with scalable backends.',
    },
    {
      title: 'API Integration',
      description: 'Design, documentation, and integration of reliable RESTful APIs and third-party services.',
    },
    {
      title: 'Database Integration',
      description: 'Schema modeling and persistence with MongoDB, Mongoose, Firebase, SQL, and MySQL.',
    },
    {
      title: 'Automation Solutions',
      description: 'Workflow and repetitive task automation using UiPath RPA and Microsoft Power Automate.',
    },
    {
      title: 'Basic AI/ML Solutions',
      description: 'Foundational computer vision, image classification, and data workflows with Python, TensorFlow, and OpenCV.',
    },
  ],
};
