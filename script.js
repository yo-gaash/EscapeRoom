const adminLogin = document.getElementById("adminLogin");
const adminPass = document.getElementById("adminPass");
const loginBtn = document.getElementById("loginBtn");
const loginError = document.getElementById("loginError");
const proceedScreen = document.getElementById("proceedScreen");
const proceedBtn = document.getElementById("proceedBtn");

const teamForm = document.getElementById("teamForm");
const startMissionBtn = document.getElementById("startMissionBtn");

const teamNameInput = document.getElementById("teamName");
const leaderInput = document.getElementById("leaderName");
const membersInput = document.getElementById("members");

const video = document.getElementById("mainVideo");

const btnBox = document.getElementById("btnBox");

const adminBtn = document.getElementById("adminBtn");
const candidateBtn = document.getElementById("candidateBtn");

const tapContinue = document.getElementById("tapContinue");

const finalMessage = document.getElementById("finalMessage");
const finalContinue = document.getElementById("finalContinue");

const hintText = document.getElementById("hintText");


// Stage Tracker
// intro1 → intro2 → message → rules
let stage = "intro1";

let buttonsVisible = false;
let pausedAt4 = false;


/* Hide initially */
btnBox.style.display = "none";
tapContinue.style.display = "none";
finalContinue.style.display = "none";


/* Show Buttons at 9s (Intro 1) */
video.addEventListener("timeupdate", () => {

  if(stage === "intro1" && video.currentTime >= 9 && !buttonsVisible){

    btnBox.style.display = "flex";

    btnBox.style.animation = "none";
    btnBox.offsetHeight;

    btnBox.style.animation = "mistIn 1.6s forwards";

    buttonsVisible = true;
  }

});


/* Pause Intro 2 at 4s */
video.addEventListener("timeupdate", () => {

  if(stage === "intro2" && !pausedAt4 && video.currentTime >= 4){

    video.pause();

    tapContinue.style.display = "block";

    pausedAt4 = true;
  }

});


/* When Video Ends */
video.addEventListener("ended", () => {

  /* After INTRO 2 → Show Investigation Message */
  if(stage === "intro2"){

    finalMessage.classList.add("show");
    finalContinue.style.display = "block";

    stage = "message";
    return;
  }


  /* After RULES → Show Proceed Screen */
  if(stage === "rules"){

    proceedScreen.classList.add("show");

    stage = "proceed";
    return;
  }


  /* After DOOR 1 ends (optional future use) */
  if(stage === "door1"){

    console.log("Door 1 finished");
    // Later: go to Door 2

    return;
  }

});


/* Admin */
adminBtn.addEventListener("click", () => {

  adminLogin.classList.add("show");

  adminPass.value = "";
  loginError.innerText = "";

  adminPass.focus();

});



/* Enter Case → Intro 2 */
candidateBtn.addEventListener("click", () => {

  stage = "intro2";
  pausedAt4 = false;

  btnBox.style.display = "none";
  buttonsVisible = false;


  // Fade Out
  video.classList.add("video-fade-out");


  setTimeout(() => {

    video.src = "videos/INTRO_2.mp4";
    video.load();

    video.classList.remove("video-fade-out");
    video.classList.add("video-fade-in");

    video.play();

  },800);

});


/* Resume Intro 2 */
tapContinue.addEventListener("click", () => {

  tapContinue.style.display = "none";

  video.play();

});


/* Message → Rules */
finalContinue.addEventListener("click", () => {

  finalContinue.style.display = "none";
  finalMessage.classList.remove("show");

  stage = "rules";


  video.src = "videos/RULES_VIDEO.mp4";
  video.load();

  video.classList.remove("video-fade-out");
  video.classList.add("video-fade-in");

  video.play();

});
/* Start Mission → Open Door 1 */

startMissionBtn.addEventListener("click", () => {

  const teamName = teamNameInput.value.trim();
  const leader = leaderInput.value.trim();
  const members = membersInput.value.trim();

  if(teamName === "" || leader === ""){
    alert("Please fill Team Name and Leader Name");
    return;
  }

  // Create team object
  const teamData = {
    teamName,
    leader,
    members,
    startTime: new Date().toLocaleString(),
    endTime: "",              // ✅ ADD
    status: "Started - Door 1",
    retryCount: 0
  };


  // Get teams
  let teams = JSON.parse(localStorage.getItem("teams")) || [];

  teams.push(teamData);

  // Save index of current team
  const currentIndex = teams.length - 1;
  localStorage.setItem("currentTeamIndex", currentIndex);

  localStorage.setItem("teams", JSON.stringify(teams));


  // Hide form
  teamForm.classList.remove("show");

  // Update stage
  stage = "door1";

  // Fade out current screen
  video.classList.add("video-fade-out");


  // After fade → play Door 1
  setTimeout(() => {

    video.src = "videos/DOOR_1.mp4";
    video.currentTime = 0;
    video.load();

    video.classList.remove("video-fade-out");
    video.classList.add("video-fade-in");

    video.play();

  }, 800);

});


/* Proceed to Registration */
proceedBtn.addEventListener("click", () => {

  proceedScreen.classList.remove("show");

  teamForm.classList.add("show");

  stage = "form";

});
/* Admin Login */

const ADMIN_PASSWORD = "escape123"; // 🔐 Change this

loginBtn.addEventListener("click", () => {

  if(adminPass.value === ADMIN_PASSWORD){

    window.location.href = "admin.html";

  }else{

    loginError.innerText = "Wrong Password ❌";

    adminPass.value = "";
    adminPass.focus();
  }

});
/* ============================
   QUIZ SYSTEM AFTER DOOR_1
============================ */

// Quiz Data (from your document)

const questions = [

{
  q: "If 3+4=21, 4+5=36, and 5+6=55, then 6+7=?",
  Hint: "Multiply the sum by the first number of the pair",
  options: ["65","91","78","84"],
  answer: "78"
},

{
  q: "I have a neck but no head, and I wear a cap but have no hair.",
  Hint: "You might find me in a fridge or a bar",
  options: ["Pen","Bottle","Tree","Lamp"],
  answer: "Bottle"
},

{
  q: "I have a thumb and four fingers but no flesh.",
  Hint: "You wear me to protect your hands in the lab",
  options: ["Glove","Shoe","Ring","Hat"],
  answer: "Glove"
},

{
  q: "A man is looking at a photo of his brother. Who is the father of the man's brother's father?",
  Hint: "Simplify the phrase brother's father first",
  options: ["Uncle","Father","Cousin","His Grandfather"],
  answer: "His Grandfather"
},

{
  q: "A is father of B, but B is not son of A.",
  Hint: "Consider the other gender.",
  options: ["Daughter","Nephew","Friend","Cousin"],
  answer: "Daughter"
},

{
  q: "A clock strikes 4 in 6 seconds. How many seconds will it take to strike 8?",
  Hint: "Remember: Intervals = Strikes - 1. Time is 6 / (4-1) per interval",
  options: ["12s","14s","16s","10s"],
  answer: "14s"
},

{
  q: "What is the next number in the sequence: 1, 11, 21, 1211, 111221, __?",
  options: ["221111","121212","312211","111111"],
  answer: "312211"
},

{
  q: "What is the next letter in this sequence: O, T, T, F, F, S, S, E, N, ...?O T T F F S S E N ?",
  options: ["E","S","F","T"],
  answer: "T"
},

{
  q: "To unlock the keypad, you must complete the sequence: J, F, M, A, M, J, J, __, __. What are the next two characters?",
  Hint: "Look at the months on a calendar",
  options: ["J A","M J","S O","A S"],
  answer: "A S"
},

{
  q: "I am a device that allows current to flow in only one direction, acting like a one-way valve for electrons. What am I?",
  Hint:"My symbol looks like an arrow hitting a wall",
  options: ["Diode","Resistor","IC","Transistor"],
  answer: "Diode"
},

{
  q:"I am the 'Silicon Valley of India.' I house the most R&D centres in the country. Which city am I?",
  Hint: "Think of the traffic and the pub capital",
  options: ["Delhi","Chennai","Bengaluru","Mumbai"],
  answer: "Bengaluru"
},

{
  q: "In early 2026, which social media giant rebranded its AI assistant to 'Llama-V'? ",
  options: ["Meta","Google","Apple","Amazon"],
  answer: "Meta"
},

{
  q: "I am an odd number. Take away one letter, and I become even. What number am I?",
  options: ["Nine","Seven","Five","Three"],
  answer: "Seven"
},

{
  q: "Which Indian state became the first to implement a 'State AI Policy' for ethical governance in 2026?",
  Hint:"Its capital is Hyderabad",
  options: ["Kerala","Gujarat","Telangana","Punjab"],
  answer: "Telangana"
},

{
  q: "What building has the most stories?",
  Hint: "It doesn't need an elevator to get to the ending",
  options: ["School","Hospital","Mall","Library"],
  answer: "Library"
}

];



// Elements

const quizBox = document.getElementById("quizBox");
const caseNumber = document.getElementById("caseNumber");
const questionText = document.getElementById("questionText");
const optionsBox = document.getElementById("optionsBox");

const nextBtn = document.getElementById("nextBtn");
const solveBtn = document.getElementById("solveBtn");


let currentQuestion = 0;
let userAnswers = [];


/* Load Question */

function loadQuestion(){

  const q = questions[currentQuestion];

  caseNumber.innerText =
    "Case No. " + (currentQuestion + 1);

  questionText.innerText = q.q;

  // Show hint
  if(q.Hint){
    hintText.innerText = "💡 Hint: " + q.Hint;
    hintText.style.display = "block";
  }else{
    hintText.style.display = "none";
  }


  optionsBox.innerHTML = "";

  q.options.forEach(opt => {

    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.innerText = opt;

    btn.onclick = () => selectOption(opt);

    optionsBox.appendChild(btn);
  });


  // Last question check
  if(currentQuestion === questions.length - 1){
    nextBtn.style.display = "none";
    solveBtn.style.display = "block";
  }else{
    nextBtn.style.display = "block";
    solveBtn.style.display = "none";
  }
}


/* Select Option */
function selectOption(selected){

  // Save answer
  userAnswers[currentQuestion] = selected;

  // Disable buttons
  document.querySelectorAll(".option-btn").forEach(btn => {
    btn.disabled = true;
    btn.style.opacity = "0.6";

    // Highlight selected (optional)
    if(btn.innerText === selected){
      btn.style.border = "2px solid #00ffcc";
    }
  });
}


/* Next */

nextBtn.addEventListener("click", ()=>{

  currentQuestion++;
  loadQuestion();

});


/* Solve */

/* =============================
   SOLVE CASE RESULT
============================= */

const resultPanel = document.getElementById("resultPanel");
const caseStatus = document.getElementById("caseStatus");
const scoreText = document.getElementById("scoreText");
const answerList = document.getElementById("answerList");
const resultButtons = document.getElementById("resultButtons");


solveBtn.addEventListener("click", ()=>{
  // Save end time
  let teams = JSON.parse(localStorage.getItem("teams")) || [];

  let index = localStorage.getItem("currentTeamIndex");

  if(index !== null && teams[index]){

    // Save End Time
    teams[index].endTime = new Date().toLocaleString();

    // Save Score
    teams[index].score = 0;

    questions.forEach((q,i)=>{
      if(userAnswers[i] === q.answer){
        teams[index].score++;
      }
    });

    // Status
    if(teams[index].score === questions.length){
      teams[index].status = "Completed - Door 1";
    }else{
      teams[index].status = "Pending - Retry";
    }

    localStorage.setItem("teams", JSON.stringify(teams));
  }

  let score = 0;

  // Count correct answers
  questions.forEach((q,i)=>{

    if(userAnswers[i] === q.answer){
      score++;
    }

  });

  // Hide quiz
  quizBox.style.display = "none";

  // Show result
  resultPanel.style.display = "flex";

  // Score text
  scoreText.innerText =
    `You solved ${score} out of ${questions.length}`;

  // Evidence list
  answerList.innerHTML = "";

  questions.forEach((q,i)=>{

    const div = document.createElement("div");

    div.innerText =
      `#${i+1} : ${userAnswers[i] || "Not Answered"}`;

    answerList.appendChild(div);

  });

  // Clear buttons
  resultButtons.innerHTML = "";


  /* ======================
     CASE STATUS
  ===================== */

  if(score === questions.length){

    // All Correct
    caseStatus.innerText = "CASE CLOSED";

    const nextBtn = document.createElement("button");

    nextBtn.className = "result-btn btn-success";
    nextBtn.innerText = "ENTER NEXT CHAMBER";

    nextBtn.onclick = ()=>{
      alert("Next Chamber Coming Soon 🚀");
    };

    resultButtons.appendChild(nextBtn);

  }else{

    // Some Wrong
    caseStatus.innerText = "CASE PENDING";

    const retryBtn = document.createElement("button");

    retryBtn.className = "result-btn btn-retry";
    retryBtn.innerText = "RETRY LEVEL 1";

    retryBtn.onclick = ()=>{
      
      // Increase Retry Count
      let teams = JSON.parse(localStorage.getItem("teams")) || [];
      let index = localStorage.getItem("currentTeamIndex");

      if(index !== null && teams[index]){
        teams[index].retryCount++;
        localStorage.setItem("teams", JSON.stringify(teams));
      }
      // Reset quiz
      currentQuestion = 0;
      userAnswers = [];

      // Hide result screen
      resultPanel.style.display = "none";

      // Show quiz again
      quizBox.style.display = "flex";

      // Reset buttons
      nextBtn.style.display = "block";
      solveBtn.style.display = "none";

      // Load first question
      loadQuestion();

    };



    const restrictedBtn = document.createElement("button");

    restrictedBtn.className = "result-btn btn-danger";
    restrictedBtn.innerText = "ENTER NEXT CHAMBER (LOCKED)";


    resultButtons.appendChild(retryBtn);
    resultButtons.appendChild(restrictedBtn);

  }

});



/* ============================
   SHOW QUIZ AFTER DOOR_1
============================ */

video.addEventListener("ended", ()=>{

  if(video.src.includes("DOOR_1")){

    currentQuestion = 0;
    userAnswers = []; // reset answers

    quizBox.style.display = "flex";
    loadQuestion();
  } 
});
