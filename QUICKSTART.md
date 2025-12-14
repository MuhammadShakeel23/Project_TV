# 🚀 Quick Start Guide

## Running the Quiz System

### Simplest Method
1. Open `index.html` in any modern web browser
2. That's it! Start taking quizzes!

### Recommended Method (Local Server)
```bash
# Using Python 3
python -m http.server 8000

# Then open: http://localhost:8000
```

## Project Structure

```
📁 Online-Quiz-System/
├── 📄 index.html          → Main HTML file
├── 📄 README.md           → Full documentation
├── 📄 QUICKSTART.md       → This file
│
├── 📁 css/
│   └── style.css          → All styling
│
└── 📁 js/
    ├── main.js            → Quiz logic & functionality
    └── quizData.js        → Questions database
```

## Available Topics

1. **💻 JavaScript Basics** - 10 questions, 5 minutes
2. **🎨 HTML & CSS** - 10 questions, 5 minutes
3. **🧠 General Knowledge** - 10 questions, 5 minutes
4. **🔬 Science** - 10 questions, 5 minutes
5. **📜 History** - 10 questions, 5 minutes
6. **🖥️ Computer Science Basics** - 10 questions, 5 minutes

**Total: 60 questions across 6 topics**

## How to Use

1. **Select a Topic** → Click any topic card
2. **Answer Questions** → Click your answer choice
3. **Navigate** → Use Previous/Next buttons
4. **Submit** → Click "Submit Quiz" on last question
5. **View Results** → See your score and statistics
6. **Review Answers** → Click "Review Answers" to see detailed breakdown of all questions

## Customization

### Add More Questions
Edit `js/quizData.js` and add to any topic's `questions` array.

### Change Time Limits
Edit the `timeLimit` property (in seconds) in each topic object.

### Customize Colors
Edit CSS variables in `css/style.css`:
```css
:root {
    --primary-color: #6366f1;  /* Change this */
}
```

## Features

- ✨ **Answer Review**: Detailed review screen showing all questions with your answers and correct answers
- 📊 **Progress Tracking**: Visual progress bar and question counter
- ⏱️ **Timer**: 5-minute time limit per quiz with visual countdown
- 📈 **Statistics**: Complete score breakdown with correct/incorrect counts
- 📱 **Responsive**: Works perfectly on all devices

## Need Help?

Check `README.md` for detailed documentation!

