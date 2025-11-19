// All dummy data stored in objects and arrays

// Essential skills categories data
export const essentialSkills = [
    {
        id: 1,
        title: 'Generative AI',
        students: '1.7M+',
        imageColor: '#f5f1e8', // beige background
        illustration: 'generative-ai',
        backgroundImage: '/Screenshot 2025-11-19 004936.png'
    },
    {
        id: 2,
        title: 'IT Certifications',
        students: '14M+',
        imageColor: '#87ceeb', // sky blue background
        illustration: 'it-certifications',
        backgroundImage: '/Screenshot 2025-11-19 005355.png'
    },
    {
        id: 3,
        title: 'Data Science',
        students: '8.1M+',
        imageColor: '#e8e8e8', // light gray tiled background
        illustration: 'data-science',
        backgroundImage: '/Screenshot 2025-11-19 005433.png'
    }
];

// AI Career features data
export const aiFeatures = [
    {
        id: 1,
        icon: '✨',
        text: 'Learn AI and more'
    },
    {
        id: 2,
        icon: '▶',
        text: 'Practice with AI coaching'
    },
    {
        id: 3,
        icon: '🏆',
        text: 'Prep for a certification'
    },
    {
        id: 4,
        icon: '💡',
        text: 'Advance your career'
    }
];

// Category tabs data
export const categoryTabs = [
    { id: 1, name: 'Artificial Intelligence (AI)', active: true },
    { id: 2, name: 'Python' },
    { id: 3, name: 'Microsoft Excel' },
    { id: 4, name: 'AI Agents & Agentic AI' },
    { id: 5, name: 'Digital Marketing' },
    { id: 6, name: 'Amazon AWS' }
];

// Courses data - organized by category
export const coursesData = {
    1: [ // Artificial Intelligence (AI) courses
        {
            id: 1,
            title: 'The AI Engineer Course 2025: Complete AI Engineer Bootcamp',
            provider: '365 Careers',
            instructor: '365 Careers',
            rating: 4.6,
            ratingCount: 11725,
            price: 309.99,
            originalPrice: 349.99,
            badge: 'Bestseller',
            image: '/1990136_15e0_10.webp',
            hours: 29.5,
            level: 'All Levels',
            subtitles: true,
            updated: 'November 2025',
            keyTopics: 'Complete AI Engineer Training: Python, NLP, Transformers, LLMs, LangChain, Hugging Face, APIs',
            learningOutcomes: [
                'The course provides the entire toolbox you need to become an an AI Engineer',
                'Understand key Artificial Intelligence concepts and build a solid foundation',
                'Start coding in Python and learn how to use it for NLP and AI'
            ]
        },
        {
            id: 2,
            title: 'Intro to AI Agents and Agentic AI',
            provider: '365 Careers',
            instructor: '365 Careers',
            rating: 4.4,
            ratingCount: 1727,
            price: 309.99,
            originalPrice: 349.99,
            badge: 'Bestseller',
            image: '/6112535_7103.jpg',
            hours: 15.5,
            level: 'Beginner',
            subtitles: true,
            updated: 'October 2025',
            keyTopics: 'AI Agents, Agentic AI, Autonomous Systems, LLM Integration',
            learningOutcomes: [
                'Master the fundamentals of AI Agents and Agentic AI',
                'Build autonomous AI systems that can reason and act',
                'Integrate LLMs with agent frameworks'
            ]
        },
        {
            id: 3,
            title: 'Artificial Intelligence for Business + ChatGPT Prize [2025]',
            provider: 'Hadelin de Ponteves, Kirill Eremenko',
            instructor: 'Hadelin de Ponteves, Kirill Eremenko',
            rating: 4.4,
            ratingCount: 4856,
            price: 579.99,
            originalPrice: 719.99,
            badge: 'Premium',
            image: '/6342521_3968_2.webp',
            hours: 22.5,
            level: 'All Levels',
            subtitles: true,
            updated: 'September 2025',
            keyTopics: 'AI for Business, ChatGPT, Machine Learning, Business Applications',
            learningOutcomes: [
                'Apply AI solutions to real business problems',
                'Leverage ChatGPT and other AI tools for business growth',
                'Understand how to implement AI strategies in your organization'
            ]
        },
        {
            id: 4,
            title: 'AI Engineer Explorer Certificate Course',
            provider: 'School of AI',
            instructor: 'School of AI',
            rating: 4.5,
            ratingCount: 187,
            price: 309.99,
            originalPrice: 349.99,
            badge: 'Premium',
            image: '/6667275_efc1_3.webp',
            hours: 18.0,
            level: 'Intermediate',
            subtitles: true,
            updated: 'November 2025',
            keyTopics: 'AI Engineering, Certification Prep, Professional Development',
            learningOutcomes: [
                'Earn a recognized AI Engineer certificate',
                'Master essential AI engineering skills',
                'Prepare for professional AI engineering roles'
            ]
        },
        {
            id: 5,
            title: 'Machine Learning A-Z: Hands-On Python & R In Data Science',
            provider: 'Kirill Eremenko',
            instructor: 'Kirill Eremenko',
            rating: 4.6,
            ratingCount: 234567,
            price: 89.99,
            originalPrice: 199.99,
            badge: 'Bestseller',
            image: '/6791359_66d8_2.webp',
            hours: 44.5,
            level: 'All Levels',
            subtitles: true,
            updated: 'October 2025',
            keyTopics: 'Machine Learning, Python, R, Data Science, Algorithms',
            learningOutcomes: [
                'Master Machine Learning algorithms in Python and R',
                'Build real-world Machine Learning models',
                'Understand the theory behind Machine Learning'
            ]
        }
    ],
    2: [ // Python courses
        {
            id: 6,
            title: 'Complete Python Bootcamp From Zero to Hero in Python',
            instructor: 'Jose Portilla',
            rating: 4.6,
            ratingCount: 123456,
            price: 89.99,
            originalPrice: 199.99
        },
        {
            id: 7,
            title: '100 Days of Code: The Complete Python Pro Bootcamp',
            instructor: 'Dr. Angela Yu',
            rating: 4.7,
            ratingCount: 234567,
            price: 84.99,
            originalPrice: 179.99
        },
        {
            id: 8,
            title: 'Python for Data Science and Machine Learning Bootcamp',
            instructor: 'Jose Portilla',
            rating: 4.6,
            ratingCount: 156789,
            price: 89.99,
            originalPrice: 199.99
        },
        {
            id: 9,
            title: 'Learn Python Programming Masterclass',
            instructor: 'Tim Buchalka',
            rating: 4.5,
            ratingCount: 98765,
            price: 79.99,
            originalPrice: 189.99
        },
        {
            id: 10,
            title: 'Python for Everybody Specialization',
            instructor: 'Charles Severance',
            rating: 4.8,
            ratingCount: 345678,
            price: 94.99,
            originalPrice: 209.99
        }
    ],
    3: [ // Microsoft Excel courses
        {
            id: 11,
            title: 'Microsoft Excel - Excel from Beginner to Advanced',
            instructor: 'Kyle Pew',
            rating: 4.7,
            ratingCount: 456789,
            price: 84.99,
            originalPrice: 179.99
        },
        {
            id: 12,
            title: 'Excel Essentials: The Complete Excel Series - Level 1, 2 & 3',
            instructor: 'Alan Jarvis',
            rating: 4.6,
            ratingCount: 234567,
            price: 89.99,
            originalPrice: 199.99
        },
        {
            id: 13,
            title: 'Microsoft Excel - Advanced Excel Formulas & Functions',
            instructor: 'Chris Dutton',
            rating: 4.7,
            ratingCount: 198765,
            price: 84.99,
            originalPrice: 179.99
        },
        {
            id: 14,
            title: 'Excel Skills for Business: Essentials',
            instructor: 'Nicky Bull',
            rating: 4.8,
            ratingCount: 123456,
            price: 94.99,
            originalPrice: 209.99
        },
        {
            id: 15,
            title: 'Microsoft Excel - Data Visualization, Excel Charts & Graphs',
            instructor: 'Maven Analytics',
            rating: 4.6,
            ratingCount: 87654,
            price: 79.99,
            originalPrice: 189.99
        }
    ],
    4: [ // AI Agents & Generative AI courses
        {
            id: 16,
            title: 'ChatGPT Masterclass: A Complete ChatGPT Guide for Beginners!',
            instructor: 'Phil Ebiner',
            rating: 4.7,
            ratingCount: 345678,
            price: 84.99,
            originalPrice: 179.99
        },
        {
            id: 17,
            title: 'Build AI Agents with LangChain & OpenAI: Complete Guide',
            instructor: 'Lazy Programmer',
            rating: 4.6,
            ratingCount: 234567,
            price: 89.99,
            originalPrice: 199.99
        },
        {
            id: 18,
            title: 'The Complete Generative AI Course: ChatGPT, Midjourney & More',
            instructor: 'Phil Ebiner',
            rating: 4.7,
            ratingCount: 156789,
            price: 84.99,
            originalPrice: 179.99
        },
        {
            id: 19,
            title: 'LangChain & Vector DBs: Build AI Agents with LangChain',
            instructor: 'Lazy Programmer',
            rating: 4.6,
            ratingCount: 98765,
            price: 79.99,
            originalPrice: 189.99
        },
        {
            id: 20,
            title: 'OpenAI API: Complete OpenAI Course with 5 Real World Projects',
            instructor: 'Lazy Programmer',
            rating: 4.7,
            ratingCount: 123456,
            price: 84.99,
            originalPrice: 179.99
        }
    ],
    5: [ // Digital Marketing courses
        {
            id: 21,
            title: 'The Complete Digital Marketing Course - 12 Courses in 1',
            instructor: 'Rob Percival',
            rating: 4.6,
            ratingCount: 456789,
            price: 89.99,
            originalPrice: 199.99
        },
        {
            id: 22,
            title: 'Digital Marketing Masterclass - 23 Marketing Courses in 1',
            instructor: 'Phil Ebiner',
            rating: 4.7,
            ratingCount: 345678,
            price: 84.99,
            originalPrice: 179.99
        },
        {
            id: 23,
            title: 'Google Ads (AdWords) Certification Course - 2024',
            instructor: 'Isaac Rudansky',
            rating: 4.6,
            ratingCount: 234567,
            price: 89.99,
            originalPrice: 199.99
        },
        {
            id: 24,
            title: 'Facebook Ads & Facebook Marketing Mastery 2024',
            instructor: 'Marty F. Davis',
            rating: 4.7,
            ratingCount: 198765,
            price: 84.99,
            originalPrice: 179.99
        },
        {
            id: 25,
            title: 'SEO Training Course: SEO For Wordpress Websites 2024',
            instructor: 'Darrel Wilson',
            rating: 4.6,
            ratingCount: 123456,
            price: 79.99,
            originalPrice: 189.99
        }
    ],
    6: [ // Amazon AWS courses
        {
            id: 26,
            title: 'AWS Certified Solutions Architect - Associate 2024',
            instructor: 'Ryan Kroonenburg',
            rating: 4.6,
            ratingCount: 234567,
            price: 89.99,
            originalPrice: 199.99
        },
        {
            id: 27,
            title: 'Ultimate AWS Certified Solutions Architect Associate',
            instructor: 'Stephane Maarek',
            rating: 4.7,
            ratingCount: 345678,
            price: 84.99,
            originalPrice: 179.99
        },
        {
            id: 28,
            title: 'AWS Certified Cloud Practitioner 2024',
            instructor: 'Stephane Maarek',
            rating: 4.6,
            ratingCount: 198765,
            price: 79.99,
            originalPrice: 189.99
        },
        {
            id: 29,
            title: 'AWS Certified Developer - Associate 2024',
            instructor: 'Ryan Kroonenburg',
            rating: 4.7,
            ratingCount: 123456,
            price: 84.99,
            originalPrice: 179.99
        },
        {
            id: 30,
            title: 'AWS Certified SysOps Administrator - Associate',
            instructor: 'Stephane Maarek',
            rating: 4.6,
            ratingCount: 98765,
            price: 89.99,
            originalPrice: 199.99
        }
    ]
};

// Trusted companies data
export const trustedCompanies = [
    { id: 1, name: 'Volkswagen' },
    { id: 2, name: 'Samsung' },
    { id: 3, name: 'Cisco' },
    { id: 4, name: 'Vimeo' },
    { id: 5, name: 'HP' },
    { id: 6, name: 'Citi' },
    { id: 7, name: 'Ericsson' }
];

