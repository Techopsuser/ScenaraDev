// SCANARA — Skills Registry: 300 skills across 18 categories.
// Category-based architecture for scalable, searchable navigation.

export type SkillCategory =
  | 'ai'
  | 'cloud'
  | 'devops'
  | 'security'
  | 'data'
  | 'lang'
  | 'web'
  | 'db'
  | 'mobile'
  | 'qa'
  | 'networking'
  | 'design'
  | 'product'
  | 'game'
  | 'blockchain'
  | 'emerging'
  | 'soft'
  | 'governance'

export interface SkillDef {
  name: string
  slug: string
  category: SkillCategory
  emoji: string
  color: string
  description: string
  trending?: boolean
}

export const SKILL_CATEGORIES: { key: SkillCategory; label: string; emoji: string; color: string }[] = [
  { key: 'ai', label: 'AI & Machine Learning', emoji: '🤖', color: '#10A37F' },
  { key: 'cloud', label: 'Cloud Computing', emoji: '☁️', color: '#FF9900' },
  { key: 'devops', label: 'DevOps & SRE', emoji: '⚙️', color: '#326CE5' },
  { key: 'security', label: 'Cybersecurity', emoji: '🔐', color: '#FFD814' },
  { key: 'data', label: 'Data Engineering', emoji: '📊', color: '#4169E1' },
  { key: 'lang', label: 'Programming Languages', emoji: '💻', color: '#3178C6' },
  { key: 'web', label: 'Web & Full-Stack', emoji: '🌐', color: '#61DAFB' },
  { key: 'db', label: 'Databases', emoji: '🗄️', color: '#005571' },
  { key: 'mobile', label: 'Mobile Development', emoji: '📱', color: '#02569B' },
  { key: 'qa', label: 'QA & Testing', emoji: '🧪', color: '#2EAD33' },
  { key: 'networking', label: 'Networking & Sysadmin', emoji: '🖥️', color: '#FCC624' },
  { key: 'design', label: 'UX/UI & Product Design', emoji: '🎨', color: '#F24E1E' },
  { key: 'product', label: 'Product & Business', emoji: '📈', color: '#a855f7' },
  { key: 'game', label: 'Game Development', emoji: '🎮', color: '#76b900' },
  { key: 'blockchain', label: 'Blockchain & Web3', emoji: '⛓️', color: '#F7931A' },
  { key: 'emerging', label: 'Emerging Tech', emoji: '🚀', color: '#00B8FF' },
  { key: 'soft', label: 'Power & Soft Skills', emoji: '🧠', color: '#ec4899' },
  { key: 'governance', label: 'IT Management & Governance', emoji: '📋', color: '#64748b' },
]

function s(name: string, slug: string, category: SkillCategory, emoji: string, description: string, trending?: boolean): SkillDef {
  const cat = SKILL_CATEGORIES.find((c) => c.key === category)!
  return { name, slug, category, emoji, color: cat.color, description, trending }
}

export const SKILLS_REGISTRY: SkillDef[] = [
  // ───────── AI & Machine Learning (35) ─────────
  s('Prompt Engineering', 'prompt-engineering', 'ai', '💬', 'Crafting effective prompts to elicit desired outputs from LLMs.', true),
  s('Generative AI Development', 'genai-development', 'ai', '✨', 'Building applications powered by generative AI models.', true),
  s('LLM Fine-tuning', 'llm-fine-tuning', 'ai', '🔧', 'Adapting pre-trained LLMs to specific tasks or domains.'),
  s('RAG', 'rag', 'ai', '🔍', 'Retrieval-Augmented Generation for grounding LLM outputs.', true),
  s('AI Agent Orchestration', 'ai-agent-orchestration', 'ai', '🤖', 'Multi-agent systems with LangChain, LangGraph, CrewAI.', true),
  s('MLOps', 'mlops', 'ai', '🔄', 'ML lifecycle automation from experiment to production.'),
  s('Model Deployment & Serving', 'model-deployment', 'ai', '🚀', 'Serving models with vLLM, Triton, TorchServe.'),
  s('Vector Databases', 'vector-databases-ai', 'ai', '📐', 'Pinecone, Weaviate, Milvus for semantic search.', true),
  s('Embeddings & Semantic Search', 'embeddings', 'ai', '🧬', 'Vector representations for meaning-based retrieval.'),
  s('PyTorch', 'pytorch', 'ai', '🔥', 'Dynamic deep learning framework with GPU acceleration.'),
  s('TensorFlow', 'tensorflow', 'ai', '📊', 'End-to-end machine learning platform.'),
  s('Hugging Face Transformers', 'huggingface', 'ai', '🤗', 'The AI community building the future.'),
  s('Computer Vision', 'computer-vision', 'ai', '👁️', 'OpenCV, YOLO for image and video understanding.'),
  s('NLP', 'nlp', 'ai', '🗣️', 'Natural Language Processing for text and speech.'),
  s('Reinforcement Learning', 'reinforcement-learning', 'ai', '🎯', 'Training agents through reward-based interaction.'),
  s('RLHF', 'rlhf', 'ai', '👍', 'Reinforcement Learning from Human Feedback.'),
  s('Model Evaluation & Benchmarking', 'model-evaluation', 'ai', '📏', 'Assessing model performance and quality.'),
  s('AI Ethics & Responsible AI', 'ai-ethics', 'ai', '⚖️', 'Fairness, accountability, and transparency in AI.'),
  s('AI Governance & Compliance', 'ai-governance', 'ai', '📜', 'Regulatory frameworks for AI systems.'),
  s('Multi-modal AI', 'multimodal-ai', 'ai', '🎭', 'Text, image, audio, and video understanding.', true),
  s('Model Quantization', 'model-quantization', 'ai', '🗜️', 'Optimizing model size and inference speed.'),
  s('Synthetic Data Generation', 'synthetic-data', 'ai', '🔮', 'Generating training data without real-world collection.'),
  s('Feature Engineering', 'feature-engineering', 'ai', '🛠️', 'Creating informative model inputs from raw data.'),
  s('AutoML', 'automl', 'ai', '⚙️', 'Automating model selection and hyperparameter tuning.'),
  s('Edge AI Deployment', 'edge-ai', 'ai', '📡', 'Running AI models on resource-constrained devices.', true),
  s('AI Product Management', 'ai-pm', 'ai', '📋', 'Building AI products with clear value propositions.'),
  s('Knowledge Graph Construction', 'knowledge-graphs', 'ai', '🕸️', 'Building structured knowledge representations.'),
  s('Speech Recognition & Synthesis', 'speech-ai', 'ai', '🎙️', 'TTS and STT for voice interfaces.'),
  s('Diffusion Models', 'diffusion-models', 'ai', '🎨', 'Image and video generation via diffusion.', true),
  s('MCP Integration', 'mcp', 'ai', '🔌', 'Model Context Protocol for tool-augmented LLMs.', true),
  s('AI Red-teaming', 'ai-red-teaming', 'ai', '🛡️', 'Adversarial testing of AI systems for vulnerabilities.'),
  s('Hyperparameter Tuning', 'hyperparameter-tuning', 'ai', '🎛️', 'Optimizing model configuration parameters.'),
  s('Distributed Model Training', 'distributed-training', 'ai', '🌐', 'Training across multiple GPUs/nodes.'),
  s('Time-series Forecasting', 'time-series', 'ai', '📈', 'Predicting future values from temporal data.'),
  s('Anomaly Detection', 'anomaly-detection', 'ai', '🚨', 'Identifying unusual patterns in data.'),

  // ───────── Cloud Computing (25) ─────────
  s('AWS', 'aws', 'cloud', '🟠', 'EC2, S3, Lambda, EKS — the comprehensive cloud platform.'),
  s('Microsoft Azure', 'azure', 'cloud', '🔵', 'Microsoft Azure cloud computing platform & services.'),
  s('Google Cloud Platform', 'gcp', 'cloud', '🟢', 'Run on Google\'s infrastructure.'),
  s('Multi-cloud Architecture', 'multi-cloud', 'cloud', '☁️', 'Designing across multiple cloud providers.'),
  s('Cloud Cost Optimization', 'finops', 'cloud', '💰', 'FinOps — managing cloud spend efficiently.'),
  s('Serverless Computing', 'serverless', 'cloud', '⚡', 'Run code without managing servers.'),
  s('Cloud Security Posture', 'cspm', 'cloud', '🔒', 'Managing cloud security configuration.'),
  s('Cloud Migration Strategy', 'cloud-migration', 'cloud', '🚚', 'Moving workloads to the cloud.'),
  s('Hybrid Cloud Architecture', 'hybrid-cloud', 'cloud', '🔀', 'Combining on-prem and cloud resources.'),
  s('Cloud-native Design', 'cloud-native', 'cloud', '🐳', 'Building apps for cloud environments.'),
  s('Cloud Networking', 'cloud-networking', 'cloud', '🌐', 'VPC, VPN, Direct Connect configuration.'),
  s('IAM', 'iam', 'cloud', '🔑', 'Identity & Access Management.'),
  s('Cloud Storage', 'cloud-storage', 'cloud', '💾', 'Object, block, and file storage solutions.'),
  s('Disaster Recovery', 'dr', 'cloud', '🆘', 'Business continuity planning.'),
  s('Cloud Compliance', 'cloud-compliance', 'cloud', '✅', 'SOC2, HIPAA, GDPR in the cloud.'),
  s('Edge Computing', 'edge-computing', 'cloud', '📡', 'Processing data near the source.'),
  s('Cloud Observability', 'cloud-observability', 'cloud', '👁️', 'Monitoring cloud infrastructure.'),
  s('Auto-scaling', 'auto-scaling', 'cloud', '📈', 'Automatic resource adjustment.'),
  s('Cloud Certifications', 'cloud-certs', 'cloud', '🎓', 'AWS SA, Azure Architect certifications.'),
  s('Cost-aware Design', 'cost-aware', 'cloud', '💵', 'Building with cost efficiency in mind.'),
  s('Cloud Orchestration', 'cloud-orchestration', 'cloud', '🎼', 'Automating cloud workflows.'),
  s('CDN', 'cdn', 'cloud', '🌍', 'Content delivery networks for global reach.'),
  s('DRaaS', 'draas', 'cloud', '🔄', 'Disaster recovery as a service.'),
  s('VM Management', 'vm-management', 'cloud', '🖥️', 'Virtual machine lifecycle management.'),
  s('Resource Tagging', 'resource-tagging', 'cloud', '🏷️', 'Cloud governance via tagging.'),

  // ───────── DevOps / Platform Engineering / SRE (30) ─────────
  s('CI/CD Pipelines', 'cicd', 'devops', '🔄', 'Jenkins, GitLab CI, GitHub Actions.'),
  s('Infrastructure as Code', 'iac', 'devops', '📜', 'Terraform, Pulumi for IaC.'),
  s('Docker', 'docker', 'devops', '🐳', 'Containerization for portable apps.'),
  s('Kubernetes', 'kubernetes', 'devops', '☸️', 'Production-grade container orchestration.'),
  s('Helm Charts', 'helm', 'devops', '⎈', 'Package manager for Kubernetes.'),
  s('Configuration Management', 'config-mgmt', 'devops', '⚙️', 'Ansible, Chef, Puppet, SaltStack.'),
  s('GitOps', 'gitops', 'devops', '🔀', 'ArgoCD, Flux for declarative deploys.', true),
  s('Platform Engineering', 'platform-eng', 'devops', '🏗️', 'Internal developer platforms.', true),
  s('Site Reliability Engineering', 'sre', 'devops', '🛡️', 'Reliability through engineering practices.'),
  s('AIOps', 'aiops', 'devops', '🤖', 'AI-driven operations.'),
  s('Observability', 'observability', 'devops', '👁️', 'Prometheus, Grafana, Datadog.'),
  s('Log Management', 'log-mgmt', 'devops', '📋', 'ELK stack, Splunk.'),
  s('Service Mesh', 'service-mesh', 'devops', '🕸️', 'Istio, Linkerd for microservices.'),
  s('Incident Response', 'incident-response', 'devops', '🚨', 'On-call management and response.'),
  s('Chaos Engineering', 'chaos-engineering', 'devops', '🌪️', 'Testing resilience through failures.'),
  s('Artifact Management', 'artifact-mgmt', 'devops', '📦', 'Nexus, Artifactory repositories.'),
  s('Blue-Green Deployments', 'blue-green', 'devops', '🟢', 'Zero-downtime deployment strategy.'),
  s('Canary Deployments', 'canary', 'devops', '🐤', 'Progressive rollout strategy.'),
  s('Feature Flagging', 'feature-flags', 'devops', '🚩', 'Decoupling deploy from release.'),
  s('Shell Scripting', 'bash', 'devops', '🐚', 'Bash automation scripts.'),
  s('Version Control', 'git', 'devops', '🌿', 'Git for source code management.'),
  s('Build Automation', 'build-automation', 'devops', '🔨', 'Webpack, Vite, build tooling.'),
  s('Capacity Planning', 'capacity-planning', 'devops', '📊', 'Forecasting resource needs.'),
  s('Performance Tuning', 'perf-tuning', 'devops', '⚡', 'Optimizing system performance.'),
  s('Release Management', 'release-mgmt', 'devops', '🚀', 'Coordinating software releases.'),
  s('SLO/SLI Management', 'slo-sli', 'devops', '🎯', 'Service level objectives and indicators.'),
  s('Container Security', 'container-security', 'devops', '🔐', 'Securing containerized workloads.'),
  s('Immutable Infrastructure', 'immutable-infra', 'devops', '🪨', 'Replace, don\'t modify.'),
  s('Pipeline-as-Code', 'pipeline-as-code', 'devops', '📝', 'Defining CI/CD in code.'),
  s('Toil Reduction', 'toil-reduction', 'devops', '🤖', 'Automating repetitive work.'),

  // ───────── Cybersecurity (30) ─────────
  s('Cloud Security', 'cloud-security', 'security', '☁️', 'Securing cloud environments.'),
  s('IAM/PAM', 'iam-pam', 'security', '🔑', 'Identity and privileged access management.'),
  s('SIEM Tools', 'siem', 'security', '📊', 'Splunk, QRadar for security analytics.'),
  s('Threat Intelligence', 'threat-intel', 'security', '🕵️', 'Hunting and intelligence gathering.'),
  s('Penetration Testing', 'pentest', 'security', '⚔️', 'Ethical hacking and security assessment.'),
  s('Zero Trust Architecture', 'zero-trust', 'security', '🚫', 'Never trust, always verify.', true),
  s('EDR', 'edr', 'security', '🖥️', 'Endpoint detection and response.'),
  s('Network Security', 'network-security', 'security', '🌐', 'Securing network infrastructure.'),
  s('Application Security', 'appsec', 'security', '🛡️', 'AppSec — securing applications.'),
  s('DevSecOps', 'devsecops', 'security', '🔒', 'Security integrated into DevOps.', true),
  s('Digital Forensics', 'forensics', 'security', '🔍', 'Incident forensics and investigation.'),
  s('Security Compliance', 'sec-compliance', 'security', '✅', 'ISO 27001, SOC2 compliance.'),
  s('Vulnerability Management', 'vuln-mgmt', 'security', '🐛', 'Identifying and remediating vulnerabilities.'),
  s('Encryption & Key Management', 'encryption', 'security', '🔐', 'Cryptographic key lifecycle.'),
  s('Kubernetes Security', 'k8s-security', 'security', '☸️', 'Securing container orchestration.'),
  s('Security Governance', 'sec-governance', 'security', '📜', 'CISSP/CISM-level governance.'),
  s('Secure Coding', 'secure-coding', 'security', '💻', 'Writing vulnerability-free code.'),
  s('AI/LLM Security', 'ai-security', 'security', '🤖', 'Prompt injection defense, model security.', true),
  s('CSPM', 'cspm-sec', 'security', '☁️', 'Cloud Security Posture Management.'),
  s('Identity Governance', 'identity-governance', 'security', '👤', 'Managing digital identities.'),
  s('SOC Management', 'soc-mgmt', 'security', '🏢', 'Security Operations Center.'),
  s('Malware Analysis', 'malware-analysis', 'security', '🦠', 'Reverse engineering malware.'),
  s('Red/Blue Team', 'red-blue-team', 'security', '🔴', 'Offensive and defensive operations.'),
  s('Phishing Simulation', 'phishing-sim', 'security', '🎣', 'Security awareness training.'),
  s('Data Loss Prevention', 'dlp', 'security', '🛡️', 'Preventing data exfiltration.'),
  s('SOAR', 'soar', 'security', '🤖', 'Security automation & orchestration.'),
  s('Risk Assessment', 'risk-assessment', 'security', '⚠️', 'Security risk frameworks.'),
  s('Supply Chain Security', 'supply-chain-sec', 'security', '🔗', 'Securing the software supply chain.', true),
  s('WAF Management', 'waf', 'security', '🧱', 'Web application firewall.'),
  s('Mobile/IoT Security', 'mobile-iot-sec', 'security', '📱', 'Securing mobile and IoT devices.'),

  // ───────── Data Engineering & Analytics (25) ─────────
  s('Advanced SQL', 'advanced-sql', 'data', '🗄️', 'Complex joins, window functions, CTEs.'),
  s('ETL/ELT Pipelines', 'etl', 'data', '🔄', 'Data pipeline development.'),
  s('Data Warehousing', 'data-warehousing', 'data', '🏛️', 'Snowflake, BigQuery, Redshift.'),
  s('Apache Spark', 'spark', 'data', '⚡', 'Distributed data processing.'),
  s('Apache Kafka', 'kafka', 'data', '📨', 'Streaming data platform.'),
  s('Data Modeling', 'data-modeling', 'data', '📐', 'Designing data structures.'),
  s('Data Governance', 'data-governance', 'data', '📜', 'Managing data assets and policies.'),
  s('Data Quality', 'data-quality', 'data', '✅', 'Ensuring data accuracy and completeness.'),
  s('Apache Airflow', 'airflow', 'data', '🌬️', 'Workflow orchestration.'),
  s('NoSQL Databases', 'nosql', 'data', '📄', 'Document, key-value, graph databases.'),
  s('Data Visualization', 'data-viz', 'data', '📊', 'Tableau, Power BI dashboards.'),
  s('Python Data Analysis', 'python-data', 'data', '🐍', 'Pandas, NumPy for analysis.'),
  s('Statistical Analysis', 'statistics', 'data', '📐', 'Hypothesis testing, regression.'),
  s('Big Data Tools', 'big-data', 'data', '🐘', 'Hadoop ecosystem.'),
  s('Data Lakes/Lakehouses', 'data-lake', 'data', '🏞️', 'Delta Lake architecture.'),
  s('Business Intelligence', 'bi', 'data', '📈', 'BI dashboards and reporting.'),
  s('Data Privacy Engineering', 'data-privacy', 'data', '🔒', 'Privacy-preserving data practices.'),
  s('Real-time Analytics', 'realtime-analytics', 'data', '⚡', 'Stream processing analytics.'),
  s('dbt', 'dbt', 'data', '🔧', 'Data build tool for transformations.', true),
  s('Master Data Management', 'mdm', 'data', '🗂️', 'Single source of truth.'),
  s('Data Cataloging', 'data-catalog', 'data', '📚', 'Metadata management.'),
  s('A/B Testing', 'ab-testing', 'data', '🧪', 'Experimentation frameworks.'),
  s('Data Storytelling', 'data-storytelling', 'data', '📖', 'Communicating insights effectively.'),
  s('Predictive Analytics', 'predictive-analytics', 'data', '🔮', 'Forecasting future outcomes.'),
  s('Data Observability', 'data-observability', 'data', '👁️', 'Monitoring data pipelines.'),

  // ───────── Programming Languages (20) ─────────
  s('Python', 'python', 'lang', '🐍', 'The language for AI, data & automation.'),
  s('JavaScript/TypeScript', 'typescript', 'lang', '🟦', 'Typed JavaScript at any scale.'),
  s('Java', 'java', 'lang', '☕', 'Write once, run anywhere enterprise runtime.'),
  s('Go', 'go', 'lang', '🐹', 'Fast, simple, scalable backend language.'),
  s('Rust', 'rust', 'lang', '🦀', 'Memory-safe systems programming.', true),
  s('C++', 'cpp', 'lang', '➕', 'Systems programming with raw performance.'),
  s('C#', 'csharp', 'lang', '#️⃣', 'Modern OOP language for .NET.'),
  s('SQL', 'sql', 'lang', '🗄️', 'Structured query language.'),
  s('Kotlin', 'kotlin', 'lang', '🟪', 'Modern concise JVM language.'),
  s('Swift', 'swift', 'lang', '🐦', 'Modern language for Apple platforms.'),
  s('Ruby', 'ruby', 'lang', '💎', 'A developer\'s joy — elegant & readable.'),
  s('PHP', 'php', 'lang', '🐘', 'The web\'s most deployed backend language.'),
  s('R', 'r', 'lang', '📊', 'Statistical computing language.'),
  s('Scala', 'scala', 'lang', '🔴', 'Functional + OOP on the JVM.'),
  s('Perl', 'perl', 'lang', '🐪', 'Text processing and scripting.'),
  s('Dart', 'dart', 'lang', '🎯', 'Language for Flutter apps.'),
  s('Julia', 'julia', 'lang', '🟣', 'High-performance scientific computing.'),
  s('Elixir', 'elixir', 'lang', '💧', 'Scalable, fault-tolerant concurrent language.'),
  s('Haskell', 'haskell', 'lang', 'λ', 'Pure functional programming.'),
  s('Lua', 'lua', 'lang', '🌙', 'Lightweight embeddable scripting.'),

  // ───────── Web & Full-Stack Development (20) ─────────
  s('React.js', 'react', 'web', '⚛️', 'The library for modern web UIs.'),
  s('Next.js', 'nextjs', 'web', '▲', 'The React framework for the web.'),
  s('Node.js', 'nodejs', 'web', '🟢', 'JavaScript runtime built on V8.'),
  s('Vue.js', 'vue', 'web', '💚', 'Progressive JavaScript framework.'),
  s('Angular', 'angular', 'web', '🅰️', 'Enterprise-grade MVC framework.'),
  s('RESTful API Design', 'rest', 'web', '🔌', 'REST API design principles.'),
  s('GraphQL', 'graphql', 'web', '◈', 'Query language for APIs.'),
  s('Microservices', 'microservices', 'web', '🏗️', 'Microservices architecture.'),
  s('PWA', 'pwa', 'web', '📱', 'Progressive Web Apps.'),
  s('Tailwind CSS', 'tailwind', 'web', '🎨', 'Utility-first CSS framework.', true),
  s('Build Tooling', 'build-tools', 'web', '🛠️', 'Webpack, Vite bundlers.'),
  s('Server-side Rendering', 'ssr', 'web', '🖥️', 'SSR for SEO and performance.'),
  s('WebAssembly', 'wasm', 'web', '⚡', 'Near-native performance in browsers.'),
  s('API Gateway', 'api-gateway', 'web', '🚪', 'Managing API traffic.'),
  s('Low-code/No-code', 'low-code', 'web', '🧩', 'Visual development platforms.'),
  s('Svelte', 'svelte', 'web', '🔥', 'Cybernetically enhanced web apps.', true),
  s('Nuxt.js', 'nuxt', 'web', '💚', 'The intuitive Vue framework.'),
  s('Headless CMS', 'headless-cms', 'web', '📝', 'Content management APIs.'),
  s('WebSockets', 'websockets', 'web', '🔌', 'Real-time bidirectional communication.'),
  s('Frontend Performance', 'frontend-perf', 'web', '⚡', 'Optimizing web performance.'),

  // ───────── Databases (12) ─────────
  s('PostgreSQL', 'postgresql', 'db', '🐘', 'The world\'s most advanced open-source database.'),
  s('MySQL', 'mysql', 'db', '🐬', 'The world\'s most popular open-source database.'),
  s('MongoDB', 'mongodb', 'db', '🍃', 'Document database for modern apps.'),
  s('Redis', 'redis', 'db', '🔴', 'Real-time data platform — caching & streaming.'),
  s('Elasticsearch', 'elasticsearch', 'db', '🔍', 'Search & analytics engine at scale.'),
  s('Cassandra', 'cassandra', 'db', '🌍', 'Massively scalable NoSQL database.'),
  s('DynamoDB', 'dynamodb', 'db', '🟣', 'Serverless NoSQL by AWS.'),
  s('Database Administration', 'dba', 'db', '🛠️', 'DB tuning and maintenance.'),
  s('Database Security', 'db-security', 'db', '🔒', 'Securing data at rest and in transit.'),
  s('Vector Databases (DB)', 'vector-db', 'db', '📐', 'Vector similarity search.', true),
  s('Replication & Sharding', 'replication', 'db', '🔀', 'Scaling databases horizontally.'),
  s('Time-series Databases', 'timeseries-db', 'db', '⏰', 'InfluxDB, TimescaleDB.'),

  // ───────── Mobile Development (10) ─────────
  s('Swift (iOS)', 'swift-ios', 'mobile', '🍎', 'Native iOS development.'),
  s('Kotlin (Android)', 'kotlin-android', 'mobile', '🤖', 'Native Android development.'),
  s('React Native', 'react-native', 'mobile', '📱', 'Cross-platform with React.'),
  s('Flutter', 'flutter', 'mobile', '🦋', 'Beautiful native apps from one codebase.'),
  s('Mobile App Security', 'mobile-security', 'mobile', '🔐', 'Securing mobile applications.'),
  s('Cross-platform Dev', 'cross-platform', 'mobile', '🔀', 'One codebase, multiple platforms.'),
  s('Mobile CI/CD', 'mobile-cicd', 'mobile', '🔄', 'Automated mobile app delivery.'),
  s('App Performance', 'app-perf', 'mobile', '⚡', 'Optimizing mobile performance.'),
  s('Push Notifications', 'push-notifications', 'mobile', '🔔', 'Engaging users with notifications.'),
  s('Mobile UI/UX', 'mobile-uiux', 'mobile', '🎨', 'Mobile interface implementation.'),

  // ───────── QA / Testing (10) ─────────
  s('Test Automation', 'test-automation', 'qa', '🤖', 'Selenium, Playwright, Cypress.', true),
  s('Performance Testing', 'perf-testing', 'qa', '⚡', 'JMeter, k6 load testing.'),
  s('API Testing', 'api-testing', 'qa', '🔌', 'Postman, automated API tests.'),
  s('Unit & Integration Testing', 'unit-testing', 'qa', '✅', 'Testing individual components.'),
  s('AI-assisted Testing', 'ai-testing', 'qa', '🤖', 'AI-generated test cases.', true),
  s('Test-driven Development', 'tdd', 'qa', '🔴', 'Red-green-refactor cycle.'),
  s('QA Frameworks', 'qa-frameworks', 'qa', '🏗️', 'Building test frameworks.'),
  s('Bug Tracking & Triage', 'bug-tracking', 'qa', '🐛', 'Managing defect lifecycle.'),
  s('Accessibility Testing', 'a11y-testing', 'qa', '♿', 'WCAG compliance testing.'),
  s('Security Testing', 'security-testing', 'qa', '🛡️', 'SAST/DAST testing.'),

  // ───────── Networking & Systems Administration (12) ─────────
  s('TCP/IP Networking', 'tcpip', 'networking', '🌐', 'Networking fundamentals.'),
  s('Network Administration', 'netadmin', 'networking', '🖥️', 'Managing network infrastructure.'),
  s('Linux Sysadmin', 'linux-sysadmin', 'networking', '🐧', 'Linux system administration.'),
  s('Windows Server', 'windows-server', 'networking', '🪟', 'Windows Server administration.'),
  s('Virtualization', 'virtualization', 'networking', '📦', 'VMware, Hyper-V.'),
  s('Load Balancers', 'load-balancers', 'networking', '⚖️', 'NGINX, HAProxy.'),
  s('DNS Management', 'dns', 'networking', '🗺️', 'Domain name system.'),
  s('Firewall Configuration', 'firewalls', 'networking', '🧱', 'Network security rules.'),
  s('Network Automation', 'net-automation', 'networking', '🤖', 'Python/Ansible for networks.'),
  s('SD-WAN', 'sdwan', 'networking', '📡', 'Software-defined networking.'),
  s('VoIP Systems', 'voip', 'networking', '📞', 'Voice over IP.'),
  s('System Hardening', 'sys-hardening', 'networking', '🛡️', 'Securing system configurations.'),

  // ───────── UX/UI & Product Design (10) ─────────
  s('User Research', 'user-research', 'design', '🔬', 'Understanding user needs.'),
  s('Wireframing & Prototyping', 'wireframing', 'design', '✏️', 'Figma prototyping.'),
  s('Interaction Design', 'interaction-design', 'design', '👆', 'Designing interactions.'),
  s('Design Systems', 'design-systems', 'design', '🎨', 'Reusable component libraries.'),
  s('Usability Testing', 'usability-testing', 'design', '🧪', 'Testing with real users.'),
  s('Information Architecture', 'ia', 'design', '🗂️', 'Organizing content.'),
  s('Accessibility Design', 'a11y-design', 'design', '♿', 'Inclusive design.'),
  s('Visual/UI Design', 'visual-design', 'design', '🖌️', 'Aesthetic interface design.'),
  s('Motion Design', 'motion-design', 'design', '🎬', 'Micro-interaction design.'),
  s('AI-driven Design', 'ai-design', 'design', '🤖', 'AI-assisted design tools.'),

  // ───────── Product & Business Skills (8) ─────────
  s('Product Strategy', 'product-strategy', 'product', '🎯', 'Defining product vision.'),
  s('Roadmap Planning', 'roadmap', 'product', '🗺️', 'Planning product evolution.'),
  s('Market Analysis', 'market-analysis', 'product', '📊', 'Competitive landscape analysis.'),
  s('User Stories', 'user-stories', 'product', '📝', 'Backlog grooming.'),
  s('Go-to-Market', 'gtm', 'product', '🚀', 'Launch strategy.'),
  s('Pricing & Monetization', 'pricing', 'product', '💰', 'Revenue model design.'),
  s('Customer Feedback', 'customer-feedback', 'product', '💬', 'Voice of customer.'),
  s('OKR Frameworks', 'okrs', 'product', '🎯', 'Goal-setting frameworks.'),

  // ───────── Game Development (8) ─────────
  s('Unity Engine', 'unity', 'game', '🎮', 'Cross-platform game engine.'),
  s('Unreal Engine', 'unreal', 'game', '👻', 'High-fidelity game development.'),
  s('Game Physics', 'game-physics', 'game', '⚙️', 'Physics simulation.'),
  s('3D Modeling & Animation', '3d-modeling', 'game', '🎨', '3D asset creation.'),
  s('Shader Programming', 'shaders', 'game', '🌈', 'GPU shader development.'),
  s('Game AI/NPC', 'game-ai', 'game', '🤖', 'NPC behavior systems.'),
  s('Multiplayer Networking', 'multiplayer', 'game', '🌐', 'Networked game architecture.'),
  s('Game Live-ops', 'game-liveops', 'game', '📈', 'Monetization & live operations.'),

  // ───────── Blockchain & Web3 (10) ─────────
  s('Blockchain Fundamentals', 'blockchain', 'blockchain', '⛓️', 'Distributed ledger concepts.'),
  s('Smart Contracts', 'smart-contracts', 'blockchain', '📜', 'Solidity development.'),
  s('Web3.js/Ethers.js', 'web3', 'blockchain', '🌐', 'Blockchain JavaScript libs.'),
  s('NFT Development', 'nft', 'blockchain', '🖼️', 'Non-fungible token creation.'),
  s('DeFi Protocols', 'defi', 'blockchain', '💸', 'Decentralized finance.'),
  s('Decentralized Identity', 'did', 'blockchain', '🆔', 'Self-sovereign identity.'),
  s('Layer 2 Scaling', 'layer2', 'blockchain', '⚡', 'Scaling solutions.'),
  s('Crypto Wallets', 'wallets', 'blockchain', '👛', 'Wallet integration.'),
  s('Blockchain Security', 'blockchain-sec', 'blockchain', '🔒', 'Smart contract auditing.'),
  s('Tokenomics', 'tokenomics', 'blockchain', '🪙', 'Token economic design.'),

  // ───────── Emerging Tech (10) ─────────
  s('AR/VR & Spatial', 'arvr', 'emerging', '🥽', 'Spatial computing.', true),
  s('Quantum Computing', 'quantum', 'emerging', '⚛️', 'Quantum algorithms.'),
  s('IoT Development', 'iot', 'emerging', '📡', 'Internet of Things.'),
  s('Digital Twins', 'digital-twins', 'emerging', '👯', 'Virtual replicas.', true),
  s('5G Engineering', '5g', 'emerging', '📶', 'Next-gen network engineering.'),
  s('RPA', 'rpa', 'emerging', '🤖', 'Robotic process automation.'),
  s('Federated Learning', 'federated-learning', 'emerging', '🌐', 'Distributed ML training.'),
  s('Synthetic Media Detection', 'synthetic-detection', 'emerging', '🔍', 'Detecting AI-generated content.'),
  s('Autonomous Systems', 'autonomous', 'emerging', '🚗', 'Self-driving systems.'),
  s('Neuromorphic Computing', 'neuromorphic', 'emerging', '🧠', 'Brain-inspired computing.'),

  // ───────── Power / Soft Skills (15) ─────────
  s('Analytical Thinking', 'analytical-thinking', 'soft', '🧠', 'Structured problem analysis.'),
  s('Adaptability', 'adaptability', 'soft', '🔄', 'Continuous learning mindset.'),
  s('Cross-functional Collaboration', 'collaboration', 'soft', '🤝', 'Working across teams.'),
  s('Communication', 'communication', 'soft', '💬', 'Technical & non-technical.'),
  s('Problem-solving', 'problem-solving', 'soft', '🧩', 'Under ambiguity.'),
  s('Stakeholder Management', 'stakeholders', 'soft', '👥', 'Managing expectations.'),
  s('Agile/Scrum', 'agile', 'soft', '🏃', 'Iterative methodology.'),
  s('Project Management', 'pm', 'soft', '📋', 'PMP, JIRA.'),
  s('Mentorship', 'mentorship', 'soft', '🎓', 'Technical leadership.'),
  s('Business Acumen', 'business-acumen', 'soft', '💼', 'Domain understanding.'),
  s('Resilience', 'resilience', 'soft', '💪', 'Under pressure.'),
  s('Risk Management', 'risk-mgmt', 'soft', '⚠️', 'Identifying and mitigating risk.'),
  s('Creative Thinking', 'creativity', 'soft', '💡', 'Generating novel solutions.'),
  s('Curiosity', 'curiosity', 'soft', '🔍', 'Self-directed learning.'),
  s('Ethical Decision-making', 'ethics', 'soft', '⚖️', 'Making principled choices.'),

  // ───────── IT Management & Governance (10) ─────────
  s('IT Project Management', 'it-pm', 'governance', '📋', 'Managing IT projects.'),
  s('ERP Systems', 'erp', 'governance', '🏢', 'SAP, Oracle ERP.'),
  s('Vendor & Budget Mgmt', 'vendor-mgmt', 'governance', '💰', 'Managing suppliers and budgets.'),
  s('IT Governance', 'it-governance', 'governance', '📜', 'COBIT, ITIL frameworks.'),
  s('Digital Transformation', 'digital-transformation', 'governance', '🔄', 'Strategy for digital change.'),
  s('Change Management', 'change-mgmt', 'governance', '🔁', 'Managing organizational change.'),
  s('ITSM', 'itsm', 'governance', '🛠️', 'IT service management.'),
  s('Technical Documentation', 'tech-docs', 'governance', '📚', 'Knowledge management.'),
  s('Capacity Planning (IT)', 'capacity-planning-it', 'governance', '📊', 'Resource forecasting.'),
  s('Knowledge Management', 'knowledge-mgmt', 'governance', '🧠', 'Systems for institutional knowledge.'),
]

export const SKILL_BY_SLUG: Record<string, SkillDef> = Object.fromEntries(
  SKILLS_REGISTRY.map((t) => [t.slug, t]),
)

// Backward-compatible exports for existing components
export const TECH_REGISTRY = SKILLS_REGISTRY
export const TECH_BY_SLUG = SKILL_BY_SLUG
export const TECH_CATEGORIES = SKILL_CATEGORIES
export type TechCategory = SkillCategory
export type TechDef = SkillDef
export const TRENDING_TECH = SKILLS_REGISTRY.filter((t) => t.trending)
