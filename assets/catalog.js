const ArivuCatalog=(()=>{
const TRACKS={
  genai:{name:"GenAI & Agentic AI",color:"#ff6a2b",ic:"spark",out:"Full-Stack AI Engineer · GenAI Developer · Agentic AI Engineer"},
  ds:{name:"Data Science & ML",color:"#1f4ae0",ic:"network",out:"Data Scientist · ML Engineer"},
  ops:{name:"MLOps & DevOps",color:"#7c4dff",ic:"infinity",out:"MLOps Engineer · DevOps Engineer"},
  da:{name:"Data Analytics & BI",color:"#e39400",ic:"chart",out:"Data Analyst · Power BI / Tableau Developer"},
  de:{name:"Data Engineering & Cloud",color:"#0f9d6b",ic:"database",out:"Data Engineer · Cloud Engineer"},
  scm:{name:"Supply Chain",color:"#0b8fa6",ic:"truck",out:"Supply Chain Analyst · Demand Planner · Inventory Analyst"},
  dm:{name:"Digital Marketing",color:"#e0337a",ic:"megaphone",out:"Digital Marketing Executive · SEO Analyst · Performance Marketer"},
  lang:{name:"Languages",color:"#5a9e1a",ic:"lang",out:"Interview-ready English · Work & study abroad"}
};
const TRAINERS={};

/* Program data. Module = [title, live hours, [topics], hands-on lab]. Course hours are the sum of module hours.
   weeks = program length. o = batch rotation slot (0-3). */
const COURSES=[
 {id:"aie",img:"fullstack-ai",pos:"center 30%",track:"genai",flag:"First in region",mock:"genai",win:"full_stack_ai/app.py · live",title:"Full-Stack AI Engineer Program",short:"Full-Stack AI Engineer",weeks:16,o:1,level:"Beginner to advanced",trainer:"vv",
  blurb:"Build complete AI products end to end: Python and data, machine learning, deep learning, LLMs, RAG, agents, APIs and a web front end, then deploy and monitor them in the cloud. You finish with three portfolio projects and a production capstone.",
  who:["Freshers from any engineering or science degree who want an AI career","Software developers moving into AI engineering","Data analysts and data scientists who want to ship AI products","Working professionals who want to lead AI projects"],
  pre:"No prior AI experience needed. Basic computer skills and logical thinking are enough; Python is taught from scratch.",
  gain:["Write production-quality Python and SQL","Train, tune and evaluate ML and deep learning models","Build RAG apps and AI agents with LangChain and LangGraph","Create APIs with FastAPI and simple React front ends","Containerise, deploy and monitor AI apps on AWS","Present a portfolio of real AI products in interviews"],
  tools:["Python","SQL","pandas","scikit-learn","PyTorch","Hugging Face","OpenAI & Claude APIs","LangChain","LangGraph","MCP","Vector DBs","FastAPI","React basics","Streamlit","Docker","GitHub Actions","AWS","MLflow"],
  modules:[
   ["Python for AI engineering",14,["Variables, data types, control flow and functions","Lists, dictionaries, comprehensions and error handling","Object-oriented Python and modules","Working with files, JSON and REST APIs","Virtual environments, Git and GitHub"],"Build a command-line expense tracker and publish it on GitHub"],
   ["SQL and data wrangling",12,["SELECT, filtering, joins and aggregations","Subqueries, CTEs and window functions","pandas for cleaning, merging and reshaping data","Connecting Python to a database"],"Clean and analyse a retail sales database"],
   ["Statistics and exploratory analysis",10,["Descriptive statistics and distributions","Probability, sampling and hypothesis tests","Correlation and feature relationships","Visualisation with Matplotlib and Seaborn"],"Exploratory report on customer churn data"],
   ["Machine learning",20,["The ML workflow: split, train, validate, test","Linear and logistic regression","Decision trees, random forests and gradient boosting","Clustering and dimensionality reduction","Feature engineering, pipelines and hyperparameter tuning","Metrics: RMSE, precision, recall, F1, ROC-AUC"],"Churn prediction model with a scikit-learn pipeline"],
   ["Deep learning and transformers",16,["Neural networks, activations and backpropagation","Training in PyTorch: tensors, loss and optimisers","CNNs and transfer learning for images","Sequence models and the attention mechanism","Transformers and Hugging Face pipelines"],"Fine-tune a pretrained image classifier"],
   ["LLMs and prompt engineering",12,["How large language models work: tokens, context, temperature","Prompt patterns: zero-shot, few-shot, chain of thought","Structured outputs and function calling","Working with OpenAI, Claude and open-source models","Cost, latency and choosing the right model"],"Document summariser with structured JSON output"],
   ["Embeddings, vector databases and RAG",16,["Text embeddings and semantic similarity","Chunking strategies for PDFs and web pages","Vector databases: Chroma, FAISS and Pinecone","Retrieval-augmented generation with LangChain","Hybrid search, re-ranking and citations","Evaluating RAG answers for accuracy"],"Chat-with-your-documents assistant with source citations"],
   ["AI agents",16,["Agent loops: reason, act, observe","Tool calling with external APIs and databases","Stateful workflows with LangGraph","Model Context Protocol (MCP) servers and clients","Multi-agent collaboration and human-in-the-loop","Guardrails and safe tool use"],"Research agent that searches, queries SQL and writes a report"],
   ["Full-stack AI applications",16,["REST APIs with FastAPI: routes, validation, async","Authentication, databases and file uploads","Streaming LLM responses to the browser","React basics: components, state and API calls","Quick UIs with Streamlit and Gradio"],"Full-stack AI chatbot with login and chat history"],
   ["MLOps and LLMOps: deploy and monitor",16,["Experiment tracking and model registry with MLflow","Docker images for ML and LLM apps","CI/CD with GitHub Actions","Deploying to AWS (EC2, ECS, Lambda)","Monitoring latency, cost, drift and answer quality","Prompt versioning and tracing with LangSmith"],"Deploy your chatbot to AWS with a CI/CD pipeline"],
   ["Capstone project",12,["Pick a real business problem with your mentor","Design the architecture and data flow","Build, test and deploy to the cloud","Demo to a review panel and write a case study"],"A live AI product with a public demo link"]],
  projects:[["Customer support AI assistant","RAG chatbot that answers from company policies and FAQs with citations, deployed with a web UI."],["Sales forecasting API","Gradient-boosting forecast model served through FastAPI with a Streamlit dashboard."],["Multi-agent research assistant","LangGraph agents that search, analyse data with SQL and draft a report for human approval."],["Production capstone","Your own AI product: built, containerised, deployed on AWS and monitored."]]},

 {id:"genai",img:"genai-hand",pos:"center",track:"genai",flag:"Trending",mock:"genai",win:"rag_assistant.py",title:"Generative AI Developer",short:"GenAI Developer",weeks:8,o:2,level:"Intermediate",trainer:"vv",
  blurb:"Build real applications on large language models: prompt engineering, LLM APIs, embeddings, RAG with LangChain and LlamaIndex, evaluation, safety and deployment.",
  who:["Developers who want to build LLM-powered features","Data scientists and analysts moving into GenAI","Final-year students with basic Python","Product and tech leads who want hands-on GenAI skills"],
  pre:"Basic Python (variables, functions, lists). A short Python refresher is shared before the batch starts.",
  gain:["Write reliable prompts and structured outputs","Call OpenAI, Claude, Gemini and open-source models from code","Build RAG apps on your own documents","Use LangChain and LlamaIndex in real projects","Evaluate quality, cost and safety of GenAI apps","Deploy a GenAI app with a web UI"],
  tools:["Python","OpenAI API","Claude API","Gemini","Hugging Face","LangChain","LlamaIndex","ChromaDB","FAISS","Streamlit","FastAPI"],
  modules:[
   ["How generative AI works",8,["AI vs ML vs deep learning vs generative AI","Transformers, tokens and context windows","Closed vs open-source models","Business use cases and limits of GenAI"],"Compare three models on the same business task"],
   ["Prompt engineering",10,["Anatomy of a good prompt: role, task, context, format","Zero-shot, few-shot and chain-of-thought prompting","Prompt chaining and self-checking","Structured outputs in JSON","Reducing hallucinations"],"Prompt library for marketing, HR and support tasks"],
   ["Working with LLM APIs",8,["API keys, SDKs and request parameters","Temperature, max tokens and streaming","Function calling and tool use","Handling errors, rate limits and cost"],"Invoice data extractor using function calling"],
   ["Embeddings and vector databases",8,["What embeddings are and how similarity search works","Chunking and metadata strategies","ChromaDB, FAISS and managed vector stores","Semantic search over documents"],"Semantic search engine for product manuals"],
   ["LangChain and LlamaIndex",10,["Models, prompts, chains and output parsers","Document loaders and text splitters","Conversation memory","LlamaIndex indexes and query engines","Choosing between frameworks"],"Multi-step content pipeline with LangChain"],
   ["Building RAG systems",12,["The retrieve-then-generate pattern","Hybrid search and re-ranking","Citations and grounded answers","Conversational RAG with follow-up questions","Common RAG failures and how to fix them"],"HR policy assistant that answers with sources"],
   ["Evaluation, safety and fine-tuning",8,["Building test sets for LLM apps","Measuring faithfulness, relevance and accuracy","Prompt injection and data-leak risks","When to fine-tune: LoRA and PEFT overview"],"Evaluation report for your RAG assistant"],
   ["Multimodal AI and deployment",8,["Image, audio and document understanding","Speech-to-text and text-to-speech","Serving with FastAPI and Streamlit","Deploying to the cloud and tracking usage"],"Deploy a GenAI app with a public demo link"]],
  projects:[["Document Q&A assistant","Upload PDFs and get answers with page-level citations."],["AI content studio","Generate on-brand posts, emails and images from a single brief."],["Invoice and resume parser","Turn unstructured documents into clean JSON using function calling."]]},

 {id:"agentic",img:"agentic-ai",pos:"center",track:"genai",flag:"New",mock:"agent",win:"agent_graph.py",title:"Agentic AI Engineering",short:"Agentic AI Engineer",weeks:10,o:3,level:"Advanced",trainer:"vv",
  blurb:"Design, build and deploy AI agents that plan, use tools, remember context and work together. Covers LangChain, LangGraph, MCP, CrewAI, agentic RAG, evaluation, guardrails and production deployment.",
  who:["Python developers and AI engineers","GenAI developers ready to go beyond chatbots","Automation and RPA professionals","Tech leads planning agent projects at work"],
  pre:"Comfortable with Python and basic LLM API calls. Our Generative AI Developer program or similar experience is recommended.",
  gain:["Design agent architectures with planning, memory and tools","Build stateful, multi-step workflows in LangGraph","Create and connect MCP servers","Orchestrate multi-agent teams with CrewAI","Trace, evaluate and guard agents in production","Deploy agents as APIs with Docker"],
  tools:["Python","LangChain","LangGraph","LangSmith","MCP","CrewAI","FastAPI","Streamlit","n8n","Docker","Vector DBs"],
  modules:[
   ["Agent foundations and setup",6,["What makes an AI agent: goals, tools, memory, planning","Design patterns: ReAct, plan-and-execute, reflection","Dev setup: Python environments, API keys, VS Code","When to use an agent and when not to"],"Your first ReAct agent in plain Python"],
   ["AI app building blocks",6,["FastAPI endpoints for AI services","Quick interfaces with Streamlit and Gradio","Streaming responses and async calls","Context engineering for agents"],"Chat UI connected to an LLM API"],
   ["Tool calling and LangChain agents",10,["Function calling and tool schemas","LangChain chains, LCEL and memory","Built-in and custom tools: search, SQL, Python","Error handling and retries for tools"],"SQL analyst agent that answers business questions"],
   ["LangGraph: state and routing",10,["Graphs, nodes, edges and shared state","Conditional routing and branching","Loops and self-correction","Typed state schemas"],"Customer-support router with escalation paths"],
   ["LangGraph: memory and human-in-the-loop",8,["Checkpointing and resumable workflows","Short-term and long-term memory","Approval steps with a human in the loop","Replaying and debugging runs"],"Expense-approval agent with a manager sign-off step"],
   ["Model Context Protocol (MCP)",10,["MCP architecture: hosts, clients and servers","Building a custom MCP server in Python","Connecting files, databases and SaaS tools","Security and permissions for MCP tools"],"MCP server that exposes a company database to an agent"],
   ["Multi-agent systems",10,["Agent roles, tasks and handoffs","CrewAI crews and processes","Supervisor and hierarchical patterns in LangGraph","Agent-to-agent (A2A) communication"],"Content team of researcher, writer and editor agents"],
   ["Agentic RAG and GraphRAG",8,["Agents that decide when and where to retrieve","Query rewriting and multi-hop retrieval","Knowledge graphs and GraphRAG","Grading and correcting retrieved context"],"Research agent over a document library and a knowledge graph"],
   ["Observability, evaluation and guardrails",8,["Tracing agent runs with LangSmith","Evaluation datasets and LLM-as-judge","Cost and latency monitoring","Guardrails: prompt-injection defence and PII masking"],"Evaluation and guardrail suite for your support agent"],
   ["Workflow automation with n8n",4,["n8n nodes, triggers and credentials","AI agent nodes and tool connections","Email, WhatsApp and Google Sheets automations"],"Lead-qualification workflow from form to CRM"],
   ["Deployment and capstone",10,["Dockerising agents and serving them with FastAPI","Deploying to the cloud with managed secrets","Queues and long-running tasks","Capstone build, review and demo"],"A production-ready multi-agent system for a real workflow"]],
  projects:[["IT helpdesk agent","Triages tickets, searches the knowledge base, runs fixes through tools and escalates to a human."],["Finance analyst crew","Multi-agent team that pulls data, analyses trends and writes an investment memo."],["Sales lead qualifier","n8n and LangGraph workflow that scores leads, drafts replies and updates the CRM."]]},

 {id:"mlops",img:"mlops",pos:"center",track:"ops",flag:"First in region",mock:"mlops",win:"mlops · production",title:"MLOps & LLMOps",short:"MLOps Engineer",weeks:12,o:0,level:"Intermediate",trainer:"vv",
  blurb:"Take machine learning and LLM models from notebook to production the way companies do: version control, packaging, model APIs, MLflow, Docker, Kubernetes, CI/CD, monitoring, cloud ML platforms and model security.",
  who:["Data scientists who want to deploy their own models","Software and DevOps engineers moving into ML","ML engineers formalising production practice","Freshers with Python and ML basics"],
  pre:"Python and basic machine learning (training a scikit-learn model). Linux and Git basics help and are revised in class.",
  gain:["Version code, data and models with Git and DVC","Package ML code and serve it as APIs","Track experiments and manage models with MLflow","Containerise with Docker and run on Kubernetes","Automate training and deployment with CI/CD","Monitor drift and run ML on AWS and Azure"],
  tools:["Git","DVC","MLflow","FastAPI","Flask","Streamlit","Docker","Kubernetes","GitHub Actions","Prometheus","Grafana","Evidently","Kubeflow","AWS SageMaker","Azure ML"],
  modules:[
   ["MLOps foundations",6,["The ML lifecycle and why models fail in production","MLOps principles and maturity levels","Roles: data scientist, ML engineer, MLOps engineer","The MLOps tool landscape"],"Map an ML project to an MLOps architecture"],
   ["Version control for code, data and models",8,["Git branching, pull requests and code review","Data and model versioning with DVC","Remote storage for datasets","Reproducible experiments"],"Version a dataset and model with Git and DVC"],
   ["Packaging ML code",6,["From notebook to clean Python modules","Project structure, configs and logging","Unit tests with pytest","Building and installing Python packages"],"Package a training pipeline as an installable library"],
   ["Serving models as applications",10,["Model APIs with FastAPI and Flask","Request validation; batch vs real-time prediction","Interactive model apps with Streamlit","Load testing and performance basics"],"Churn-prediction API with a Streamlit front end"],
   ["Experiment tracking and model registry",10,["Tracking runs, parameters and metrics with MLflow","Comparing experiments and hyperparameter search","Model registry: staging, production, archive","Serving registered models"],"Track 20 experiments and promote the best model"],
   ["Docker for ML",8,["Images, containers and Dockerfiles","Multi-stage builds for small images","Docker Compose for API, database and monitoring","Container registries"],"Containerise the model API and push it to a registry"],
   ["Kubernetes for ML",10,["Pods, deployments, services and ingress","ConfigMaps, secrets and resource limits","Autoscaling model servers","Rolling updates and rollbacks"],"Deploy the model API on a Kubernetes cluster"],
   ["CI/CD for machine learning",10,["Continuous integration with GitHub Actions","Automated testing of data and models","Continuous training and deployment pipelines","CI/CD on AWS and Azure DevOps"],"Pipeline that retrains, tests and redeploys on every merge"],
   ["Monitoring and drift",8,["Metrics with Prometheus and dashboards in Grafana","Data drift and concept drift","Model quality monitoring with Evidently and WhyLogs","Alerts and retraining triggers"],"Drift dashboard with automatic alerts"],
   ["ML pipelines on the cloud",8,["Workflow orchestration with Kubeflow Pipelines","AWS SageMaker training jobs and endpoints","Azure Machine Learning workspaces","Managed vs self-hosted MLOps"],"Train and deploy a model on SageMaker"],
   ["LLMOps and model security",6,["Prompt versioning, tracing and evaluation","Serving open-source LLMs and managing GPU cost","Securing models, APIs and secrets","Responsible AI checks after deployment"],"Trace and evaluate an LLM app in production"],
   ["Capstone project",6,["End-to-end MLOps pipeline on a real dataset","Architecture review with your mentor","Demo and documentation"],"A monitored, auto-deploying ML system"]],
  projects:[["Churn model in production","Versioned data, tracked experiments, a Dockerised API and a Kubernetes deployment."],["Continuous training pipeline","GitHub Actions pipeline that retrains, validates and redeploys a model automatically."],["Drift monitoring stack","Prometheus, Grafana and Evidently dashboards with alerts and retraining triggers."]]},

 {id:"devops",img:"devops",pos:"center",track:"ops",mock:"cicd",win:"ci-cd · main",title:"DevOps on AWS",short:"DevOps Engineer",weeks:10,o:2,level:"Intermediate",
  blurb:"Learn the DevOps toolchain companies use to ship software: Linux, Git, CI/CD with Jenkins and GitHub Actions, Docker, Kubernetes, Terraform, Ansible and monitoring on AWS.",
  who:["Freshers from IT, CS and ECE backgrounds","System administrators and support engineers","Developers who want to own deployment","Testers moving into DevOps"],
  pre:"Basic computer skills. Some exposure to programming or Linux helps but is not required.",
  gain:["Work confidently in Linux and Bash","Automate builds and deployments with CI/CD","Containerise apps with Docker","Run and scale apps on Kubernetes","Provision AWS infrastructure with Terraform","Monitor systems with Prometheus and Grafana"],
  tools:["Linux","Bash","Git","GitHub","Jenkins","GitHub Actions","Maven","Docker","Kubernetes","Helm","Terraform","Ansible","Prometheus","Grafana","AWS"],
  modules:[
   ["DevOps and Linux essentials",10,["DevOps culture, SDLC and the CI/CD mindset","Linux file system, permissions and processes","Bash scripting for automation","Networking basics: ports, DNS, SSH"],"Automate server setup with a Bash script"],
   ["Git and GitHub workflows",6,["Commits, branches, merges and rebases","Pull requests and code review","Branching strategies: GitFlow and trunk-based"],"Team workflow with pull requests and protected branches"],
   ["Build tools and AWS basics",6,["Building Java and Python apps (Maven, pip)","Artifacts and versioning","AWS essentials: IAM, EC2, S3, VPC"],"Build an app and host it on EC2"],
   ["CI/CD with Jenkins and GitHub Actions",10,["Jenkins pipelines as code","GitHub Actions workflows","Automated tests and quality gates","Deploying to staging and production"],"CI/CD pipeline from commit to EC2"],
   ["Docker",10,["Images, containers and Dockerfiles","Volumes and networks","Docker Compose for multi-container apps","Image security and registries (ECR)"],"Containerise a three-tier web app"],
   ["Kubernetes",12,["Cluster architecture","Pods, deployments, services and ingress","ConfigMaps, secrets and persistent volumes","Helm charts and Amazon EKS"],"Deploy and scale the app on Kubernetes"],
   ["Infrastructure as code with Terraform",8,["Providers, resources and state","Variables, modules and workspaces","Provisioning VPC, EC2 and S3 on AWS"],"Build a complete AWS environment with Terraform"],
   ["Configuration management with Ansible",6,["Inventories and playbooks","Roles and templates","Configuring fleets of servers"],"Configure web servers with an Ansible playbook"],
   ["Monitoring and logging",6,["Metrics with Prometheus and dashboards in Grafana","Logs with CloudWatch and the ELK stack","Alerts and incident basics"],"Monitoring dashboard with alerts"],
   ["Capstone project",6,["End-to-end DevOps pipeline for a real app","Review and demo"],"Code to production on AWS with CI/CD, IaC and monitoring"]],
  projects:[["CI/CD to AWS","Jenkins and GitHub Actions pipeline that builds, tests and deploys on every commit."],["Kubernetes microservices","Three-service app on Amazon EKS with Helm, autoscaling and rolling updates."],["Infrastructure as code","Terraform and Ansible that create and configure a full AWS environment in minutes."]]},

 {id:"dsml",img:"data-science",pos:"center",track:"ds",flag:"Flagship",mock:"ds",win:"churn_model.ipynb",title:"Data Science with Python & Machine Learning",short:"Data Scientist",weeks:16,o:1,level:"Beginner to advanced",trainer:"vv",
  blurb:"Go from Python basics to building and deploying machine learning models: data analysis, visualisation, statistics, regression, classification, clustering, time series, deep learning and an industry capstone.",
  who:["Freshers from any degree who enjoy working with numbers","Data analysts who want to move into data science","Engineers and IT professionals switching careers","Working professionals who want to use ML at work"],
  pre:"No coding experience needed. Class 12 level maths is enough; the statistics you need is taught in class.",
  gain:["Program in Python for data work","Clean, analyse and visualise data with pandas","Apply statistics and hypothesis testing","Build regression, classification and clustering models","Forecast time series and build basic neural networks","Deploy a model and present results to stakeholders"],
  tools:["Python","Jupyter","NumPy","pandas","Matplotlib","Seaborn","SciPy","scikit-learn","XGBoost","statsmodels","TensorFlow / Keras","Streamlit"],
  modules:[
   ["Python programming",16,["Python setup, Jupyter and VS Code","Data types, operators and control flow","Functions, lambda, map and filter","Lists, tuples, sets and dictionaries","OOP, modules, file handling and exceptions"],"Student grade analyser in pure Python"],
   ["Data analysis with NumPy and pandas",14,["NumPy arrays and vectorised operations","pandas Series and DataFrames","Selecting, filtering and sorting","Grouping, merging, pivoting and reshaping","Dates and missing values"],"Analyse a year of e-commerce orders"],
   ["Data visualisation and preprocessing",12,["Charts with Matplotlib and Seaborn","Outliers, missing values and imputation","Encoding categorical data","Scaling, normalisation and feature creation"],"EDA report on a housing dataset"],
   ["Statistics and probability",14,["Descriptive statistics and distributions","Probability and the central limit theorem","Sampling and confidence intervals","Hypothesis tests: t-test, chi-square, ANOVA","Correlation and A/B testing"],"A/B test analysis for a website change"],
   ["ML foundations and regression",14,["Types of ML and the model-building workflow","Train/test split and cross-validation","Linear, multiple and polynomial regression","Regularisation: Ridge and Lasso","Regression metrics"],"House price prediction model"],
   ["Classification",14,["Logistic regression","K-nearest neighbours and Naive Bayes","Decision trees and support vector machines","Confusion matrix, precision, recall, F1 and ROC","Handling imbalanced data"],"Loan default classifier"],
   ["Ensembles and model tuning",12,["Bagging and random forests","Boosting: AdaBoost, Gradient Boosting, XGBoost","Grid and random search","Feature importance and explainability"],"Tune an XGBoost model to beat your baseline"],
   ["Unsupervised learning",10,["K-means and hierarchical clustering","DBSCAN and cluster evaluation","PCA for dimensionality reduction","Association rules for market-basket analysis"],"Customer segmentation for a retail brand"],
   ["Time series forecasting",10,["Trend, seasonality and stationarity","Moving averages and exponential smoothing","ARIMA and SARIMA","Forecast accuracy metrics"],"Monthly sales forecast"],
   ["Deep learning and NLP essentials",14,["Neural networks and backpropagation","Building models with TensorFlow and Keras","CNNs for image classification","Text preprocessing and sentiment analysis","Introduction to transformers and LLMs"],"Product review sentiment classifier"],
   ["Model deployment and MLOps basics",8,["Saving and loading models","Model apps with Streamlit","Serving predictions through an API","AutoML tools and ML on the cloud"],"Deploy your best model as a web app"],
   ["Capstone project",12,["Real industry dataset chosen with your mentor","Full workflow from question to deployed model","Business presentation and GitHub portfolio"],"An end-to-end data science project"]],
  projects:[["Customer churn prediction","Predict which telecom customers will leave, and explain why."],["Retail customer segmentation","Cluster shoppers and recommend a marketing action for each segment."],["Sales demand forecasting","Forecast monthly demand with ARIMA and gradient boosting."],["Review sentiment analyser","Deep learning model that classifies product reviews."]]},

 {id:"mle",img:"ml-brain",pos:"center",track:"ds",mock:"ds",win:"train_pipeline.py",title:"Machine Learning Engineer",short:"ML Engineer",weeks:12,o:3,level:"Advanced",trainer:"vv",
  blurb:"Engineer machine learning systems that run reliably in production: ML system design, feature pipelines, advanced models, deep learning with PyTorch, model serving, cloud deployment and monitoring.",
  who:["Data scientists who want production engineering skills","Software engineers moving into ML","Graduates of our Data Science program","Engineers building ML features at work"],
  pre:"Python and core machine learning (regression, classification, model evaluation).",
  gain:["Design ML systems from business problem to deployment","Build reusable feature and training pipelines","Train deep learning models in PyTorch","Serve models with low latency","Deploy with Docker and AWS SageMaker","Monitor and retrain models automatically"],
  tools:["Python","scikit-learn","XGBoost","LightGBM","Optuna","PyTorch","MLflow","FastAPI","ONNX","Docker","Airflow","AWS SageMaker","Evidently"],
  modules:[
   ["ML system design",8,["Framing business problems as ML problems","Data requirements and data contracts","Offline vs online systems","Designing for latency, cost and scale"],"Design document for a recommendation system"],
   ["Python engineering for ML",10,["Clean code, typing and OOP for ML","Testing data and model code with pytest","Packaging, configs and logging","Profiling and vectorisation"],"Refactor a notebook into a tested package"],
   ["Feature engineering and pipelines",12,["Features for tabular, text and time data","scikit-learn pipelines and column transformers","Feature stores and reuse","Orchestrating training with Airflow"],"Reusable feature pipeline for fraud detection"],
   ["Advanced modelling",10,["Gradient boosting with XGBoost and LightGBM","Hyperparameter optimisation with Optuna","Imbalanced data and cost-sensitive learning","Explainability with SHAP"],"Fraud model tuned for business cost"],
   ["Deep learning with PyTorch",14,["Tensors, autograd and training loops","CNNs and transfer learning","Sequence models and transformers","Training on GPUs and mixed precision"],"Image classifier trained with transfer learning"],
   ["Experiment tracking and model registry",8,["MLflow tracking and comparisons","Model versioning and registry","Reproducible training runs"],"Register and version your models"],
   ["Model serving",10,["Batch vs real-time inference","Model APIs with FastAPI","Faster inference: ONNX and quantisation","A/B tests and shadow deployments"],"Low-latency prediction API"],
   ["Cloud deployment",10,["Docker images for ML","AWS SageMaker training jobs and endpoints","Serverless inference with Lambda","Cost control on the cloud"],"Deploy to a SageMaker endpoint"],
   ["Monitoring and retraining",8,["Data and prediction drift","Model performance monitoring","Retraining strategies and triggers"],"Drift report and retraining job"],
   ["Capstone project",10,["Production ML system for a real use case","Design review, build and demo"],"A deployed, monitored ML service"]],
  projects:[["Real-time fraud detection","Feature pipeline, tuned model and low-latency API with monitoring."],["Product recommendation service","Candidate generation and ranking served through an API."],["Image classification on the cloud","PyTorch model trained and deployed on AWS SageMaker."]]},

 {id:"da",img:"data-analytics",pos:"center 30%",track:"da",flag:"Flagship",mock:"da",win:"sales_dashboard",title:"Data Analytics Program",short:"Data Analyst",weeks:12,o:2,level:"Beginner",trainer:"sa",
  blurb:"Everything a data analyst uses at work: Excel, SQL, statistics, Power BI, Tableau and Python, taught through business case studies. You finish with a portfolio of dashboards and a capstone project.",
  who:["Freshers from any degree (B.Com, BBA, B.Sc, BE and more)","Working professionals in sales, finance, HR or operations","MIS and Excel users who want to level up","Career changers aiming for their first analytics job"],
  pre:"No coding experience needed. Basic computer and Excel familiarity is enough.",
  gain:["Analyse data with advanced Excel and Power Query","Write SQL from basic queries to window functions","Build interactive Power BI and Tableau dashboards","Use statistics to support business decisions","Automate analysis with Python and pandas","Present insights clearly to managers"],
  tools:["Advanced Excel","Power Query","SQL (MySQL)","Power BI","DAX","Tableau","Python","pandas"],
  modules:[
   ["Excel for analysts",14,["Formulas, references and named ranges","Lookups: VLOOKUP, XLOOKUP, INDEX-MATCH","Logical, text and date functions","Pivot tables and pivot charts","Data validation and conditional formatting"],"Sales performance workbook"],
   ["Advanced Excel and Power Query",10,["Dynamic arrays: FILTER, SORT, UNIQUE","What-if analysis and Goal Seek","Power Query: import, clean and combine data","Interactive Excel dashboards"],"Automated monthly MIS report"],
   ["SQL fundamentals",12,["Databases, tables and keys","SELECT, WHERE, ORDER BY and LIMIT","Aggregations with GROUP BY and HAVING","Joins: inner, left, right and self"],"Answer 25 business questions on a retail database"],
   ["Advanced SQL",10,["Subqueries and CTEs","Window functions: ranking and running totals","CASE logic and date functions","Views and query performance basics"],"Customer cohort and retention analysis"],
   ["Statistics for business",8,["Descriptive statistics and distributions","Sampling and confidence","Hypothesis testing and A/B tests","Correlation and simple regression"],"Did the campaign really work?"],
   ["Power BI: data modelling and DAX",16,["Power BI Desktop and Power Query","Star schema and relationships","DAX measures and calculated columns","CALCULATE and filter context","Time intelligence: YTD, MoM, YoY"],"Sales and profit model with key measures"],
   ["Power BI reports and service",8,["Report design and visual best practice","Drill-through, bookmarks and tooltips","Publishing, workspaces and scheduled refresh","Row-level security"],"Executive dashboard published to Power BI Service"],
   ["Tableau",12,["Connecting data and building core charts","Maps, filters and parameters","Calculated fields and LOD expressions","Dashboards and stories"],"Regional sales dashboard in Tableau"],
   ["Python for data analysis",10,["Python basics for analysts","pandas: load, clean, group and merge","Charts with Matplotlib and Seaborn","Automating Excel reports with Python"],"Automate a weekly report"],
   ["Capstone and data storytelling",8,["Framing the business question","Analysis, dashboard and recommendations","Presenting to stakeholders","Portfolio, resume and interview prep"],"End-to-end analysis for a real business"]],
  projects:[["Retail sales dashboard","Power BI dashboard covering revenue, margin, regions and products."],["HR attrition analysis","SQL and Tableau analysis of why employees leave."],["E-commerce funnel report","Python analysis of conversion from visit to purchase."]]},

 {id:"pbi",img:"power-bi",pos:"center",track:"da",mock:"da",win:"Sales report.pbix",title:"Power BI with DAX",short:"Power BI Developer",weeks:6,o:0,level:"Beginner",trainer:"sa",
  blurb:"Turn raw data into dashboards managers use every day: Power Query, data modelling, DAX from basics to time intelligence, report design and sharing in Power BI Service.",
  who:["Excel and MIS users","Analysts and accountants","Business and operations managers","Freshers aiming for BI roles"],
  pre:"Comfort with Excel. No coding needed.",
  gain:["Clean and combine data with Power Query","Model data with a star schema","Write DAX measures with confidence","Design clear, interactive reports","Publish, share and secure reports","Prepare for the PL-300 exam"],
  tools:["Power BI Desktop","Power Query","DAX","Power BI Service","Excel","SQL basics"],
  modules:[
   ["Power BI basics and Power Query",8,["Power BI Desktop tour","Connecting to Excel, CSV, SQL and web data","Cleaning, merging and appending in Power Query","Parameters and reusable queries"],"Clean and combine three messy sales files"],
   ["Data modelling",8,["Fact and dimension tables","Star schema and relationships","Cardinality and filter direction","Date tables"],"Star-schema model for a retail chain"],
   ["DAX fundamentals",8,["Calculated columns vs measures","SUM, COUNT, DIVIDE and iterators like SUMX","CALCULATE and filter context","Variables in DAX"],"15 core business measures"],
   ["Advanced DAX and time intelligence",6,["YTD, QTD, MTD and same period last year","Rankings and Top N","Context transition, ALL and REMOVEFILTERS"],"Profit and growth analysis"],
   ["Report design and storytelling",6,["Choosing the right visual","Drill-through, bookmarks and tooltips","Layout, colour and accessibility"],"Executive one-page dashboard"],
   ["Power BI Service and security",4,["Publishing and workspaces","Scheduled refresh and gateways","Row-level security and sharing"],"Publish with role-based access"],
   ["Project",4,["Business brief to finished dashboard","Review and PL-300 exam tips"],"Finance or sales dashboard for your portfolio"]],
  projects:[["Sales performance dashboard","Revenue, margin and target tracking with drill-through by region."],["Finance P&L report","Monthly P&L with variance and year-on-year time intelligence."]]},

 {id:"tab",img:"dashboard",pos:"center",track:"da",mock:"map",win:"Regional sales.twbx",title:"Tableau Desktop",short:"Tableau Developer",weeks:5,o:3,level:"Beginner",trainer:"sa",
  blurb:"Visual analytics in Tableau: connect data, build charts and maps, write calculations and LOD expressions, and design interactive dashboards and stories.",
  who:["Analysts and Excel users","Business and marketing professionals","Freshers aiming for BI roles","Power BI users adding a second tool"],
  pre:"Comfort with Excel. No coding needed.",
  gain:["Connect, join and blend data","Build charts, maps and tables","Write calculated fields and LOD expressions","Design interactive dashboards","Tell stories with data","Publish to Tableau Public"],
  tools:["Tableau Desktop","Tableau Prep","Tableau Public","Calculated fields","LOD expressions"],
  modules:[
   ["Getting started and connecting data",4,["Tableau interface and data types","Live vs extract connections","Joins, relationships and blends"],"Connect and prepare a superstore dataset"],
   ["Charts and maps",6,["Bar, line, scatter and combo charts","Maps and geographic analysis","Filters, groups, sets and hierarchies"],"10 essential business charts"],
   ["Calculations",6,["Calculated fields and logic","Table calculations: running totals, percent of total","Date calculations"],"Sales growth analysis"],
   ["LOD expressions and parameters",6,["FIXED, INCLUDE and EXCLUDE","Parameters for what-if analysis","Dynamic titles and reference lines"],"Customer cohort analysis with LOD"],
   ["Dashboards and stories",6,["Dashboard layout and design","Filter, highlight and URL actions","Stories for presentations"],"Interactive regional sales dashboard"],
   ["Publishing and project",4,["Tableau Public and Server basics","Performance tips","Portfolio project review"],"Publish a dashboard to your Tableau Public profile"]],
  projects:[["Regional sales dashboard","Interactive map and KPI dashboard with filter actions."],["Customer cohort analysis","LOD-based retention view for an online store."]]},

 {id:"de",img:"data-engineering",pos:"center",track:"de",flag:"Flagship",mock:"de",win:"daily_sales_pipeline",title:"Data Engineering with Spark, Databricks & AWS",short:"Data Engineer",weeks:16,o:0,level:"Intermediate",
  blurb:"Build modern data platforms: Python and advanced SQL, Spark and PySpark, the Databricks lakehouse with Delta Lake, batch and streaming ingestion, Airflow orchestration, the AWS data stack, governance and AI-ready data pipelines.",
  who:["SQL developers, ETL and BI engineers","Software engineers moving into data","Data analysts ready for engineering roles","Freshers with SQL and Python basics"],
  pre:"Basic SQL and Python. The advanced parts are covered in class.",
  gain:["Write production Python and advanced SQL","Process big data with Spark and PySpark","Build lakehouse pipelines on Databricks with Delta Lake","Ingest batch and streaming data, including CDC","Orchestrate with Airflow and Databricks Workflows","Build AI-ready data and vector search pipelines"],
  tools:["Python","SQL","PySpark","Databricks","Delta Lake","Kafka","Airflow","AWS S3","AWS Glue","Athena","Redshift","Unity Catalog"],
  modules:[
   ["Data engineering foundations",6,["The role of a data engineer","OLTP vs OLAP; warehouses, lakes and lakehouses","Batch vs streaming","The modern data stack"],"Design a data platform for an online store"],
   ["Python for data engineering",10,["Python for pipelines: files, APIs and JSON","pandas for transformation","Error handling, logging and testing","Working with cloud storage from Python"],"API-to-cloud-storage ingestion script"],
   ["Advanced SQL and data modelling",12,["Window functions, CTEs and query tuning","Dimensional modelling: facts, dimensions, star schema","Slowly changing dimensions","Modelling for the lakehouse"],"Model a sales data mart"],
   ["Apache Spark and PySpark",16,["Spark architecture: driver, executors, partitions","DataFrames, transformations and actions","Spark SQL, joins and aggregations","UDFs, caching and partitioning","Performance tuning with the Spark UI"],"Process 10 million transactions with PySpark"],
   ["Databricks lakehouse platform",10,["Workspaces, clusters and notebooks","Databricks SQL and warehouses","Auto Loader for incoming files","Compute options and cost"],"Your first lakehouse tables on Databricks"],
   ["Delta Lake",10,["ACID transactions and the transaction log","MERGE, upserts and deletes","Time travel and versioning","OPTIMIZE, Z-ORDER and VACUUM"],"Incremental upserts with Delta MERGE"],
   ["Batch ingestion",10,["Ingesting files, databases and APIs","Incremental loads and watermarks","Schema evolution and validation","Handling bad records"],"Daily incremental load from MySQL to the lakehouse"],
   ["Streaming and change data capture",12,["Kafka topics, producers and consumers","Spark Structured Streaming","Change data capture (CDC) patterns","Exactly-once processing and late data"],"Real-time order stream into Delta tables"],
   ["Medallion architecture and data quality",10,["Bronze, silver and gold layers","Declarative pipelines and expectations","Data quality checks and monitoring","Serving gold tables to BI"],"Bronze-silver-gold pipeline with quality rules"],
   ["Orchestration",10,["Apache Airflow DAGs, operators and scheduling","Databricks Workflows and jobs","Dependencies, retries and alerts","Backfills and SLAs"],"Orchestrate the full pipeline in Airflow"],
   ["AWS data stack",12,["S3 data lake design","AWS Glue crawlers, catalog and ETL jobs","Athena for serverless SQL","Redshift warehouse and loading patterns","IAM and security for data"],"Serverless data lake on AWS"],
   ["Governance, CI/CD and cost",8,["Unity Catalog: permissions, lineage and auditing","CI/CD for data pipelines with Git and asset bundles","Monitoring jobs and controlling cost"],"Governed, version-controlled pipeline deployment"],
   ["GenAI for data engineers",6,["Preparing data for LLMs and RAG","Embedding pipelines and vector search","AI assistants and agents for data teams"],"Vector search pipeline over company documents"],
   ["Capstone project",8,["End-to-end lakehouse for a real business","Architecture review and demo"],"Production-style batch and streaming data platform"]],
  projects:[["E-commerce lakehouse","Bronze-silver-gold pipelines on Databricks feeding a sales dashboard."],["Real-time order tracking","Kafka and Structured Streaming into Delta tables with CDC."],["Serverless AWS data lake","S3, Glue, Athena and Redshift with automated daily loads."]]},

 {id:"aws",track:"de",mock:"cloud",win:"cloud architecture",title:"AWS Cloud Architect",short:"Cloud Architect",weeks:8,o:1,level:"Beginner",
  blurb:"Design and run applications on AWS: IAM, EC2, S3, VPC, databases, serverless, monitoring and infrastructure as code, with preparation for the AWS Cloud Practitioner and Solutions Architect Associate exams.",
  who:["Freshers starting a cloud career","System and network administrators","Developers who deploy to the cloud","IT professionals preparing for AWS certification"],
  pre:"Basic computer and networking knowledge. No coding required.",
  gain:["Secure accounts with IAM best practice","Launch and scale EC2 workloads","Design storage with S3, EBS and EFS","Build networks with VPCs, subnets and load balancers","Use RDS, DynamoDB and serverless services","Prepare for AWS certification exams"],
  tools:["AWS Console","AWS CLI","IAM","EC2","S3","VPC","RDS","DynamoDB","Lambda","API Gateway","CloudWatch","CloudFormation"],
  modules:[
   ["Cloud computing and AWS basics",6,["Cloud models: IaaS, PaaS, SaaS","AWS global infrastructure: regions and availability zones","Pricing, free tier and billing alarms","AWS CLI setup"],"Set up a secure AWS account"],
   ["Identity and security",8,["IAM users, groups, roles and policies","MFA and least privilege","AWS KMS and encryption","Shared responsibility model"],"Role-based access for a team"],
   ["Compute",10,["EC2 instance types and AMIs","Security groups and key pairs","Elastic Load Balancing and Auto Scaling","Elastic Beanstalk"],"Highly available web app with auto scaling"],
   ["Storage",8,["S3 buckets, storage classes and lifecycle rules","Static website hosting on S3","EBS volumes and snapshots","EFS shared storage"],"Static website on S3 with CloudFront"],
   ["Networking",8,["VPCs, subnets and route tables","Internet and NAT gateways","Route 53 DNS","CloudFront CDN"],"Custom VPC with public and private subnets"],
   ["Databases",6,["Amazon RDS and Aurora","DynamoDB","Backups and read replicas"],"Web app connected to RDS"],
   ["Serverless",6,["AWS Lambda functions","API Gateway","Event-driven design with S3, SNS and SQS"],"Serverless contact-form API"],
   ["Monitoring and infrastructure as code",4,["CloudWatch metrics, logs and alarms","CloudFormation templates"],"Deploy a stack with CloudFormation"],
   ["Architecture and exam preparation",4,["Well-Architected Framework","Mock tests and exam strategy"],"Mock exams for Cloud Practitioner and Solutions Architect Associate"]],
  projects:[["Highly available web app","EC2, load balancer, auto scaling and RDS across availability zones."],["Serverless API","Lambda, API Gateway and DynamoDB with CloudWatch alerts."]]},

 {id:"scm",img:"supply-chain",pos:"center",track:"scm",flag:"First in region",mock:"scm",win:"supply_network",title:"Supply Chain Analytics & Management",short:"Supply Chain Analyst",weeks:12,o:1,level:"Beginner",trainer:"rk",
  blurb:"A real-world, industry-ready supply chain program: demand planning, inventory, procurement, production planning, logistics and S&OP, with Excel, Power BI and Python for analysis. Taught by trainers who run supply chains.",
  who:["Freshers from engineering, commerce and management","Professionals in purchase, stores, logistics or production","Analysts who want to specialise in supply chain","Entrepreneurs managing inventory and distribution"],
  pre:"No prior supply chain knowledge needed. Basic Excel helps.",
  gain:["Explain how end-to-end supply chains work","Forecast demand and measure forecast accuracy","Set safety stock, reorder points and EOQ","Evaluate suppliers and plan procurement","Optimise warehousing and transport","Build supply chain dashboards in Power BI and Python"],
  tools:["Advanced Excel","Excel Solver","Power BI","Python","pandas","Forecasting models","ERP concepts (SAP)"],
  modules:[
   ["Supply chain fundamentals",8,["Plan, source, make, deliver and return","Supply chain types across industries","Key metrics: OTIF, fill rate, inventory turns, cash-to-cash","The role of ERP systems such as SAP"],"Map the supply chain of a consumer goods company"],
   ["Excel for supply chain",10,["Lookups, pivots and dashboards for operations","Cleaning ERP exports","Solver for optimisation problems","What-if and scenario analysis"],"Inventory and order tracking workbook"],
   ["Demand planning and forecasting",14,["Demand patterns: trend, seasonality, intermittent demand","Moving average, exponential smoothing and Holt-Winters","Regression-based forecasting","Forecast accuracy: MAPE, bias and tracking signal","Consensus forecasting with sales teams"],"12-month SKU-level forecast"],
   ["Inventory management",12,["Inventory types and costs","EOQ, reorder point and safety stock","ABC, XYZ and FSN analysis","Periodic vs continuous review policies","Inventory health and slow-moving stock"],"Safety stock and reorder plan for 200 SKUs"],
   ["Procurement and supplier management",8,["Sourcing strategy and the procurement cycle","Supplier evaluation and scorecards","Negotiation and contracts","Spend analysis"],"Supplier scorecard and spend analysis"],
   ["Production planning and MRP",8,["Master production schedule","Material requirements planning (MRP)","Capacity planning","Lean basics: waste, kanban, 5S"],"MRP plan for a manufacturing order"],
   ["Warehousing and logistics",10,["Warehouse layout, slotting and KPIs","Transport modes and freight costs","Route and load planning","Distribution network design"],"Route and network optimisation with Solver"],
   ["S&OP and integrated business planning",6,["The monthly S&OP cycle","Balancing demand, supply and finance","Scenario planning and risk"],"Run a mock S&OP meeting"],
   ["Supply chain dashboards in Power BI",8,["Data models for supply chain","Inventory, service-level and supplier dashboards","Sharing dashboards with teams"],"Supply chain control-tower dashboard"],
   ["Python for supply chain analytics",6,["pandas for operations data","Forecasting with Python","Automating supply chain reports"],"Automated weekly stock report"],
   ["Capstone project",6,["Project on real company data","Recommendations and presentation"],"Demand, inventory and logistics plan for a real business"]],
  projects:[["Demand forecasting for a distributor","SKU-level forecasts with accuracy tracking."],["Inventory optimisation","Safety stock, reorder points and an ABC-XYZ policy for 200 SKUs."],["Supply chain control tower","Power BI dashboard for service level, inventory and supplier performance."]]},

 {id:"dmp",track:"dm",flag:"Flagship",mock:"dm",win:"campaign_report",title:"Digital Marketing Professional",short:"Digital Marketer",weeks:12,o:3,level:"Beginner",trainer:"gk",
  blurb:"Plan and run campaigns that bring real leads and sales: SEO, Google Ads, Meta and Instagram ads, social media, content, email and WhatsApp marketing, GA4 analytics and AI tools, ending with a live campaign.",
  who:["Freshers from any degree","Business owners and entrepreneurs","Sales and marketing professionals","Content creators and freelancers"],
  pre:"No prior experience needed. Basic computer and internet skills.",
  gain:["Plan a digital marketing strategy and funnel","Rank websites with on-page and technical SEO","Run profitable Google and Meta ad campaigns","Create content and grow social media","Automate email and WhatsApp marketing","Measure results with GA4 and Looker Studio"],
  tools:["Google Ads","Meta Ads Manager","Google Search Console","GA4","Google Tag Manager","Looker Studio","WordPress","Canva","Mailchimp","ChatGPT & Claude"],
  modules:[
   ["Marketing fundamentals and strategy",6,["Digital vs traditional marketing","Customer personas and the marketing funnel","Channel planning and budgets","Goals and KPIs"],"Marketing plan for a local business"],
   ["Websites and landing pages",6,["Domains, hosting and WordPress","Landing pages that convert","Website speed and mobile basics"],"Build a landing page on WordPress"],
   ["Search engine optimisation (SEO)",16,["How search engines work","Keyword research and search intent","On-page SEO and content optimisation","Technical SEO and Search Console","Local SEO and Google Business Profile","Link building"],"SEO audit and 3-month plan for a real website"],
   ["Google Ads",14,["Account structure and campaign types","Search campaigns, keywords and ad copy","Display, YouTube and Performance Max","Bidding, budgets and conversion tracking","Optimising cost per lead"],"Search campaign with conversion tracking"],
   ["Meta and Instagram ads",12,["Business Manager and Pixel setup","Audiences: custom, lookalike and interest","Creatives and ad formats that convert","Lead-generation campaigns","Scaling and A/B testing"],"Lead-generation campaign for a course or clinic"],
   ["Social media and content marketing",10,["Content strategy and calendars","Reels and short-form video","LinkedIn and YouTube growth","Influencer marketing basics"],"30-day content calendar with 10 finished posts"],
   ["Email, WhatsApp and automation",6,["Email campaigns and automation flows","WhatsApp Business and broadcasts","CRM basics and lead nurturing"],"Welcome email and WhatsApp nurture sequence"],
   ["Analytics and reporting",10,["GA4 setup, events and conversions","Google Tag Manager","UTM tracking and attribution","Looker Studio dashboards"],"Marketing performance dashboard"],
   ["AI tools for marketers",6,["AI for research, copy and creatives","AI video and image tools","Prompting for on-brand content"],"AI-assisted ad creative set"],
   ["Capstone: live campaign",10,["Plan, launch and optimise a real campaign","Report results to a client","Portfolio, freelancing and interview prep"],"Live campaign with a results report"]],
  projects:[["SEO growth plan","Audit and 3-month SEO plan for a real local business website."],["Paid ads campaign","Google and Meta lead-generation campaigns with conversion tracking."],["Marketing dashboard","GA4 and Looker Studio report on traffic, leads and cost per lead."]]},

 {id:"aimkt",img:"ai-creative",pos:"center 35%",track:"dm",flag:"New",mock:"dm",win:"ai_content_studio",title:"AI for Digital Marketing",short:"AI Marketer",weeks:5,o:2,level:"Intermediate",trainer:"gk",
  blurb:"Use AI to plan campaigns, research audiences, write copy, create images and videos, and automate reporting, so you get more marketing done in less time.",
  who:["Digital marketers and social media managers","Business owners who run their own marketing","Content creators and freelancers","Graduates of our Digital Marketing program"],
  pre:"Basic digital marketing knowledge (social media or ads).",
  gain:["Research audiences and competitors with AI","Write on-brand copy and content faster","Create images and short videos with AI tools","Automate reports and repetitive tasks","Use AI responsibly and check facts","Run an AI-assisted campaign end to end"],
  tools:["ChatGPT","Claude","Gemini","AI image tools","AI video tools","Canva AI","Zapier","GA4"],
  modules:[
   ["AI for research and strategy",6,["Prompting for marketers","Audience and competitor research","Campaign ideas and positioning","Fact-checking AI output"],"AI-assisted audience research brief"],
   ["AI copywriting and content",8,["Ad copy, captions and emails","SEO blog drafts and editing","Brand voice and prompt templates","Repurposing one idea across channels"],"One-week content pack from a single brief"],
   ["AI images and video",6,["Image generation and editing","Short-form video and voice-overs","Design with Canva AI"],"Ad creatives and a 30-second reel"],
   ["Automation and reporting",6,["Automating workflows with Zapier","AI summaries of GA4 and ad data","Chatbots for lead capture"],"Automated weekly marketing report"],
   ["Project",4,["Plan and produce an AI-assisted campaign","Review and feedback"],"AI-assisted campaign for a real brand"]],
  projects:[["AI content engine","One brief turned into posts, emails, images and a reel."],["Automated reporting","A weekly marketing report generated and summarised automatically."]]},

 {id:"eng",track:"lang",mock:"lang",win:"speaking_lab",title:"Spoken English & Interview Skills",short:"Confident Communicator",weeks:8,o:0,level:"All levels",
  blurb:"Speak clearly and confidently at interviews and at work: grammar in use, pronunciation, workplace communication, presentations, group discussions and mock HR interviews.",
  who:["Students and freshers preparing for placements","Professionals who want to speak with confidence","Anyone preparing for interviews in English","Learners preparing for study or work abroad"],
  pre:"None. Your level is assessed in the first class and you are grouped accordingly.",
  gain:["Speak in clear, correct sentences","Improve pronunciation and fluency","Write professional emails and messages","Present ideas and lead discussions","Answer common HR interview questions","Introduce yourself with confidence"],
  tools:["Grammar in use","Pronunciation","Group discussion","Presentations","Email writing","Mock HR interviews"],
  modules:[
   ["Grammar for speaking",8,["Tenses in everyday use","Questions, articles and prepositions","Common mistakes and how to fix them"],"Daily speaking drills"],
   ["Pronunciation and fluency",8,["Sounds, stress and intonation","Speaking pace and clarity","Thinking in English"],"Recorded speaking with feedback"],
   ["Workplace English",8,["Emails, chat and phone etiquette","Meetings and small talk","Giving updates and asking for help"],"Role-plays of workplace situations"],
   ["Presentations and group discussion",8,["Structuring a short talk","Body language and confidence","Group discussion techniques"],"3-minute presentation and a mock group discussion"],
   ["Interview preparation",10,["Tell me about yourself","Strengths, weaknesses and career goals","Answering behavioural questions","Closing questions and follow-ups"],"Answers to 25 common HR questions"],
   ["Mock interviews and assessment",6,["One-to-one mock HR interviews","Feedback and improvement plan"],"Final assessment"]],
  projects:[["Self-introduction video","A polished 90-second introduction for interviews and LinkedIn."],["Mock interview series","Recorded HR interviews with detailed feedback."]]},

 {id:"fr",track:"lang",mock:"lang",win:"french_A1",title:"French Language (A1–A2)",short:"French A1–A2",weeks:12,o:1,level:"Beginner",
  blurb:"Learn French from zero to everyday conversation, with structured preparation for the DELF A1 and A2 exams.",
  who:["Students planning to study in France or Canada","Professionals working with French-speaking clients","Puducherry learners connecting with the city's French heritage","Anyone who enjoys learning languages"],
  pre:"None. We start from the alphabet.",
  gain:["Introduce yourself and hold simple conversations","Understand everyday spoken French","Read and write short texts","Use present, past and future tenses","Handle travel, shopping and work situations","Sit the DELF A1 and A2 exams"],
  tools:["Speaking","Listening","Reading","Writing","DELF A1/A2 prep"],
  modules:[
   ["A1: First steps",12,["Alphabet, sounds and greetings","Introducing yourself and others","Numbers, dates and time"],"Introduce yourself in French"],
   ["A1: Daily life",12,["Family, home and routines","Food, shopping and prices","Asking for directions"],"Role-play at a café and a shop"],
   ["A1: Grammar and exam practice",12,["Present tense, articles and gender","Negation and questions","DELF A1 sample papers"],"Mock DELF A1 exam"],
   ["A2: Past and future",12,["Passé composé and imparfait","Near and simple future","Describing past experiences"],"Talk about your last holiday"],
   ["A2: Travel, work and study",12,["Travel and accommodation","Work, study and plans","Writing emails and messages"],"Write a formal email"],
   ["A2: Exam preparation",12,["DELF A2 listening and reading","Writing and speaking tasks","Timed mock exams"],"Mock DELF A2 exam"]],
  projects:[["Conversation portfolio","Recorded conversations from A1 and A2 that show your progress."],["DELF mock exams","Full timed A1 and A2 mock papers with feedback."]]},

 {id:"ger",track:"lang",mock:"lang",win:"german_A1",title:"German Language (A1–A2)",short:"German A1–A2",weeks:12,o:3,level:"Beginner",
  blurb:"German for study and jobs abroad, with structured preparation for the Goethe-Zertifikat A1 and A2 exams.",
  who:["Students planning higher studies in Germany","Nurses, engineers and IT professionals seeking jobs in Germany","Professionals working with German companies","Anyone preparing for Goethe exams"],
  pre:"None. We start from the alphabet.",
  gain:["Introduce yourself and hold simple conversations","Understand everyday spoken German","Read and write short texts and forms","Use the main cases and tenses correctly","Handle work, housing and travel situations","Sit the Goethe A1 and A2 exams"],
  tools:["Speaking","Listening","Reading","Writing","Goethe A1/A2 prep"],
  modules:[
   ["A1: First steps",12,["Alphabet, sounds and greetings","Introducing yourself","Numbers, time and dates"],"Introduce yourself in German"],
   ["A1: Everyday German",12,["Family, home and hobbies","Shopping, food and appointments","Directions and transport"],"Role-play at a supermarket and a doctor's office"],
   ["A1: Grammar and exam practice",12,["Articles, nominative and accusative cases","Word order and questions","Goethe A1 sample papers"],"Mock Goethe A1 exam"],
   ["A2: Past and future",12,["Perfekt and Präteritum","Dative case and prepositions","Talking about plans"],"Describe your weekend"],
   ["A2: Work, study and life in Germany",12,["Jobs, applications and the workplace","Housing, health and services","Writing emails and filling in forms"],"Write a job enquiry email"],
   ["A2: Exam preparation",12,["Goethe A2 listening and reading","Writing and speaking tasks","Timed mock exams"],"Mock Goethe A2 exam"]],
  projects:[["Conversation portfolio","Recorded conversations from A1 and A2 that show your progress."],["Goethe mock exams","Full timed A1 and A2 mock papers with feedback."]]}
];

/* ===== v14 course updates: renamed master programs, fees, Advanced Excel, per-module certificates ===== */
(function(){
  const C=id=>COURSES.find(c=>c.id===id);
  const XL_FULL=[
    ["Excel basics refresher",6,["Overview of the Excel interface, workbooks and worksheets","Data entry and formatting techniques","Cell referencing: relative, absolute and mixed","Basic formulas and functions","Sorting and filtering data","Excel shortcuts and navigation","Page layout and print settings","Creating and saving templates","Basic data validation"],"Build a formatted monthly expense template"],
    ["Advanced formulas and functions",8,["Logical functions: IF, AND, OR","Lookup functions: VLOOKUP, HLOOKUP, XLOOKUP","Text functions: LEFT, RIGHT, MID, LEN, CONCATENATE, TEXTJOIN","Date and time functions: TODAY, NOW, EOMONTH, NETWORKDAYS","Math functions: ROUND, SUMIF, COUNTIF, AVERAGEIF","Array formulas and dynamic arrays","Error handling with IFERROR and ISERROR","Nested functions, INDIRECT and ADDRESS","Formula auditing and troubleshooting"],"Employee lookup and payroll calculator"],
    ["Data tools and data cleaning",6,["Text to columns and remove duplicates","Flash fill and auto fill","Data validation rules","Find and replace","Cleaning data with TRIM and CLEAN","Handling blanks and errors","Consolidating data from multiple sheets","Go To Special for cleaning","Detecting and correcting inconsistencies"],"Clean a messy customer list into a ready-to-use table"],
    ["Pivot tables and pivot charts",6,["Creating and modifying pivot tables","Grouping and ungrouping data","Calculated fields and items","Filtering with slicers","Refreshing and updating pivot tables","Drill-down and drill-through","Creating pivot charts","Formatting and customising pivot reports","Multiple consolidation ranges","Best practices for pivot reports"],"Region and product sales summary with slicers"],
    ["Data visualisation and charting",6,["Bar, line, pie and combo charts","Formatting and customising charts","Sparklines and conditional formatting with charts","Thermometer, Gantt and waterfall charts","Interactive charts with drop-downs","Chart templates and reuse","Linking charts to data tables","Dynamic chart ranges with named ranges","Dashboard-style chart layouts"],"Interactive sales dashboard on one sheet"],
    ["Advanced data analysis",6,["What-if analysis: Goal Seek, Scenario Manager, Data Tables","Solver add-in","Statistical functions: CORREL, STDEV, VAR, FORECAST","Trendlines and regression analysis","Ranking and percentile analysis","Data sampling and random numbers","Histograms, bins and frequency distributions","Advanced filter and criteria ranges","Data modelling basics"],"Budget scenarios and a sales forecast"],
    ["Power Query",6,["Importing from Excel, CSV, folders and the web","Cleaning and shaping data in the Power Query editor","Split, merge, pivot and unpivot columns","Appending and merging queries","Custom columns and an introduction to M","Loading to the data model and refreshing reports"],"Automated monthly report that refreshes with one click"]];
  const M={
    excel:h=>["Advanced Excel",h,["Formulas, lookups (XLOOKUP, VLOOKUP) and logical functions","Data cleaning, validation and text-to-columns","Pivot tables, pivot charts and slicers","Charts and dashboard layouts","What-if analysis, Goal Seek and Solver","Power Query for repeatable data preparation"],"Sales dashboard and pivot report in Excel"],
    sql:h=>["SQL with Microsoft SQL Server (SSMS)",h,["Installing SQL Server and using SQL Server Management Studio","Databases, tables, data types and keys","SELECT, WHERE, ORDER BY, GROUP BY and HAVING","Joins, subqueries and set operations","CTEs and window functions (ROW_NUMBER, RANK, LAG)","Views, stored procedures and functions","Indexes and query performance basics","Importing and exporting data"],"Analyse a retail sales database in SSMS"],
    py:h=>["Python programming",h,["Python setup, Jupyter and VS Code","Variables, data types, conditions and loops","Functions, modules and error handling","Lists, dictionaries, sets and comprehensions","Files, JSON and working with APIs","NumPy arrays and pandas DataFrames","Data cleaning, merging and grouping with pandas","Charts with Matplotlib and Seaborn"],"Exploratory analysis of a real business dataset"],
    pbi:h=>["Power BI",h,["Getting data and shaping it in Power Query","Data modelling: relationships and star schema","DAX measures, calculated columns and time intelligence","Visuals, slicers, drill-through and bookmarks","Report design and storytelling","Publishing, sharing and scheduled refresh in Power BI Service","Row-level security basics"],"Interactive business performance dashboard"],
    tab:h=>["Tableau",h,["Connecting to data and the Tableau workspace","Dimensions, measures and chart types","Filters, parameters and sets","Calculated fields and LOD expressions","Maps and geographic analysis","Interactive dashboards and stories","Publishing to Tableau Public"],"Regional sales story on Tableau Public"],
    ml:h=>["Machine learning",h,["Statistics for ML: distributions, sampling and hypothesis tests","The ML workflow: train, validate and test","Linear and logistic regression","Decision trees, random forests and gradient boosting (XGBoost)","Clustering and dimensionality reduction (K-Means, PCA)","Feature engineering, pipelines and hyperparameter tuning","Model evaluation: accuracy, precision, recall, ROC-AUC, RMSE","Explaining models and saving them for reuse"],"Customer churn prediction model"],
    dl:h=>["Deep learning",h,["Neural networks, activations and backpropagation","Building models with TensorFlow/Keras and PyTorch","Training, regularisation and avoiding overfitting","CNNs for image classification","Transfer learning with pre-trained models","RNNs and LSTMs for sequences and time series","Deploying a model as a simple web app"],"Image classifier with transfer learning"],
    nlp:h=>["Natural language processing (NLP)",h,["Text cleaning, tokenisation and stemming","Bag of words, TF-IDF and word embeddings","Text classification and sentiment analysis","Named entity recognition","Attention and transformer models","Hugging Face pipelines and fine-tuning basics"],"Customer review sentiment analyser"],
    gen:h=>["Generative AI essentials and prompt engineering",h,["How large language models work: tokens, context and temperature","Closed and open-source models: OpenAI, Claude, Gemini, Llama","Prompt patterns: zero-shot, few-shot and chain of thought","Structured outputs (JSON) and function calling","Reducing hallucinations and checking answers","Image and multimodal generation","Responsible AI, privacy and safety"],"Prompt library for real business tasks"],
    llm:h=>["LLM-powered application development",h,["Calling LLM APIs from Python","Embeddings and vector databases (ChromaDB, FAISS)","Retrieval-augmented generation (RAG) with LangChain and LlamaIndex","Chat memory and conversational apps","Evaluating answer quality, cost and speed","Building APIs with FastAPI and UIs with Streamlit","Deploying an LLM app to the cloud"],"Document Q&A assistant with citations"],
    agent:h=>["Agentic AI and autonomous AI systems",h,["What makes an AI agent: plan, act, observe","Tool calling with APIs, databases and code","Stateful agent workflows with LangGraph","Multi-agent systems with CrewAI","Model Context Protocol (MCP) servers and clients","Memory, planning and human-in-the-loop","Guardrails, evaluation and monitoring of agents"],"Multi-agent research and reporting assistant"],
    aise:h=>["AI-driven software engineering",h,["AI coding assistants in the development workflow","Writing specs and prompts that produce good code","Generating and reviewing tests with AI","Git, GitHub and code review practices","Debugging and refactoring with AI","CI/CD with GitHub Actions and Docker basics","Security and quality checks for AI-written code"],"Ship a small web app built with an AI pair programmer"],
    cap:(h,name,what)=>[name,h,["Choose a real business problem with your mentor","Plan the data, approach and success measures","Build, test and document the solution","Present to a review panel and publish to your portfolio"],what]
  };
  const set=(id,o)=>Object.assign(C(id),o);

  /* Full-Stack AI Engineer: 8 months */
  const aie=C("aie");aie.modules=aie.modules.map(m=>[m[0],m[1]*2,m[2],m[3]]);
  set("aie",{weeks:32,fee:[200000,50000]});

  set("genai",{title:"Generative AI Masters Program",short:"Generative AI Engineer",level:"Beginner to advanced",weeks:16,fee:[100000,45000],
    blurb:"A complete path from data skills to generative AI: Advanced Excel, SQL Server, Python, Power BI, machine learning, deep learning and NLP, then prompt engineering and LLM-powered applications, finishing with a generative AI capstone.",
    who:["Freshers from any degree who want a career in AI","Data and business analysts moving into generative AI","Developers who want to build LLM-powered apps","Working professionals who want hands-on AI skills"],
    pre:"No prior coding needed. Excel, SQL and Python are taught from the basics before the AI modules.",
    gain:["Analyse data with Excel, SQL Server and Python","Build Power BI dashboards","Train machine learning and deep learning models","Work with text using NLP and transformers","Write reliable prompts and structured outputs","Build and deploy RAG apps on your own documents"],
    tools:["Excel","Power Query","SQL Server","SSMS","Python","pandas","Power BI","DAX","scikit-learn","TensorFlow","PyTorch","Hugging Face","OpenAI API","Claude API","LangChain","LlamaIndex","ChromaDB","Streamlit","FastAPI"],
    modules:[M.excel(10),M.sql(14),M.py(20),M.pbi(12),M.ml(24),M.dl(18),M.nlp(16),M.gen(14),M.llm(20),M.cap(14,"Generative AI master capstone project","A deployed generative AI app solving a real business problem")]});

  set("agentic",{title:"Post Graduate Program in Generative AI and Agentic AI",short:"GenAI & Agentic AI Engineer",level:"Beginner to advanced",weeks:24,fee:[150000,50000],
    blurb:"Our most complete AI program: data foundations (Excel, SQL Server, Python, Power BI), machine learning, deep learning and NLP, generative AI and LLM apps, then agentic AI, autonomous multi-agent systems and AI-driven software engineering, ending with a capstone.",
    who:["Graduates who want a long-term career in AI engineering","Developers and analysts moving into generative and agentic AI","Working professionals who want to lead AI projects","Anyone ready for a 6-month, in-depth program"],
    pre:"No prior AI experience needed. Every module starts from the basics; basic computer skills are enough.",
    gain:["Analyse data with Excel, SQL Server, Python and Power BI","Build ML, deep learning and NLP models","Create LLM-powered apps with RAG","Design AI agents that plan, use tools and work together","Build software faster and safely with AI assistants","Deploy and present an end-to-end AI capstone"],
    tools:["Excel","SQL Server","SSMS","Python","pandas","Power BI","scikit-learn","TensorFlow","PyTorch","Hugging Face","OpenAI API","Claude API","LangChain","LangGraph","CrewAI","MCP","ChromaDB","FastAPI","Streamlit","GitHub Actions","Docker"],
    modules:[M.excel(10),M.sql(14),M.py(22),M.pbi(12),M.ml(26),M.dl(20),M.nlp(16),M.gen(14),M.llm(22),M.agent(24),M.aise(16),M.cap(20,"Capstone project","An agentic AI system deployed and presented to a review panel")]});

  set("dsml",{title:"Master in Data Science and Artificial Intelligence",short:"Data Scientist",fee:[90000,35000],
    blurb:"Become a data scientist step by step: Advanced Excel, SQL Server, Python and Power BI for analysis, then machine learning and deep learning, finishing with a data science master capstone project.",
    gain:["Clean and analyse data with Excel, SQL Server and Python","Build interactive Power BI dashboards","Train and evaluate machine learning models","Build deep learning models for images and sequences","Explain results to business teams","Present a complete data science capstone"],
    tools:["Excel","Power Query","SQL Server","SSMS","Python","NumPy","pandas","Matplotlib","Seaborn","Power BI","DAX","scikit-learn","XGBoost","TensorFlow","Keras","PyTorch","Jupyter"],
    modules:[M.excel(16),M.sql(20),M.py(24),M.pbi(20),M.ml(32),M.dl(24),M.cap(16,"Data science master capstone project","End-to-end prediction project with a dashboard and report")]});

  set("da",{title:"Master in Data Analytics",short:"Data Analyst",fee:[50000,20000],
    blurb:"Become job-ready as a data analyst: Advanced Excel, SQL Server, Python, Power BI and Tableau, finishing with a data analytics master capstone project on real business data.",
    gain:["Clean and analyse data in Advanced Excel","Query databases with SQL Server","Automate analysis with Python and pandas","Build dashboards in Power BI and Tableau","Tell clear stories with data","Present a complete analytics capstone"],
    tools:["Excel","Power Query","SQL Server","SSMS","Python","pandas","Matplotlib","Power BI","DAX","Tableau"],
    modules:[M.excel(20),M.sql(20),M.py(20),M.pbi(20),M.tab(16),M.cap(12,"Data analytics master capstone project","Business analysis with dashboards in Power BI and Tableau")]});

  set("pbi",{title:"Master in Power BI",fee:[15000,10000]});
  set("tab",{title:"Master in Tableau",fee:[15000,10000]});
  set("mlops",{fee:[60000,40000]});set("devops",{fee:[50000,35000]});set("mle",{fee:[30000,20000]});set("de",{fee:[60000,45000]});
  set("aws",{fee:[70000,60000]});set("scm",{fee:[50000,45000]});set("dmp",{fee:[60000,20000]});set("aimkt",{fee:[75000,25000]});

  /* New: Master in Advanced Excel */
  const pbi=C("pbi"),i=COURSES.indexOf(pbi);
  COURSES.splice(i,0,{id:"xl",img:"dashboard",pos:"center",track:"da",flag:"New",mock:"da",win:"Sales_Report.xlsx",title:"Master in Advanced Excel",short:"Excel Expert",weeks:6,o:1,level:"Beginner",fee:[15000,6000],
    blurb:"Master Excel for real office work: advanced formulas and lookups, data cleaning, pivot tables, charts and dashboards, what-if analysis and Solver, and Power Query to automate reports.",
    who:["Students and freshers preparing for office and analyst jobs","Working professionals who use Excel every day","Accounts, HR, sales and operations teams","Anyone moving towards data analytics"],
    pre:"Basic computer skills. Excel basics are revised in the first module.",
    gain:["Use XLOOKUP, IF, SUMIF and dynamic arrays with confidence","Clean messy data quickly","Summarise data with pivot tables and slicers","Build interactive charts and dashboards","Plan with Goal Seek, Scenario Manager and Solver","Automate monthly reports with Power Query"],
    tools:["Microsoft Excel","Formulas","XLOOKUP","Dynamic arrays","Pivot tables","Charts","Sparklines","Solver","Data Analysis ToolPak","Power Query"],
    modules:XL_FULL,
    projects:[["Sales dashboard","One-page interactive dashboard with pivot charts and slicers."],["Payroll and attendance tracker","Formulas, validation and lookups for a small business."],["Automated monthly report","Power Query pipeline that refreshes a report from new files."]]});
})();
COURSES.forEach(c=>{c.hours=c.modules.reduce((s,m)=>s+m[1],0)});
const course=id=>COURSES.find(c=>c.id===id);
const dur=c=>c.weeks>=8?`${c.weeks/4} months`:`${c.weeks} weeks`;
TRACKS.lang={name:"Languages & IELTS",color:"#f0661a",ic:"lang",out:"Spoken English · IELTS / PTE · French · German · Hindi"};
const NEWC=[
 {id:"ielts",track:"lang",mock:"lang",win:"ielts_prep",title:"IELTS Preparation (Academic & General Training)",short:"IELTS Academic & GT",weeks:8,o:2,level:"All levels",partner:1,
  blurb:"Prepare for IELTS Academic (study abroad) or IELTS General Training (work and migration) with all four skills, band-score strategies and full timed mock tests, taught with our partner Maarifa Coaching Centre.",
  who:["Students planning higher studies abroad","Professionals applying for jobs or migration abroad","Nurses, engineers and IT professionals who need a band score","Anyone who wants to measure and improve their English"],
  pre:"Basic English reading and writing. A short level check in the first class places you in the right group.",
  gain:["Understand the IELTS format and band descriptors","Improve listening and reading speed and accuracy","Write Task 1 and Task 2 answers that score well","Speak fluently and confidently in all three speaking parts","Manage time in a full timed test","Know your current band and what to fix next"],
  tools:["Listening","Reading","Writing Task 1 & 2","Speaking Parts 1–3","Timed mock tests","Band-score feedback"],
  modules:[
   ["IELTS format and level check",4,["Academic vs General Training","Band scores and descriptors","Diagnostic test"],"Diagnostic mock test"],
   ["Listening",8,["Question types and prediction","Spelling, numbers and maps","Section 3 and 4 practice"],"Timed listening tests"],
   ["Reading",8,["Skimming and scanning","True/False/Not Given and matching","Academic and GT passages"],"Timed reading tests"],
   ["Writing",10,["Task 1: reports (Academic) and letters (GT)","Task 2: essay structure and ideas","Grammar and vocabulary for higher bands"],"Weekly writing with marked feedback"],
   ["Speaking",8,["Part 1 fluency","Part 2 cue cards","Part 3 discussion and opinions"],"Recorded speaking mocks"],
   ["Full mock tests",6,["Two full timed tests","Personal improvement plan"],"Final band-score report"]],
  projects:[["Two full mock tests","Timed tests under exam conditions with band estimates."],["Writing portfolio","Marked Task 1 and Task 2 answers that show your progress."]]},
 {id:"pte",track:"lang",mock:"lang",win:"pte_toefl",title:"PTE & TOEFL Preparation",short:"PTE / TOEFL",weeks:6,o:0,level:"All levels",partner:1,
  blurb:"Computer-based English test preparation for PTE Academic and TOEFL iBT: question types, templates that work, time management and full practice tests.",
  who:["Students applying to universities abroad","Applicants who prefer a computer-based test","Learners who need a fast, focused score"],
  pre:"Comfortable reading and writing simple English.",
  gain:["Know every PTE and TOEFL question type","Use proven answer structures","Improve speaking and writing on a computer","Manage time across all sections","Take full practice tests with score feedback"],
  tools:["PTE Academic","TOEFL iBT","Speaking & writing","Reading & listening","Practice tests"],
  modules:[
   ["Test formats and scoring",4,["PTE vs TOEFL","Scoring and score reports","Diagnostic test"],"Diagnostic test"],
   ["Speaking and writing",10,["Read aloud, describe image, retell lecture","Integrated and independent writing","Essay and summary structures"],"Recorded speaking and marked essays"],
   ["Reading and listening",10,["Fill in the blanks and re-order paragraphs","Lecture and conversation listening","Note-taking"],"Timed section tests"],
   ["Full practice tests",6,["Two full timed tests","Score review and plan"],"Final score report"]],
  projects:[["Full practice tests","Two timed practice tests with section-wise feedback."]]},
 {id:"celpip",track:"lang",mock:"lang",win:"celpip_core",title:"CELPIP & PTE Core Preparation",short:"CELPIP / PTE Core",weeks:6,o:1,level:"All levels",partner:1,
  blurb:"English test preparation for Canadian immigration and work: CELPIP General and PTE Core, with everyday-English tasks, practice tests and feedback.",
  who:["Applicants planning to move to Canada","Professionals who need a general English score","Families preparing for migration"],
  pre:"Comfortable with everyday English.",
  gain:["Know the CELPIP and PTE Core formats","Handle everyday listening and reading tasks","Write emails and survey responses","Speak clearly on everyday topics","Take full practice tests"],
  tools:["CELPIP General","PTE Core","Everyday English","Practice tests"],
  modules:[
   ["Formats and level check",4,["CELPIP vs PTE Core","Scores and levels","Diagnostic test"],"Diagnostic test"],
   ["Listening and reading",10,["Everyday conversations and news","Correspondence and diagrams","Viewpoints"],"Timed section tests"],
   ["Writing and speaking",10,["Emails and survey responses","Describing scenes and giving advice","Comparing and persuading"],"Marked writing and recorded speaking"],
   ["Practice tests",6,["Two full timed tests","Score review"],"Final score report"]],
  projects:[["Practice tests","Two full timed tests with feedback."]]},
 {id:"hin",track:"lang",mock:"lang",win:"hindi_basics",title:"Hindi Language (Beginner)",short:"Hindi beginner",weeks:8,o:3,level:"Beginner",partner:1,
  blurb:"Learn to read, write and speak everyday Hindi for work, travel and jobs in North India and the Gulf, from the Devanagari script to simple conversations.",
  who:["Students and professionals moving to North India or the Gulf","Anyone working with Hindi-speaking colleagues and customers","Learners who want a new language"],
  pre:"None. We start from the script.",
  gain:["Read and write the Devanagari script","Introduce yourself and hold simple conversations","Use everyday words for work, shopping and travel","Understand simple spoken Hindi"],
  tools:["Script","Speaking","Listening","Reading","Writing"],
  modules:[
   ["Script and sounds",10,["Vowels and consonants","Matras and joining letters","Reading simple words"],"Read and write your name and address"],
   ["Everyday Hindi",12,["Greetings and introductions","Numbers, time and money","Family, food and shopping"],"Role-play at a shop"],
   ["Hindi at work and travel",12,["Office phrases","Directions and transport","Simple grammar: tense and gender"],"Office conversation role-play"],
   ["Speaking practice and assessment",6,["Conversation practice","Final assessment"],"Final speaking test"]],
  projects:[["Conversation portfolio","Recorded conversations that show your progress."]]}
];
NEWC.forEach(c=>{c.hours=c.modules.reduce((s,m)=>s+m[1],0);if(!course(c.id))COURSES.push(c)});
["eng","fr","ger"].forEach(id=>{const c=course(id);if(c)c.partner=1});

const paths={aie:"full-stack-ai",da:"data-analytics",mlops:"mlops-llmops",dsml:"data-science-ai",genai:"generative-ai",agentic:"agentic-ai",mle:"machine-learning",pbi:"power-bi",tab:"tableau",de:"data-engineering",aws:"aws-cloud",scm:"supply-chain-analytics",xl:"advanced-excel",dmp:"digital-marketing",aimkt:"ai-marketing",eng:"spoken-english",fr:"french",ger:"german",hin:"hindi"};
const coursePath=c=>"/courses/"+(paths[c.id]||c.id)+".html";
return {TRACKS,TRAINERS,COURSES,course,dur,coursePath};
})();
if(typeof module!=="undefined")module.exports=ArivuCatalog;
