# DayQuote – Quote of the Day App
### Internship Task 2

---

## 📁 Project Structure

```
dayquote/
├── index.html        ← Main app (open this in browser)
├── css/
│   └── style.css     ← All styles and layout
├── js/
│   ├── quotes.js     ← Quotes database & categories
│   └── app.js        ← App logic (favorites, share, etc.)
└── README.md         ← This file
```

---

## 🚀 How to Run

1. Extract / unzip the folder
2. Open **`index.html`** in any modern browser (Chrome, Firefox, Edge)
3. No server or installation needed — works offline!

---

## ✨ Features

| Feature | Description |
|---|---|
| 🏠 Home Screen | Displays an inspiring quote of the day |
| 🔄 Daily Quote | Quote changes every day (date-based seed) |
| ✨ New Quote | Get a new random quote anytime |
| 🏷️ Categories | Filter quotes by Motivation, Wisdom, Life, etc. |
| ❤️ Favorites | Save quotes and view them in the Favorites tab |
| 📤 Share | Share via WhatsApp, Twitter, or copy to clipboard |
| 📋 Copy | One-tap copy of the full quote |

---

## 🛠 Technologies Used

- **HTML5** – Structure
- **CSS3** – Styling, animations, glassmorphism effects
- **Vanilla JavaScript** – App logic, localStorage for favorites
- **Google Fonts** – Playfair Display + DM Sans

---

## 📝 Notes

- Favorites are saved in the browser's `localStorage` — they persist between visits
- The app works fully offline after the first load (fonts need internet once)
- To add more quotes, edit `js/quotes.js`
