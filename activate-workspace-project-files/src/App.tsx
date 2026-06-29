import { useMemo, useState } from "react";

const DROPBOX_URL =
  "https://www.dropbox.com/scl/fi/9pxe80gdvm474b4fhqq5o/workspace-13e6f1ac-bed4-437d-8fce-1b3deeb01259-1.zip?rlkey=sqp353ff55dwbc5y4zt11qie1&st=6qg2bsxc&dl=1";
const DRIVE_URL = "https://drive.usercontent.google.com/download?id=1OLpx9cXkKEqBKGji2bxYzWWyqFwnsaRG&export=download&confirm=t";
const DRIVE_VIEWER_URL = "https://drive.google.com/file/d/1OLpx9cXkKEqBKGji2bxYzWWyqFwnsaRG/view";

type LinkRef = { label: string; url: string };

type Entity = {
  rank: number;
  name: string;
  org: string;
  sector: string;
  stack: {
    surface: string;
    app: string;
    data: string;
    infra: string;
    delivery: string;
    security: string;
  };
  output: string;
  monetization: string;
  metrics: {
    distribution: number;
    dataControl: number;
    computeControl: number;
    switchingCost: number;
    policyLeverage: number;
  };
  privateLayer: string;
  confidence: "High" | "Medium" | "Low";
  links: LinkRef[];
};

const entities: Entity[] = [
  {
    rank: 1,
    name: "Elon Musk",
    org: "X, xAI, Tesla, SpaceX",
    sector: "Technology / Aerospace",
    stack: {
      surface: "Social + AI + mobility web surfaces",
      app: "Tweetypie/ranking pipelines + internal ops apps",
      data: "Graph/event streams + telemetry + caches",
      infra: "Kubernetes, GPU clusters, PLM stack",
      delivery: "Bazel/Buildkite/Argo + enterprise CI",
      security: "Platform trust/safety + infra controls (mostly private)",
    },
    output: "Discourse ranking, AI APIs, mobility/factory cloud software",
    monetization: "Ads + subscriptions + enterprise compute + product sales",
    metrics: { distribution: 9, dataControl: 9, computeControl: 9, switchingCost: 8, policyLeverage: 8 },
    privateLayer: "FSD/factory autonomy internals are largely non-public",
    confidence: "High",
    links: [
      { label: "X algorithm", url: "https://github.com/twitter/the-algorithm" },
      { label: "xAI infra role", url: "https://job-boards.greenhouse.io/xai/jobs/4704879007" },
      { label: "Tesla careers", url: "https://www.tesla.com/careers/search" },
      { label: "SpaceX PLM case", url: "https://media.plm.automation.siemens.com/nx/CAD_design-solutions/pdf/10/NXCAD01_10_en_spacex_CS.pdf" },
    ],
  },
  {
    rank: 2,
    name: "Larry Page",
    org: "Alphabet",
    sector: "Technology",
    stack: {
      surface: "Search + ads + cloud",
      app: "Ranking and ad auction systems",
      data: "Spanner/Bigtable/BigQuery-class stores",
      infra: "Global hyperscale compute",
      delivery: "Massive internal release pipelines",
      security: "Identity, abuse, and policy gates",
    },
    output: "Search intent routing + ad monetization + cloud AI",
    monetization: "Ads + cloud + platform services",
    metrics: { distribution: 10, dataControl: 10, computeControl: 9, switchingCost: 9, policyLeverage: 8 },
    privateLayer: "Core ranking weights and anti-abuse systems are private",
    confidence: "Medium",
    links: [
      { label: "Search Central", url: "https://developers.google.com/search" },
      { label: "Ads API", url: "https://developers.google.com/google-ads/api" },
      { label: "BigQuery", url: "https://cloud.google.com/bigquery/docs" },
    ],
  },
  {
    rank: 3,
    name: "Sergey Brin",
    org: "Alphabet",
    sector: "Technology",
    stack: {
      surface: "AI and search product surfaces",
      app: "Foundation model integration services",
      data: "Large-scale indexing and query analytics",
      infra: "TPU/GPU + global cloud",
      delivery: "Rapid experiment and rollout loops",
      security: "Model/policy guardrail layers",
    },
    output: "Model-augmented discovery and enterprise AI",
    monetization: "Cloud + ads + AI product expansion",
    metrics: { distribution: 10, dataControl: 9, computeControl: 9, switchingCost: 9, policyLeverage: 8 },
    privateLayer: "Model routing and policy internals are private",
    confidence: "Medium",
    links: [
      { label: "Google AI", url: "https://ai.google/" },
      { label: "JAX", url: "https://jax.readthedocs.io/en/latest/" },
      { label: "Spanner", url: "https://cloud.google.com/spanner/docs" },
    ],
  },
  {
    rank: 4,
    name: "Jeff Bezos",
    org: "Amazon/AWS",
    sector: "Technology / Commerce",
    stack: {
      surface: "Marketplace + AWS console/API",
      app: "Cloud primitives + commerce orchestration",
      data: "DynamoDB, Redshift, analytics streams",
      infra: "Global region/AZ model",
      delivery: "High-frequency service deployment",
      security: "IAM-centric access controls",
    },
    output: "Cloud substrate and ecommerce transaction rails",
    monetization: "Usage billing + transaction + ad inventory",
    metrics: { distribution: 9, dataControl: 9, computeControl: 10, switchingCost: 9, policyLeverage: 7 },
    privateLayer: "Internal retail ranking and pricing logic private",
    confidence: "High",
    links: [
      { label: "EC2", url: "https://docs.aws.amazon.com/ec2/" },
      { label: "S3", url: "https://docs.aws.amazon.com/s3/" },
      { label: "Lambda", url: "https://docs.aws.amazon.com/lambda/" },
    ],
  },
  {
    rank: 5,
    name: "Mark Zuckerberg",
    org: "Meta",
    sector: "Technology",
    stack: {
      surface: "Social apps and creator surfaces",
      app: "Feed/reels rankers + ad systems",
      data: "Graph stores + event telemetry",
      infra: "GPU training + low-latency serving",
      delivery: "Experiment-heavy releases",
      security: "Policy and moderation overlays",
    },
    output: "Attention markets, ad precision, AI model ecosystem",
    monetization: "Ads + AI ecosystem influence",
    metrics: { distribution: 10, dataControl: 10, computeControl: 8, switchingCost: 8, policyLeverage: 8 },
    privateLayer: "Objective function trade-offs are private",
    confidence: "Medium",
    links: [
      { label: "PyTorch", url: "https://pytorch.org/" },
      { label: "React", url: "https://react.dev/" },
      { label: "Llama", url: "https://ai.meta.com/llama/" },
    ],
  },
  {
    rank: 6,
    name: "Larry Ellison",
    org: "Oracle",
    sector: "Enterprise Software",
    stack: {
      surface: "ERP/HCM/SCM + DB cloud",
      app: "Enterprise workflow engines",
      data: "Oracle DB transactional core",
      infra: "OCI and Exadata stack",
      delivery: "Enterprise release trains",
      security: "Compliance and role-based controls",
    },
    output: "Enterprise process automation and data gravity",
    monetization: "Licensing + SaaS + cloud contracts",
    metrics: { distribution: 7, dataControl: 9, computeControl: 7, switchingCost: 10, policyLeverage: 6 },
    privateLayer: "Many enterprise customer custom layers private",
    confidence: "High",
    links: [
      { label: "Oracle DB docs", url: "https://docs.oracle.com/en/database/" },
      { label: "OCI docs", url: "https://docs.oracle.com/en-us/iaas/" },
      { label: "NetSuite", url: "https://docs.oracle.com/en/cloud/saas/netsuite/" },
    ],
  },
  {
    rank: 7,
    name: "Bernard Arnault & family",
    org: "LVMH",
    sector: "Luxury Commerce",
    stack: {
      surface: "Brand storefronts and loyalty channels",
      app: "Clienteling and catalog systems",
      data: "CRM/CDP segmentation layers",
      infra: "Cloud commerce infrastructure",
      delivery: "Brand-level release cycles",
      security: "Consumer data controls and compliance",
    },
    output: "Premium ecommerce and identity-linked retention loops",
    monetization: "Margin-rich conversion and loyalty",
    metrics: { distribution: 7, dataControl: 6, computeControl: 5, switchingCost: 7, policyLeverage: 5 },
    privateLayer: "Brand-specific data platforms mostly private",
    confidence: "Low",
    links: [
      { label: "LVMH", url: "https://www.lvmh.com/" },
      { label: "Sephora", url: "https://www.sephora.com/" },
      { label: "24S", url: "https://www.24s.com/" },
    ],
  },
  {
    rank: 8,
    name: "Jensen Huang",
    org: "NVIDIA",
    sector: "Compute Infrastructure",
    stack: {
      surface: "Developer and enterprise AI tooling",
      app: "CUDA libraries and inference runtimes",
      data: "Model artifacts and perf telemetry",
      infra: "DGX + interconnect systems",
      delivery: "SDK and container releases",
      security: "Driver/runtime security chain",
    },
    output: "Core compute layer used by most AI internet products",
    monetization: "Hardware + software ecosystem rent",
    metrics: { distribution: 8, dataControl: 5, computeControl: 10, switchingCost: 10, policyLeverage: 6 },
    privateLayer: "Hardware roadmap and low-level tuning partially private",
    confidence: "High",
    links: [
      { label: "CUDA", url: "https://docs.nvidia.com/cuda/" },
      { label: "TensorRT", url: "https://docs.nvidia.com/deeplearning/tensorrt/" },
      { label: "NGC", url: "https://catalog.ngc.nvidia.com/" },
    ],
  },
  {
    rank: 9,
    name: "Warren Buffett",
    org: "Berkshire Hathaway",
    sector: "Finance / Conglomerate",
    stack: {
      surface: "Subsidiary-specific digital channels",
      app: "Insurance/logistics/utilities systems",
      data: "Distributed operational datasets",
      infra: "Independent subsidiary infra",
      delivery: "Decentralized release governance",
      security: "Subsidiary-controlled controls",
    },
    output: "Cashflow-heavy infrastructure software, not one monolith",
    monetization: "Insurance, freight, utilities, industry revenue",
    metrics: { distribution: 6, dataControl: 6, computeControl: 4, switchingCost: 8, policyLeverage: 7 },
    privateLayer: "Most technical stacks are siloed and private",
    confidence: "Low",
    links: [
      { label: "Berkshire", url: "https://www.berkshirehathaway.com/" },
      { label: "GEICO", url: "https://www.geico.com/" },
      { label: "BNSF", url: "https://www.bnsf.com/" },
    ],
  },
  {
    rank: 10,
    name: "Amancio Ortega",
    org: "Inditex",
    sector: "Retail",
    stack: {
      surface: "Global fast-fashion storefronts",
      app: "Inventory and replenishment workflows",
      data: "RFID/POS demand signals",
      infra: "Retail and logistics cloud backbone",
      delivery: "Merchandising release cadence",
      security: "Consumer and transaction controls",
    },
    output: "Inventory-speed retail internet loop",
    monetization: "High-frequency retail turnover",
    metrics: { distribution: 7, dataControl: 7, computeControl: 4, switchingCost: 6, policyLeverage: 4 },
    privateLayer: "Forecasting and supplier optimization internals private",
    confidence: "Low",
    links: [
      { label: "Inditex", url: "https://www.inditex.com/" },
      { label: "Zara", url: "https://www.zara.com/" },
    ],
  },
  {
    rank: 11,
    name: "Rob Walton & family",
    org: "Walmart",
    sector: "Retail",
    stack: {
      surface: "Consumer, supplier, and marketplace portals",
      app: "Supplier analytics and delivery orchestration",
      data: "Retail Link/Luminate data products",
      infra: "Large omnichannel infra",
      delivery: "Continuous retail systems release",
      security: "Enterprise retail compliance",
    },
    output: "Retail + supplier intelligence + media data business",
    monetization: "Retail margin + data product monetization",
    metrics: { distribution: 9, dataControl: 8, computeControl: 6, switchingCost: 8, policyLeverage: 6 },
    privateLayer: "Forecasting engines and optimization internals private",
    confidence: "Medium",
    links: [
      { label: "Walmart Developer", url: "https://developer.walmart.com/" },
      { label: "Supplier", url: "https://supplier.walmart.com/" },
      { label: "Data Ventures", url: "https://www.walmartdataventures.com/" },
    ],
  },
  {
    rank: 12,
    name: "Jim Walton & family",
    org: "Walmart",
    sector: "Retail",
    stack: {
      surface: "Same Walmart digital footprint",
      app: "Analytics and supplier systems",
      data: "Luminate/Scintilla + DSS migration footprint",
      infra: "Shared retail platform infra",
      delivery: "Shared Walmart release stack",
      security: "Shared Walmart security and compliance",
    },
    output: "Supplier, demand, and conversion intelligence",
    monetization: "Retail + data product flywheel",
    metrics: { distribution: 9, dataControl: 8, computeControl: 6, switchingCost: 8, policyLeverage: 6 },
    privateLayer: "Operational modeling internals private",
    confidence: "Medium",
    links: [
      { label: "Walmart Luminate coverage", url: "https://chainstoreage.com/walmart-expands-renames-luminate-data-platform" },
      { label: "Supplier", url: "https://supplier.walmart.com/" },
    ],
  },
  {
    rank: 13,
    name: "Michael Dell",
    org: "Dell Technologies",
    sector: "Enterprise Infrastructure",
    stack: {
      surface: "Enterprise cloud/infra management surfaces",
      app: "Hybrid cloud and integration services",
      data: "Enterprise telemetry and management data",
      infra: "APEX + virtualization/storage stack",
      delivery: "Enterprise product lifecycle releases",
      security: "Enterprise security tooling and controls",
    },
    output: "Hybrid-cloud operations and integration tooling",
    monetization: "Enterprise subscriptions and contracts",
    metrics: { distribution: 7, dataControl: 6, computeControl: 7, switchingCost: 9, policyLeverage: 5 },
    privateLayer: "Customer-specific implementation layers private",
    confidence: "Medium",
    links: [
      { label: "Dell APEX", url: "https://www.dell.com/en-us/lp/dt/apex" },
      { label: "Dell Tech", url: "https://www.delltechnologies.com/" },
      { label: "Boomi", url: "https://boomi.com/" },
    ],
  },
  {
    rank: 14,
    name: "Alice Walton",
    org: "Walmart ownership",
    sector: "Retail",
    stack: {
      surface: "Walmart ecosystem exposure",
      app: "Ownership-linked strategic leverage",
      data: "Retail/supplier data exposure through Walmart",
      infra: "Shared Walmart platform",
      delivery: "Shared Walmart cadence",
      security: "Shared Walmart controls",
    },
    output: "Indirect leverage over large retail software estate",
    monetization: "Ownership capture of software-enabled retail",
    metrics: { distribution: 8, dataControl: 7, computeControl: 5, switchingCost: 8, policyLeverage: 5 },
    privateLayer: "No separate standalone public toolchain",
    confidence: "Low",
    links: [
      { label: "Walmart corporate", url: "https://corporate.walmart.com/" },
      { label: "Supplier", url: "https://supplier.walmart.com/" },
    ],
  },
  {
    rank: 15,
    name: "Steve Ballmer",
    org: "Microsoft concentration",
    sector: "Technology",
    stack: {
      surface: "Cloud + productivity + dev channels",
      app: "Azure/M365/GitHub workflows",
      data: "Enterprise telemetry and tenant data",
      infra: "Global Azure infra",
      delivery: "GitHub Actions + enterprise release rings",
      security: "Identity and enterprise security stack",
    },
    output: "Internet-scale cloud and developer substrate",
    monetization: "Usage + seats + enterprise contracts",
    metrics: { distribution: 9, dataControl: 8, computeControl: 9, switchingCost: 9, policyLeverage: 7 },
    privateLayer: "Internal Azure architecture details partly private",
    confidence: "High",
    links: [
      { label: "Azure", url: "https://learn.microsoft.com/en-us/azure/" },
      { label: "GitHub docs", url: "https://docs.github.com/" },
      { label: "M365", url: "https://learn.microsoft.com/en-us/microsoft-365/" },
    ],
  },
  {
    rank: 16,
    name: "Carlos Slim Helu & family",
    org: "America Movil",
    sector: "Telecom",
    stack: {
      surface: "Carrier digital channels",
      app: "Subscriber/billing operations",
      data: "Telecom usage and rating data",
      infra: "Carrier network + OSS/BSS",
      delivery: "Telecom change management",
      security: "Regulated telecom controls",
    },
    output: "Carrier internet and subscriber economics platforms",
    monetization: "Recurring telecom revenue",
    metrics: { distribution: 8, dataControl: 7, computeControl: 5, switchingCost: 8, policyLeverage: 7 },
    privateLayer: "Vendor-heavy stacks with limited public internals",
    confidence: "Low",
    links: [
      { label: "America Movil", url: "https://www.americamovil.com/" },
      { label: "Claro", url: "https://www.claro.com/" },
      { label: "Telcel", url: "https://www.telcel.com/" },
    ],
  },
  {
    rank: 17,
    name: "Changpeng Zhao",
    org: "Binance",
    sector: "Crypto",
    stack: {
      surface: "Exchange + wallet + developer portals",
      app: "Matching, custody, chain tooling",
      data: "Order books and chain index data",
      infra: "Exchange runtime + node infra",
      delivery: "Fast release with risk controls",
      security: "Custody and abuse/fraud layers",
    },
    output: "Trading and chain-based internet finance rails",
    monetization: "Fees + ecosystem token economics",
    metrics: { distribution: 7, dataControl: 7, computeControl: 6, switchingCost: 7, policyLeverage: 6 },
    privateLayer: "Matching and risk internals mostly private",
    confidence: "Medium",
    links: [
      { label: "Binance dev", url: "https://developers.binance.com/" },
      { label: "BNB Chain", url: "https://docs.bnbchain.org/" },
      { label: "Spot API", url: "https://developers.binance.com/docs/binance-spot-api-docs/rest-api" },
    ],
  },
  {
    rank: 18,
    name: "Michael Bloomberg",
    org: "Bloomberg LP",
    sector: "Financial Infrastructure",
    stack: {
      surface: "Terminal and quant interfaces",
      app: "Market analytics and execution workflows",
      data: "Market feed and normalized financial datasets",
      infra: "Low-latency distribution networks",
      delivery: "Institutional-grade release lifecycle",
      security: "Entitlements and compliance gates",
    },
    output: "Institutional market intelligence and execution stack",
    monetization: "Terminal subscriptions and data licensing",
    metrics: { distribution: 7, dataControl: 9, computeControl: 6, switchingCost: 9, policyLeverage: 7 },
    privateLayer: "Data normalization and execution internals private",
    confidence: "High",
    links: [
      { label: "Bloomberg Professional", url: "https://www.bloomberg.com/professional" },
      { label: "BQuant", url: "https://www.bloomberg.com/professional/insights/webinar/introducing-bquant-desktop/" },
      { label: "BLPAPI", url: "https://bloomberg.github.io/blpapi-docs/" },
    ],
  },
  {
    rank: 19,
    name: "Bill Gates",
    org: "Microsoft legacy + investments",
    sector: "Technology",
    stack: {
      surface: "Cloud/productivity/developer channels",
      app: "Azure + GitHub + M365 stack leverage",
      data: "Enterprise and productivity datasets",
      infra: "Azure core platform",
      delivery: "Mature enterprise release programs",
      security: "Identity-centric enterprise controls",
    },
    output: "Global software infrastructure leverage",
    monetization: "Cloud + seats + enterprise contracts",
    metrics: { distribution: 9, dataControl: 8, computeControl: 9, switchingCost: 9, policyLeverage: 8 },
    privateLayer: "Investment and foundation internal tooling private",
    confidence: "Medium",
    links: [
      { label: "Azure docs", url: "https://learn.microsoft.com/en-us/azure/" },
      { label: "GitHub docs", url: "https://docs.github.com/" },
      { label: "M365 docs", url: "https://learn.microsoft.com/en-us/microsoft-365/" },
    ],
  },
  {
    rank: 20,
    name: "Francoise Bettencourt Meyers & family",
    org: "L'Oreal",
    sector: "Beauty Technology",
    stack: {
      surface: "Beauty AI consumer interfaces",
      app: "Try-on and recommendation engines",
      data: "Face/skin profile and product match data",
      infra: "Cloud-based beauty-tech stack",
      delivery: "Consumer app release cycles",
      security: "Consumer data and consent controls",
    },
    output: "AI-guided beauty personalization commerce",
    monetization: "Conversion and retention uplift",
    metrics: { distribution: 6, dataControl: 6, computeControl: 4, switchingCost: 6, policyLeverage: 4 },
    privateLayer: "Model and scoring internals mostly private",
    confidence: "Medium",
    links: [
      { label: "L'Oreal tech release", url: "https://www.loreal-finance.com/eng/news-event/loreal-unleashes-science-technology-and-creativity-forge-new-beauty-frontiers-viva" },
      { label: "ModiFace", url: "https://www.modiface.com/" },
    ],
  },
];

const analystProtocol = [
  "Step 1: Define the control objective (reach, margin, latency, compliance, lock-in).",
  "Step 2: Acquire the signal source (query/feed/transaction/telemetry stream).",
  "Step 3: Build ranking/allocation logic tied directly to economics.",
  "Step 4: Own deployment velocity through internal CI/CD and experiment layers.",
  "Step 5: Convert product success into infrastructure dependence.",
  "Step 6: Raise switching costs via data gravity and workflow habituation.",
  "Step 7: Keep critical internals private while exposing enough APIs to scale ecosystem pull.",
];

const zAiOnlyMatrix = [
  {
    scenario: "Only chat.z.ai web UI",
    capability: "Ideation, code drafts, architecture notes, content automation",
    blocker: "No hosting, no DB, no auth, no production observability",
    bigProgram: "No",
    payable: "Usually yes",
  },
  {
    scenario: "Z.ai API + local scripts",
    capability: "Automated generation workflows and helper bots",
    blocker: "Still lacks internet runtime stack",
    bigProgram: "No",
    payable: "Yes",
  },
  {
    scenario: "Z.ai API + full external stack",
    capability: "Can build production software",
    blocker: "Execution complexity, reliability, legal/compliance",
    bigProgram: "Yes",
    payable: "Yes",
  },
];

type RuntimeTool = {
  id: number;
  name: string;
  function: string;
  category: string;
  payable: "Free" | "Paid" | "Mixed";
  link: string;
};

const runtimeTools: RuntimeTool[] = [
  { id: 1, name: "chat.z.ai", function: "Live AI interaction and agentic coding", category: "AI Runtime", payable: "Mixed", link: "https://chat.z.ai/" },
  { id: 2, name: "Z.ai API", function: "Programmatic AI inference endpoint", category: "AI Runtime", payable: "Paid", link: "https://api.z.ai/" },
  { id: 3, name: "OpenAI Platform", function: "Hosted AI runtime and tool calling", category: "AI Runtime", payable: "Paid", link: "https://platform.openai.com/" },
  { id: 4, name: "Anthropic Console", function: "Hosted LLM runtime", category: "AI Runtime", payable: "Paid", link: "https://console.anthropic.com/" },
  { id: 5, name: "Google AI Studio", function: "Gemini app runtime", category: "AI Runtime", payable: "Mixed", link: "https://aistudio.google.com/" },
  { id: 6, name: "Azure AI Foundry", function: "Enterprise AI deployment", category: "AI Runtime", payable: "Paid", link: "https://ai.azure.com/" },
  { id: 7, name: "AWS Bedrock", function: "Managed foundation model runtime", category: "AI Runtime", payable: "Paid", link: "https://aws.amazon.com/bedrock/" },
  { id: 8, name: "Vercel", function: "Production frontend hosting", category: "Web Runtime", payable: "Mixed", link: "https://vercel.com/" },
  { id: 9, name: "Cloudflare Workers", function: "Edge backend runtime", category: "Web Runtime", payable: "Mixed", link: "https://workers.cloudflare.com/" },
  { id: 10, name: "Netlify", function: "Frontend hosting and serverless functions", category: "Web Runtime", payable: "Mixed", link: "https://www.netlify.com/" },
  { id: 11, name: "Render", function: "Managed web services and workers", category: "Web Runtime", payable: "Mixed", link: "https://render.com/" },
  { id: 12, name: "Railway", function: "App deployment runtime", category: "Web Runtime", payable: "Mixed", link: "https://railway.app/" },
  { id: 13, name: "Fly.io", function: "Distributed app deployment", category: "Web Runtime", payable: "Mixed", link: "https://fly.io/" },
  { id: 14, name: "DigitalOcean App Platform", function: "Managed app deployment", category: "Web Runtime", payable: "Paid", link: "https://www.digitalocean.com/products/app-platform" },
  { id: 15, name: "AWS ECS", function: "Container runtime orchestration", category: "Container Runtime", payable: "Paid", link: "https://aws.amazon.com/ecs/" },
  { id: 16, name: "Google Cloud Run", function: "Serverless container runtime", category: "Container Runtime", payable: "Paid", link: "https://cloud.google.com/run" },
  { id: 17, name: "Azure Container Apps", function: "Managed container runtime", category: "Container Runtime", payable: "Paid", link: "https://azure.microsoft.com/en-us/products/container-apps" },
  { id: 18, name: "Koyeb", function: "Global serverless apps", category: "Web Runtime", payable: "Mixed", link: "https://www.koyeb.com/" },
  { id: 19, name: "Supabase", function: "Postgres + auth + storage backend", category: "Backend Platform", payable: "Mixed", link: "https://supabase.com/" },
  { id: 20, name: "Firebase", function: "Realtime backend and auth", category: "Backend Platform", payable: "Mixed", link: "https://firebase.google.com/" },
  { id: 21, name: "Appwrite Cloud", function: "Backend APIs and auth", category: "Backend Platform", payable: "Mixed", link: "https://appwrite.io/cloud" },
  { id: 22, name: "Hasura Cloud", function: "GraphQL data API runtime", category: "Backend Platform", payable: "Mixed", link: "https://hasura.io/cloud" },
  { id: 23, name: "Convex", function: "Reactive backend runtime", category: "Backend Platform", payable: "Mixed", link: "https://www.convex.dev/" },
  { id: 24, name: "Neon", function: "Serverless Postgres", category: "Database", payable: "Mixed", link: "https://neon.tech/" },
  { id: 25, name: "PlanetScale", function: "Managed MySQL", category: "Database", payable: "Mixed", link: "https://planetscale.com/" },
  { id: 26, name: "MongoDB Atlas", function: "Managed document database", category: "Database", payable: "Mixed", link: "https://www.mongodb.com/atlas" },
  { id: 27, name: "CockroachDB Cloud", function: "Distributed SQL database", category: "Database", payable: "Mixed", link: "https://www.cockroachlabs.com/product/cockroachdb-cloud/" },
  { id: 28, name: "Redis Cloud", function: "Managed cache and queue", category: "Data Runtime", payable: "Mixed", link: "https://redis.io/cloud/" },
  { id: 29, name: "Upstash", function: "Serverless Redis/Kafka", category: "Data Runtime", payable: "Mixed", link: "https://upstash.com/" },
  { id: 30, name: "Pinecone", function: "Managed vector database", category: "AI Data", payable: "Paid", link: "https://www.pinecone.io/" },
  { id: 31, name: "Weaviate Cloud", function: "Vector search runtime", category: "AI Data", payable: "Mixed", link: "https://console.weaviate.cloud/" },
  { id: 32, name: "Qdrant Cloud", function: "Vector search runtime", category: "AI Data", payable: "Mixed", link: "https://cloud.qdrant.io/" },
  { id: 33, name: "Elastic Cloud", function: "Search and observability runtime", category: "Search/Obs", payable: "Paid", link: "https://www.elastic.co/cloud" },
  { id: 34, name: "Algolia", function: "Hosted site/app search", category: "Search", payable: "Paid", link: "https://www.algolia.com/" },
  { id: 35, name: "Meilisearch Cloud", function: "Managed search engine", category: "Search", payable: "Mixed", link: "https://www.meilisearch.com/cloud/" },
  { id: 36, name: "Auth0", function: "Identity and authentication", category: "Identity", payable: "Paid", link: "https://auth0.com/" },
  { id: 37, name: "Clerk", function: "User management and auth", category: "Identity", payable: "Mixed", link: "https://clerk.com/" },
  { id: 38, name: "Okta", function: "Enterprise identity platform", category: "Identity", payable: "Paid", link: "https://www.okta.com/" },
  { id: 39, name: "Stripe", function: "Payments and billing runtime", category: "Payments", payable: "Paid", link: "https://stripe.com/" },
  { id: 40, name: "Adyen", function: "Global payments infrastructure", category: "Payments", payable: "Paid", link: "https://www.adyen.com/" },
  { id: 41, name: "Lemon Squeezy", function: "SaaS billing and checkout", category: "Payments", payable: "Paid", link: "https://www.lemonsqueezy.com/" },
  { id: 42, name: "Sentry", function: "Production error monitoring", category: "Observability", payable: "Mixed", link: "https://sentry.io/" },
  { id: 43, name: "Datadog", function: "Infra/app monitoring", category: "Observability", payable: "Paid", link: "https://www.datadoghq.com/" },
  { id: 44, name: "Grafana Cloud", function: "Metrics/log monitoring", category: "Observability", payable: "Mixed", link: "https://grafana.com/products/cloud/" },
  { id: 45, name: "PostHog", function: "Product analytics and feature flags", category: "Analytics", payable: "Mixed", link: "https://posthog.com/" },
  { id: 46, name: "Mixpanel", function: "Behavior analytics", category: "Analytics", payable: "Paid", link: "https://mixpanel.com/" },
  { id: 47, name: "Amplitude", function: "Product analytics", category: "Analytics", payable: "Paid", link: "https://amplitude.com/" },
  { id: 48, name: "n8n Cloud", function: "Workflow automation runtime", category: "Automation", payable: "Mixed", link: "https://n8n.io/cloud/" },
  { id: 49, name: "Zapier", function: "No-code process automation", category: "Automation", payable: "Paid", link: "https://zapier.com/" },
  { id: 50, name: "Make", function: "Visual automation scenarios", category: "Automation", payable: "Paid", link: "https://www.make.com/" },
  { id: 51, name: "Twilio", function: "SMS/voice programmable comms", category: "Comms API", payable: "Paid", link: "https://www.twilio.com/" },
  { id: 52, name: "Resend", function: "Transactional email API", category: "Comms API", payable: "Mixed", link: "https://resend.com/" },
  { id: 53, name: "SendGrid", function: "Email delivery service", category: "Comms API", payable: "Paid", link: "https://sendgrid.com/" },
  { id: 54, name: "Cloudflare Stream", function: "Video hosting and delivery", category: "Media Runtime", payable: "Paid", link: "https://www.cloudflare.com/products/cloudflare-stream/" },
  { id: 55, name: "Mux", function: "Video API and streaming", category: "Media Runtime", payable: "Paid", link: "https://www.mux.com/" },
  { id: 56, name: "Contentful", function: "Headless CMS", category: "Content", payable: "Paid", link: "https://www.contentful.com/" },
  { id: 57, name: "Sanity", function: "Content platform and APIs", category: "Content", payable: "Mixed", link: "https://www.sanity.io/" },
  { id: 58, name: "Airtable", function: "Operational database UI", category: "Ops Tools", payable: "Mixed", link: "https://www.airtable.com/" },
  { id: 59, name: "Notion", function: "Knowledge and ops workflows", category: "Ops Tools", payable: "Mixed", link: "https://www.notion.so/" },
  { id: 60, name: "Linear", function: "Execution and issue workflow", category: "Ops Tools", payable: "Paid", link: "https://linear.app/" },
];

type ToolNode = {
  id: number;
  name: string;
  makes: string;
  bigProgram: "Yes" | "No";
  payable: "Free" | "Paid" | "Mixed";
  link: string;
};

type BuildFormula = {
  rank: number;
  entity: string;
  tool1: number;
  tool2: number;
  tool3: number;
  creates: string;
};

const toolNodes: ToolNode[] = [
  { id: 1, name: "X Algorithm Repo", makes: "Reference architecture for feed/ranking services", bigProgram: "Yes", payable: "Free", link: "https://github.com/twitter/the-algorithm" },
  { id: 2, name: "Kubernetes", makes: "Container orchestration control plane", bigProgram: "Yes", payable: "Free", link: "https://kubernetes.io/docs/home/" },
  { id: 3, name: "Buildkite", makes: "CI pipelines for automated build/test/deploy", bigProgram: "Yes", payable: "Paid", link: "https://buildkite.com/docs" },
  { id: 4, name: "Google Search Central", makes: "Search indexing/ranking implementation guidance", bigProgram: "Yes", payable: "Free", link: "https://developers.google.com/search" },
  { id: 5, name: "Google Ads API", makes: "Ad campaign/auction integration layer", bigProgram: "Yes", payable: "Mixed", link: "https://developers.google.com/google-ads/api" },
  { id: 6, name: "BigQuery", makes: "Large-scale analytical query platform", bigProgram: "Yes", payable: "Paid", link: "https://cloud.google.com/bigquery/docs" },
  { id: 7, name: "Google AI", makes: "Model access and AI platform interfaces", bigProgram: "Yes", payable: "Mixed", link: "https://ai.google/" },
  { id: 8, name: "JAX", makes: "Numerical/model programming stack", bigProgram: "Yes", payable: "Free", link: "https://jax.readthedocs.io/en/latest/" },
  { id: 9, name: "Spanner", makes: "Globally distributed relational data layer", bigProgram: "Yes", payable: "Paid", link: "https://cloud.google.com/spanner/docs" },
  { id: 10, name: "AWS EC2", makes: "Elastic compute instances", bigProgram: "Yes", payable: "Paid", link: "https://docs.aws.amazon.com/ec2/" },
  { id: 11, name: "AWS S3", makes: "Durable object storage", bigProgram: "Yes", payable: "Paid", link: "https://docs.aws.amazon.com/s3/" },
  { id: 12, name: "AWS Lambda", makes: "Event-driven serverless execution", bigProgram: "Yes", payable: "Paid", link: "https://docs.aws.amazon.com/lambda/" },
  { id: 13, name: "PyTorch", makes: "Model training/inference development", bigProgram: "Yes", payable: "Free", link: "https://pytorch.org/" },
  { id: 14, name: "React", makes: "Interactive web UI layer", bigProgram: "Yes", payable: "Free", link: "https://react.dev/" },
  { id: 15, name: "Llama", makes: "Foundation model capability for apps", bigProgram: "Yes", payable: "Mixed", link: "https://ai.meta.com/llama/" },
  { id: 16, name: "Oracle Database", makes: "Transactional data core", bigProgram: "Yes", payable: "Paid", link: "https://docs.oracle.com/en/database/" },
  { id: 17, name: "OCI", makes: "Enterprise cloud runtime", bigProgram: "Yes", payable: "Paid", link: "https://docs.oracle.com/en-us/iaas/" },
  { id: 18, name: "NetSuite", makes: "ERP workflow and business process system", bigProgram: "Yes", payable: "Paid", link: "https://docs.oracle.com/en/cloud/saas/netsuite/" },
  { id: 19, name: "LVMH", makes: "Luxury brand digital ecosystem entrypoint", bigProgram: "Yes", payable: "Mixed", link: "https://www.lvmh.com/" },
  { id: 20, name: "Sephora", makes: "Consumer beauty commerce and loyalty channel", bigProgram: "Yes", payable: "Mixed", link: "https://www.sephora.com/" },
  { id: 21, name: "24S", makes: "Luxury ecommerce storefront rail", bigProgram: "Yes", payable: "Mixed", link: "https://www.24s.com/" },
  { id: 22, name: "CUDA", makes: "GPU compute programming layer", bigProgram: "Yes", payable: "Mixed", link: "https://docs.nvidia.com/cuda/" },
  { id: 23, name: "TensorRT", makes: "Inference graph optimization and serving acceleration", bigProgram: "Yes", payable: "Mixed", link: "https://docs.nvidia.com/deeplearning/tensorrt/" },
  { id: 24, name: "NGC", makes: "Model/container distribution catalog", bigProgram: "Yes", payable: "Mixed", link: "https://catalog.ngc.nvidia.com/" },
  { id: 25, name: "Berkshire", makes: "Portfolio operating model (holding structure)", bigProgram: "Yes", payable: "Mixed", link: "https://www.berkshirehathaway.com/" },
  { id: 26, name: "GEICO", makes: "Insurance quote and policy service channels", bigProgram: "Yes", payable: "Paid", link: "https://www.geico.com/" },
  { id: 27, name: "BNSF", makes: "Freight scheduling/operations digitized backbone", bigProgram: "Yes", payable: "Paid", link: "https://www.bnsf.com/" },
  { id: 28, name: "Inditex", makes: "Fast-fashion global digital retail spine", bigProgram: "Yes", payable: "Mixed", link: "https://www.inditex.com/" },
  { id: 29, name: "Zara", makes: "Consumer storefront and demand capture interface", bigProgram: "Yes", payable: "Mixed", link: "https://www.zara.com/" },
  { id: 30, name: "Inditex Reports", makes: "Operational architecture disclosures for inference", bigProgram: "No", payable: "Free", link: "https://www.inditex.com/investors/investor-relations/annual-reports" },
  { id: 31, name: "Walmart Developer", makes: "Marketplace and retail API access", bigProgram: "Yes", payable: "Mixed", link: "https://developer.walmart.com/" },
  { id: 32, name: "Walmart Supplier", makes: "Supplier operations and data collaboration", bigProgram: "Yes", payable: "Mixed", link: "https://supplier.walmart.com/" },
  { id: 33, name: "Walmart Data Ventures", makes: "Retail intelligence product layer", bigProgram: "Yes", payable: "Paid", link: "https://www.walmartdataventures.com/" },
  { id: 34, name: "Luminate Coverage", makes: "Migration evidence for Walmart analytics stack", bigProgram: "No", payable: "Free", link: "https://chainstoreage.com/walmart-expands-renames-luminate-data-platform" },
  { id: 35, name: "Walmart Supplier", makes: "Shared supplier workflow infrastructure", bigProgram: "Yes", payable: "Mixed", link: "https://supplier.walmart.com/" },
  { id: 36, name: "Walmart APIs", makes: "Retail integration interfaces", bigProgram: "Yes", payable: "Mixed", link: "https://developer.walmart.com/" },
  { id: 37, name: "Dell APEX", makes: "As-a-service enterprise infra control", bigProgram: "Yes", payable: "Paid", link: "https://www.dell.com/en-us/lp/dt/apex" },
  { id: 38, name: "Dell Technologies", makes: "Enterprise stack integration portfolio", bigProgram: "Yes", payable: "Paid", link: "https://www.delltechnologies.com/" },
  { id: 39, name: "Boomi", makes: "Integration platform for app/data orchestration", bigProgram: "Yes", payable: "Paid", link: "https://boomi.com/" },
  { id: 40, name: "Walmart Corporate", makes: "Org and governance system visibility", bigProgram: "No", payable: "Free", link: "https://corporate.walmart.com/" },
  { id: 41, name: "Walmart Supplier", makes: "Supplier workflow base for retail ops", bigProgram: "Yes", payable: "Mixed", link: "https://supplier.walmart.com/" },
  { id: 42, name: "Walmart Dev", makes: "API surface for digital retail extensions", bigProgram: "Yes", payable: "Mixed", link: "https://developer.walmart.com/" },
  { id: 43, name: "Azure", makes: "Cloud compute/network/storage platform", bigProgram: "Yes", payable: "Paid", link: "https://learn.microsoft.com/en-us/azure/" },
  { id: 44, name: "GitHub Docs", makes: "Developer workflow and automation substrate", bigProgram: "Yes", payable: "Mixed", link: "https://docs.github.com/" },
  { id: 45, name: "M365", makes: "Enterprise productivity and collaboration fabric", bigProgram: "Yes", payable: "Paid", link: "https://learn.microsoft.com/en-us/microsoft-365/" },
  { id: 46, name: "America Movil", makes: "Carrier operating system and digital channels", bigProgram: "Yes", payable: "Paid", link: "https://www.americamovil.com/" },
  { id: 47, name: "Claro", makes: "Regional telecom consumer interface layer", bigProgram: "Yes", payable: "Paid", link: "https://www.claro.com/" },
  { id: 48, name: "Telcel", makes: "Carrier plan/service digital access", bigProgram: "Yes", payable: "Paid", link: "https://www.telcel.com/" },
  { id: 49, name: "Binance Dev", makes: "Exchange and account API interfaces", bigProgram: "Yes", payable: "Mixed", link: "https://developers.binance.com/" },
  { id: 50, name: "BNB Chain", makes: "Smart-contract and chain runtime layer", bigProgram: "Yes", payable: "Mixed", link: "https://docs.bnbchain.org/" },
  { id: 51, name: "Spot API", makes: "Order/trade integration endpoint", bigProgram: "Yes", payable: "Mixed", link: "https://developers.binance.com/docs/binance-spot-api-docs/rest-api" },
  { id: 52, name: "Bloomberg Professional", makes: "Market data terminal and workflow shell", bigProgram: "Yes", payable: "Paid", link: "https://www.bloomberg.com/professional" },
  { id: 53, name: "BQuant", makes: "Quant research notebook environment", bigProgram: "Yes", payable: "Paid", link: "https://www.bloomberg.com/professional/insights/webinar/introducing-bquant-desktop/" },
  { id: 54, name: "BLPAPI", makes: "Programmatic market data/trading data access", bigProgram: "Yes", payable: "Mixed", link: "https://bloomberg.github.io/blpapi-docs/" },
  { id: 55, name: "Azure Docs", makes: "Operational path to cloud implementation", bigProgram: "No", payable: "Free", link: "https://learn.microsoft.com/en-us/azure/" },
  { id: 56, name: "GitHub Docs", makes: "CI/CD and source workflow implementation path", bigProgram: "No", payable: "Free", link: "https://docs.github.com/" },
  { id: 57, name: "M365 Docs", makes: "Productivity platform implementation path", bigProgram: "No", payable: "Free", link: "https://learn.microsoft.com/en-us/microsoft-365/" },
  { id: 58, name: "L'Oreal Tech Release", makes: "Official disclosure for beauty AI stack direction", bigProgram: "No", payable: "Free", link: "https://www.loreal-finance.com/eng/news-event/loreal-unleashes-science-technology-and-creativity-forge-new-beauty-frontiers-viva" },
  { id: 59, name: "ModiFace", makes: "AR beauty try-on and recommendation capability", bigProgram: "Yes", payable: "Mixed", link: "https://www.modiface.com/" },
  { id: 60, name: "L'Oreal Group", makes: "Digital brand distribution backbone", bigProgram: "Yes", payable: "Mixed", link: "https://www.loreal.com/" },
];

const buildFormulas: BuildFormula[] = [
  { rank: 1, entity: "Elon Musk", tool1: 1, tool2: 2, tool3: 3, creates: "High-velocity ranking and deployment platform" },
  { rank: 2, entity: "Larry Page", tool1: 4, tool2: 5, tool3: 6, creates: "Search + ad auction + analytics revenue loop" },
  { rank: 3, entity: "Sergey Brin", tool1: 7, tool2: 8, tool3: 9, creates: "Model-assisted discovery and enterprise AI stack" },
  { rank: 4, entity: "Jeff Bezos", tool1: 10, tool2: 11, tool3: 12, creates: "Cloud-native marketplace infrastructure" },
  { rank: 5, entity: "Mark Zuckerberg", tool1: 13, tool2: 14, tool3: 15, creates: "Social graph + model-driven engagement system" },
  { rank: 6, entity: "Larry Ellison", tool1: 16, tool2: 17, tool3: 18, creates: "Enterprise data gravity + ERP cloud" },
  { rank: 7, entity: "Bernard Arnault", tool1: 19, tool2: 20, tool3: 21, creates: "Luxury ecommerce + loyalty retention stack" },
  { rank: 8, entity: "Jensen Huang", tool1: 22, tool2: 23, tool3: 24, creates: "AI compute moat via runtime + acceleration" },
  { rank: 9, entity: "Warren Buffett", tool1: 25, tool2: 26, tool3: 27, creates: "Portfolio software cashflow engine" },
  { rank: 10, entity: "Amancio Ortega", tool1: 28, tool2: 29, tool3: 30, creates: "Inventory-speed fashion commerce loop" },
  { rank: 11, entity: "Rob Walton", tool1: 31, tool2: 32, tool3: 33, creates: "Supplier-integrated retail intelligence platform" },
  { rank: 12, entity: "Jim Walton", tool1: 34, tool2: 35, tool3: 36, creates: "Analytics-led supplier operations stack" },
  { rank: 13, entity: "Michael Dell", tool1: 37, tool2: 38, tool3: 39, creates: "Enterprise hybrid cloud control surface" },
  { rank: 14, entity: "Alice Walton", tool1: 40, tool2: 41, tool3: 42, creates: "Ownership-backed retail API leverage" },
  { rank: 15, entity: "Steve Ballmer", tool1: 43, tool2: 44, tool3: 45, creates: "Cloud + dev + office lock-in triad" },
  { rank: 16, entity: "Carlos Slim", tool1: 46, tool2: 47, tool3: 48, creates: "Carrier revenue and subscriber control plane" },
  { rank: 17, entity: "Changpeng Zhao", tool1: 49, tool2: 50, tool3: 51, creates: "Exchange + chain + API finance rail" },
  { rank: 18, entity: "Michael Bloomberg", tool1: 52, tool2: 53, tool3: 54, creates: "Institutional data + quant execution platform" },
  { rank: 19, entity: "Bill Gates", tool1: 55, tool2: 56, tool3: 57, creates: "Enterprise implementation ecosystem" },
  { rank: 20, entity: "Francoise Bettencourt Meyers", tool1: 58, tool2: 59, tool3: 60, creates: "Beauty AI conversion and personalization stack" },
];

const confidenceColor: Record<Entity["confidence"], string> = {
  High: "text-emerald-300",
  Medium: "text-amber-300",
  Low: "text-rose-300",
};

export default function App() {
  const [status, setStatus] = useState("Ready. Use mirrors or open Analyst Matrix.");
  const [showMatrix, setShowMatrix] = useState(false);
  const [showToolset, setShowToolset] = useState(false);
  const [search, setSearch] = useState("");
  const [toolsetSearch, setToolsetSearch] = useState("");

  const openInNewTab = (url: string) => {
    const popup = window.open(url, "_blank", "noopener,noreferrer");
    return Boolean(popup);
  };

  const activateAllMirrors = () => {
    const links = [DROPBOX_URL, DRIVE_URL, DRIVE_VIEWER_URL];
    let opened = 0;

    links.forEach((link) => {
      if (openInNewTab(link)) opened += 1;
    });

    if (opened === 0) {
      window.location.href = DROPBOX_URL;
      return;
    }

    setStatus(`Mirror activation executed: ${opened}/3 opened.`);
  };

  const filteredFormulas = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return buildFormulas;
    return buildFormulas.filter((f) => `${f.entity} ${f.creates}`.toLowerCase().includes(q));
  }, [search]);

  const toolMap = useMemo(() => {
    return Object.fromEntries(toolNodes.map((t) => [t.id, t])) as Record<number, ToolNode>;
  }, []);

  const toolsetRows = useMemo(() => {
    return entities.flatMap((entity) =>
      runtimeTools.map((tool) => {
        const direct = entity.links.some((l) => l.url === tool.link);
        return {
          entityRank: entity.rank,
          entityName: entity.name,
          toolId: tool.id,
          toolName: tool.name,
          makes: tool.function,
          category: tool.category,
          link: tool.link,
          bigProgram: "Yes",
          payable: tool.payable,
          evidence: direct ? "Direct Product Evidence" : "Build-Ready Runtime",
        };
      })
    );
  }, []);

  const filteredToolsetRows = useMemo(() => {
    const q = toolsetSearch.trim().toLowerCase();
    if (!q) return toolsetRows;
    return toolsetRows.filter((r) => `${r.entityName} ${r.toolName} ${r.makes} ${r.evidence}`.toLowerCase().includes(q));
  }, [toolsetRows, toolsetSearch]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="bg-orb bg-orb-a" />
      <div className="bg-orb bg-orb-b" />

      <section className="relative mx-auto min-h-screen w-full max-w-6xl px-6 py-14 sm:px-10">
        <p className="fade-in-up text-sm tracking-[0.2em] text-sky-300/90">MATRIX ANALYST WEB</p>
        <h1 className="fade-in-up mt-5 max-w-4xl text-4xl font-semibold tracking-tight sm:text-6xl">Full Structural Deconstruction: Top 20 Tool Empires</h1>
        <p className="fade-in-up mt-5 max-w-3xl text-slate-300">Analytical web rebuild: control surfaces, stack layers, monetization logic, confidence levels, and exact links in an operator-style matrix.</p>

        <div className="fade-in-up mt-10 flex flex-wrap gap-4">
          <button
            type="button"
            onClick={activateAllMirrors}
            className="rounded-md bg-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
          >
            Activate All Mirrors
          </button>
          <button
            type="button"
            onClick={() => setShowMatrix(true)}
            className="rounded-md bg-sky-900/70 px-6 py-3 text-sm font-semibold text-sky-100 transition hover:bg-sky-800"
          >
            Open Matrix Analyst Popup
          </button>
          <button
            type="button"
            onClick={() => setShowToolset(true)}
            className="rounded-md bg-indigo-900/70 px-6 py-3 text-sm font-semibold text-indigo-100 transition hover:bg-indigo-800"
          >
            TOOLSET
          </button>
          <a href={DROPBOX_URL} target="_blank" rel="noreferrer" className="rounded-md border border-slate-300/40 px-6 py-3 text-sm font-semibold hover:border-slate-200">
            Dropbox
          </a>
          <a href={DRIVE_URL} target="_blank" rel="noreferrer" className="rounded-md border border-slate-300/40 px-6 py-3 text-sm font-semibold hover:border-slate-200">
            Google Drive Direct
          </a>
        </div>

        <p className="mt-6 border-l border-sky-400/50 pl-4 text-sm text-slate-300">{status}</p>

        <div className="mt-12 border-t border-slate-800 pt-6">
          <h2 className="text-2xl font-semibold text-sky-300">Analyst Protocol</h2>
          <ul className="mt-3 grid gap-1 text-slate-300">
            {analystProtocol.map((step) => (
              <li key={step}>- {step}</li>
            ))}
          </ul>
        </div>
      </section>

      {showMatrix && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 sm:p-8">
          <div className="h-[94vh] w-full max-w-[1300px] overflow-y-auto border border-slate-700 bg-slate-950 p-6 sm:p-8">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-800 bg-slate-950/95 pb-3">
              <h2 className="text-2xl font-semibold text-sky-300">Matrix-4 Analyst: Excel-Grade Deconstruction</h2>
              <button
                type="button"
                onClick={() => setShowMatrix(false)}
                className="rounded-md border border-slate-600 px-4 py-2 text-sm font-semibold text-slate-200 hover:border-slate-400"
              >
                Close
              </button>
            </div>

            <div className="mt-4">
              <label className="text-sm text-slate-300" htmlFor="search-entities">
                Search entity/sector/output
              </label>
              <input
                id="search-entities"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="e.g. cloud, telecom, retail, AI"
                className="mt-2 w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-sky-400"
              />
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="min-w-full border-collapse text-left text-sm text-slate-200">
                <thead>
                  <tr className="border-b border-slate-800 text-sky-300">
                    <th className="px-2 py-2">Rank</th>
                    <th className="px-2 py-2">Entity</th>
                      <th className="px-2 py-2">Tool 1 =&gt; Makes</th>
                      <th className="px-2 py-2">Tool 2 =&gt; Makes</th>
                      <th className="px-2 py-2">Tool 3 =&gt; Makes</th>
                    <th className="px-2 py-2">Formula Result</th>
                    <th className="px-2 py-2">Program + Payment + Confidence</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredFormulas.map((f) => {
                    const t1 = toolMap[f.tool1];
                    const t2 = toolMap[f.tool2];
                    const t3 = toolMap[f.tool3];
                    const e = entities.find((x) => x.rank === f.rank);

                    if (!e || !t1 || !t2 || !t3) return null;

                    return (
                      <tr key={f.rank} className="border-b border-slate-900 align-top">
                        <td className="px-2 py-3">#{f.rank}</td>
                      <td className="px-2 py-3">
                        <p className="font-semibold">{f.entity}</p>
                        <p className="text-slate-400">{e.org}</p>
                        <p className="text-slate-400">{e.sector}</p>
                      </td>
                      <td className="px-2 py-3">
                        <p className="font-semibold">#{t1.id} {t1.name}</p>
                        <p>{t1.makes}</p>
                        <a href={t1.link} target="_blank" rel="noreferrer" className="text-sky-300 underline decoration-sky-500/70 underline-offset-2">Open link</a>
                      </td>
                      <td className="px-2 py-3">
                        <p className="font-semibold">#{t2.id} {t2.name}</p>
                        <p>{t2.makes}</p>
                        <a href={t2.link} target="_blank" rel="noreferrer" className="text-sky-300 underline decoration-sky-500/70 underline-offset-2">Open link</a>
                      </td>
                      <td className="px-2 py-3">
                        <p className="font-semibold">#{t3.id} {t3.name}</p>
                        <p>{t3.makes}</p>
                        <a href={t3.link} target="_blank" rel="noreferrer" className="text-sky-300 underline decoration-sky-500/70 underline-offset-2">Open link</a>
                      </td>
                      <td className="px-2 py-3">
                        <p className="font-semibold">Tool {t1.id} + Tool {t2.id} + Tool {t3.id}</p>
                        <p>{f.creates}</p>
                        <p className="mt-1 text-slate-400">Output: {e.output}</p>
                        <p className="text-slate-400">Monetization: {e.monetization}</p>
                      </td>
                      <td className="px-2 py-3">
                        <p>Big Program: {t1.bigProgram === "Yes" || t2.bigProgram === "Yes" || t3.bigProgram === "Yes" ? "Yes" : "No"}</p>
                        <p>Payment: {t1.payable}/{t2.payable}/{t3.payable}</p>
                        <p className={`mt-1 font-semibold ${confidenceColor[e.confidence]}`}>Confidence: {e.confidence}</p>
                        <p className="mt-1 text-slate-400">Private layer: {e.privateLayer}</p>
                        <p className="mt-1 text-slate-400">Power: D {e.metrics.distribution} / Data {e.metrics.dataControl} / C {e.metrics.computeControl}</p>
                      </td>
                    </tr>
                  );
                  })}
                </tbody>
              </table>
            </div>

            <div className="mt-10 border-t border-slate-800 pt-6">
              <h3 className="text-xl font-semibold text-sky-300">Tool Unit Catalog (Tool N =&gt; Makes ?)</h3>
              <div className="mt-3 overflow-x-auto">
                <table className="min-w-full border-collapse text-left text-sm text-slate-200">
                  <thead>
                    <tr className="border-b border-slate-800 text-sky-300">
                      <th className="px-2 py-2">Tool ID</th>
                      <th className="px-2 py-2">Tool Name</th>
                      <th className="px-2 py-2">Makes</th>
                      <th className="px-2 py-2">Big Program?</th>
                      <th className="px-2 py-2">Payable?</th>
                      <th className="px-2 py-2">Link</th>
                    </tr>
                  </thead>
                  <tbody>
                    {toolNodes.map((t) => (
                      <tr key={t.id} className="border-b border-slate-900 align-top">
                        <td className="px-2 py-2">{t.id}</td>
                        <td className="px-2 py-2">{t.name}</td>
                        <td className="px-2 py-2">{t.makes}</td>
                        <td className="px-2 py-2">{t.bigProgram}</td>
                        <td className="px-2 py-2">{t.payable}</td>
                        <td className="px-2 py-2">
                          <a href={t.link} target="_blank" rel="noreferrer" className="text-sky-300 underline decoration-sky-500/70 underline-offset-2">
                            Open tool link
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-10 border-t border-slate-800 pt-6">
              <h3 className="text-xl font-semibold text-sky-300">Z.ai Capability Frontier (Analytical)</h3>
              <div className="mt-3 overflow-x-auto">
                <table className="min-w-full border-collapse text-left text-sm text-slate-200">
                  <thead>
                    <tr className="border-b border-slate-800 text-sky-300">
                      <th className="px-2 py-2">Scenario</th>
                      <th className="px-2 py-2">Reach</th>
                      <th className="px-2 py-2">Blocker</th>
                      <th className="px-2 py-2">Big Program?</th>
                      <th className="px-2 py-2">Payable?</th>
                    </tr>
                  </thead>
                  <tbody>
                    {zAiOnlyMatrix.map((row) => (
                      <tr key={row.scenario} className="border-b border-slate-900 align-top">
                        <td className="px-2 py-2">{row.scenario}</td>
                        <td className="px-2 py-2">{row.capability}</td>
                        <td className="px-2 py-2">{row.blocker}</td>
                        <td className="px-2 py-2">{row.bigProgram}</td>
                        <td className="px-2 py-2">{row.payable}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-3 flex flex-wrap gap-3 text-sm">
                <a href="https://docs.z.ai/guides/llm/glm-4.7" target="_blank" rel="noreferrer" className="text-sky-300 underline decoration-sky-500/70 underline-offset-2">
                  Z.ai GLM Docs
                </a>
                <a href="https://zcode.z.ai/en/docs/configuration" target="_blank" rel="noreferrer" className="text-sky-300 underline decoration-sky-500/70 underline-offset-2">
                  Z.ai Endpoint Configuration
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {showToolset && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 sm:p-8">
          <div className="h-[94vh] w-full max-w-[1400px] overflow-y-auto border border-slate-700 bg-slate-950 p-6 sm:p-8">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-800 bg-slate-950/95 pb-3">
              <h2 className="text-2xl font-semibold text-indigo-300">TOOLSET DUMP (1000+ Rows)</h2>
              <button
                type="button"
                onClick={() => setShowToolset(false)}
                className="rounded-md border border-slate-600 px-4 py-2 text-sm font-semibold text-slate-200 hover:border-slate-400"
              >
                Close
              </button>
            </div>

            <p className="mt-3 text-slate-300">
              Total rows: {toolsetRows.length}. This dump is runtime-first: each link points to a service you can actually use to deploy/build, not model-training-only references.
            </p>

            <div className="mt-4">
              <label className="text-sm text-slate-300" htmlFor="search-toolset">
                Search tool/entity/output
              </label>
              <input
                id="search-toolset"
                value={toolsetSearch}
                onChange={(e) => setToolsetSearch(e.target.value)}
                placeholder="e.g. kubernetes, oracle, direct, retail"
                className="mt-2 w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-indigo-400"
              />
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="min-w-full border-collapse text-left text-sm text-slate-200">
                <thead>
                  <tr className="border-b border-slate-800 text-indigo-300">
                    <th className="px-2 py-2">Entity</th>
                    <th className="px-2 py-2">Tool ID</th>
                    <th className="px-2 py-2">Tool Name</th>
                      <th className="px-2 py-2">Category</th>
                    <th className="px-2 py-2">Makes</th>
                    <th className="px-2 py-2">Big Program?</th>
                    <th className="px-2 py-2">Payable?</th>
                    <th className="px-2 py-2">Evidence Type</th>
                    <th className="px-2 py-2">Link</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredToolsetRows.map((r) => (
                    <tr key={`${r.entityRank}-${r.toolId}`} className="border-b border-slate-900 align-top">
                      <td className="px-2 py-2">#{r.entityRank} {r.entityName}</td>
                      <td className="px-2 py-2">{r.toolId}</td>
                      <td className="px-2 py-2">{r.toolName}</td>
                      <td className="px-2 py-2">{r.category}</td>
                      <td className="px-2 py-2">{r.makes}</td>
                      <td className="px-2 py-2">{r.bigProgram}</td>
                      <td className="px-2 py-2">{r.payable}</td>
                      <td className={`px-2 py-2 ${r.evidence === "Direct" ? "text-emerald-300" : "text-amber-300"}`}>{r.evidence}</td>
                      <td className="px-2 py-2">
                        <a href={r.link} target="_blank" rel="noreferrer" className="text-indigo-300 underline decoration-indigo-500/70 underline-offset-2">
                          Open tool link
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}