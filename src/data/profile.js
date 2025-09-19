export const profile = {
  name: "Aryan Rao Neelagiri",
  title: "Full-Stack Engineer",
  summary: "Full‑Stack Engineer with 2+ years of experience delivering scalable web apps using Django, FastAPI, Spring Boot and React. Deployed secure clinical platforms and AI systems across AWS and on‑prem, impacting 5+ hospitals. Specialized in RESTful API design, CI/CD (Docker, Jenkins), and RAG systems (FAISS) achieving up to 70% faster inference and 60% improvement in data efficiency.",
  location: "Chicago, IL",
  phone: "+1 (312) 868-9002",
  email: "aryanrao.jobs@gmail.com",
  linkedin: "https://www.linkedin.com/in/aryan-rao-neelagiri-92a888226/",
  github: "https://github.com/your-github-username" // TODO: replace with your GitHub URL
};

export const education = [
  {
    school: "University of Illinois Chicago",
    degree: "Master of Science, Computer Science",
    period: "Aug 2023 – May 2025",
    coursework: [
      "Computer Algorithms","Data Structures","Advanced Database Systems",
      "Introduction to Machine Learning","Distributed Computing Systems",
      "Machine Learning on Graphs","Natural Language Processing","Advanced Computer Vision"
    ]
  }
];

export const projects = [
  {
    title: "Microservices with Docker & Kubernetes",
    stack: ["Java","Spring Boot","PostgreSQL","Docker","Kubernetes","Helm","Nginx","GCP","Azure"],
    description: "Containerized and deployed RESTful login, chat and profile services with Helm; scaled via HPA and load balanced with Nginx; extended to multi‑cloud using GKE + Azure with Azure Front Door.",
    highlights: [
      "Built scalable microservices architecture with CI/CD",
      "Autoscaling with Kubernetes HPA",
      "Multi‑cloud deployment (GCP + Azure)"
    ],
    links: {}
  },
  {
    title: "Optimized RAG System for Medical Literature",
    stack: ["FastAPI","FAISS","Q‑LoRA","BitsAndBytes","KV Caching","PyTorch"],
    description: "End‑to‑end RAG pipeline indexing 10k+ biomedical papers with hybrid search and semantic ranking; implemented Q‑LoRA fine‑tuning and KV caching for high‑throughput inference.",
    highlights: [
      "70% faster query response on domain QA",
      "Automatic citation generation",
      "Custom FastAPI endpoints"
    ],
    links: {}
  }
];

export const skills = {
  Programming: ["Python","Java","JavaScript","TypeScript","SQL","C#","HTML","CSS","Linux","Git","REST APIs"],
  Cloud: ["AWS","Azure","GCP","Docker","Kubernetes","Terraform","Helm","Nginx","PostgreSQL","MySQL"],
  Frameworks: ["Django","FastAPI","Spring Boot","Flask","React.js","Jenkins","Kafka","Redis","Postman","Jira"],
  AI_ML: ["PyTorch","TensorFlow","scikit‑learn","SciPy","OpenCV","LangChain","FAISS","Pandas","QLoRA"],
};
