// =====================================================
// Section Name : B.Tech AIML - Sec F
// Project Name : JavaScript Console Quiz Game
// File Name    : quiz.js
// Assignment   : Lab 4
// Author       : Mayank
// =====================================================

// 1. Array of question objects (question, answer, hint)
const quizQuestions = [
  { question: "What does HTML stand for?",
    answer: "hypertext markup language",
    hint: "It starts with 'Hyper'." },
  { question: "What does CSS stand for?",
    answer: "cascading style sheets",
    hint: "The first word describes how styles flow down." },
  { question: "Which HTML tag creates the largest heading? (type only the tag name)",
    answer: "h1",
    hint: "Headings go from h1 to h6." },
  { question: "Which CSS property changes the colour of text?",
    answer: "color",
    hint: "Note the American spelling." },
  { question: "Which keyword declares a block-scoped variable that can be reassigned?",
    answer: "let",
    hint: "It is not var or const." },
  { question: "Which array method adds an element to the END of an array?",
    answer: "push",
    hint: "Its opposite is pop." },
  { question: "Which symbol is used before an ID name in a CSS selector?",
    answer: "#",
    hint: "It is also called hash." }
];

// 2. Function that contains all the quiz logic
function runQuiz() {
  let score = 0;                              // 3. score starts at 0
  const total = quizQuestions.length;

  // 4. Loop through every question
  for (let i = 0; i < total; i++) {
    const current = quizQuestions[i];

    // 5. Ask the question using prompt()
    const userInput = prompt(
      "Question " + (i + 1) + " of " + total + ":\n\n" + current.question
    );

    // Stop safely if the user presses Cancel
    if (userInput === null) {
      alert("Quiz cancelled.\nYour score so far: " + score + " / " + total);
      console.log("Quiz cancelled. Score so far: " + score + " / " + total);
      return;
    }

    // 6. Clean both strings so the comparison is fair
    const userAnswer = userInput.toLowerCase().trim();
    const correctAnswer = current.answer.toLowerCase().trim();

    // 7. Check the answer, 8. show immediate feedback
    if (userAnswer === correctAnswer) {
      score++;
      alert("Correct! Well done.");
      console.log("Q" + (i + 1) + ": Correct");
    } else {
      alert("Wrong!\nCorrect answer: " + current.answer + "\nHint: " + current.hint);
      console.log("Q" + (i + 1) + ": Wrong (answer: " + current.answer + ")");
    }
  }

  // 9. Show the final score with a message
  let message;
  if (score === total) {
    message = "Perfect score! Excellent work!";
  } else if (score >= total * 0.6) {
    message = "Good job! Keep practising.";
  } else {
    message = "Keep learning, you will get better!";
  }

  alert("Quiz finished!\nYour score: " + score + " / " + total + "\n" + message);
  console.log("Final score: " + score + " / " + total + " - " + message);

  // Bonus: play again
  if (confirm("Do you want to play again?")) {
    runQuiz();
  }
}

// 10. Start the quiz when the page loads / code is pasted in the console
runQuiz();
