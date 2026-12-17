# 🧠 Flashcard Quiz App

Learn and practice English vocabulary with interactive flashcards.

A modern, responsive learning application built with **React, TypeScript, and Vite**. Create flashcards, reveal translations, and manage your vocabulary through a clean, dark-themed interface.

Built as part of the freeCodeCamp curriculum and refactored into a modular React application.

## 📸 Preview

![Flashcard Quiz App — Desktop Preview](frontend/docs/screenshots/flashcard-quiz-app.png)

## ✨ Features

- 🔄 **Interactive Flashcards** — Switch between an English word and its translation.
- ➕ **Card Management** — Easily create and delete flashcards.
- 🛡️ **Input Validation** — Prevent empty entries with custom error handling.
- ⚡ **Reactive UI** — Automatic interface updates using React state.
- 🎨 **Responsive Design** — Modern dark interface optimized for desktop and mobile.
- 🏗️ **Modular Architecture** — Reusable React components and separated application logic.
- 🚀 **Containerized Development** — Powered by Docker, Vite, and Nginx.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React | Component-based user interface |
| TypeScript | Application logic and static typing |
| Vite | Development server and production bundling |
| HTML5 | Semantic page structure |
| CSS3 | Responsive design and styling |
| Node.js | JavaScript development environment |
| Yarn | Package management |
| Docker | Containerized development |
| Docker Compose | Multi-container orchestration |
| Nginx | Web server and reverse proxy |
| Make | Development workflow automation |
| Git | Version control |

## 🚀 Getting Started

The project includes a Docker-based development environment for consistent setup across different machines.

### Prerequisites

Make sure the following tools are installed:

- Docker
- Docker Compose
- Make
- Git

### Installation

**1. Clone the repository**

```bash
git clone git@github.com:djimgon/flashcard-quiz-app.git
cd flashcard-quiz-app
```

**2. Initialize the development environment**

```bash
make init
```

This command initializes the Docker-based development environment, builds the required containers, and installs frontend dependencies.

**3. Open the application**

Once the containers are running, visit:

http://localhost:8080

### Stop the Application

```bash
make down
```

## 📁 Project Structure

```text
flashcard-quiz-app/
├── docs/
│   └── screenshots/
│       └── flashcard-quiz-app.png
├── frontend/
│   ├── docker/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── FlashcardForm.tsx
│   │   │   └── FlashcardView.tsx
│   │   ├── data/
│   │   │   └── initialCards.ts
│   │   ├── errors/
│   │   │   └── InvalidUserInputError.ts
│   │   ├── types/
│   │   │   └── flashcard.ts
│   │   ├── App.tsx
│   │   ├── App.css
│   │   └── main.tsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   └── yarn.lock
├── gateway/
├── docker-compose.yml
├── Makefile
├── README.md
└── LICENSE
```

The application follows a modular architecture with reusable components, strongly typed data models, and a clear separation of concerns.

## ✅ Testing & Project Status

All 13 freeCodeCamp laboratory tests passed using the TypeScript implementation.

The application was also implemented in React and subsequently refactored into a modular architecture for improved readability, maintainability, and reusability.

## 👨‍💻 Author

**Dmitry Goncharov**

Full-Stack Web Developer

[GitHub Profile](https://github.com/djimgon)

⭐ If you find this project useful, consider giving it a star!

Built with React, TypeScript, and a passion for modern web development.