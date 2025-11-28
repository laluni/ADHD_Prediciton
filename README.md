# ADHD_Prediction
Web based games for predicting ADHD in children

## ADHD Animal Memory Game (2-back + Go/No-Go)

A web-based cognitive game combining a **2-back working memory task** with a **Go/No-Go (response inhibition) task** using animal images. The game collects behavioral metrics and sends them to a **FastAPI backend**, which uses a trained **ML model** to estimate ADHD likelihood. Users can download a PDF report with performance metrics and prediction results.

---

## Table of Contents

1. [Project Structure](#project-structure)  
2. [Features](#features)  
3. [Tech Stack](#tech-stack)  
4. [Getting Started](#getting-started)  
5. [Backend API](#backend-api)  
6. [PDF Report Generation](#pdf-report-generation)  
7. [License](#license)  

---

## Project Structure
```
adhd-animal-game/
├─ backend/
│ ├─ main.py
│ ├─ model.pkl
│ └─ requirements.txt
├─ frontend/
│ ├─ package.json
│ ├─ next.config.mjs
│ └─ app/ or pages/
│ └─ public/
│ └─ game/
│ ├─ index.html
│ └─ static/images/...
└─ README.md
```

- **backend/** – FastAPI app and ML model  
- **frontend/** – Next.js app embedding the game  
- **game/** – Browser-based 2-back + Go/No-Go game files  

---

## Features

- Multi-level animal memory game (good vs bad animals)  
- Measures:
  - Working memory accuracy (2-back)  
  - Response inhibition performance  
  - Omission errors  
  - Average reaction time & variability  
- FastAPI backend endpoints:
  - `POST /submit_results` – store/log results  
  - `POST /predict` – return ADHD likelihood  
- Next.js parent page:
  - Embeds the game iframe  
  - Handles backend communication  
  - Displays prediction results  
  - Collects user name for PDF report  
- PDF report download with metrics & prediction  

---

## Tech Stack

- **Frontend**: Next.js (React), JavaScript/TypeScript, TailwindCSS  
- **Game**: HTML, CSS, vanilla JS  
- **Backend**: Python, FastAPI, Uvicorn  
- **ML**: scikit-learn, numpy, pandas  
- **PDF**: jsPDF (client-side)  

---

## Getting Started

### 1. Clone the repository

--bash
git clone https://github.com/<your-username>/ADHD_Prediction.git
cd ADHD_Prediction

### 2. Backend Setup

cd backend
python -m venv venv        # create virtual environment
##### Windows
venv\Scripts\activate

pip install -r requirements.txt
uvicorn main:app --reload

Runs at: http://localhost:8000

### 3. Frontend Setup

cd frontend
npm install          # or yarn
npm run dev          # or yarn dev

Runs at: http://localhost:3000

Ensure the game iframe points to public/game/index.html:
```
<iframe
  src="/game/index.html"
  title="Animal Game"
  style={{ width: "100vw", height: "100vh", border: "none" }}
/>
```

### 4. Game Files
```
frontend/public/game/
  index.html
  static/images/
    cat.jpg
    dog.jpg
    panda.jpg
    cow.png
    eleph.jpg
    bad.png
```
## Backend API
```
Input JSON Example:

{
  "working_memory_performance_combined_task": 85.5,
  "response_inhibition_performance_combined_task": 90.1,
  "omission_errors_combined_task": 0.05,
  "reaction_time_combined_task": 450.0,
  "sd_of_reaction_time_combined_task": 50.0
}
```

Endpoints:
```
POST /submit_results – store results

POST /predict – returns:

{
  "label": "ADHD",        // or "Non-ADHD"
  "probability": 0.78
}
```
## PDF Report Generation

  Game stores last run metrics in window._latestResultsForPDF
  
  User name collected via modal in React parent → passed to iframe
  
  generatePDF(name) creates report including:
  ```
  Name
  
  Working memory & inhibition performance
  
  Omission errors
  
  Average RT & SD
  
  ADHD / Non-ADHD prediction
  
  Downloaded in-browser using jsPDF
```
## License

All rights reserved. You may not use, copy, modify, or distribute this project without explicit permission from the author.

