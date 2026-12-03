# Web Dev I - Lab 4: JavaScript Console Quiz Game

**Name:** Mayank | **Course:** B.Tech AIML - Section F

A quiz game that uses `prompt()` and `alert()` and logs results to the browser console.

## Files
- `quiz.js` - all quiz code
- `index.html` - optional page that loads `quiz.js`

## How to run
**Option 1 (page):** open `index.html` in a browser. The quiz starts automatically. Press `F12` to see the console log.

**Option 2 (console only):**
1. Press `F12` and open the **Console** tab.
2. Copy everything from `quiz.js`, paste it into the console and press Enter.
   (If Chrome blocks pasting, type `allow pasting` first and press Enter.)

## Concepts used
- Array of objects (`quizQuestions`) with `question`, `answer` and `hint`
- Function `runQuiz()`
- `for` loop over the questions
- `prompt()` for input and `alert()` for feedback
- `toLowerCase()` and `trim()` to clean answers
- `if / else` to check answers and update `score`
- Final score out of total

## Extras
- 7 questions (minimum is 5)
- Hints on wrong answers
- Cancel handling
- Score-based message
- Play-again option using `confirm()`
