import { SKILLS } from './skills.js';

// Projects, strongest first. The first FEATURED_COUNT show by default.
//
// Copy is written for a non-specialist reader: say what the project is for,
// what was done and what came out of it, in one plain sentence each.
//
//   objective / approach / result — the three lines at the end of each card
//   skills    — ids from src/data/skills.js; they become the interactive tags
//               and drive the badge spotlight
//   tools     — other tools and services used, shown as plain tags
//   repo      — "owner/name" on GitHub
//   public    — whether an anonymous visitor can open the repo *today*. For
//               repos under my own account the site re-checks this against the
//               GitHub API at runtime (see hooks/usePublicRepos.js), so making
//               a repo public lights its link up without a redeploy.
//   linkLabel — optional override for the link text

export const FEATURED_COUNT = 6;

export const PROJECTS = [
  {
    id: 'pointcast',
    title: 'PointCast',
    kind: 'Accessibility · On-device AI',
    metric: '85.5%',
    metricLabel: 'Accuracy finding the right spot on screen',
    objective: 'Let people control their computer screen by voice, privately, on their own device.',
    approach: 'Trained a small vision AI model to locate buttons and menus, then added speech in and out.',
    result: 'It picks the right on-screen element 85.5% of the time on a standard test.',
    skills: ['pytorch', 'huggingface', 'lora', 'onnx'],
    tools: ['Qwen2.5-VL', 'Moonshine', 'Kokoro', 'Gradio'],
    repo: 'ali-epita/action-learning-ais5',
    public: true,
    linkLabel: 'Research code',
  },
  {
    id: 'finrag',
    title: 'FinRAG',
    kind: 'Finance · Document Q&A',
    metric: '150',
    metricLabel: 'Test questions across 84 company reports',
    objective: 'Answer questions about company financial reports and show where each answer comes from.',
    approach: 'Search 84 annual reports by keyword and by meaning, then let a local AI model write the answer.',
    result: 'Every answer cites its report and page. Tested on 150 known questions, with no paid AI service.',
    skills: ['rag', 'huggingface', 'fastapi', 'docker', 'github-actions'],
    tools: ['ChromaDB', 'BM25', 'Ollama', 'React'],
    repo: 'shanmu-ss/rag-nlp',
    public: true,
  },
  {
    id: 'urbanmove',
    title: 'UrbanMove',
    kind: 'Smart city · Live data',
    metric: '€113',
    metricLabel: 'Per month to run 79 cloud resources',
    objective: 'Follow city traffic and transport data as it happens, instead of hours later.',
    approach: 'Data streams in, is processed live and is served through a secure API, all on AWS.',
    result: 'A complete live platform that costs about €113 a month and is built entirely from code.',
    skills: ['aws', 'terraform', 'kafka', 'flink', 'fastapi', 'grafana'],
    tools: ['Cognito', 'ECS', 'RDS', 'Redis'],
    repo: 'shanmu-ss/BigData_UrbanMove_Project',
    public: true,
  },
  {
    id: 'readmission',
    title: 'Readmission Risk Pipeline',
    kind: 'Healthcare · Risk prediction',
    metric: '30-day',
    metricLabel: 'Hospital readmission risk, scored at discharge',
    objective: 'Spot patients likely to return to hospital within 30 days, so care teams can act early.',
    approach: 'Clean the data automatically, score each discharge, and explain the reasons behind every score.',
    result: 'Care coordinators get an alert with the key reasons. The whole system deploys itself from GitHub.',
    skills: ['aws', 'sagemaker', 'snowflake', 'terraform', 'github-actions'],
    tools: ['Lambda', 'Glue', 'S3', 'SHAP'],
    repo: 'shanmu-ss/patient_readmission_prediction',
    public: true,
  },
  {
    id: 'churn',
    title: 'RetailGenius Churn',
    kind: 'Retail · Customer churn',
    metric: '>80%',
    metricLabel: 'Of the code checked by automatic tests',
    objective: 'Predict which customers are about to leave an online shop, and keep that prediction reliable.',
    approach: 'Record and version every training run, serve the model through an API, and test each change.',
    result: 'A model that can be retrained and redeployed safely, with over 80% of its code under test.',
    skills: ['mlflow', 'fastapi', 'docker', 'github-actions'],
    tools: ['pytest', 'Sphinx', 'GHCR'],
    repo: 'shanmu-ss/ai-project-methodology',
    public: false,
  },
  {
    id: 'goal-scorer',
    title: 'Goal Scorer Platform',
    kind: 'Sports · Data pipeline',
    metric: '4',
    metricLabel: 'Services that start with one command',
    objective: 'Predict goal scorers from match data without letting faulty data reach the model.',
    approach: 'Scheduled jobs check each new data file, set bad records aside and send clean ones for scoring.',
    result: 'Predictions appear in a simple web app, and every update is built and published automatically.',
    skills: ['airflow', 'fastapi', 'postgres', 'docker', 'github-actions'],
    tools: ['Great Expectations', 'Streamlit', 'Docker Hub'],
    repo: 'shanmu-ss/dsp-project',
    public: true,
  },
  {
    id: 'steam-recsys',
    title: 'Steam Recommender',
    kind: 'Gaming · Recommendations',
    metric: '+93%',
    metricLabel: 'Better than a best-sellers list',
    objective: 'Suggest games each player will enjoy, rather than showing everyone the same best-sellers.',
    approach: 'One model shortlists games and another ranks them. I built the API, database and web app.',
    result: 'Almost twice as good as a best-sellers list at picking games players actually chose.',
    skills: ['pytorch', 'fastapi', 'postgres', 'docker'],
    tools: ['FAISS', 'LightGBM', 'Streamlit'],
    repo: 'shanmu-ss/recommender-systems',
    public: true,
  },
  {
    id: 'vae',
    title: 'VAE, as Written',
    kind: 'Research · Paper reproduction',
    metric: '2013',
    metricLabel: 'Research paper, rebuilt as published',
    objective: 'Rebuild a landmark 2013 AI research paper exactly as its authors described it.',
    approach: 'Kept the paper’s original settings instead of modern shortcuts, and added tests and saved configs.',
    result: 'A clean, tested version that learns to generate handwritten digits and faces.',
    skills: ['pytorch', 'mlflow', 'docker'],
    tools: ['TensorBoard'],
    repo: 'shanmu-ss/vae-nn',
    public: true,
  },
  {
    id: 'tumour-mri',
    title: 'Brain Tumour MRI',
    kind: 'Medical imaging · Team study',
    metric: '4',
    metricLabel: 'Model designs compared side by side',
    objective: 'Find which type of image-recognition model is best at spotting tumours in brain scans.',
    approach: 'Trained four well-known model designs on the same MRI images and measured them the same way.',
    result: 'A side-by-side report showing how each model performs.',
    skills: ['pytorch'],
    tools: ['GoogLeNet', 'ResNet', 'EfficientNet', 'SqueezeNet'],
    repo: 'HamzaElhmd/tumor-detection-roboflow',
    public: true,
    linkLabel: 'Team repo',
  },
];

export const repoUrl = (project) => `https://github.com/${project.repo}`;

export const usesSkill = (project, skill) =>
  Boolean(skill.everywhere) || project.skills.includes(skill.id);

// skill id → number of projects that use it
export const PROJECT_COUNT_BY_SKILL = Object.fromEntries(
  Object.values(SKILLS).map((skill) => [
    skill.id,
    PROJECTS.filter((project) => usesSkill(project, skill)).length,
  ])
);
