export function generateQuestion(correct, wrong, questionBox) {
    let correctAnswer = "Placeholder";

    const rightOrWrongRandom = Math.floor(Math.random() * 10);

    if (rightOrWrongRandom >= 0 && rightOrWrongRandom <= 4) {
        const selectRandomQuestion = Math.floor(Math.random() * correct.questions.length);
        questionBox.textContent = correct.questions[selectRandomQuestion].text
        correctAnswer = "True";
    }
    else if (rightOrWrongRandom >= 5) {
        const selectRandomQuestion = Math.floor(Math.random() * wrong.questions.length);
        questionBox.textContent = wrong.questions[selectRandomQuestion].text;
        correctAnswer = "False"
    }

    return correctAnswer;
}

export function checkAnswer(usersAnswer, answer, messageThing) {
    if (usersAnswer == answer) {
        messageThing.textContent = "Correct! Good job!";
        }
        else if (usersAnswer != answer) {
            messageThing.textContent = "Oops. That's not correct."
        }
        messageThing.setAttribute("id", "message");

        usersAnswer = "Waiting for input";
}