# 🧠 Machine Learning — Site Pédagogique

> **Academic Project** — A structured educational website covering the full Machine Learning pipeline: from dataset to evaluation, including supervised, unsupervised, semi-supervised learning, reinforcement learning, deep learning, and data mining. Includes interactive quizzes and a full project report.

---

## 🌐 Site Structure

The site is organized as a real ML project pipeline across **13 HTML pages**:

| Page | Content |
|---|---|
| `index.html` | Home — overview of the ML pipeline |
| `dataset.html` | Problem definition & dataset presentation |
| `eda.html` | Exploratory Data Analysis (EDA) |
| `preprocessing.html` | Data preprocessing & feature engineering |
| `supervised.html` | Supervised learning — algorithms & Iris dataset |
| `unsupervised.html` | Unsupervised learning — clustering, dimensionality reduction |
| `semisupervised.html` | Semi-supervised learning |
| `rl.html` | Reinforcement Learning — MDP, Q-learning, DQN, Actor-Critic |
| `deeplearning.html` | Deep Learning — neural networks, CNNs |
| `datamining.html` | Data Mining — association rules, pattern extraction |
| `evaluation.html` | Model evaluation — metrics, cross-validation |
| `conclusion.html` | Conclusion & synthesis |
| `ressources.html` | References & useful resources |

---

## ✨ Features

- 📚 **9 project steps** following a real ML pipeline
- 🤖 **5 ML approaches** covered: supervised, unsupervised, semi-supervised, RL, deep learning
- 🔍 **3 data mining tools** explained
- 🧩 **Interactive quizzes** on each chapter (JavaScript, no library)
- 📱 **Responsive design** with mobile hamburger menu
- 🎨 **Custom CSS** with consistent design system
- 📄 **Full project report** included (PDF + ODT)

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Page structure |
| CSS3 | Custom design system |
| Vanilla JavaScript | Interactive quizzes & navigation |
| No frameworks | Pure static site — no dependencies |

---

## 📋 ML Topics Covered

### Supervised Learning
- Classification & regression concepts
- Algorithms: KNN, Decision Trees, SVM, Logistic Regression
- Practical example with the **Iris dataset**
- Evaluation: accuracy, precision, recall, F1-score

### Unsupervised Learning
- Clustering (K-Means, DBSCAN)
- Dimensionality reduction (PCA)

### Semi-Supervised Learning
- Label propagation, self-training

### Reinforcement Learning
- Markov Decision Processes (MDP)
- Value functions, Dynamic Programming
- Q-learning, SARSA, n-step methods
- Deep RL: DQN, Actor-Critic, Policy Gradients
- Environments: GridWorld, FrozenLake, CartPole

### Deep Learning
- Neural network fundamentals
- CNNs and modern architectures

### Data Mining
- Association rules
- Pattern extraction techniques

---

## 🚀 Getting Started

No installation needed — it's a pure static site.

```bash
# 1. Clone the repository
git clone https://github.com/aissouss/projet-ml.git
cd projet-ml

# 2. Open in browser
# Simply open index.html in any browser
```

Or serve it locally:

```bash
# With Python
python -m http.server 8000
# Then open: http://localhost:8000
```

---

## 📁 Project Files

```
projet-ml/
├── index.html              # Home page
├── dataset.html
├── eda.html
├── preprocessing.html
├── supervised.html
├── unsupervised.html
├── semisupervised.html
├── rl.html
├── deeplearning.html
├── datamining.html
├── evaluation.html
├── conclusion.html
├── ressources.html
├── assets/
│   ├── css/style.css       # Custom design system
│   └── js/
│       ├── main.js         # Navigation & UI
│       └── quiz.js         # Interactive quiz logic
└── RAPPORT/
    ├── AgentMATH.pdf       # Project report
    └── Apprentissage-par-Renforcement.pdf
```

---

## 🎓 Academic Context

This project was developed as a Machine Learning course project during the L3 Software Engineering program.

**Author:** Aissouss  
[GitHub](https://github.com/aissouss)

---

## 📄 License

This project is for educational use only.
