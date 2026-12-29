// The skill catalogue behind the badge rail.
//
// A badge's "exposure" is assembled from three kinds of evidence:
//   work       — used in production at Tech Mahindra
//   cert       — backed by a certification (text shown in the readout)
//   projects   — derived automatically from src/data/projects.js
//
// `everywhere: true` marks a skill every project uses (Python), so it isn't
// repeated as a tag on each card.

export const SKILL_GROUPS = [
  {
    id: 'ml',
    label: 'AI & machine learning',
    skills: [
      { id: 'python', label: 'Python', everywhere: true },
      { id: 'pytorch', label: 'PyTorch' },
      { id: 'huggingface', label: 'Hugging Face' },
      { id: 'lora', label: 'LoRA / PEFT' },
      { id: 'rag', label: 'RAG' },
      { id: 'onnx', label: 'ONNX' },
    ],
  },
  {
    id: 'mlops',
    label: 'Model & data pipelines',
    skills: [
      { id: 'mlflow', label: 'MLflow' },
      { id: 'airflow', label: 'Airflow' },
      { id: 'fastapi', label: 'FastAPI' },
      { id: 'kafka', label: 'Kafka' },
      { id: 'flink', label: 'Flink' },
      { id: 'snowflake', label: 'Snowflake' },
      { id: 'sagemaker', label: 'SageMaker' },
      { id: 'postgres', label: 'PostgreSQL' },
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud & infrastructure',
    skills: [
      { id: 'aws', label: 'AWS', cert: 'AWS Certified Developer' },
      { id: 'gcp', label: 'Google Cloud', work: true, cert: '3 Google Cloud certifications' },
      { id: 'azure', label: 'Azure', cert: 'AZ-900 certified' },
      { id: 'terraform', label: 'Terraform', work: true, cert: 'HashiCorp certified' },
    ],
  },
  {
    id: 'platform',
    label: 'Containers & releases',
    skills: [
      { id: 'docker', label: 'Docker', work: true },
      { id: 'kubernetes', label: 'Kubernetes', work: true },
      { id: 'openshift', label: 'OpenShift', work: true },
      { id: 'github-actions', label: 'GitHub Actions' },
      { id: 'gitlab-ci', label: 'GitLab CI' },
      { id: 'jenkins', label: 'Jenkins', work: true },
      { id: 'tekton', label: 'Tekton', work: true },
      { id: 'argocd', label: 'Argo CD' },
    ],
  },
  {
    id: 'observability',
    label: 'Monitoring',
    skills: [
      { id: 'prometheus', label: 'Prometheus' },
      { id: 'grafana', label: 'Grafana', work: true },
    ],
  },
];

// id → skill lookup
export const SKILLS = Object.fromEntries(
  SKILL_GROUPS.flatMap((group) => group.skills.map((skill) => [skill.id, skill]))
);

export const SKILL_COUNT = Object.keys(SKILLS).length;
