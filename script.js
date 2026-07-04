
let score = 0;

// -----------------------------
// SCORE SYSTEM 🤖
// -----------------------------
function addScore(val){
    score += val;
    localStorage.setItem("aiScore", score);
}

// -----------------------------
// START
// -----------------------------
function startQuiz(){
    window.location.href = "q1.html";
}

// -----------------------------
// AI TRANSITION EFFECT
// -----------------------------
function aiThinking(nextPage){

    document.body.innerHTML = `
        <div class="container fade-in">
            <div class="ai-header">🤖 AI PROCESSING...</div>
            <div class="scan-animation">🧠⚡📡</div>
            <p>Analyzing response...</p>
            <p class="hint">Please wait while system updates your profile 😏</p>
        </div>
    `;

    setTimeout(() => {
        window.location.href = nextPage;
    }, 1200);
}

// -----------------------------
// Q1 - Q10 ANSWERS
// -----------------------------

function submitQ1(){
    let val = document.getElementById("a1").value;

    if(!val){
        alert("Enter your name 😭");
        return;
    }

    localStorage.setItem("q1", val);
    addScore(10);
    aiThinking("q2.html");
}

function submitQ2(ans){
    localStorage.setItem("q2", ans);
    addScore(10);
    aiThinking("q3.html");
}

function submitQ3(ans){
    localStorage.setItem("q3", ans);
    addScore(10);
    aiThinking("q4.html");
}

function submitQ4(ans){
    localStorage.setItem("q4", ans);
    addScore(10);
    aiThinking("q5.html");
}

function submitQ5(ans){
    localStorage.setItem("q5", ans);
    addScore(10);
    aiThinking("q6.html");
}

function submitQ6(ans){
    localStorage.setItem("q6", ans);
    addScore(10);
    aiThinking("q7.html");
}

function submitQ7(ans){
    localStorage.setItem("q7", ans);
    addScore(10);
    aiThinking("q8.html");
}

function submitQ8(ans){
    localStorage.setItem("q8", ans);
    addScore(10);
    aiThinking("q9.html");
}

function submitQ9(ans){
    localStorage.setItem("q9", ans);
    addScore(10);
    aiThinking("q10.html");
}

function submitQ10(ans){
    localStorage.setItem("q10", ans);
    addScore(10);
    aiThinking("result.html");
}

// -----------------------------
// RESULT PAGE LOGIC 🤖
// -----------------------------
function loadResult(){

    let name = localStorage.getItem("q1") || "Friend 😏";

    let answers = [];

    for(let i = 1; i <= 10; i++){
        answers.push(localStorage.getItem("q"+i));
    }

    let personality = "";

    // FUN AI LOGIC 😏
    if(
        answers.includes("Overthink 🤯") ||
        answers.includes("They are ignoring me 😭")
    ){
        personality = "The Overthinker 🤯";
    }
    else if(
        answers.includes("Laugh along 😂") ||
        answers.includes("Funny One 😂")
    ){
        personality = "The Chaos Bestie 😂";
    }
    else if(
        answers.includes("Peace ✌️") ||
        answers.includes("Stay calm 😌")
    ){
        personality = "The Chill Master 😎";
    }
    else{
        personality = "Balanced Human ⚖️";
    }

    let finalScore = localStorage.getItem("aiScore") || 100;

    document.getElementById("result").innerHTML = `

        <div class="ai-header">🤖 FINAL AI REPORT</div>

        <h2>Hey ${name} 😄</h2>

        <h3>Your Personality Type:</h3>

        <h1>${personality}</h1>

        <h3>AI Friendship Score:</h3>

        <h1>${finalScore}%</h1>

        <div class="summary">
            <p><b>Your Answers:</b></p>
            <p>${answers.join("<br>")}</p>
        </div>

        <br>

        <h3>📸 Screenshot this & send it 😏</h3>

        <p class="hint">
            AI Disclaimer: Results are 87% accurate... maybe 🤖
        </p>

    `;
}