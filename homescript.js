let homePage = document.getElementById("homePage");
let yearPage = document.getElementById("yearPage");
let mainCard = document.getElementById("mainCard");

let username = localStorage.getItem("username");
if(username){
  document.getElementById("welcomeText").innerText =
    "Hey Welcome " + username + " 👋";
}

function showHome(){
  homePage.style.display="flex";
  yearPage.style.display="none";
}

function showNotes(){
  homePage.style.display="none";
  yearPage.style.display="flex";

  mainCard.innerHTML = `
    <h2>Select Your Year</h2>
    <button class="option-btn" onclick="notesYear(1)">1st Year</button>
    <button class="option-btn" onclick="notesYear(2)">2nd Year</button>
    <button class="option-btn" onclick="notesYear(3)">3rd Year</button>
    <button class="option-btn" onclick="notesYear(4)">4th Year</button>
  `;
}

function notesYear(year){
  if(year === 1){
    mainCard.innerHTML = `
      <h2>Select Cycle</h2>
      <button class="option-btn" onclick="selectDept('P-Cycle')">P-Cycle</button>
      <button class="option-btn" onclick="selectDept('C-Cycle')">C-Cycle</button>
      <button class="option-btn" onclick="showNotes()">⬅ Back</button>
    `;
  } else {
    let sem1 = year*2 - 1;
    let sem2 = year*2;

    mainCard.innerHTML = `
      <h2>Select Semester</h2>
      <button class="option-btn" onclick="selectDept('Sem ${sem1}')">Semester ${sem1}</button>
      <button class="option-btn" onclick="selectDept('Sem ${sem2}')">Semester ${sem2}</button>
      <button class="option-btn" onclick="showNotes()">⬅ Back</button>
    `;
  }
}

function selectDept(level){
  mainCard.innerHTML = `
    <h2>Select Department</h2>
    <button class="option-btn" onclick="selectSubject('${level}','CSE')">CSE</button>
    <button class="option-btn" onclick="selectSubject('${level}','ISE')">ISE</button>
    <button class="option-btn" onclick="selectSubject('${level}','ECE')">ECE</button>
    <button class="option-btn" onclick="showNotes()">⬅ Back</button>
  `;
}

function selectSubject(level, dept){
  mainCard.innerHTML = `
    <h2>${dept} - ${level}</h2>
    <button class="option-btn" onclick="showFiles('Maths')">Maths</button>
    <button class="option-btn" onclick="showFiles('Physics')">Physics</button>
    <button class="option-btn" onclick="showNotes()">⬅ Back</button>
  `;
}

function showFiles(subject){
  mainCard.innerHTML = `
    <h2>${subject}</h2>
    <p><a href="notes/${subject}.pdf" target="_blank">Open Notes</a></p>
    <button class="option-btn" onclick="showNotes()">⬅ Back</button>
  `;
}
function showQP(){
  homePage.style.display="none";
  yearPage.style.display="flex";

  mainCard.innerHTML = `
    <h2>Select Your Year (QP)</h2>
    <button class="option-btn" onclick="qpYear(1)">1st Year</button>
    <button class="option-btn" onclick="qpYear(2)">2nd Year</button>
    <button class="option-btn" onclick="qpYear(3)">3rd Year</button>
    <button class="option-btn" onclick="qpYear(4)">4th Year</button>
  `;
}

function qpYear(year){
  if(year === 1){
    mainCard.innerHTML = `
      <h2>Select Cycle</h2>
      <button class="option-btn" onclick="qpDept('P-Cycle')">P-Cycle</button>
      <button class="option-btn" onclick="qpDept('C-Cycle')">C-Cycle</button>
      <button class="option-btn" onclick="showQP()">⬅ Back</button>
    `;
  } else {
    let sem1 = year*2 - 1;
    let sem2 = year*2;

    mainCard.innerHTML = `
      <h2>Select Semester</h2>
      <button class="option-btn" onclick="qpDept('Sem ${sem1}')">Semester ${sem1}</button>
      <button class="option-btn" onclick="qpDept('Sem ${sem2}')">Semester ${sem2}</button>
      <button class="option-btn" onclick="showQP()">⬅ Back</button>
    `;
  }
}

function qpDept(level){
  mainCard.innerHTML = `
    <h2>Select Department</h2>
    <button class="option-btn" onclick="qpSubject('${level}','CSE')">CSE</button>
    <button class="option-btn" onclick="qpSubject('${level}','ISE')">ISE</button>
    <button class="option-btn" onclick="qpSubject('${level}','ECE')">ECE</button>
    <button class="option-btn" onclick="qpSubject('${level}','MECH')">MECH</button>
    <button class="option-btn" onclick="qpSubject('${level}','CIVIL')">CIVIL</button>
    <button class="option-btn" onclick="showQP()">⬅ Back</button>
  `;
}

function qpSubject(level, dept){
  mainCard.innerHTML = `
    <h2>${dept} - ${level} (QP)</h2>
    <button class="option-btn" onclick="qpFiles('Maths')">Maths</button>
    <button class="option-btn" onclick="qpFiles('Physics')">Physics</button>
    <button class="option-btn" onclick="qpFiles('Chemistry')">Chemistry</button>
    <button class="option-btn" onclick="showQP()">⬅ Back</button>
  `;
}

function qpFiles(subject){
  mainCard.innerHTML = `
    <h2>${subject} Question Papers</h2>

    <div class="note-card">
      <span>2023 QP</span>
      <a href="qp/${subject}_2023.pdf" target="_blank">Open</a>
    </div>

    <div class="note-card">
      <span>2022 QP</span>
      <a href="qp/${subject}_2022.pdf" target="_blank">Open</a>
    </div>

    <button class="option-btn" onclick="showQP()">⬅ Back</button>
  `;
}

function showUpload(){
  alert("Upload coming soon");
}

function showProfile(){
  window.location.href="profile.html";
}