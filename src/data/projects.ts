export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  additionalImages?: string[];
  fullDescription: string;
  challenge: string;
  solution: string;
  results: string[];
  tools: string[];
  year: string;
  link?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "FinanceFlow Mobile App",
    category: "Mobile App Design",
    description: "A comprehensive personal finance management app with AI-powered insights",
    image: "https://images.unsplash.com/photo-1629697776809-f37ceac39e77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBtb2NrdXB8ZW58MXx8fHwxNzYwNDA0MzcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    additionalImages: [
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzYwNTA1MTgzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcHAlMjB3aXJlZnJhbWUlMjBkZXNpZ258ZW58MXx8fHwxNzYwNTA1MTgzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    fullDescription:
      "FinanceFlow is a mobile application designed to help users take control of their personal finances through intuitive tracking, budgeting, and AI-powered insights. The app simplifies complex financial data into actionable information.",
    challenge:
      "Users found existing finance apps overwhelming with too many features and complex interfaces. They needed a solution that was simple yet powerful enough to handle their financial tracking needs.",
    solution:
      "We created a clean, card-based interface with a focus on visual data representation. The design prioritizes the most important information while keeping advanced features accessible but not intrusive.",
    results: [
      "95% user satisfaction rate in initial testing",
      "40% increase in daily active users compared to previous version",
      "Average session time increased by 3 minutes",
      "Featured in App Store as 'App of the Day'",
    ],
    tools: ["Figma", "Principle", "Adobe Illustrator", "Maze"],
    year: "2024",
    link: "#",
  },
  {
    id: 2,
    title: "CloudSync Dashboard",
    category: "Web Application",
    description: "Enterprise dashboard for cloud infrastructure management and monitoring",
    image: "https://images.unsplash.com/photo-1757310998437-b2e8a7bd2e97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwaW50ZXJmYWNlJTIwZGVzaWdufGVufDF8fHx8MTc2MDQxNzkwOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    additionalImages: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXNoYm9hcmQlMjBhbmFseXRpY3N8ZW58MXx8fHwxNzYwNTA1MTgzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1557804506-669a67965ba0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1c2VyJTIwaW50ZXJmYWNlJTIwbW9ja3VwfGVufDF8fHx8MTc2MDUwNTE4M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    fullDescription:
      "CloudSync is a comprehensive dashboard that allows DevOps teams to monitor, manage, and optimize their cloud infrastructure across multiple providers. The platform brings together data from AWS, Azure, and Google Cloud into one unified interface.",
    challenge:
      "DevOps teams were struggling with fragmented tools and inconsistent interfaces across different cloud providers. They needed a single source of truth that could handle complex data visualization while remaining easy to navigate.",
    solution:
      "We designed a modular dashboard system with customizable widgets and a dark mode interface optimized for long working sessions. The design system was built to scale with new features and integrations.",
    results: [
      "Reduced average task completion time by 60%",
      "Increased team productivity by 35%",
      "99.9% uptime monitoring accuracy",
      "Adopted by Fortune 500 companies",
    ],
    tools: ["Figma", "Framer", "After Effects", "UserTesting"],
    year: "2024",
    link: "#",
  },
  {
    id: 3,
    title: "MindfulMe Wellness Platform",
    category: "Product Design",
    description: "Holistic wellness platform focused on mental health and meditation",
    image: "https://images.unsplash.com/photo-1750056393331-82e69d28c9d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMHdlYnNpdGUlMjBkZXNpZ258ZW58MXx8fHwxNzYwNTAyODQzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    additionalImages: [
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpdGF0aW9uJTIwYXBwJTIwaW50ZXJmYWNlfGVufDF8fHx8MTc2MDUwNTE4M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    fullDescription:
      "MindfulMe is a wellness platform that combines meditation, breathing exercises, and mental health resources in one calming, accessible space. The platform was designed to reduce anxiety and promote mindfulness through thoughtful UX.",
    challenge:
      "Mental health apps often feel clinical or overwhelming. Users needed a warm, inviting space that felt supportive rather than judgmental, while still providing professional resources.",
    solution:
      "We created a serene design language with soft colors, gentle animations, and empathetic microcopy. The information architecture was carefully structured to guide users without overwhelming them.",
    results: [
      "4.8-star rating across app stores",
      "200,000+ active monthly users",
      "Average meditation completion rate of 87%",
      "Winner of Good Design Award 2024",
    ],
    tools: ["Figma", "Protopie", "Illustrator", "Optimal Workshop"],
    year: "2024",
    link: "#",
  },
  {
    id: 4,
    title: "ShopLocal Marketplace",
    category: "E-commerce Platform",
    description: "Community-driven marketplace connecting local artisans with consumers",
    image: "https://images.unsplash.com/photo-1721714933699-1a7650a79754?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1eCUyMGRlc2lnbiUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NjA0NTU1NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    additionalImages: [
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjBzaG9wcGluZ3xlbnwxfHx8fDE3NjA1MDUxODN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    fullDescription:
      "ShopLocal is an e-commerce platform that helps local artisans and small businesses reach customers in their community. The platform emphasizes storytelling and personal connections between makers and buyers.",
    challenge:
      "Small businesses struggled to compete with large e-commerce platforms. They needed a way to showcase their unique stories and build customer relationships, not just sell products.",
    solution:
      "We designed a platform that puts the artisan's story front and center, with rich media galleries, video introductions, and community features. The checkout process was streamlined while maintaining the personal touch.",
    results: [
      "1,000+ local artisans onboarded in first 6 months",
      "Average order value 45% higher than industry standard",
      "92% seller retention rate",
      "Expanded to 15 cities nationwide",
    ],
    tools: ["Figma", "Sketch", "InVision", "Hotjar"],
    year: "2023",
    link: "#",
  },
];
