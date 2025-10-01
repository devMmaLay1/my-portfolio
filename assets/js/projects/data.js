// Project data for the portfolio
const projectData = [
    {
        id: 1,
        title: "Olokode Elijah Portfolio",
        description: "Professional portfolio website for Olokode Elijah - Frontend Developer",
        longDescription: "This portfolio showcases Elijah's skills, projects, and experience as a frontend developer with 3 years of experience building responsive, user-friendly web applications.",
        category: "websites",
        image: "./assets/projects-info/Professional portfolio website for Olokode Elijah - Frontend Developer/imgs/coverimage.png",
        images: [
            "./assets/projects-info/Professional portfolio website for Olokode Elijah - Frontend Developer/imgs/coverimage.png",
            "./assets/projects-info/Professional portfolio website for Olokode Elijah - Frontend Developer/imgs/thumbnail1.png",
            "./assets/projects-info/Professional portfolio website for Olokode Elijah - Frontend Developer/imgs/thumbnail2.png",
            "./assets/projects-info/Professional portfolio website for Olokode Elijah - Frontend Developer/imgs/thumbnail3.png"
        ],
        status: "live",
        type: "Website",
        typeIcon: "fas fa-globe",
        tags: ["HTML5", "Tailwind CSS", "Vanilla JavaScript", "Font Awesome"],
        features: [
            "Responsive design (mobile-first)",
            "Smooth scrolling navigation",
            "Clean, professional aesthetic",
            "Project showcase with carousel on mobile",
            "Contact form integration",
            "SEO optimized",
            "Accessibility compliant"
        ],
        liveDemoUrl: "https://devmmalay1.github.io/Olokode-Elijah-Portfolio/",
        githubUrl: "https://github.com/devMmaLay1/Olokode-Elijah-Portfolio.git",
        detailsUrl: "#"
    },
    {
        id: 2,
        title: "Mobile App UI Design",
        description: "Modern mobile app interface design for a fitness tracking application with intuitive navigation.",
        longDescription: "Modern mobile app interface design for a fitness tracking application with intuitive navigation. Built with clean HTML, CSS, and JavaScript with focus on performance and accessibility.",
        category: "figma",
        image: "./assets/images/mmaAnime1.png",
        images: [
            "./assets/images/mmaAnime1.png",
            "./assets/images/mmaAnime1.png",
            "./assets/images/mmaAnime1.png",
            "./assets/images/mmaAnime1.png"
        ],
        status: "live",
        type: "Figma Design",
        typeIcon: "fab fa-figma",
        tags: ["Figma", "UI/UX", "Prototyping", "Mobile", "Fitness"],
        features: [
            "Intuitive user interface design",
            "Interactive prototypes for user testing",
            "Design system with consistent components",
            "Mobile-first responsive approach",
            "Accessibility compliant design",
            "Exportable assets for development"
        ],
        liveDemoUrl: "#",
        githubUrl: "#",
        detailsUrl: "#",
        locked: true // Locked because not available yet
    },
    {
        id: 3,
        title: "Task Management App",
        description: "Android application for task management with reminder notifications and progress tracking.",
        longDescription: "Android application for task management with reminder notifications and progress tracking. Built with clean HTML, CSS, and JavaScript with focus on performance and accessibility.",
        category: "mobile",
        image: "./assets/images/mmaAnime1.png",
        images: [
            "./assets/images/mmaAnime1.png",
            "./assets/images/mmaAnime1.png",
            "./assets/images/mmaAnime1.png",
            "./assets/images/mmaAnime1.png"
        ],
        status: "in-development",
        type: "Mobile App",
        typeIcon: "fas fa-mobile-alt",
        tags: ["Kotlin", "Android", "Firebase", "Task Management", "Notifications"],
        features: [
            "Task creation and organization",
            "Reminder notifications",
            "Progress tracking and analytics",
            "Cross-device synchronization",
            "Offline functionality",
            "Intuitive user interface"
        ],
        liveDemoUrl: "#",
        githubUrl: "#",
        detailsUrl: "#",
        locked: true // Locked because not available yet
    },
    {
        id: 4,
        title: "MiraEdits",
        description: "A high-performance, mobile-first portfolio website showcasing professional video editing services with comprehensive performance optimizations.",
        longDescription: "A modern, mobile-friendly portfolio website for a professional video editor, featuring a project gallery, service details, and a contact form. This website includes comprehensive performance optimizations such as lazy loading, WebP support, video optimization, responsive images, critical resource preloading, and production minification. It also features user experience enhancements like dark/light mode detection, mobile navigation, smooth scrolling, loading states, and error handling.",
        category: "websites",
        image: "./assets/projects-info/MiraEdits/imgs/coverimage.png",
        images: [
            "./assets/projects-info/MiraEdits/imgs/coverimage.png",
            "./assets/projects-info/MiraEdits/imgs/thumbnail1.png",
            "./assets/projects-info/MiraEdits/imgs/thumbnail2.png",
            "./assets/projects-info/MiraEdits/imgs/thumbnail3.png"
        ],
        status: "live",
        type: "Website",
        typeIcon: "fas fa-globe",
        tags: ["HTML5", "CSS3", "JavaScript", "Performance Optimization", "Mobile-First"],
        features: [
            "Hero Section: Dynamic video background with mobile optimization",
            "About Section: Skills showcase with interactive elements",
            "Services Section: Detailed service offerings with pricing",
            "Work Portfolio: Filterable project gallery",
            "Contact Section: Form validation with real-time feedback",
            "Performance Features: Lazy Loading, WebP Support, Video Optimization, Responsive Images, Critical Resource Preloading, Production Minification",
            "User Experience: Dark/Light Mode, Mobile Navigation, Smooth Scrolling, Loading States, Error Handling"
        ],
        liveDemoUrl: "https://devmmalay1.github.io/MiraEdits/",
        githubUrl: "https://github.com/devMmaLay1/MiraEdits.git",
        detailsUrl: "#"
    },
    {
        id: 5,
        title: "E-Learning Dashboard",
        description: "Interactive dashboard design for an online learning platform with course progress tracking and analytics.",
        category: "figma",
        image: "./assets/images/mmaAnime1.png",
        status: "completed",
        type: "Figma Design",
        typeIcon: "fab fa-figma",
        tags: ["Figma", "UI/UX", "Dashboard"],
        liveDemoUrl: "#",
        detailsUrl: "#",
        locked: true // Locked because not available yet
    },
    {
        id: 6,
        title: "Weather Forecast App",
        description: "Cross-platform mobile application providing accurate weather forecasts with location-based services and push notifications.",
        category: "mobile",
        image: "./assets/images/mmaAnime1.png",
        status: "live",
        type: "Mobile App",
        typeIcon: "fas fa-mobile-alt",
        tags: ["React Native", "API Integration", "Geolocation"],
        liveDemoUrl: "#",
        detailsUrl: "#",
        locked: true // Locked because not available yet
    },
    {
        id: 7,
        title: "Crunchy Delights",
        description: "A company that creates delicious, healthy snacks made with love and the finest natural ingredients. They offer a range of all-natural snacks that are as good for you as they are delicious.",
        longDescription: "Discover healthy recipes, cooking tips, and delicious meal ideas at Crunchy Delights. Fresh, nutritious, and easy recipes that make clean eating fun.",
        category: "websites",
        image: "./assets/projects-info/Crunchy Delights  Premium Snacks/imgs/coverimage.png",
        images: [
            "./assets/projects-info/Crunchy Delights  Premium Snacks/imgs/coverimage.png",
            "./assets/projects-info/Crunchy Delights  Premium Snacks/imgs/thumbnail1.png",
            "./assets/projects-info/Crunchy Delights  Premium Snacks/imgs/thumbnail2.png",
            "./assets/projects-info/Crunchy Delights  Premium Snacks/imgs/thumbnail3.png"
        ],
        status: "live",
        type: "Website",
        typeIcon: "fas fa-globe",
        tags: ["HTML5", "CSS3", "JavaScript", "Google Fonts", "Font Awesome"],
        features: [
            "Responsive Design with mobile-friendly layout and hamburger menu",
            "Clean, attractive hero section with call-to-action",
            "Feature cards highlighting key selling points",
            "Recipe cards with detailed nutrition information",
            "Newsletter subscription form with email validation",
            "Social media integration in footer",
            "Interactive elements (save/print recipes)",
            "Proper semantic HTML structure with ARIA labels for accessibility",
            "Clear navigation with links to key sections",
            "Prominent discount offer (15% off first order)",
            "Product-focused messaging with clear calls-to-action"
        ],
        liveDemoUrl: "https://devmmalay1.github.io/-Crunchy-Delights-v1/",
        githubUrl: "https://github.com/devMmaLay1/-Crunchy-Delights-v1.git",
        detailsUrl: "#"
    },
    {
        id: 8,
        title: "Banking App UI",
        description: "Modern UI design for a mobile banking application with secure authentication and financial transaction features.",
        category: "figma",
        image: "./assets/images/mmaAnime1.png",
        status: "completed",
        type: "Figma Design",
        typeIcon: "fab fa-figma",
        tags: ["Figma", "UI/UX", "Finance"],
        liveDemoUrl: "#",
        detailsUrl: "#",
        locked: true // Locked because not available yet
    },
    {
        id: 9,
        title: "Fitness Tracker",
        description: "Mobile application for tracking workouts, nutrition, and health metrics with personalized recommendations.",
        category: "mobile",
        image: "./assets/images/mmaAnime1.png",
        status: "in-development",
        type: "Mobile App",
        typeIcon: "fas fa-mobile-alt",
        tags: ["Flutter", "Dart", "Health APIs"],
        liveDemoUrl: "#",
        detailsUrl: "#",
        locked: true // Locked because not available yet
    },
    {
        id: 10,
        title: "LEX - Premium Sneaker Landing Page",
        description: "Lex Shoe — an e-commerce style landing page for a shoe brand.",
        longDescription: "LEX is a modern, responsive landing page for a premium sneaker brand that combines cutting-edge design with exceptional user experience. Built with a focus on performance, accessibility, and visual appeal, this project showcases the future of footwear e-commerce.",
        category: "websites",
        image: "./assets/projects-info/LEX - Premium Sneaker Landing Page/imgs/coverimage.png",
        images: [
            "./assets/projects-info/LEX - Premium Sneaker Landing Page/imgs/coverimage.png",
            "./assets/projects-info/LEX - Premium Sneaker Landing Page/imgs/thumbnail1.png",
            "./assets/projects-info/LEX - Premium Sneaker Landing Page/imgs/thumbnail2.png",
            "./assets/projects-info/LEX - Premium Sneaker Landing Page/imgs/thumbnail3.png"
        ],
        status: "live",
        type: "Website",
        typeIcon: "fas fa-globe",
        tags: ["HTML5", "CSS3", "JavaScript", "Google Fonts", "Font Awesome"],
        features: [
            "Fully responsive design across all devices (mobile, tablet, desktop)",
            "Dark/Light Mode with intelligent theme switching and user preference persistence",
            "Smooth CSS3 animations and transitions for enhanced user experience",
            "Custom typography using Google Fonts (Space Grotesk) for modern aesthetics",
            "Auto-rotating hero slideshow with manual navigation controls",
            "Responsive hamburger menu with smooth transitions",
            "Multi-field contact form with validation and honeypot spam protection",
            "Live chat widget interface for customer support",
            "Expandable brand story section with Schema.org structured data",
            "SEO optimized with semantic HTML, meta tags, and Schema.org markup",
            "Performance optimized with lazy loading images and optimized assets",
            "Accessibility compliant with ARIA labels, keyboard navigation, and screen reader support",
            "Cross-browser compatibility with all modern browsers"
        ],
        liveDemoUrl: "https://devmmalay1.github.io/LEX---Premium-Sneaker-Collection/",
        githubUrl: "https://github.com/devMmaLay1/LEX---Premium-Sneaker-Collection.git",
        detailsUrl: "#"
    },
    {
        id: 11,
        title: "Fintra - Banking",
        description: "Fintra is a modern banking website that provides secure, fast, and reliable online banking services designed for today's digital world.",
        longDescription: "Fintra is a modern banking landing page designed with cutting-edge web technologies. It features a responsive, professional layout tailored for financial services, including sections for the hero value proposition, features, testimonials, trusted partners, and team profiles. The design highlights security, usability, and innovation, with smooth animations, interactive elements, and a cohesive blue–purple color palette that delivers a sleek, contemporary banking experience for individuals and businesses alike.",
        category: "websites",
        image: "./assets/projects-info/Fintra Banking Landing Page/imgs/coverimage.png",
        images: [
            "./assets/projects-info/Fintra Banking Landing Page/imgs/coverimage.png",
            "./assets/projects-info/Fintra Banking Landing Page/imgs/thumbnail1.png",
            "./assets/projects-info/Fintra Banking Landing Page/imgs/thumbnail2.png",
            "./assets/projects-info/Fintra Banking Landing Page/imgs/thumbnail3.png"
        ],
        status: "live",
        type: "Website",
        typeIcon: "fas fa-globe",
        tags: ["Tailwind CSS", "Alpine.js", "AOS", "Lucide Icons", "Swiper.js", "Lenis", "GSAP", "Sonner", "Google Fonts"],
        features: [
            "Fully Responsive Design: Mobile-first approach with breakpoints for all device sizes",
            "Interactive Navigation: Mega dropdown menu with hover effects and smooth transitions",
            "Animated Components: Scroll-triggered animations using AOS library",
            "Smooth Scrolling: Enhanced scrolling experience with Lenis",
            "Testimonial Carousel: Swiper.js implementation for customer testimonials",
            "Modern UI Components: Cards, buttons, and interactive elements with hover effects",
            "Gradient Text Effects: Custom brand text gradients matching the logo colors",
            "Social Media Integration: Footer with social media links",
            "Accessibility Features: Proper semantic HTML, ARIA labels, and focus states",
            "Performance Optimized: Font preloading and efficient CSS/JS delivery",
            "Cross-Browser Compatibility: Vendor prefixing and modern CSS features",
            "Modular Architecture: Well-organized code structure with separation of concerns"
        ],
        liveDemoUrl: "https://fintrabanking.vercel.app/",
        githubUrl: "https://github.com/devMmaLay1/Fintra-Banking-Landing-Page.git",
        detailsUrl: "#"
    }
];

// Function to get all projects
function getAllProjects() {
    return projectData;
}

// Function to get projects by category
function getProjectsByCategory(category) {
    if (category === 'all') {
        return projectData;
    }
    return projectData.filter(project => project.category === category);
}

// Function to get a project by ID
function getProjectById(id) {
    return projectData.find(project => project.id === id);
}

// Expose functions globally
window.getAllProjects = getAllProjects;
window.getProjectsByCategory = getProjectsByCategory;
window.getProjectById = getProjectById;