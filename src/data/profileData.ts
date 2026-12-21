export type PageId = 'overview' | 'experience' | 'stack' | 'contact';

export type RoleFilter = 'all' | 'accenture' | 'ltimindtree';

export type CapabilityFilter = 'all' | 'backend' | 'cloud' | 'security';

export type BlueprintId = 'buyflow' | 'tax-engine';

export interface RoleMetric {
  value: string;
  label: string;
  tone: 'primary' | 'secondary';
}

export interface RoleCaseStudy {
  id: Exclude<RoleFilter, 'all'>;
  blueprintId: BlueprintId;
  company: string;
  title: string;
  project: string;
  statusLabel: string;
  period: string;
  shortPeriod: string;
  summary: string;
  technologies: string[];
  panelHeading: string;
  metrics: RoleMetric[];
  contributions: string[];
}

export interface CapabilityItem {
  id: string;
  group: Exclude<CapabilityFilter, 'all'>;
  title: string;
  description: string;
  accent: 'primary' | 'secondary';
  skills: string[];
}

export interface ArchitectureNode {
  id: string;
  title: string;
  layer: string;
  x: number;
  y: number;
  width: number;
  height: number;
  tone: 'primary' | 'secondary' | 'neutral';
  detail: string;
  technologies: string[];
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
  route?: 'elbow-up';
}

export interface ArchitectureBlueprint {
  id: BlueprintId;
  label: string;
  company: string;
  project: string;
  summary: string;
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
}

export const PROFILE = {
  name: 'Pradeep',
  fullTitle: 'Senior Backend Software Engineer (.NET & AWS)',
  location: 'Bengaluru, India',
  email: 'pradeepachar12@gmail.com',
  phone: '+91 9535646568',
  phoneHref: 'tel:+919535646568',
  linkedInUrl: 'https://www.linkedin.com/in/pradeep-acharya-b7560114b/',
  gitHubUrl: 'https://github.com/prdp-s-acharya',
  availabilitySummary:
    'Open to senior backend software engineering roles focused on .NET, distributed systems, and AWS cloud architecture.',
  education: {
    institution: 'BMS College of Engineering',
    degree: 'B.E., Electrical and Electronics Engineering',
    cgpa: 'CGPA: 8.95 / 10',
    period: 'Aug 2017 – Aug 2021',
  },
  heroImage: '/src/assets/images/systems_editorial_hero_1797789247019.jpg',
};

export const OVERVIEW_HIGHLIGHTS = [
  {
    value: '6+ Systems',
    label: 'Enterprise backends unified via a .NET 8 middleware hub',
    tone: 'primary' as const,
  },
  {
    value: '95%',
    label: 'Reduction in unnecessary AWS Lambda invocations via cron scheduling',
    tone: 'secondary' as const,
  },
  {
    value: '120+',
    label: 'Countries served by the event-driven global tax calculation engine',
    tone: 'primary' as const,
  },
  {
    value: '8.95 / 10',
    label: 'CGPA, B.E. Electrical & Electronics, BMS College of Engineering',
    tone: 'secondary' as const,
  },
];

export const ROLE_CASE_STUDIES: RoleCaseStudy[] = [
  {
    id: 'accenture',
    blueprintId: 'buyflow',
    company: 'Accenture',
    title: 'Senior Software Engineer',
    project: 'Xfinity (Comcast Buyflow Platform)',
    statusLabel: 'Current Role',
    period: 'Aug 2024 – Present',
    shortPeriod: '2024–Present',
    summary:
      'Central .NET 8 middleware integration hub connecting 6+ enterprise backend systems with AWS Fargate deployment, Polly resilience, and multi-provider authentication.',
    technologies: ['.NET 8', 'AWS Fargate', 'Polly', 'Azure AD / SAT'],
    panelHeading: 'System Scope',
    metrics: [
      {
        value: '6+ Systems',
        label: 'Enterprise backend integrations unified through a .NET 8 middleware hub',
        tone: 'primary',
      },
      {
        value: 'Resilience & Security',
        label: 'Polly retries, circuit breakers, timeouts, caching, and multi-provider auth (CIMA, SAT, Azure AD)',
        tone: 'secondary',
      },
    ],
    contributions: [
      'Designed and developed a .NET 8 middleware platform serving as the central integration hub for the Comcast Buyflow ecosystem, connecting 6+ backend enterprise systems.',
      'Deployed containerized microservices on AWS Fargate, managing environment-specific configurations and secrets through AWS AppConfig and Secrets Manager.',
      'Implemented resilience patterns using Polly, including retries, circuit breakers, timeouts, and caching to improve service reliability across distributed workflows.',
      'Developed secure RESTful APIs with multi-provider authentication strategies (CIMA, SAT, Azure AD) and centralized error-handling middleware.',
      'Used NUnit and Moq for unit testing, dependency mocking, and validation of backend business logic.',
      'Monitored application logs and performance using AWS CloudWatch and ELK Stack to troubleshoot application and production issues.',
    ],
  },
  {
    id: 'ltimindtree',
    blueprintId: 'tax-engine',
    company: 'LTIMindtree',
    title: 'Software Engineer',
    project: 'GA Incentives Platform',
    statusLabel: '3 Years',
    period: 'Aug 2021 – Aug 2024',
    shortPeriod: '2021–2024',
    summary:
      'Event-driven global tax calculation backend serving 120+ countries on AWS Lambda, SQS, and SNS, with SQL tuning and CI/CD security gating.',
    technologies: ['AWS Lambda', 'SQS & SNS', 'SQL Optimization', 'SonarQube / SAST'],
    panelHeading: 'Measured Impact',
    metrics: [
      {
        value: '95%',
        label: 'Reduction in unnecessary AWS Lambda invocations via cron scheduling',
        tone: 'secondary',
      },
      {
        value: '120+',
        label: 'Countries served by the event-driven global tax calculation engine',
        tone: 'primary',
      },
    ],
    contributions: [
      'Developed backend APIs for a global tax calculation engine serving 120+ countries through an event-driven AWS microservices architecture.',
      'Re-engineered AWS Lambda orchestration and scheduling services by replacing minute-based polling with scheduled cron triggers, reducing unnecessary Lambda invocations by 95% and improving execution efficiency.',
      'Integrated AWS SQS and SNS to support asynchronous messaging and event-driven communication.',
      'Optimized SQL queries and developed stored procedures to reduce database query execution time.',
      'Established secure coding practices through SonarQube, SAST, and DAST pipeline integrations.',
      'Developed reusable integration wrappers to simplify external service communication and decouple dependencies.',
    ],
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'backend-engineering',
    group: 'backend',
    title: 'Backend Engineering',
    description:
      'Enterprise REST APIs, middleware integration hubs, and containerized microservices built on modern .NET.',
    accent: 'primary',
    skills: [
      'C#',
      '.NET 8/10',
      'ASP.NET Core',
      'Web API',
      'Entity Framework Core',
      'LINQ',
      'Microservices',
    ],
  },
  {
    id: 'cloud-aws',
    group: 'cloud',
    title: 'Cloud & AWS',
    description:
      'Serverless compute, Fargate container orchestration, event-driven queues, and centralized configuration.',
    accent: 'secondary',
    skills: [
      'Lambda',
      'ECS / Fargate',
      'ECR',
      'S3',
      'SQS & SNS',
      'RDS',
      'API Gateway',
      'AppConfig',
      'Secrets Manager',
    ],
  },
  {
    id: 'database-performance',
    group: 'backend',
    title: 'Database & Performance',
    description:
      'Relational schema design, SQL query tuning, and stored procedure optimization for high-throughput workloads.',
    accent: 'primary',
    skills: ['PostgreSQL', 'SQL', 'Query Optimization', 'Stored Procedures'],
  },
  {
    id: 'architecture-resilience',
    group: 'cloud',
    title: 'Architecture & Resilience',
    description:
      'Fault-tolerant distributed workflows using Polly retry policies, circuit breakers, timeouts, and caching.',
    accent: 'secondary',
    skills: [
      'Distributed Systems',
      'Polly',
      'Retry Policies',
      'Circuit Breakers',
      'Caching',
    ],
  },
  {
    id: 'testing-observability',
    group: 'security',
    title: 'Testing & Observability',
    description:
      'Automated unit testing with dependency mocking alongside centralized production log and metric monitoring.',
    accent: 'primary',
    skills: ['NUnit', 'Moq', 'AWS CloudWatch', 'ELK Stack'],
  },
  {
    id: 'devsecops-practices',
    group: 'security',
    title: 'DevSecOps & Engineering Practices',
    description:
      'Automated CI/CD security gates, static/dynamic analysis, peer code reviews, and team mentoring.',
    accent: 'secondary',
    skills: [
      'Docker',
      'CI/CD',
      'SonarQube',
      'SAST / DAST',
      'Code Reviews',
      'Mentoring',
    ],
  },
];

export const ARCHITECTURE_BLUEPRINTS: ArchitectureBlueprint[] = [
  {
    id: 'buyflow',
    label: 'Comcast Buyflow Hub',
    company: 'Accenture',
    project: 'Xfinity (Comcast Buyflow Platform)',
    summary:
      'Central .NET 8 middleware deployed on AWS Fargate unifying 6+ enterprise backend systems with layered auth, Polly resilience, and centralized observability.',
    nodes: [
      {
        id: 'auth',
        title: 'Multi-Provider Auth',
        layer: 'Security Boundary',
        x: 32,
        y: 96,
        width: 170,
        height: 84,
        tone: 'secondary',
        detail:
          'Incoming REST requests are validated using multi-provider authentication strategies supporting CIMA, SAT, and Azure AD before entering domain workflows.',
        technologies: ['CIMA', 'SAT', 'Azure AD'],
      },
      {
        id: 'hub',
        title: '.NET 8 Middleware Hub',
        layer: 'AWS Fargate',
        x: 266,
        y: 78,
        width: 214,
        height: 120,
        tone: 'primary',
        detail:
          'Containerized ASP.NET Core services running on AWS Fargate act as the central integration hub, applying centralized error-handling middleware and Polly policies (retries, circuit breakers, timeouts, caching).',
        technologies: ['.NET 8', 'AWS Fargate', 'Polly', 'Docker'],
      },
      {
        id: 'config',
        title: 'Config & Secrets',
        layer: 'Runtime Governance',
        x: 266,
        y: 234,
        width: 214,
        height: 70,
        tone: 'neutral',
        detail:
          'Environment-specific feature configuration and service credentials are injected dynamically through AWS AppConfig and AWS Secrets Manager.',
        technologies: ['AWS AppConfig', 'Secrets Manager'],
      },
      {
        id: 'backends',
        title: '6+ Enterprise Systems',
        layer: 'Downstream Integrations',
        x: 546,
        y: 44,
        width: 182,
        height: 90,
        tone: 'neutral',
        detail:
          'Distributed Buyflow backend systems orchestrated behind resilient HTTP clients and caching policies to absorb downstream transient faults.',
        technologies: ['RESTful APIs', 'Circuit Breakers', 'Caching'],
      },
      {
        id: 'obs',
        title: 'Logs & Observability',
        layer: 'Production Diagnostics',
        x: 546,
        y: 162,
        width: 182,
        height: 90,
        tone: 'secondary',
        detail:
          'Structured application logs, diagnostics, and performance signals are streamed to AWS CloudWatch and ELK Stack to troubleshoot production issues.',
        technologies: ['AWS CloudWatch', 'ELK Stack'],
      },
    ],
    edges: [
      { from: 'auth', to: 'hub', label: 'Validated' },
      { from: 'config', to: 'hub', label: 'Env & Secrets' },
      { from: 'hub', to: 'backends', label: 'Polly Clients' },
      { from: 'hub', to: 'obs', label: 'Telemetry' },
    ],
  },
  {
    id: 'tax-engine',
    label: 'Global Tax Engine',
    company: 'LTIMindtree',
    project: 'GA Incentives Platform',
    summary:
      'Reporting and scheduling workflow connecting global tax calculation outputs across 120+ countries to a Reporting Service, Design & Schedule Report flow, and cron-based report generation backed by tuned SQL queries.',
    nodes: [
      {
        id: 'tax',
        title: 'Tax Calculation',
        layer: '120+ Countries',
        x: 24,
        y: 50,
        width: 154,
        height: 98,
        tone: 'primary',
        detail:
          'Event-driven global tax calculation engine serving 120+ countries, feeding calculated tax outputs into the downstream reporting workflow.',
        technologies: ['AWS Lambda', 'Microservices', 'SQS & SNS'],
      },
      {
        id: 'reporting',
        title: 'Reporting Service',
        layer: 'Service Layer',
        x: 208,
        y: 50,
        width: 158,
        height: 98,
        tone: 'neutral',
        detail:
          'Backend reporting service ingesting tax calculation outputs and querying SQL stored procedures to prepare report datasets and drive scheduling workflows.',
        technologies: ['Backend APIs', 'SQL', 'Wrappers'],
      },
      {
        id: 'schedule',
        title: 'Design & Schedule\nReport',
        layer: 'Report Workflow',
        x: 396,
        y: 50,
        width: 164,
        height: 98,
        tone: 'neutral',
        detail:
          'Configuration and scheduling workflow allowing report layouts and delivery cadences to be defined before triggering automated generation.',
        technologies: ['Report Design', 'Scheduling'],
      },
      {
        id: 'cron',
        title: 'Cron Job',
        layer: 'Report Generation',
        x: 590,
        y: 50,
        width: 146,
        height: 98,
        tone: 'secondary',
        detail:
          'Scheduled cron job replacing minute-based polling to generate reports on demand/schedule while reducing unnecessary AWS Lambda invocations by 95%.',
        technologies: ['Cron Triggers', 'AWS Lambda'],
      },
      {
        id: 'sql',
        title: 'SQL Database',
        layer: 'Data Layer',
        x: 365,
        y: 212,
        width: 220,
        height: 82,
        tone: 'secondary',
        detail:
          'Tuned relational SQL queries and stored procedures supplying data directly to both the Reporting Service and the report-generation Cron Job.',
        technologies: ['SQL', 'Query Optimization', 'Stored Procedures'],
      },
    ],
    edges: [
      { from: 'tax', to: 'reporting' },
      { from: 'reporting', to: 'schedule' },
      { from: 'schedule', to: 'cron' },
      { from: 'sql', to: 'reporting', route: 'elbow-up', label: 'SQL' },
      { from: 'sql', to: 'cron', route: 'elbow-up', label: 'SQL' },
    ],
  },
];

export const INQUIRY_TOPICS = [
  'Senior Backend Role (.NET / AWS)',
  'Technical Architecture Consultation',
  'General Networking',
] as const;

export const FOCUS_DOMAINS: Array<{
  filter: Exclude<CapabilityFilter, 'all'>;
  title: string;
  summary: string;
  highlights: string;
}> = [
  {
    filter: 'backend',
    title: '.NET & Data',
    summary: 'Modern ASP.NET Core Web APIs, middleware hubs, Entity Framework Core, and relational SQL tuning.',
    highlights: 'C# · .NET 8/10 · PostgreSQL · Stored Procedures',
  },
  {
    filter: 'cloud',
    title: 'AWS & Resilience',
    summary: 'Containerized Fargate workloads, event-driven Lambda pipelines, and Polly fault-tolerance patterns.',
    highlights: 'ECS / Fargate · Lambda · SQS & SNS · Polly',
  },
  {
    filter: 'security',
    title: 'DevSecOps & QA',
    summary: 'Automated unit testing, centralized log observability, and security analysis gates in CI/CD pipelines.',
    highlights: 'NUnit · Moq · CloudWatch · ELK · SonarQube',
  },
];
