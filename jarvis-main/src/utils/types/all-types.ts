import { StaticImageData } from 'next/image';

// This is for services cards data and type definition
type ServiceCard = {
    id: string;
    number: string;
    title: string;
    description: string;
}

const servicesCards: ServiceCard[] = [
    {
        id: 'service-1',
        number:"01",
        title: 'Custom AI Web Applications',
        description: 'Tailored solutions that integrate seamlessly with your business processes.',
    },
    {
        id: 'service-2',
        number:"02",
        title: 'Edge AI for Drones',
        description: 'Real-time processing and autonomous decision-making capabilities.',
    },
    {
        id: 'service-3',
        number:"03",
        title: 'AI/ML/Computer Vision',
        description: 'Tailored solutions that integrate seamlessly with your business processes.',
    },
]

// This is for projects cards data and type definition
type Projects = {
    id: string;
    title: string;
    image: string | StaticImageData;
    description?: string;
    problem?: string;
    solution?: string;
    impact?: string;
}

const projects: Projects[] = [
    {
        id: 'project-1',
        title: 'Project-1',
        image: "/images/project.png",
        description: "We built an AI-powered computer vision system that tracks in-store customer behavior, helping retailers optimize layouts and boost sales with real-time insights.",
        problem: "Retailers struggle to understand in-store customer behavior, leading to suboptimal store layouts and missed sales opportunities.",
        solution: "Developed an AI-powered computer vision system that tracks and analyzes customer movements and interactions within the store environment.",
        impact: "Increased sales by 15% through optimized store layouts and improved customer engagement based on real-time behavioral insights."
    },
    {
        id: 'project-2',
        title: 'Project-2',
        image: "/images/project-2.jpg",
        description: "Developed an AI-driven predictive maintenance platform for manufacturing equipment, reducing downtime by 30% and saving costs through early fault detection and optimized maintenance scheduling.",
        problem: "Manufacturing plants face costly downtime due to unexpected equipment failures and inefficient maintenance schedules.",
        solution: "Created an AI-driven predictive maintenance platform that analyzes equipment data to forecast potential failures and recommend optimal maintenance times.",
        impact: "Reduced equipment downtime by 30% and maintenance costs by 20% through proactive fault detection and scheduling."
    },
    {
        id: 'project-3',
        title: 'Project-3',
        image: "/images/project-3.jpg",
        description: "Implemented an AI-powered customer support chatbot that handles 70% of inquiries autonomously, improving response times and customer satisfaction for a leading e-commerce platform.",
        problem: "E-commerce platforms struggle with high volumes of customer inquiries, leading to long response times and decreased satisfaction.",
        solution: "Deployed an AI-powered chatbot capable of understanding and responding to a wide range of customer questions and issues.",
        impact: "Handled 70% of customer inquiries autonomously, reducing response times by 50% and increasing customer satisfaction scores by 25%.",
    },
    {
        id: 'project-4',
        title: 'Project-4',
        image: "/images/project.png",
        description: "We developed an AI-based fraud detection system for a financial services company, reducing fraudulent transactions by 40% and enhancing security through real-time analysis and alerts.",
        problem: "Financial institutions face significant losses due to fraudulent transactions and need robust detection systems.",
        solution: "Created an AI-based fraud detection system that analyzes transaction patterns in real-time to identify and flag suspicious activities.",
        impact: "Reduced fraudulent transactions by 40% and improved overall security with real-time monitoring and alerts.",
    },
    {
        id: 'project-5',
        title: 'Project-5',
        image: "/images/project-2.jpg",
        description: "Built an AI-powered personalized learning platform that adapts to individual student needs, improving engagement and learning outcomes by 35% in K-12 education.",
        problem: "Traditional educational platforms often fail to address individual learning styles, leading to disengagement and subpar outcomes.",
        solution: "Developed an AI-powered platform that personalizes learning content and pace based on student performance and preferences.",
        impact: "Increased student engagement and learning outcomes by 35% through tailored educational experiences.",
    },
    {
        id: 'project-6',
        title: 'Project-6',
        image: "/images/project-3.jpg",
        description: "Created an AI-driven supply chain optimization tool that improved demand forecasting accuracy by 25%, reducing inventory costs and enhancing delivery efficiency for a global logistics company.",    
        problem: "Logistics companies struggle with inaccurate demand forecasting, leading to excess inventory and inefficient deliveries.",
        solution: "Implemented an AI-driven tool that analyzes historical data and market trends to enhance demand forecasting accuracy.",
        impact: "Improved forecasting accuracy by 25%, reducing inventory costs by 15% and enhancing delivery efficiency.",
    },
]

//This is for testimonials data and type definition
type TestimonialCard = {
    id: string;
    image: string | StaticImageData;
    name: string;
    feedback: string;
}

const testimonialCards: TestimonialCard[] = [
    {
        id: 'testimonial-1',
        image:"/images/testimonial-img.jpg",
        name: 'Michael Carter',
        feedback: '“Jarvis turned our complex idea into a seamless AI product that exceeded expectations.”',
    },
    {
        id: 'testimonial-2',
        image:"/images/testimonial-img.jpg",
        name: 'Aisha Thompson',
        feedback: '“Working with Jarvis felt like adding an in-house innovation team to our company.”',
    },
    {
        id: 'testimonial-3',
        image:"/images/testimonial-img.jpg",
        name: 'Aniel Kim',
        feedback: '“Their AI solutions didn\'t just work they scaled effortlessly with our growth.”',
    },
]

export { servicesCards, projects, testimonialCards };
