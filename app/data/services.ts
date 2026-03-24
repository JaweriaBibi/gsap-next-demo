export interface Service {
  id: number
  title: string
  description: string
  icon: string
  features: string[]
  price: string
  period: string
}

export const services: Service[] = [
  {
    id: 1,
    title: "Web Development",
    description: "Custom websites and web applications built with modern technologies and best practices.",
    icon: "💻",
    features: ["Responsive Design", "Modern Frameworks", "SEO Optimization", "Performance Focused"],
    price: "$2,999",
    period: "project",
  },
  {
    id: 2,
    title: "Mobile Apps",
    description: "Native and cross-platform mobile applications for iOS and Android devices.",
    icon: "📱",
    features: ["iOS & Android", "Cross-platform", "App Store Deployment", "Push Notifications"],
    price: "$4,999",
    period: "project",
  },
  {
    id: 3,
    title: "UI/UX Design",
    description: "Beautiful and intuitive user interfaces designed with user experience in mind.",
    icon: "🎨",
    features: ["User Research", "Wireframing", "Prototyping", "Design Systems"],
    price: "$1,999",
    period: "project",
  },
  {
    id: 4,
    title: "E-commerce",
    description: "Complete e-commerce solutions with payment processing and inventory management.",
    icon: "🛒",
    features: ["Payment Integration", "Inventory Management", "Order Processing", "Analytics Dashboard"],
    price: "$3,999",
    period: "project",
  },
  {
    id: 5,
    title: "Digital Marketing",
    description: "Comprehensive digital marketing strategies to grow your online presence.",
    icon: "📈",
    features: ["SEO Strategy", "Social Media", "Content Marketing", "Analytics & Reporting"],
    price: "$1,499",
    period: "month",
  },
  {
    id: 6,
    title: "Consulting",
    description: "Expert technology consulting to help you make informed decisions.",
    icon: "💡",
    features: ["Technology Assessment", "Strategic Planning", "Architecture Review", "Best Practices"],
    price: "$199",
    period: "hour",
  },
]
