"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  BookOpen, Clock, Star, Search, ArrowRight,
  Brain, Cpu, Network, Eye, Rocket, Wrench,
  FolderGit2, Briefcase, ChevronDown, ChevronUp,
  Sun, Moon, TrendingUp, Award, Zap,
  Sparkles, Code2, Database, BarChart3,
  Layers, Bot, MessageSquare, GraduationCap,
  CheckCircle2, Circle, ArrowUpRight, Target,
  ShieldCheck, Lightbulb, Microscope, Workflow
} from "lucide-react";

/* ────────────────────────────────────────────
   Types
   ──────────────────────────────────────────── */

type Level = "Beginner" | "Intermediate" | "Advanced";
type TagType = "trending" | "recommended" | "new" | null;

interface Course {
  id: number;
  title: string;
  description: string;
  level: Level;
  duration: string;
  skills: string[];
  gradient: string;
  icon: string;
  free: boolean;
  instructor: string;
  rating: number;
  students: number;
  tag: TagType;
  project: string;
  certification: boolean;
}

interface Category {
  key: string;
  title: string;
  subtitle: string;
  icon: React.ElementType;
  gradient: string;
  courses: Course[];
}

/* ────────────────────────────────────────────
   AI Learning Roadmap
   ──────────────────────────────────────────── */

const roadmapSteps = [
  { step: 1, title: "Foundations", desc: "AI basics, Math, Stats", key: "fundamentals" },
  { step: 2, title: "ML Core", desc: "Supervised, Unsupervised, RL", key: "machine-learning" },
  { step: 3, title: "Deep Learning", desc: "ANN, CNN, RNN, Transfer", key: "deep-learning" },
  { step: 4, title: "Specialize", desc: "NLP, GenAI, or Computer Vision", key: "nlp" },
  { step: 5, title: "MLOps", desc: "Deploy, Monitor, Scale", key: "mlops" },
  { step: 6, title: "Career", desc: "Projects, Portfolio, Interviews", key: "career" },
];

/* ────────────────────────────────────────────
   Internship Learning Path
   ──────────────────────────────────────────── */

const internshipPath = [
  { month: "Month 1-2", focus: "Python + Math Foundations", courses: ["Python for AI", "Mathematics for ML", "Statistics for AI"] },
  { month: "Month 3-4", focus: "Machine Learning Core", courses: ["Supervised Learning", "Unsupervised Learning", "Feature Engineering"] },
  { month: "Month 5-6", focus: "Deep Learning + NLP", courses: ["Intro to Deep Learning", "NLP Fundamentals", "Deep Learning with PyTorch"] },
  { month: "Month 7-8", focus: "Projects + Deployment", courses: ["Model Deployment", "AI Chatbot Project", "AI Portfolio Building"] },
];

/* ────────────────────────────────────────────
   Course data – 10 categories
   ──────────────────────────────────────────── */

const categories: Category[] = [
  /* ── 1. AI & ML Fundamentals ── */
  {
    key: "fundamentals",
    title: "AI & ML Fundamentals",
    subtitle: "Build the mathematical and conceptual foundation that every AI engineer needs",
    icon: Brain,
    gradient: "from-violet-600 to-purple-700",
    courses: [
      { id: 201, title: "Introduction to Artificial Intelligence", description: "History, types of AI, search algorithms, intelligent agents — understand the landscape of artificial intelligence from theory to practice.", level: "Beginner", duration: "6 weeks", skills: ["AI History", "Search Algo", "Agents", "Turing Test"], gradient: "from-violet-500 to-purple-600", icon: "AI", free: true, instructor: "Dr. Neha Gupta", rating: 4.8, students: 16200, tag: "trending", project: "Build an AI-powered Tic-Tac-Toe agent", certification: true },
      { id: 202, title: "Machine Learning Basics", description: "What is ML, types of learning, workflow, data preprocessing — the 10,000-foot view before you dive deep into algorithms.", level: "Beginner", duration: "5 weeks", skills: ["ML Workflow", "Data Prep", "Train/Test", "Overfitting"], gradient: "from-blue-500 to-indigo-600", icon: "ML", free: true, instructor: "Arjun Mehta", rating: 4.9, students: 19800, tag: "trending", project: "Predict house prices with basic regression", certification: true },
      { id: 203, title: "Mathematics for Machine Learning", description: "Calculus, optimization, gradient descent, vectors — the math that makes ML algorithms actually work under the hood.", level: "Intermediate", duration: "10 weeks", skills: ["Calculus", "Optimization", "Gradients", "Vectors"], gradient: "from-indigo-500 to-blue-600", icon: "Ma", free: false, instructor: "Dr. Neha Gupta", rating: 4.7, students: 8400, tag: "recommended", project: "Implement gradient descent from scratch", certification: true },
      { id: 204, title: "Statistics for AI", description: "Distributions, hypothesis testing, p-values, confidence intervals — statistical reasoning for data-driven decisions.", level: "Intermediate", duration: "8 weeks", skills: ["Distributions", "Hypothesis", "p-Values", "CI"], gradient: "from-teal-500 to-cyan-600", icon: "St", free: false, instructor: "Priya Sharma", rating: 4.6, students: 7200, tag: null, project: "Analyze a real-world dataset with statistical methods", certification: false },
      { id: 205, title: "Probability for Data Science", description: "Bayes theorem, random variables, distributions, expectation — the probabilistic thinking behind every ML model.", level: "Intermediate", duration: "8 weeks", skills: ["Bayes", "Random Vars", "Distributions", "Expectation"], gradient: "from-cyan-500 to-sky-600", icon: "Pr", free: false, instructor: "Dr. Neha Gupta", rating: 4.5, students: 5800, tag: null, project: "Build a spam classifier using Naive Bayes", certification: false },
      { id: 206, title: "Linear Algebra for AI", description: "Matrices, eigenvalues, SVD, PCA — the algebra that powers dimensionality reduction and neural network computations.", level: "Intermediate", duration: "8 weeks", skills: ["Matrices", "Eigenvalues", "SVD", "PCA"], gradient: "from-emerald-500 to-green-600", icon: "LA", free: true, instructor: "Arjun Mehta", rating: 4.7, students: 6400, tag: "recommended", project: "Implement PCA for image compression", certification: true },
    ],
  },

  /* ── 2. Machine Learning ── */
  {
    key: "machine-learning",
    title: "Machine Learning",
    subtitle: "Master the core ML algorithms — from supervised learning to model optimization",
    icon: Cpu,
    gradient: "from-blue-600 to-cyan-700",
    courses: [
      { id: 207, title: "Supervised Learning", description: "Linear/logistic regression, SVM, KNN, decision trees — learn algorithms that learn from labeled data to make predictions.", level: "Intermediate", duration: "10 weeks", skills: ["Regression", "SVM", "KNN", "Trees"], gradient: "from-blue-500 to-cyan-600", icon: "SL", free: true, instructor: "Arjun Mehta", rating: 4.9, students: 14500, tag: "trending", project: "Build a loan approval prediction model", certification: true },
      { id: 208, title: "Unsupervised Learning", description: "K-Means, DBSCAN, hierarchical clustering, PCA — discover hidden patterns in data without labels.", level: "Intermediate", duration: "8 weeks", skills: ["K-Means", "DBSCAN", "PCA", "Hierarchical"], gradient: "from-cyan-500 to-teal-600", icon: "UL", free: false, instructor: "Kiran Reddy", rating: 4.6, students: 7800, tag: null, project: "Customer segmentation for an e-commerce platform", certification: true },
      { id: 209, title: "Reinforcement Learning", description: "Q-learning, policy gradients, multi-armed bandits — train agents that learn by interacting with environments.", level: "Advanced", duration: "10 weeks", skills: ["Q-Learning", "Policy Grad", "Bandits", "MDP"], gradient: "from-purple-500 to-violet-600", icon: "RL", free: false, instructor: "Dr. Neha Gupta", rating: 4.7, students: 5200, tag: null, project: "Train an RL agent to play CartPole", certification: false },
      { id: 210, title: "Regression Algorithms", description: "Linear, polynomial, ridge, lasso, elastic net — master every regression technique with real datasets.", level: "Intermediate", duration: "6 weeks", skills: ["Linear", "Ridge", "Lasso", "Polynomial"], gradient: "from-emerald-500 to-teal-600", icon: "RA", free: true, instructor: "Priya Sharma", rating: 4.7, students: 9200, tag: null, project: "Predict carbon emissions with regression models", certification: false },
      { id: 211, title: "Classification Algorithms", description: "Logistic regression, Naive Bayes, SVM, random forests — categorize data with precision and confidence.", level: "Intermediate", duration: "8 weeks", skills: ["Logistic", "Naive Bayes", "SVM", "RF"], gradient: "from-orange-500 to-red-600", icon: "CA", free: false, instructor: "Arjun Mehta", rating: 4.8, students: 10600, tag: "recommended", project: "Build a medical diagnosis classifier", certification: true },
      { id: 212, title: "Clustering Techniques", description: "K-Means, hierarchical, DBSCAN, Gaussian mixtures — group unlabeled data into meaningful clusters.", level: "Intermediate", duration: "6 weeks", skills: ["K-Means", "GMM", "DBSCAN", "Silhouette"], gradient: "from-rose-500 to-pink-600", icon: "CT", free: false, instructor: "Kiran Reddy", rating: 4.5, students: 5800, tag: null, project: "Cluster news articles by topic", certification: false },
      { id: 213, title: "Feature Engineering", description: "Encoding, binning, interaction features, scaling, selection — transform raw data into ML-ready features.", level: "Intermediate", duration: "4 weeks", skills: ["Encoding", "Binning", "Scaling", "Selection"], gradient: "from-amber-500 to-yellow-600", icon: "FE", free: true, instructor: "Siddharth K.", rating: 4.6, students: 6800, tag: null, project: "Engineer features for a Kaggle competition", certification: false },
      { id: 214, title: "Model Evaluation & Optimization", description: "Cross-validation, hyperparameter tuning, metrics, bias-variance — build models that actually generalize.", level: "Intermediate", duration: "6 weeks", skills: ["CV", "GridSearch", "Metrics", "Bias-Var"], gradient: "from-green-500 to-lime-600", icon: "MO", free: false, instructor: "Dr. Neha Gupta", rating: 4.8, students: 7400, tag: "recommended", project: "Optimize an XGBoost model end-to-end", certification: true },
    ],
  },

  /* ── 3. Deep Learning ── */
  {
    key: "deep-learning",
    title: "Deep Learning",
    subtitle: "Build and train neural networks — from perceptrons to cutting-edge architectures",
    icon: Network,
    gradient: "from-fuchsia-600 to-purple-700",
    courses: [
      { id: 215, title: "Introduction to Deep Learning", description: "Perceptrons, activation functions, backpropagation, gradient descent — the fundamentals of neural network training.", level: "Intermediate", duration: "8 weeks", skills: ["Perceptrons", "Backprop", "Activation", "GD"], gradient: "from-fuchsia-500 to-pink-600", icon: "DL", free: true, instructor: "Dr. Neha Gupta", rating: 4.8, students: 12400, tag: "trending", project: "Build a digit recognizer with basic NN", certification: true },
      { id: 216, title: "Artificial Neural Networks (ANN)", description: "Multi-layer perceptrons, weight initialization, regularization, optimizers — design and train deep feedforward networks.", level: "Intermediate", duration: "8 weeks", skills: ["MLP", "Dropout", "BatchNorm", "Adam"], gradient: "from-purple-500 to-indigo-600", icon: "AN", free: false, instructor: "Arjun Mehta", rating: 4.7, students: 8600, tag: null, project: "Classify tabular data with a deep ANN", certification: true },
      { id: 217, title: "Convolutional Neural Networks (CNN)", description: "Convolutions, pooling, architectures — LeNet, AlexNet, VGG, ResNet — the backbone of image recognition.", level: "Intermediate", duration: "10 weeks", skills: ["Convolutions", "Pooling", "ResNet", "Data Aug"], gradient: "from-blue-500 to-violet-600", icon: "CN", free: false, instructor: "Kiran Reddy", rating: 4.9, students: 11200, tag: "trending", project: "Build a skin cancer detection CNN", certification: true },
      { id: 218, title: "Recurrent Neural Networks (RNN)", description: "Sequences, hidden states, BPTT, vanishing gradients — process temporal data with recurrent architectures.", level: "Intermediate", duration: "6 weeks", skills: ["Sequences", "BPTT", "Hidden State", "GRU"], gradient: "from-teal-500 to-emerald-600", icon: "RN", free: false, instructor: "Dr. Neha Gupta", rating: 4.6, students: 6200, tag: null, project: "Time-series forecasting with RNN", certification: false },
      { id: 219, title: "LSTM Networks", description: "Long short-term memory, forget gates, cell states — solve the vanishing gradient problem for long sequences.", level: "Advanced", duration: "6 weeks", skills: ["LSTM", "Gates", "Cell State", "Seq2Seq"], gradient: "from-emerald-500 to-green-600", icon: "LS", free: false, instructor: "Arjun Mehta", rating: 4.7, students: 5800, tag: null, project: "Build a text generator with LSTM", certification: false },
      { id: 220, title: "Transfer Learning", description: "Pre-trained models, fine-tuning, feature extraction — leverage existing knowledge for new tasks with limited data.", level: "Intermediate", duration: "4 weeks", skills: ["Fine-Tuning", "Feature Extract", "Domain Adapt", "Freeze"], gradient: "from-amber-500 to-orange-600", icon: "TL", free: true, instructor: "Kiran Reddy", rating: 4.8, students: 9400, tag: "recommended", project: "Fine-tune a model for medical imaging", certification: true },
      { id: 221, title: "Deep Learning with TensorFlow", description: "Keras, tf.data, custom training loops, TF Serving — build and deploy production deep learning models.", level: "Intermediate", duration: "10 weeks", skills: ["Keras", "tf.data", "Custom Loops", "Serving"], gradient: "from-orange-500 to-red-600", icon: "TF", free: true, instructor: "Dr. Neha Gupta", rating: 4.8, students: 13800, tag: "trending", project: "Deploy an image classifier with TF Serving", certification: true },
      { id: 222, title: "Deep Learning with PyTorch", description: "Tensors, autograd, nn.Module, training loops — the research community's favorite deep learning framework.", level: "Intermediate", duration: "10 weeks", skills: ["Tensors", "Autograd", "nn.Module", "Lightning"], gradient: "from-red-500 to-rose-600", icon: "PT", free: true, instructor: "Arjun Mehta", rating: 4.9, students: 14200, tag: "trending", project: "Build a GAN to generate handwritten digits", certification: true },
    ],
  },

  /* ── 4. Natural Language Processing ── */
  {
    key: "nlp",
    title: "Natural Language Processing (NLP)",
    subtitle: "Teach machines to understand, interpret, and generate human language",
    icon: MessageSquare,
    gradient: "from-cyan-600 to-sky-700",
    courses: [
      { id: 223, title: "NLP Fundamentals", description: "Tokenization, stemming, lemmatization, POS tagging — the essential NLP pipeline from raw text to structured data.", level: "Intermediate", duration: "8 weeks", skills: ["Tokenization", "POS Tag", "Stemming", "Lemmatize"], gradient: "from-sky-500 to-blue-600", icon: "NL", free: true, instructor: "Priya Sharma", rating: 4.7, students: 10200, tag: "recommended", project: "Build a text preprocessing pipeline", certification: true },
      { id: 224, title: "Text Processing", description: "Cleaning, normalization, stopword removal, TF-IDF, word embeddings — transform messy text into ML-ready features.", level: "Intermediate", duration: "6 weeks", skills: ["TF-IDF", "Embeddings", "Cleaning", "Norm"], gradient: "from-blue-500 to-indigo-600", icon: "TP", free: false, instructor: "Siddharth K.", rating: 4.6, students: 7400, tag: null, project: "Process and vectorize a Wikipedia dump", certification: false },
      { id: 225, title: "Sentiment Analysis", description: "VADER, TextBlob, BERT-based — classify opinions from reviews, tweets, and customer feedback at scale.", level: "Intermediate", duration: "6 weeks", skills: ["VADER", "TextBlob", "BERT", "Lexicon"], gradient: "from-amber-500 to-orange-600", icon: "SA", free: true, instructor: "Ankit Agarwal", rating: 4.8, students: 11800, tag: "trending", project: "Analyze Twitter sentiment for a brand", certification: true },
      { id: 226, title: "Text Classification", description: "Spam detection, topic labeling, intent classification — categorize documents with ML and deep learning.", level: "Intermediate", duration: "6 weeks", skills: ["Spam Filter", "Topic", "Intent", "Transformers"], gradient: "from-emerald-500 to-teal-600", icon: "TC", free: false, instructor: "Priya Sharma", rating: 4.7, students: 8200, tag: null, project: "Build a news article classifier", certification: true },
      { id: 227, title: "Named Entity Recognition (NER)", description: "Extract persons, organizations, locations, dates — identify structured entities from unstructured text.", level: "Advanced", duration: "6 weeks", skills: ["spaCy", "BiLSTM-CRF", "Transformers", "Entities"], gradient: "from-violet-500 to-purple-600", icon: "NE", free: false, instructor: "Dr. Neha Gupta", rating: 4.6, students: 4800, tag: null, project: "Build a resume entity extractor", certification: false },
      { id: 228, title: "Chatbot Development", description: "Intent matching, dialogue management, context tracking — build conversational AI from rule-based to neural.", level: "Intermediate", duration: "8 weeks", skills: ["Intents", "Dialogue", "Context", "Rasa"], gradient: "from-green-500 to-lime-600", icon: "CB", free: false, instructor: "Kiran Reddy", rating: 4.8, students: 9600, tag: "trending", project: "Build a customer support chatbot", certification: true },
      { id: 229, title: "Language Models", description: "Word2Vec, ELMo, BERT, GPT architecture — understand and leverage the models that revolutionized NLP.", level: "Advanced", duration: "10 weeks", skills: ["Word2Vec", "BERT", "GPT Arch", "Attention"], gradient: "from-rose-500 to-red-600", icon: "LM", free: false, instructor: "Dr. Neha Gupta", rating: 4.9, students: 7200, tag: "recommended", project: "Fine-tune BERT for question answering", certification: true },
    ],
  },

  /* ── 5. Generative AI ── */
  {
    key: "genai",
    title: "Generative AI",
    subtitle: "Build with the most transformative technology of the decade — LLMs, agents, and AI-powered applications",
    icon: Sparkles,
    gradient: "from-rose-600 to-pink-700",
    courses: [
      { id: 230, title: "Introduction to Generative AI", description: "GANs, VAEs, diffusion models, transformer architecture — understand how AI creates text, images, and code.", level: "Beginner", duration: "6 weeks", skills: ["GANs", "VAEs", "Diffusion", "Transformers"], gradient: "from-rose-500 to-pink-600", icon: "GA", free: true, instructor: "Dr. Neha Gupta", rating: 4.8, students: 18400, tag: "trending", project: "Generate art with a diffusion model", certification: true },
      { id: 231, title: "Large Language Models (LLMs)", description: "Architecture, training, fine-tuning, alignment, safety — understand and work with GPT, LLaMA, and Gemini-class models.", level: "Advanced", duration: "10 weeks", skills: ["Architecture", "Fine-Tune", "Alignment", "RLHF"], gradient: "from-purple-500 to-fuchsia-600", icon: "LL", free: false, instructor: "Arjun Mehta", rating: 4.9, students: 12800, tag: "trending", project: "Fine-tune an open-source LLM", certification: true },
      { id: 232, title: "Prompt Engineering", description: "Chain-of-thought, few-shot, ReAct, system prompts — craft effective prompts that unlock LLM capabilities.", level: "Beginner", duration: "4 weeks", skills: ["CoT", "Few-Shot", "ReAct", "System Prompts"], gradient: "from-amber-500 to-yellow-600", icon: "PE", free: true, instructor: "Rahul Dev", rating: 4.9, students: 22500, tag: "trending", project: "Build a prompt library for developers", certification: true },
      { id: 233, title: "Retrieval-Augmented Generation (RAG)", description: "Vector databases, embeddings, chunking, retrieval — ground LLM responses in your own data for accuracy.", level: "Intermediate", duration: "6 weeks", skills: ["Vector DB", "Embeddings", "Chunking", "Retrieval"], gradient: "from-teal-500 to-cyan-600", icon: "RG", free: false, instructor: "Kiran Reddy", rating: 4.8, students: 9400, tag: "recommended", project: "Build a RAG chatbot over PDF documents", certification: true },
      { id: 234, title: "AI Agents", description: "Tool use, planning, memory, multi-agent systems — build autonomous AI agents that reason and act.", level: "Advanced", duration: "8 weeks", skills: ["Tool Use", "Planning", "Memory", "Multi-Agent"], gradient: "from-indigo-500 to-violet-600", icon: "Ag", free: false, instructor: "Dr. Neha Gupta", rating: 4.9, students: 7600, tag: "trending", project: "Build an AI research agent", certification: true },
      { id: 235, title: "LangChain", description: "Chains, agents, tools, memory, callbacks — the orchestration framework for building LLM-powered applications.", level: "Intermediate", duration: "6 weeks", skills: ["Chains", "Agents", "Tools", "Memory"], gradient: "from-green-500 to-emerald-600", icon: "LC", free: true, instructor: "Ankit Agarwal", rating: 4.7, students: 10200, tag: "recommended", project: "Build a document Q&A app with LangChain", certification: true },
      { id: 236, title: "OpenAI API Integration", description: "Chat Completions, Assistants API, function calling, embeddings — integrate GPT models into production apps.", level: "Intermediate", duration: "4 weeks", skills: ["Completions", "Functions", "Embeddings", "Assistants"], gradient: "from-emerald-500 to-teal-600", icon: "OA", free: true, instructor: "Rahul Dev", rating: 4.8, students: 14800, tag: "trending", project: "Build an AI-powered code reviewer", certification: true },
      { id: 237, title: "Generative AI Applications", description: "AI writing, code generation, image creation, voice cloning — build real products powered by generative AI.", level: "Intermediate", duration: "8 weeks", skills: ["Writing", "Code Gen", "Images", "Voice"], gradient: "from-orange-500 to-rose-600", icon: "GP", free: false, instructor: "Arjun Mehta", rating: 4.7, students: 8800, tag: "new", project: "Build an AI content generation platform", certification: true },
    ],
  },

  /* ── 6. Computer Vision ── */
  {
    key: "computer-vision",
    title: "Computer Vision",
    subtitle: "Teach machines to see — image processing, object detection, face recognition, and real-time applications",
    icon: Eye,
    gradient: "from-emerald-600 to-green-700",
    courses: [
      { id: 238, title: "Image Processing", description: "Filters, edge detection, thresholding, morphology — manipulate and enhance images with OpenCV and scikit-image.", level: "Beginner", duration: "6 weeks", skills: ["Filters", "Edge Detect", "Threshold", "Morphology"], gradient: "from-emerald-500 to-teal-600", icon: "IP", free: true, instructor: "Kiran Reddy", rating: 4.7, students: 8800, tag: null, project: "Build an image enhancement pipeline", certification: true },
      { id: 239, title: "Object Detection", description: "Bounding boxes, anchor boxes, mAP, NMS — detect and localize multiple objects in images and video.", level: "Intermediate", duration: "8 weeks", skills: ["Bounding Box", "mAP", "NMS", "Anchors"], gradient: "from-blue-500 to-indigo-600", icon: "OD", free: false, instructor: "Arjun Mehta", rating: 4.8, students: 7400, tag: "recommended", project: "Detect vehicles in traffic camera footage", certification: true },
      { id: 240, title: "Face Recognition", description: "Face detection, landmark extraction, embeddings, verification — identify and authenticate people with AI.", level: "Advanced", duration: "6 weeks", skills: ["Detection", "Landmarks", "Embeddings", "Verification"], gradient: "from-violet-500 to-purple-600", icon: "FR", free: false, instructor: "Dr. Neha Gupta", rating: 4.7, students: 5200, tag: null, project: "Build an attendance system with face recognition", certification: false },
      { id: 241, title: "Image Classification", description: "CNNs, data augmentation, transfer learning, ensemble methods — categorize images with state-of-the-art accuracy.", level: "Intermediate", duration: "8 weeks", skills: ["CNNs", "Augmentation", "Transfer", "Ensemble"], gradient: "from-orange-500 to-amber-600", icon: "IC", free: true, instructor: "Kiran Reddy", rating: 4.8, students: 9600, tag: null, project: "Classify plant diseases from leaf images", certification: true },
      { id: 242, title: "OpenCV", description: "Reading, writing, transformations, contours, histograms — the essential library for every computer vision project.", level: "Beginner", duration: "6 weeks", skills: ["Read/Write", "Transforms", "Contours", "Histograms"], gradient: "from-green-500 to-lime-600", icon: "CV", free: true, instructor: "Ankit Agarwal", rating: 4.6, students: 11200, tag: null, project: "Build a document scanner with OpenCV", certification: false },
      { id: 243, title: "YOLO Models", description: "YOLOv5, YOLOv8, training, inference, deployment — real-time object detection for production applications.", level: "Intermediate", duration: "6 weeks", skills: ["YOLOv8", "Training", "Inference", "Deploy"], gradient: "from-red-500 to-rose-600", icon: "YO", free: false, instructor: "Arjun Mehta", rating: 4.9, students: 6800, tag: "trending", project: "Build a real-time pedestrian detector", certification: true },
      { id: 244, title: "Real-Time Vision Applications", description: "Video streams, tracking, camera calibration, edge deployment — ship vision systems that run at 30+ FPS.", level: "Advanced", duration: "8 weeks", skills: ["Video", "Tracking", "Calibration", "Edge"], gradient: "from-amber-500 to-red-600", icon: "RV", free: false, instructor: "Kiran Reddy", rating: 4.7, students: 4200, tag: "new", project: "Build a real-time crowd counting system", certification: true },
    ],
  },

  /* ── 7. MLOps & Deployment ── */
  {
    key: "mlops",
    title: "MLOps & Deployment",
    subtitle: "Ship ML models to production — containers, pipelines, monitoring, and scaling",
    icon: Workflow,
    gradient: "from-slate-600 to-gray-700",
    courses: [
      { id: 245, title: "MLOps Fundamentals", description: "ML lifecycle, experiment tracking, model registry, versioning — operationalize your ML workflow from notebook to production.", level: "Intermediate", duration: "6 weeks", skills: ["Lifecycle", "MLflow", "Registry", "Versioning"], gradient: "from-gray-500 to-slate-600", icon: "MO", free: false, instructor: "Siddharth K.", rating: 4.6, students: 5800, tag: "recommended", project: "Set up MLflow tracking for a model pipeline", certification: true },
      { id: 246, title: "Model Deployment", description: "REST APIs, batch inference, edge deployment, A/B testing — serve your ML model to real users at scale.", level: "Advanced", duration: "6 weeks", skills: ["REST APIs", "Batch", "Edge", "A/B Test"], gradient: "from-teal-500 to-cyan-600", icon: "MD", free: false, instructor: "Kiran Reddy", rating: 4.7, students: 6200, tag: null, project: "Deploy a sentiment analysis API on AWS", certification: true },
      { id: 247, title: "ML Pipelines", description: "Kubeflow, Airflow, feature stores, data validation — build automated, reproducible ML pipelines.", level: "Advanced", duration: "8 weeks", skills: ["Kubeflow", "Airflow", "Feature Store", "Validation"], gradient: "from-blue-500 to-indigo-600", icon: "MP", free: false, instructor: "Arjun Mehta", rating: 4.6, students: 4200, tag: null, project: "Build an end-to-end ML pipeline with Airflow", certification: false },
      { id: 248, title: "Docker for ML", description: "Containerize models, multi-stage builds, GPU containers, registries — package and ship ML environments anywhere.", level: "Intermediate", duration: "4 weeks", skills: ["Containerize", "GPU", "Registry", "Compose"], gradient: "from-sky-500 to-blue-600", icon: "Dk", free: true, instructor: "Ankit Agarwal", rating: 4.7, students: 7800, tag: null, project: "Containerize and deploy a PyTorch model", certification: true },
      { id: 249, title: "Kubernetes for AI", description: "Pods, services, GPU scheduling, Helm charts — orchestrate ML workloads on Kubernetes clusters.", level: "Advanced", duration: "8 weeks", skills: ["Pods", "GPU Sched", "Helm", "Scaling"], gradient: "from-indigo-500 to-violet-600", icon: "K8", free: false, instructor: "Siddharth K.", rating: 4.5, students: 3400, tag: null, project: "Deploy a model serving cluster on K8s", certification: false },
      { id: 250, title: "Model Monitoring", description: "Drift detection, data quality, performance metrics, alerting — keep your production models healthy and accurate.", level: "Intermediate", duration: "4 weeks", skills: ["Drift", "Data Quality", "Metrics", "Alerting"], gradient: "from-amber-500 to-orange-600", icon: "MM", free: false, instructor: "Kiran Reddy", rating: 4.6, students: 3800, tag: "new", project: "Monitor a deployed model for concept drift", certification: true },
      { id: 251, title: "ML in Production", description: "Technical debt, testing, CI/CD for ML, incident response — the real-world practices that separate toy models from production systems.", level: "Advanced", duration: "8 weeks", skills: ["Tech Debt", "Testing", "CI/CD", "Incidents"], gradient: "from-rose-500 to-red-600", icon: "PR", free: false, instructor: "Arjun Mehta", rating: 4.8, students: 5600, tag: "recommended", project: "Set up CI/CD for an ML project", certification: true },
    ],
  },

  /* ── 8. AI Development Tools ── */
  {
    key: "ai-tools",
    title: "AI Development Tools",
    subtitle: "Master the libraries and frameworks professional AI engineers use every day",
    icon: Wrench,
    gradient: "from-amber-600 to-orange-700",
    courses: [
      { id: 252, title: "Python for AI", description: "NumPy, Pandas, Matplotlib, list comprehensions, decorators — the Python fluency every AI practitioner needs.", level: "Beginner", duration: "8 weeks", skills: ["NumPy", "Pandas", "Matplotlib", "Decorators"], gradient: "from-green-500 to-emerald-600", icon: "Py", free: true, instructor: "Ankit Agarwal", rating: 4.9, students: 21200, tag: "trending", project: "Build a data analysis dashboard", certification: true },
      { id: 253, title: "NumPy", description: "Arrays, broadcasting, linear algebra, random — the foundational array library that powers every ML computation.", level: "Beginner", duration: "4 weeks", skills: ["Arrays", "Broadcasting", "Linalg", "Random"], gradient: "from-blue-500 to-sky-600", icon: "NP", free: true, instructor: "Priya Sharma", rating: 4.7, students: 14500, tag: null, project: "Implement matrix operations for ML from scratch", certification: false },
      { id: 254, title: "Pandas", description: "DataFrames, groupby, merge, time series, pivoting — wrangle and analyze data like a professional data scientist.", level: "Beginner", duration: "4 weeks", skills: ["DataFrames", "GroupBy", "Merge", "Pivot"], gradient: "from-indigo-500 to-blue-600", icon: "Pd", free: true, instructor: "Siddharth K.", rating: 4.7, students: 13200, tag: null, project: "Clean and analyze a real-world dataset", certification: false },
      { id: 255, title: "Scikit-Learn", description: "Pipelines, transformers, ensemble methods, model selection — the go-to library for classical ML in Python.", level: "Intermediate", duration: "6 weeks", skills: ["Pipelines", "Ensemble", "Selection", "Transform"], gradient: "from-orange-500 to-amber-600", icon: "SK", free: true, instructor: "Arjun Mehta", rating: 4.8, students: 11800, tag: "recommended", project: "Build an end-to-end ML pipeline with sklearn", certification: true },
      { id: 256, title: "TensorFlow", description: "Keras API, tf.data, TensorBoard, distribution strategies — Google's end-to-end ML platform.", level: "Intermediate", duration: "8 weeks", skills: ["Keras", "tf.data", "TensorBoard", "TPU"], gradient: "from-orange-500 to-red-600", icon: "TF", free: true, instructor: "Dr. Neha Gupta", rating: 4.7, students: 10600, tag: null, project: "Train and deploy an image model with TF", certification: true },
      { id: 257, title: "PyTorch", description: "Dynamic graphs, autograd, DataLoader, TorchScript — the flexible framework preferred by AI researchers worldwide.", level: "Intermediate", duration: "8 weeks", skills: ["Autograd", "DataLoader", "TorchScript", "GPU"], gradient: "from-red-500 to-rose-600", icon: "PT", free: true, instructor: "Arjun Mehta", rating: 4.9, students: 12400, tag: "trending", project: "Implement and train a ResNet from scratch", certification: true },
      { id: 258, title: "Jupyter Notebook", description: "Kernels, magic commands, widgets, visualization, sharing — the interactive environment for AI experimentation.", level: "Beginner", duration: "2 weeks", skills: ["Kernels", "Magic", "Widgets", "Viz"], gradient: "from-amber-500 to-yellow-600", icon: "JN", free: true, instructor: "Priya Sharma", rating: 4.5, students: 16200, tag: null, project: "Create an interactive ML analysis notebook", certification: false },
      { id: 259, title: "Hugging Face", description: "Transformers, datasets, tokenizers, model hub — the open-source platform for sharing and using state-of-the-art models.", level: "Intermediate", duration: "6 weeks", skills: ["Transformers", "Datasets", "Tokenizers", "Hub"], gradient: "from-yellow-500 to-amber-600", icon: "HF", free: true, instructor: "Ankit Agarwal", rating: 4.8, students: 9800, tag: "trending", project: "Fine-tune and deploy a model from Hugging Face", certification: true },
    ],
  },

  /* ── 9. Industry Projects ── */
  {
    key: "projects",
    title: "Industry Projects",
    subtitle: "Build portfolio-ready AI projects that prove your skills to recruiters and hiring managers",
    icon: FolderGit2,
    gradient: "from-orange-600 to-red-700",
    courses: [
      { id: 260, title: "AI Chatbot", description: "Design and build an intelligent chatbot with NLP, intent recognition, context management, and API integration.", level: "Intermediate", duration: "8 weeks", skills: ["NLP", "Intents", "Context", "APIs"], gradient: "from-green-500 to-emerald-600", icon: "Ch", free: false, instructor: "Kiran Reddy", rating: 4.8, students: 8200, tag: "recommended", project: "Build a customer service chatbot", certification: true },
      { id: 261, title: "Resume Screening System", description: "NLP-based resume parser, skill extraction, job matching — automate the first round of recruitment with AI.", level: "Intermediate", duration: "8 weeks", skills: ["NER", "Parsing", "Matching", "Ranking"], gradient: "from-blue-500 to-indigo-600", icon: "RS", free: false, instructor: "Priya Sharma", rating: 4.7, students: 6400, tag: null, project: "Build an automated resume ranking system", certification: true },
      { id: 262, title: "Recommendation System", description: "Collaborative filtering, content-based, hybrid approaches — recommend products, movies, or courses with AI.", level: "Intermediate", duration: "10 weeks", skills: ["Collab Filter", "Content-Based", "Hybrid", "Eval"], gradient: "from-purple-500 to-violet-600", icon: "Re", free: false, instructor: "Arjun Mehta", rating: 4.8, students: 7600, tag: "recommended", project: "Build a movie recommendation engine", certification: true },
      { id: 263, title: "Stock Price Prediction", description: "Time-series analysis, LSTM, feature engineering, sentiment — predict market movements with ML models.", level: "Advanced", duration: "10 weeks", skills: ["LSTM", "Time Series", "Sentiment", "Features"], gradient: "from-emerald-500 to-teal-600", icon: "SP", free: false, instructor: "Dr. Neha Gupta", rating: 4.6, students: 5800, tag: null, project: "Build a stock trend predictor with news sentiment", certification: true },
      { id: 264, title: "Image Classification System", description: "Data collection, augmentation, CNN training, deployment — end-to-end image classification for production.", level: "Intermediate", duration: "8 weeks", skills: ["CNN", "Augmentation", "Transfer", "Deploy"], gradient: "from-rose-500 to-pink-600", icon: "IC", free: false, instructor: "Kiran Reddy", rating: 4.7, students: 6200, tag: null, project: "Classify X-ray images for disease detection", certification: true },
      { id: 265, title: "Face Detection Application", description: "Real-time face detection, landmark extraction, age/gender estimation — build a complete face analysis app.", level: "Intermediate", duration: "6 weeks", skills: ["Detection", "Landmarks", "Estimation", "Real-time"], gradient: "from-amber-500 to-orange-600", icon: "FD", free: true, instructor: "Ankit Agarwal", rating: 4.6, students: 5400, tag: null, project: "Build a smart photo organizer with face detection", certification: false },
      { id: 266, title: "Sentiment Analysis Tool", description: "Real-time sentiment dashboard, API, multi-source analysis — analyze brand perception across social media.", level: "Intermediate", duration: "6 weeks", skills: ["Real-time", "Dashboard", "Multi-Source", "API"], gradient: "from-cyan-500 to-blue-600", icon: "ST", free: false, instructor: "Priya Sharma", rating: 4.7, students: 4800, tag: null, project: "Build a brand sentiment monitoring dashboard", certification: true },
      { id: 267, title: "AI-Powered Learning Assistant", description: "Question answering, concept explanation, quiz generation, progress tracking — build an AI tutor that helps students learn.", level: "Advanced", duration: "12 weeks", skills: ["QA", "RAG", "Generation", "Tracking"], gradient: "from-violet-500 to-purple-600", icon: "LA", free: false, instructor: "Dr. Neha Gupta", rating: 4.9, students: 6800, tag: "trending", project: "Build an AI tutor for programming students", certification: true },
    ],
  },

  /* ── 10. Career Preparation ── */
  {
    key: "career",
    title: "Career Preparation",
    subtitle: "Land your dream AI role — interview prep, research skills, portfolio, and internship readiness",
    icon: Briefcase,
    gradient: "from-lime-600 to-green-700",
    courses: [
      { id: 268, title: "AI Interview Preparation", description: "ML system design, coding rounds, case studies, behavioral — complete prep for AI/ML engineer interviews at top companies.", level: "Intermediate", duration: "8 weeks", skills: ["System Design", "Coding", "Cases", "Behavioral"], gradient: "from-lime-500 to-green-600", icon: "IP", free: false, instructor: "Arjun Mehta", rating: 4.8, students: 7400, tag: "trending", project: "Complete 50 mock interview problems", certification: true },
      { id: 269, title: "Machine Learning Case Studies", description: "Netflix, Tesla, Spotify, Airbnb — analyze how top companies apply ML and design similar systems.", level: "Intermediate", duration: "6 weeks", skills: ["Case Study", "System Design", "Trade-offs", "Scale"], gradient: "from-green-500 to-emerald-600", icon: "CS", free: false, instructor: "Dr. Neha Gupta", rating: 4.7, students: 5800, tag: "recommended", project: "Design an ML system for a ride-sharing app", certification: true },
      { id: 270, title: "Research Paper Reading", description: "ArXiv, paper structure, reproducibility, literature reviews — read and implement ML research like a graduate student.", level: "Advanced", duration: "4 weeks", skills: ["ArXiv", "Reproduce", "Lit Review", "Critique"], gradient: "from-teal-500 to-cyan-600", icon: "RP", free: true, instructor: "Dr. Neha Gupta", rating: 4.6, students: 4200, tag: null, project: "Reproduce results from a top ML paper", certification: false },
      { id: 271, title: "Kaggle Competitions", description: "EDA, feature engineering, ensembling, stacking — compete and win on the world's largest ML competition platform.", level: "Intermediate", duration: "8 weeks", skills: ["EDA", "Ensemble", "Stacking", "Notebooks"], gradient: "from-sky-500 to-blue-600", icon: "KG", free: true, instructor: "Ankit Agarwal", rating: 4.8, students: 8200, tag: "recommended", project: "Achieve a top 10% Kaggle competition result", certification: true },
      { id: 272, title: "AI Portfolio Building", description: "GitHub, blog writing, project showcases, personal brand — create a portfolio that gets you noticed by recruiters.", level: "Beginner", duration: "4 weeks", skills: ["GitHub", "Blog", "Showcase", "Brand"], gradient: "from-violet-500 to-purple-600", icon: "PB", free: true, instructor: "Priya Sharma", rating: 4.7, students: 9600, tag: null, project: "Build a professional AI portfolio website", certification: true },
      { id: 273, title: "Internship Preparation", description: "Resume, GitHub profile, cold emails, take-home challenges, interview rounds — everything you need to land an AI internship.", level: "Beginner", duration: "4 weeks", skills: ["Resume", "Networking", "Take-Home", "Interviews"], gradient: "from-amber-500 to-yellow-600", icon: "In", free: true, instructor: "Arjun Mehta", rating: 4.9, students: 12800, tag: "trending", project: "Prepare a complete internship application package", certification: true },
    ],
  },
];

/* ────────────────────────────────────────────
   Level & tag styles
   ──────────────────────────────────────────── */

const levelStyle: Record<Level, string> = {
  Beginner: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30",
  Intermediate: "bg-amber-500/15 text-amber-400 border border-amber-500/30",
  Advanced: "bg-rose-500/15 text-rose-400 border border-rose-500/30",
};
const levelDot: Record<Level, string> = {
  Beginner: "bg-emerald-400",
  Intermediate: "bg-amber-400",
  Advanced: "bg-rose-400",
};

/* ────────────────────────────────────────────
   Theme classes
   ──────────────────────────────────────────── */

const dm = {
  page: "bg-white",
  heroText: "text-white",
  heroSub: "text-gray-400",
  statLabel: "text-gray-500",
  statVal: "text-white",
  filterBar: "glass border-brand-border",
  input: "bg-white/5 border-brand-border text-white placeholder-gray-600 focus:border-brand-primary",
  pillOn: "bg-brand-primary text-white shadow-glow-purple",
  pillOff: "glass border-brand-border text-gray-400 hover:text-white",
  freeOn: "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40",
  freeOff: "glass border-brand-border text-gray-400 hover:text-white",
  resText: "text-gray-500",
  resVal: "text-white",
  catTitle: "text-white group-hover:text-brand-primary",
  catSub: "text-gray-500",
  catCount: "text-gray-500 bg-white/5",
  chev: "glass border-brand-border group-hover:border-brand-primary/40",
  card: "glass border-brand-border hover:border-brand-primary/40",
  cardTitle: "text-white group-hover:text-brand-primary",
  cardDesc: "text-gray-500",
  cardDur: "text-gray-400",
  cardSkill: "text-gray-400 bg-white/[0.04] border-white/[0.06]",
  instructor: "text-gray-500",
  starText: "text-yellow-400",
  project: "text-brand-secondary",
  roadBox: "bg-white/5 border-brand-border",
  roadActive: "bg-brand-primary/20 border-brand-primary",
  roadTitle: "text-white",
  roadDesc: "text-gray-500",
  roadNum: "text-brand-primary",
  pathBox: "bg-white/[0.03] border-brand-border",
  pathTitle: "text-white",
  pathFocus: "text-brand-secondary",
  pathCourse: "text-gray-400",
  certBadge: "text-amber-400",
  emptyTitle: "text-white",
  emptyDesc: "text-gray-500",
};

const lm = {
  page: "bg-[#F5F7FA]",
  heroText: "text-gray-900",
  heroSub: "text-gray-600",
  statLabel: "text-gray-500",
  statVal: "text-gray-900",
  filterBar: "bg-white/80 backdrop-blur-xl border-gray-200",
  input: "bg-gray-100 border-gray-300 text-gray-800 placeholder-gray-400 focus:border-brand-primary",
  pillOn: "bg-brand-primary text-white shadow-glow-purple",
  pillOff: "bg-white border border-gray-200 text-gray-600 hover:text-gray-900",
  freeOn: "bg-emerald-100 text-emerald-700 border border-emerald-300",
  freeOff: "bg-white border border-gray-200 text-gray-500 hover:text-gray-700",
  resText: "text-gray-500",
  resVal: "text-gray-900",
  catTitle: "text-gray-900 group-hover:text-brand-primary",
  catSub: "text-gray-500",
  catCount: "text-gray-400 bg-gray-100",
  chev: "bg-white border-gray-200 group-hover:border-brand-primary/40",
  card: "bg-white border-gray-200 hover:border-brand-primary/40",
  cardTitle: "text-gray-900 group-hover:text-brand-primary",
  cardDesc: "text-gray-500",
  cardDur: "text-gray-500",
  cardSkill: "text-gray-500 bg-gray-100 border-gray-200",
  instructor: "text-gray-500",
  starText: "text-amber-500",
  project: "text-brand-primary",
  roadBox: "bg-gray-50 border-gray-200",
  roadActive: "bg-brand-primary/10 border-brand-primary",
  roadTitle: "text-gray-900",
  roadDesc: "text-gray-500",
  roadNum: "text-brand-primary",
  pathBox: "bg-gray-50 border-gray-200",
  pathTitle: "text-gray-900",
  pathFocus: "text-brand-primary",
  pathCourse: "text-gray-600",
  certBadge: "text-amber-600",
  emptyTitle: "text-gray-900",
  emptyDesc: "text-gray-500",
};

/* ────────────────────────────────────────────
   Category section
   ──────────────────────────────────────────── */

function CategorySection({ category, index, theme }: { category: Category; index: number; theme: "dark" | "light" }) {
  const [expanded, setExpanded] = useState(index < 2);
  const t = theme === "dark" ? dm : lm;

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: 0.05 }}
      className="mb-16"
    >
      <button onClick={() => setExpanded(!expanded)} className="w-full flex items-center justify-between group">
        <div className="flex items-center gap-4">
          <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${category.gradient} flex items-center justify-center shadow-lg`}>
            <category.icon className="w-6 h-6 text-white" />
          </div>
          <div className="text-left">
            <h2 className={`font-display font-bold text-2xl ${t.catTitle} transition-colors`}>{category.title}</h2>
            <p className={`text-sm ${t.catSub} mt-0.5`}>{category.subtitle}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className={`text-xs font-medium ${t.catCount} px-3 py-1 rounded-full`}>{category.courses.length} courses</span>
          <div className={`w-9 h-9 rounded-xl ${t.chev} flex items-center justify-center transition-colors`}>
            {expanded ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
          </div>
        </div>
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: "easeInOut" }} className="overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-8">
              {category.courses.map((course, ci) => (
                <motion.div key={course.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: ci * 0.06 }} className={`group rounded-2xl ${t.card} overflow-hidden transition-all duration-300 hover:shadow-card hover:-translate-y-1 flex flex-col`}>
                  {/* Thumbnail */}
                  <div className={`relative h-36 bg-gradient-to-br ${course.gradient} flex items-center justify-center overflow-hidden`}>
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute top-2 right-4 w-20 h-20 border-2 border-white/40 rounded-full" />
                      <div className="absolute bottom-2 left-3 w-14 h-14 border-2 border-white/30 rounded-lg rotate-12" />
                      <div className="absolute top-8 left-8 w-6 h-6 bg-white/20 rounded-full" />
                    </div>
                    <div className="relative w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center border border-white/20">
                      <span className="font-display font-bold text-2xl text-white">{course.icon}</span>
                    </div>
                    {/* Tag */}
                    {course.tag === "trending" && (
                      <div className="absolute top-3 left-3">
                        <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full flex items-center gap-1 bg-rose-500/90 text-white"><TrendingUp className="w-2.5 h-2.5" />Trending</span>
                      </div>
                    )}
                    {course.tag === "recommended" && (
                      <div className="absolute top-3 left-3">
                        <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full flex items-center gap-1 bg-brand-primary/90 text-white"><Award className="w-2.5 h-2.5" />Recommended</span>
                      </div>
                    )}
                    {course.tag === "new" && (
                      <div className="absolute top-3 left-3">
                        <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full flex items-center gap-1 bg-emerald-500/90 text-white"><Sparkles className="w-2.5 h-2.5" />New</span>
                      </div>
                    )}
                    {/* Free/Pro */}
                    <div className="absolute top-3 right-3">
                      {course.free ? <span className="text-xs font-semibold bg-emerald-500/90 backdrop-blur-sm text-white px-2.5 py-1 rounded-full">Free</span> : <span className="text-xs font-semibold bg-brand-primary/80 backdrop-blur-sm text-white px-2.5 py-1 rounded-full">Pro</span>}
                    </div>
                    {/* Level */}
                    <div className="absolute bottom-3 left-3">
                      <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${levelStyle[course.level]}`}>
                        <span className={`inline-block w-1.5 h-1.5 rounded-full ${levelDot[course.level]} mr-1`} />{course.level}
                      </span>
                    </div>
                    {/* Cert badge */}
                    {course.certification && (
                      <div className="absolute bottom-3 right-3">
                        <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-amber-500/90 text-white flex items-center gap-1"><ShieldCheck className="w-2.5 h-2.5" />Cert</span>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className={`font-semibold ${t.cardTitle} text-[15px] mb-2 transition-colors leading-snug`}>{course.title}</h3>
                    <p className={`${t.cardDesc} text-xs leading-relaxed mb-3 line-clamp-3`}>{course.description}</p>

                    {/* Rating + Instructor */}
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                        <span className={`text-xs font-semibold ${t.starText}`}>{course.rating}</span>
                        <span className={`text-xs ${t.instructor}`}>({(course.students / 1000).toFixed(1)}k)</span>
                      </div>
                      <span className={`text-xs ${t.instructor}`}>by {course.instructor}</span>
                    </div>

                    {/* Duration */}
                    <div className={`flex items-center gap-1.5 text-xs ${t.cardDur} mb-2`}>
                      <Clock className="w-3.5 h-3.5" /><span>{course.duration}</span>
                    </div>

                    {/* Skills */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {course.skills.slice(0, 4).map((skill) => (
                        <span key={skill} className={`text-[11px] font-medium ${t.cardSkill} px-2 py-0.5 rounded-md`}>{skill}</span>
                      ))}
                    </div>

                    {/* Project */}
                    <div className={`flex items-start gap-1.5 text-xs ${t.project} mb-4`}>
                      <Lightbulb className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span className="line-clamp-2">{course.project}</span>
                    </div>

                    {/* Enroll */}
                    <Link href={`/courses/${course.id}`} className="block text-center py-2.5 bg-gradient-to-r from-brand-primary to-brand-secondary text-white text-sm font-semibold rounded-xl hover:opacity-90 transition-all mt-auto">
                      Enroll Now
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}

/* ────────────────────────────────────────────
   Main page
   ──────────────────────────────────────────── */

export default function AIMLCoursesPage() {
  const [search, setSearch] = useState("");
  const [activeLevel, setActiveLevel] = useState<Level | "All">("All");
  const [showFreeOnly, setShowFreeOnly] = useState(false);
  const [activeCat, setActiveCat] = useState<string>("All");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [showRoadmap, setShowRoadmap] = useState(false);
  const [showInternPath, setShowInternPath] = useState(false);

  const t = theme === "dark" ? dm : lm;
  const totalCourses = categories.reduce((s, c) => s + c.courses.length, 0);
  const freeCount = categories.reduce((s, c) => s + c.courses.filter((co) => co.free).length, 0);
  const trendingCount = categories.reduce((s, c) => s + c.courses.filter((co) => co.tag === "trending").length, 0);

  const filtered = (activeCat === "All" ? categories : categories.filter((c) => c.key === activeCat))
    .map((cat) => ({
      ...cat,
      courses: cat.courses.filter((c) => {
        const ms = !search || c.title.toLowerCase().includes(search.toLowerCase()) || c.description.toLowerCase().includes(search.toLowerCase()) || c.skills.some((s) => s.toLowerCase().includes(search.toLowerCase()));
        const ml = activeLevel === "All" || c.level === activeLevel;
        const mf = !showFreeOnly || c.free;
        return ms && ml && mf;
      }),
    }))
    .filter((cat) => cat.courses.length > 0);

  const filteredCount = filtered.reduce((s, c) => s + c.courses.length, 0);

  const levels: (Level | "All")[] = ["All", "Beginner", "Intermediate", "Advanced"];
  const catKeys = ["All", ...categories.map((c) => c.key)];
  const catLabels: Record<string, string> = {
    All: "All", fundamentals: "Fundamentals", "machine-learning": "ML", "deep-learning": "Deep Learn",
    nlp: "NLP", genai: "Gen AI", "computer-vision": "Vision", mlops: "MLOps",
    "ai-tools": "Tools", projects: "Projects", career: "Career",
  };

  return (
    <div className={`min-h-screen ${t.page} pt-20 pb-16 ${theme === "dark" ? "grid-bg" : ""}`}>
      <div className="max-w-7xl mx-auto px-4">
        {/* Theme toggle */}
        <div className="fixed top-20 right-4 z-40">
          <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className={`w-10 h-10 rounded-xl ${t.chev} flex items-center justify-center transition-all hover:scale-110`}>
            {theme === "dark" ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-brand-primary" />}
          </button>
        </div>

        {/* Hero */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center py-12 relative">
          {theme === "dark" && <div className="absolute inset-0 bg-glow-purple opacity-30 pointer-events-none" />}
          <div className="relative">
            <div className="inline-flex items-center gap-2 bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5">
              <Brain className="w-3.5 h-3.5" />AI & Machine Learning
            </div>
            <h1 className={`font-display font-bold text-5xl md:text-6xl ${t.heroText} mb-4`}>
              Master <span className="gradient-text">AI & Machine Learning</span>
            </h1>
            <p className={`${t.heroSub} text-lg max-w-3xl mx-auto leading-relaxed mb-3`}>
              From math foundations to deploying production AI — {totalCourses} courses covering ML, deep learning, NLP, generative AI, computer vision, and career preparation.
            </p>
            <div className={`flex items-center justify-center gap-6 text-sm ${t.statLabel} mt-6 flex-wrap`}>
              <div className="flex items-center gap-1.5"><BookOpen className="w-4 h-4 text-brand-primary" /><span><span className={`font-semibold ${t.statVal}`}>{totalCourses}</span> Courses</span></div>
              <div className="flex items-center gap-1.5"><Layers className="w-4 h-4 text-brand-secondary" /><span><span className={`font-semibold ${t.statVal}`}>10</span> Categories</span></div>
              <div className="flex items-center gap-1.5"><Zap className="w-4 h-4 text-emerald-400" /><span><span className={`font-semibold ${t.statVal}`}>{freeCount}</span> Free</span></div>
              <div className="flex items-center gap-1.5"><TrendingUp className="w-4 h-4 text-rose-400" /><span><span className={`font-semibold ${t.statVal}`}>{trendingCount}</span> Trending</span></div>
            </div>
          </div>
        </motion.div>

        {/* AI Learning Roadmap */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-8">
          <button onClick={() => setShowRoadmap(!showRoadmap)} className="w-full flex items-center justify-between group">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center"><GraduationCap className="w-5 h-5 text-white" /></div>
              <div className="text-left">
                <h2 className={`font-display font-bold text-lg ${t.catTitle} transition-colors`}>AI Learning Roadmap</h2>
                <p className={`text-xs ${t.catSub}`}>Your structured path from beginner to AI engineer</p>
              </div>
            </div>
            <div className={`w-9 h-9 rounded-xl ${t.chev} flex items-center justify-center transition-colors`}>
              {showRoadmap ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
            </div>
          </button>
          <AnimatePresence>
            {showRoadmap && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mt-6">
                  {roadmapSteps.map((step) => (
                    <button key={step.step} onClick={() => setActiveCat(step.key)} className={`rounded-xl p-4 text-center transition-all hover:-translate-y-1 ${t.roadBox} ${activeCat === step.key ? t.roadActive : ""} border`}>
                      <div className={`text-2xl font-display font-bold ${t.roadNum} mb-1`}>{step.step}</div>
                      <div className={`text-sm font-semibold ${t.roadTitle} mb-0.5`}>{step.title}</div>
                      <div className={`text-[11px] ${t.roadDesc}`}>{step.desc}</div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Internship Learning Path */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="mb-10">
          <button onClick={() => setShowInternPath(!showInternPath)} className="w-full flex items-center justify-between group">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center"><Target className="w-5 h-5 text-white" /></div>
              <div className="text-left">
                <h2 className={`font-display font-bold text-lg ${t.catTitle} transition-colors`}>Internship-Oriented Learning Path</h2>
                <p className={`text-xs ${t.catSub}`}>8-month accelerated path to land an AI internship</p>
              </div>
            </div>
            <div className={`w-9 h-9 rounded-xl ${t.chev} flex items-center justify-center transition-colors`}>
              {showInternPath ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
            </div>
          </button>
          <AnimatePresence>
            {showInternPath && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
                  {internshipPath.map((phase) => (
                    <div key={phase.month} className={`rounded-xl p-4 border ${t.pathBox}`}>
                      <div className={`text-xs font-bold ${t.pathFocus} mb-1`}>{phase.month}</div>
                      <div className={`text-sm font-semibold ${t.pathTitle} mb-2`}>{phase.focus}</div>
                      {phase.courses.map((c) => (
                        <div key={c} className={`flex items-center gap-1.5 text-xs ${t.pathCourse} py-0.5`}>
                          <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />{c}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Filters */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className={`rounded-2xl ${t.filterBar} p-5 mb-10 sticky top-16 z-30`}>
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-1 w-full">
              <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${theme === "dark" ? "text-gray-500" : "text-gray-400"}`} />
              <input type="text" placeholder="Search AI courses, skills, or topics..." value={search} onChange={(e) => setSearch(e.target.value)} className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm ${t.input} transition-colors`} />
            </div>
            <div className="flex gap-2 flex-wrap items-center">
              {levels.map((l) => (
                <button key={l} onClick={() => setActiveLevel(l)} className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${activeLevel === l ? t.pillOn : t.pillOff}`}>{l}</button>
              ))}
              <div className={`w-px h-6 ${theme === "dark" ? "bg-brand-border" : "bg-gray-200"} mx-1 hidden md:block`} />
              <button onClick={() => setShowFreeOnly(!showFreeOnly)} className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${showFreeOnly ? t.freeOn : t.freeOff}`}>Free Only</button>
            </div>
          </div>
          <div className="flex gap-2 flex-wrap mt-4 pt-4 border-t border-brand-border/30">
            {catKeys.map((k) => (
              <button key={k} onClick={() => setActiveCat(k)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${activeCat === k ? "bg-brand-primary text-white shadow-glow-purple" : theme === "dark" ? "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10" : "bg-gray-100 text-gray-600 hover:text-gray-900 hover:bg-gray-200"}`}>{catLabels[k]}</button>
            ))}
          </div>
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-brand-border/50">
            <p className={`text-xs ${t.resText}`}>Showing <span className={`font-medium ${t.resVal}`}>{filteredCount}</span> of {totalCourses} courses</p>
            <Link href="/courses" className="flex items-center gap-1.5 text-xs text-brand-primary hover:text-brand-secondary transition-colors">All Courses <ArrowRight className="w-3 h-3" /></Link>
          </div>
        </motion.div>

        {/* Categories */}
        {filtered.map((cat, i) => (
          <CategorySection key={cat.key} category={cat} index={i} theme={theme} />
        ))}

        {/* Empty */}
        {filtered.length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-24">
            <div className={`w-20 h-20 rounded-3xl ${theme === "dark" ? "bg-white/5" : "bg-gray-100"} flex items-center justify-center mx-auto mb-6`}>
              <Search className={`w-8 h-8 ${theme === "dark" ? "text-gray-600" : "text-gray-400"}`} />
            </div>
            <h3 className={`text-xl font-semibold ${t.emptyTitle} mb-2`}>No courses found</h3>
            <p className={`${t.emptyDesc} text-sm mb-6`}>Try adjusting your search or filters</p>
            <button onClick={() => { setSearch(""); setActiveLevel("All"); setShowFreeOnly(false); setActiveCat("All"); }} className="px-6 py-2.5 bg-brand-primary text-white text-sm font-medium rounded-xl hover:opacity-90 transition-all">Clear Filters</button>
          </motion.div>
        )}

        {/* CTA */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-16 relative rounded-3xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-brand-primary to-brand-secondary opacity-90" />
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 right-8 w-40 h-40 border-2 border-white rounded-full" />
            <div className="absolute bottom-4 left-8 w-24 h-24 border-2 border-white rounded-lg rotate-12" />
          </div>
          <div className="relative px-8 py-12 md:py-16 text-center">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">Ready to Build the Future with AI?</h2>
            <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8">Join thousands of engineering students mastering AI & ML with Algonexz. Start free, build real projects, and get placement-ready.</p>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <Link href="/register" className="px-8 py-3.5 bg-white text-brand-primary text-sm font-bold rounded-xl hover:bg-white/90 transition-all shadow-lg">Get Started Free</Link>
              <Link href="/courses" className="px-8 py-3.5 bg-white/10 text-white text-sm font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-all">Browse All Courses</Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
