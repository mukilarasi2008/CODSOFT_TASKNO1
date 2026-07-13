let currentQuizQuestions=[];
let currentQuestion = 0;
let quizzes = [];
let userAnswers = [];
 function addQuestion(){

    let question=document.getElementById("question").value;
    let optionA=document.getElementById("optionA").value;
    let optionB=document.getElementById("optionB").value;
    let optionC=document.getElementById("optionC").value;
    let optionD=document.getElementById("optionD").value;
    let correctAnswer=document.getElementById("correctAnswer").value;

    if(
        question===""||
        optionA===""||
        optionB===""||
        optionC===""||
        optionD===""||
        correctAnswer===""){

        alert("Please fill all fields.");

        return;
    }

    currentQuizQuestions.push({

        question:question,

        optionA:optionA,

        optionB:optionB,

        optionC:optionC,

        optionD:optionD,

        correctAnswer:correctAnswer

    });

    alert("Question Added!");

    document.getElementById("question").value="";
    document.getElementById("optionA").value="";
    document.getElementById("optionB").value="";
    document.getElementById("optionC").value="";
    document.getElementById("optionD").value="";
    document.getElementById("correctAnswer").value="";
}
function saveQuiz(){

    let quizTitle = document.getElementById("quizTitle").value;

    if(quizTitle === ""){

        alert("Enter Quiz Title!");
        return;

    }

    if(currentQuizQuestions.length === 0){

        alert("Add at least one question!");
        return;

    }

    let allQuizzes =
        JSON.parse(localStorage.getItem("allQuizzes")) || [];

    let existingQuiz = allQuizzes.find(function(quiz){

        return quiz.title.toLowerCase() === quizTitle.toLowerCase();

    });

    if(existingQuiz){

        existingQuiz.questions.push(...currentQuizQuestions);

    }else{

        allQuizzes.push({

            title: quizTitle,

            questions: currentQuizQuestions

        });

    }

    localStorage.setItem("allQuizzes", JSON.stringify(allQuizzes));

    alert("Quiz Saved Successfully!");

    currentQuizQuestions = [];

    document.getElementById("quizTitle").value = "";

    document.getElementById("questionCount").innerHTML =
    "Questions Added: 0";

}
function showQuestion() {

    let quiz = quizzes[currentQuestion];

    let quizContainer = document.getElementById("quizContainer");

    quizContainer.innerHTML = `

    <div class="quiz-card">

        <h3>Question ${currentQuestion + 1} of ${quizzes.length}</h3>

        <p><strong>${quiz.question}</strong></p>

        <label class="option-card">
            <input type="radio" name="answer" value="A"
            ${userAnswers[currentQuestion] === "A" ? "checked" : ""}>
            <span>A. ${quiz.optionA}</span>
        </label>

        <label class="option-card">
            <input type="radio" name="answer" value="B"
            ${userAnswers[currentQuestion] === "B" ? "checked" : ""}>
            <span>B. ${quiz.optionB}</span>
        </label>

        <label class="option-card">
            <input type="radio" name="answer" value="C"
            ${userAnswers[currentQuestion] === "C" ? "checked" : ""}>
            <span>C. ${quiz.optionC}</span>
        </label>

        <label class="option-card">
            <input type="radio" name="answer" value="D"
            ${userAnswers[currentQuestion] === "D" ? "checked" : ""}>
            <span>D. ${quiz.optionD}</span>
        </label>

        <div class="button-group">

            <button onclick="previousQuestion()"
            ${currentQuestion==0?"disabled":""}>
            Previous
            </button>

            ${
                currentQuestion==quizzes.length-1
                ?
                `<button onclick="submitQuiz()">Submit Quiz</button>`
                :
                `<button onclick="nextQuestion()">Next</button>`
            }

        </div>

    </div>

    `;
}
function nextQuestion(){

    let selected=document.querySelector('input[name="answer"]:checked');

    if(selected){

        userAnswers[currentQuestion]=selected.value;

    }

    if(currentQuestion<quizzes.length-1){

        currentQuestion++;

        showQuestion();

    }

}
function previousQuestion(){

    let selected=document.querySelector('input[name="answer"]:checked');

    if(selected){
        userAnswers[currentQuestion]=selected.value;
    }

    if(currentQuestion > 0){
        currentQuestion--;

    showQuestion();
}

}

function clearQuizzes() {
    let confirmDelete=confirm("Are you sure you want to delete all questions?");
    if(confirmDelete){
    localStorage.removeItem("allQuizzes");
    alert("All quizzes deleted successfully!");
    }
}

function submitQuiz(){

    let selected=document.querySelector('input[name="answer"]:checked');

    if(selected){

        userAnswers[currentQuestion]=selected.value;

    }

    let score=0;

    let resultHTML="";

    quizzes.forEach(function(quiz,index){

        if(userAnswers[index]===quiz.correctAnswer){

            score++;

        }

        resultHTML+=`
        <h3>Question ${index+1}</h3>
        <p>${quiz.question}</p>
        <p><strong>Your Answer:</strong> ${userAnswers[index] || "No Answer"}</p>
        <p><strong>Correct Answer:</strong> ${quiz.correctAnswer}</p>
        <hr>
        `;

    });

    localStorage.setItem("score",score);

    localStorage.setItem("total",quizzes.length);

    localStorage.setItem("resultHTML",resultHTML);

    window.location.href="result.html";

}

        
function showResult() {
    let title = localStorage.getItem("selectedQuizTitle");

document.getElementById("resultQuizTitle").innerHTML =
"Quiz: " + title;

    let score = Number(localStorage.getItem("score"));
    let total = Number(localStorage.getItem("total"));
    let resultHTML = localStorage.getItem("resultHTML");

    let percentage = total > 0 ? ((score / total) * 100).toFixed(0) : 0;

    document.getElementById("score").innerHTML =
        "<h2>" + score + " / " + total + "</h2>";

    document.getElementById("percentage").innerHTML =
        "<h3>Percentage: " + percentage + "%</h3>";

    document.getElementById("answers").innerHTML =
        resultHTML;
}
function registerUser() {

    let username = document.getElementById("username").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (
        username === "" ||
        email === "" ||
        password === ""
    ) {

        alert("Please fill all fields.");

        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let userExists = users.find(function(user){

        return user.email === email;

    });

    if(userExists){

        alert("Email already registered!");

        return;
    }

    let newUser = {

        username: username,

        email: email,

        password: password

    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration Successful!");

    window.location.href = "login.html";

}
function loginUser() {

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    if (email === "" || password === "") {

        alert("Please fill all fields.");

        return;

    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let validUser = users.find(function(user){

        return user.email === email &&
               user.password === password;

    });

    if(validUser){

        localStorage.setItem("loggedInUser", validUser.username);

        alert("Login Successful!");

        window.location.href = "index.html";

    }
    else{

        alert("Invalid Email or Password!");

    }

}
function checkLogin(){

    let loggedInUser = localStorage.getItem("loggedInUser");

    if(loggedInUser == null){
        alert("Please login first!");
        window.location.href = "login.html";
}
}
function logout(){

    localStorage.removeItem("loggedInUser");

    alert("Logged Out Successfully!");

    window.location.href = "login.html";

}
function showUsername(){

    let username = localStorage.getItem("loggedInUser");

    document.getElementById("welcomeUser").innerHTML =
        "Welcome, " + username + "!";
}
function loadQuizList(){

    let allQuizzes = JSON.parse(localStorage.getItem("allQuizzes")) || [];

    let quizList = document.getElementById("quizList");

    quizList.innerHTML = "";

    if(allQuizzes.length === 0){

        quizList.innerHTML = "<h2>No quizzes available!</h2>";

        return;

    }

    allQuizzes.forEach(function(quiz, index){

        quizList.innerHTML += `

        <div class="quiz-card">

            <h2>${quiz.title}</h2>

            <p><strong>Total Questions:</strong> ${quiz.questions.length}</p>

            <button onclick="startQuiz(${index})">
                Start Quiz
            </button>

        </div>

        `;

    });

}
function startQuiz(index){

    localStorage.setItem("selectedQuiz", index);

    let allQuizzes = JSON.parse(localStorage.getItem("allQuizzes")) || [];

    localStorage.setItem("selectedQuizTitle", allQuizzes[index].title);

    window.location.href = "take-quiz.html";

}
function loadQuiz(){

    let allQuizzes = JSON.parse(localStorage.getItem("allQuizzes")) || [];

    let selectedQuiz = localStorage.getItem("selectedQuiz");

    if(selectedQuiz === null || allQuizzes.length === 0){

        document.getElementById("quizContainer").innerHTML =
        "<h2>No Quiz Available!</h2>";

        return;

    }

    quizzes = allQuizzes[selectedQuiz].questions;

    currentQuestion = 0;

    userAnswers = new Array(quizzes.length).fill(null);

    showQuestion();

}
function showQuizTitle(){

    let title = localStorage.getItem("selectedQuizTitle");

    document.getElementById("quizTitle").innerHTML = title;

}
function showAnswers(){

    let resultHTML = localStorage.getItem("resultHTML");

    document.getElementById("answers").innerHTML =
        resultHTML;

}