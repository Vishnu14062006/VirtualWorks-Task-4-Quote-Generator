# ✨ QuoteVerse – The Art of Words

A beautifully designed quote discovery application that brings inspiring words, meaningful thoughts, and daily motivation together in one place.

QuoteVerse allows users to discover random quotes, explore quote history, save favourite quotes, and share meaningful words through a clean and elegant interface.

## 📸 Screenshots

### 1. QuoteVerse Dashboard
![QuoteVerse Dashboard](<Screenshot task_4(a).png>)

### 2. Quote Discovery
![Quote Discovery](<Screenshot task_4(b).png>)

### 3. Quote History and Favourites
![Quote History and Favourites](<Screenshot task_4(c).png>)

## 🚀 Features

- **Random Quote Generation** – Discover new inspirational quotes.
- **Quote History** – Access previously displayed quotes.
- **Favourites Management** – Save and revisit your favourite quotes.
- **Search Functionality** – Find quotes from available history.
- **Copy to Clipboard** – Copy quotes easily.
- **Native Sharing** – Share quotes using supported device sharing options.
- **Dark Mode** – Switch between light and dark themes.
- **Dashboard Statistics** – View quote-related activity.
- **Responsive Design** – Optimized for desktop and mobile screens.
- **Error Handling** – Handles API failures and network timeouts.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| Flask | Web framework and API development |
| SQLite | Local database |
| HTML5 | Application structure |
| CSS3 | Styling and responsive design |
| JavaScript | Frontend interactions |
| REST API | External quote retrieval |

## 📂 Project Structure

```text
TASK_4_QUOTE_GENERATOR/
│
├── starter/
│   ├── app.py
│   ├── quotes.db
│   ├── requirements.txt
│   │
│   └── static/
│       ├── index.html
│       ├── style.css
│       └── app.js
│
├── api_notes.md
├── mock_quotes_api.py
├── no_duplicates.md
├── test_plan.md
├── timeouts_and_errors.md
│
├── Screenshot task_4(a).png
├── Screenshot task_4(b).png
├── Screenshot task_4(c).png
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd TASK_4_QUOTE_GENERATOR
```

### 3. Create a Virtual Environment

```bash
python -m venv .venv
```

### 4. Activate the Virtual Environment

**Windows PowerShell:**

```powershell
.\.venv\Scripts\Activate.ps1
```

### 5. Install Dependencies

```bash
pip install -r starter/requirements.txt
```

### 6. Run the Application

```bash
python .\starter\app.py
```

### 7. Open in Browser

```text
http://127.0.0.1:5000
```

## 🔌 API Endpoints

| Endpoint | Method | Description |
|---|---|---|
| `/api/quote` | GET | Retrieve a random quote |
| `/api/history` | GET | Retrieve quote history |

## 🧪 Testing

The project includes supporting documentation and testing resources:

- `test_plan.md` – Application testing plan.
- `api_notes.md` – API implementation notes.
- `no_duplicates.md` – Duplicate quote handling.
- `timeouts_and_errors.md` – Timeout and error-handling documentation.
- `mock_quotes_api.py` – Mock quote API for testing.

## 🎨 Design Highlights

QuoteVerse uses an elegant editorial-inspired interface with:

- Warm ivory backgrounds.
- Burgundy and gold accent colours.
- Elegant typography.
- Clean navigation and structured layouts.
- Responsive dashboard components.

## 🎯 Project Objective

The objective of this project is to develop a Python-based web application that demonstrates backend development, API integration, database management, frontend interaction, and error handling.

## 👨‍💻 Developer

**Vishnu**

B.Tech – Computer Science and Engineering

GitHub: [Vishnu14062006](https://github.com/Vishnu14062006)

---

⭐ If you find this project interesting, consider giving the repository a star!