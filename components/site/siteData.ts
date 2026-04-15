export type ServiceCard = {
  title: string;
  description: string;
  icon: string;
};

export type PortfolioItem = {
  title: string;
  category: "Rentals" | "Cloud" | "Security" | "Software";
  summary: string;
  image: string;
};

export type SolutionDetail = {
  slug: string;
  title: string;
  summary: string;
  image: string;
  features: string[];
  process: string[];
  caseStudy: string;
  techStack: string[];
};

export type ProductItem = {
  name: string;
  category:
    | "Laptops"
    | "Desktops"
    | "Servers"
    | "Printers"
    | "CCTV"
    | "Firewall"
    | "Software License";
  description: string;
  image: string;
};

export const navItems = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: "/solutions" },
  { label: "Categories", href: "/categories" },
  { label: "Products", href: "/products" },
  { label: "Brands", href: "/brands" },
  { label: "About", href: "/about" },
];

export const serviceHighlights: ServiceCard[] = [
  {
    title: "Expert Team",
    description:
      "Certified architects, support engineers, and implementation experts driving measurable IT outcomes.",
    icon: "01",
  },
  {
    title: "Innovative Solutions",
    description:
      "From CRM acceleration to smart-factory automation, we build future-ready systems for scale.",
    icon: "02",
  },
  {
    title: "24/7 Support",
    description:
      "Round-the-clock monitoring, SLA-backed service desk, and proactive issue resolution.",
    icon: "03",
  },
];

export const portfolioItems: PortfolioItem[] = [
  {
    title: "Startup Device Fleet Rental",
    category: "Rentals",
    summary: "Deployed 150 laptops in 72 hours with managed support.",
    image: "/laptop-Co6QAE6o.jpg",
  },
  {
    title: "Retail CRM Modernization",
    category: "Software",
    summary: "Unified customer profiles across 40 outlets and digital touchpoints.",
    image: "/software_developer-CPAdRrPf.jpg",
  },
  {
    title: "Cloud Data Center Shift",
    category: "Cloud",
    summary: "Cut infrastructure overhead by 33% with staged cloud migration.",
    image: "/cloud-Cj0CXGR7.jpg",
  },
  {
    title: "Managed SOC Enablement",
    category: "Security",
    summary: "Implemented endpoint protection and SIEM for continuous threat visibility.",
    image: "/network_security-C9uiAZ6X.jpg",
  },
  {
    title: "Disaster Recovery Blueprint",
    category: "Cloud",
    summary: "Achieved 99.95% service continuity with automated DR drills.",
    image: "/disaster_recovery-CwE67e52.jpg",
  },
  {
    title: "Smart Branch Security",
    category: "Security",
    summary: "Integrated firewall and CCTV analytics across multi-site operations.",
    image: "/data_center-hz69sx-E.jpg",
  },
];

export const solutions: SolutionDetail[] = [
  {
    slug: "crm-development",
    title: "CRM Development for Retail",
    summary:
      "Custom CRM workflows for lead capture, loyalty, and omnichannel customer journeys.",
    image: "/software_developer-CPAdRrPf.jpg",
    features: [
      "Customer 360 with profile unification",
      "Sales pipeline automation and alerts",
      "Campaign and loyalty management",
      "POS and eCommerce integration",
    ],
    process: [
      "Discovery and process mapping",
      "Architecture and module design",
      "Implementation and migration",
      "Training, analytics, and optimization",
    ],
    caseStudy:
      "A retail chain improved repeat purchases by 28% within six months after CRM rollout.",
    techStack: ["Next.js", "Node.js", "PostgreSQL", "Redis", "Power BI"],
  },
  {
    slug: "iot-smart-factory",
    title: "IoT Smart Factory",
    summary:
      "Sensor-driven production intelligence for uptime, quality, and predictive operations.",
    image: "/IoT-BVZ2iHFo.jpg",
    features: [
      "Machine telemetry and OEE tracking",
      "Predictive maintenance alerts",
      "Energy and utility analytics",
      "Edge dashboard and central command view",
    ],
    process: [
      "Plant walkthrough and baseline metrics",
      "Sensor network and gateway setup",
      "Platform integration and dashboards",
      "Continuous tuning and KPI governance",
    ],
    caseStudy:
      "A manufacturing client reduced unplanned downtime by 24% in the first quarter.",
    techStack: ["MQTT", "InfluxDB", "Python", "Grafana", "Azure IoT"],
  },
  {
    slug: "cloud-migration",
    title: "Cloud Migration",
    summary:
      "Secure migration strategy from legacy systems to resilient cloud-native infrastructure.",
    image: "/cloud-Cj0CXGR7.jpg",
    features: [
      "Application and data migration factory",
      "Hybrid and multi-cloud architecture",
      "Backup and disaster recovery",
      "Cost governance and observability",
    ],
    process: [
      "Cloud readiness assessment",
      "Pilot migration and validation",
      "Phased production cutover",
      "Post-migration optimization",
    ],
    caseStudy:
      "A fast-scaling startup doubled release velocity while lowering infra costs by 30%.",
    techStack: ["AWS", "Docker", "Kubernetes", "Terraform", "Prometheus"],
  },
  {
    slug: "security-solutions",
    title: "Security Solutions",
    summary:
      "Enterprise-grade security posture across network, endpoints, and identity layers.",
    image: "/network_security-C9uiAZ6X.jpg",
    features: [
      "Zero trust access controls",
      "Managed firewall and SOC",
      "Threat detection and incident response",
      "Compliance and risk dashboards",
    ],
    process: [
      "Risk assessment and architecture",
      "Control implementation",
      "Monitoring and playbook automation",
      "Audit and continuous hardening",
    ],
    caseStudy:
      "A financial services client reduced critical vulnerabilities by 62% in two quarters.",
    techStack: ["Fortinet", "CrowdStrike", "Microsoft Sentinel", "Splunk", "Okta"],
  },
];

export const products: ProductItem[] = [
  {
    name: "Business Laptop Fleet",
    category: "Laptops",
    description: "Corporate-ready laptops with managed onboarding and on-site support.",
    image: "/laptop-Co6QAE6o.jpg",
  },
  {
    name: "Performance Workstations",
    category: "Desktops",
    description: "High-performance desktops for design, analytics, and enterprise apps.",
    image: "/Desktop-Diwru1C3.jpg",
  },
  {
    name: "Rack Server Nodes",
    category: "Servers",
    description: "Scalable compute units for virtualization and critical workloads.",
    image: "/server-CvBy15Bk.jpg",
  },
  {
    name: "Smart Office Printers",
    category: "Printers",
    description: "Network printers with usage analytics and managed consumables.",
    image: "/data_center-hz69sx-E.jpg",
  },
  {
    name: "AI Video Surveillance",
    category: "CCTV",
    description: "Intelligent CCTV monitoring with remote dashboards and retention control.",
    image: "/network_security-C9uiAZ6X.jpg",
  },
  {
    name: "Enterprise Firewall Suite",
    category: "Firewall",
    description: "Next-gen firewall appliances for perimeter and branch protection.",
    image: "/network_security-C9uiAZ6X.jpg",
  },
  {
    name: "Software License Packs",
    category: "Software License",
    description: "Volume licensing for productivity, security, and collaboration tools.",
    image: "/software_developer-CPAdRrPf.jpg",
  },
];

export const brands = [
  "Dell",
  "HP",
  "Lenovo",
  "Cisco",
  "Fortinet",
  "Microsoft",
  "VMware",
  "Adobe",
];

export const iotLayers = [
  {
    title: "Layer 1 - Device & Sensor",
    description: "Sensors, PLCs, and industrial devices collect real-time production data.",
  },
  {
    title: "Layer 2 - Edge & Connectivity",
    description: "Gateways, protocols, and secure transport move data from factory floor to edge.",
  },
  {
    title: "Layer 3 - Data & Intelligence",
    description: "Storage, processing, and analytics convert telemetry into operational insights.",
  },
  {
    title: "Layer 4 - Business Applications",
    description: "Dashboards, alerts, ERP/CRM integration, and decision workflows for teams.",
  },
];

export const iotUseCases = [
  "Predictive maintenance for critical machines",
  "Quality anomaly detection in production lines",
  "Energy consumption optimization",
  "Real-time asset tracking and safety monitoring",
];

export const roiMetrics = [
  { label: "Downtime Reduction", value: "24%" },
  { label: "Energy Savings", value: "18%" },
  { label: "Maintenance Cost Cut", value: "21%" },
  { label: "Productivity Boost", value: "31%" },
];

export const teamMembers = [
  { name: "Arjun Mehta", role: "Chief Technology Officer" },
  { name: "Nisha Verma", role: "Head of Solutions Delivery" },
  { name: "Rohit Anand", role: "IoT Program Director" },
  { name: "Aditi Sharma", role: "Customer Success Lead" },
];

export const achievements = [
  "15+ years of enterprise IT consulting experience",
  "500+ projects executed across retail and manufacturing",
  "99.9% managed service uptime in SLA-backed contracts",
  "Trusted by startups, SMEs, and large enterprises",
];

export const contactInfo = {
  phone: "+91 98900 12345",
  email: "contact@ebliss.in",
  address: "Sector 62, Noida, Uttar Pradesh, India",
  mapUrl:
    "https://www.google.com/maps?q=Sector+62+Noida&output=embed",
};
