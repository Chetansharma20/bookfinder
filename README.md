# 📚 Book Finder App

A modern and responsive **Book Finder** web application built for **Alex (College Student)** who wants to easily search for books and explore details like author, publication year, and language — all using the **Open Library API** and **Datamuse API** for enhanced suggestions.

---

## 🚀 Features

- 🔍 **Smart Search:** Search books by title with instant related suggestions using Datamuse API.  
- 📖 **Book Details:** Displays author, publication year, and language.  
- 🧩 **Filtering Options:** Filter results by:
  - Author
  - Year range (From / To)
  - Language (English, French, German, etc.)
- 💡 **Auto Suggestions:** Even with typos or partial queries, relevant book results are auto-fetched.
- 🔄 **Pagination:** Browse results page by page for better navigation.
- ⚡ **Responsive Design:** Works seamlessly on desktop, tablet, and mobile.
- 👋 Personalized greeting: Displays “Hello Alex”.

---

## 🧰 Tech Stack

| Technology | Purpose |
|-------------|----------|
| **React.js (Vite)** | Frontend Framework |
| **Material-UI (MUI)** | UI Components & Styling |
| **Axios** | API Requests |
| **Open Library API** | Main book data source |
| **Datamuse API** | Query suggestion & auto-correction |

---

## 📦 Installation & Setup

Follow these simple steps to run the project locally.

### 1️⃣ Clone this repository
```bash
git clone https://github.com/your-username/book-finder-app.git
cd book-finder-app
### Install dependencies

npm install

## Run the devepopment server
npm run dev


Open Library API

Used for book data:
https://openlibrary.org/search.json?title={bookTitle}


Datamuse API

Used for intelligent word suggestions:
https://api.datamuse.com/sug?s={query}
