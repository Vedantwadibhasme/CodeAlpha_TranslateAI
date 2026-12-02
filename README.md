# TranslateAI – Free Language Translation Tool 🌍

TranslateAI is a web-based language translation application built using React, TypeScript, Python, and FastAPI. It allows users to translate text between multiple languages through the free MyMemory Translation API.

## ✨ Features

- 🌐 Translate text between multiple languages.
- 🔄 Swap source and target languages.
- 📋 Copy translated text instantly.
- 🕘 View recent translation history.
- 📱 Responsive and modern user interface.
- ⚡ FastAPI-powered backend.
- 🆓 Uses the MyMemory free translation API.
- ⚠️ Input validation and error handling.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React | Frontend UI |
| TypeScript | Frontend programming |
| Vite | Frontend development server |
| Python | Backend programming |
| FastAPI | REST API development |
| MyMemory API | Translation service |
| CSS | UI styling |

## 📁 Project Structure

```text
TranslateAI/
│
├── backend/
│   ├── main.py
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.tsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.tsx
│   ├── package.json
│   └── vite.config.ts
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Vedantwadibhasme/CodeAlpha_TranslateAI.git
cd CodeAlpha_TranslateAI
```

### 2. Backend Setup

Open a terminal:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the backend:

```bash
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

Backend URL:

http://127.0.0.1:8000

API Documentation:

http://127.0.0.1:8000/docs

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Frontend URL:

http://localhost:5173

## 🔌 API Endpoint

### POST /api/translate

Example request:

```json
{
  "text": "Hello, how are you?",
  "source_language": "en",
  "target_language": "hi"
}
```

Example response:

```json
{
  "original_text": "Hello, how are you?",
  "translated_text": "हैलो, आप कैसे हैं?",
  "source_language": "en",
  "target_language": "hi",
  "provider": "MyMemory"
}
```

## 🌎 Supported Languages

English, Hindi, Marathi, Spanish, French, German, Italian, Japanese, Korean, Chinese, Arabic, Portuguese, and Russian.

## ⚠️ Notes

- Translation is provided by the MyMemory API.
- The service is subject to the provider's usage limits and availability.
- The application currently limits each translation input to 450 characters.
- An internet connection is required for translation.
- Translation history is stored locally in the browser.

## 👨‍💻 Developer

**Vedant Wadibhasme**

B.Tech – Electronics and Computer Science  
Ramdeobaba University, Nagpur

GitHub: https://github.com/Vedantwadibhasme

## 📜 License

