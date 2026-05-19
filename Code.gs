// NEET Preparer - Google Apps Script Backend

const SHEET_NAME = 'UserData';
const RESPONSES_SHEET = 'Responses';

// Initialize sheets if they don't exist
function initializeSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  
  if (!ss.getSheetByName(SHEET_NAME)) {
    const sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(['Email', 'Name', 'Level', 'XP', 'Accuracy', 'TotalTests', 'BestScore', 'TestsToday', 'LastTestDate', 'PhysicsAttempts', 'ChemistryAttempts', 'BiologyAttempts']);
  }
  
  if (!ss.getSheetByName(RESPONSES_SHEET)) {
    const sheet = ss.insertSheet(RESPONSES_SHEET);
    sheet.appendRow(['Email', 'Subject', 'Attempt', 'Score', 'Correct', 'Total', 'XPEarned', 'Timestamp', 'Answers']);
  }
}

// Save or update user data
function saveUserData(email, name, level, xp, accuracy, totalTests, bestScore, testsToday, physicsAttempts, chemistryAttempts, biologyAttempts) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME);
  
  if (!sheet) initializeSheets();
  
  const data = sheet.getDataRange().getValues();
  let found = false;
  
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === email) {
      sheet.getRange(i + 1, 1, 1, 12).setValues([[
        email, name, level, xp, accuracy, totalTests, bestScore, testsToday, new Date().toISOString().split('T')[0],
        physicsAttempts, chemistryAttempts, biologyAttempts
      ]]);
      found = true;
      break;
    }
  }
  
  if (!found) {
    sheet.appendRow([
      email, name, level, xp, accuracy, totalTests, bestScore, testsToday, new Date().toISOString().split('T')[0],
      physicsAttempts, chemistryAttempts, biologyAttempts
    ]);
  }
}

// Get user data
function getUserData(email) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME);
  
  if (!sheet) return null;
  
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === email) {
      return {
        email: data[i][0],
        name: data[i][1],
        level: data[i][2],
        xp: data[i][3],
        accuracy: data[i][4],
        totalTests: data[i][5],
        bestScore: data[i][6],
        testsToday: data[i][7],
        lastTestDate: data[i][8],
        physicsAttempts: data[i][9],
        chemistryAttempts: data[i][10],
        biologyAttempts: data[i][11]
      };
    }
  }
  return null;
}

// Save test response
function saveTestResponse(email, subject, attempt, score, correct, total, xpEarned, answers) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(RESPONSES_SHEET);
  
  if (!sheet) initializeSheets();
  
  sheet.appendRow([
    email,
    subject,
    attempt,
    score,
    correct,
    total,
    xpEarned,
    new Date().toISOString(),
    JSON.stringify(answers)
  ]);
}

// Get all responses for a user
function getUserResponses(email) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(RESPONSES_SHEET);
  
  if (!sheet) return [];
  
  const data = sheet.getDataRange().getValues();
  const responses = [];
  
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === email) {
      responses.push({
        subject: data[i][1],
        attempt: data[i][2],
        score: data[i][3],
        correct: data[i][4],
        total: data[i][5],
        xpEarned: data[i][6],
        timestamp: data[i][7],
        answers: JSON.parse(data[i][8])
      });
    }
  }
  
  return responses;
}

// Web app entry point
function doGet(e) {
  return HtmlService.createHtmlOutput(getHtml())
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function getHtml() {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>NEET Preparer</title>
        <style>
            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
            }

            body {
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                background: linear-gradient(135deg, #d4fc79 0%, #96e6a1 100%);
                min-height: 100vh;
                padding: 20px;
                color: #1e293b;
            }

            .container {
                max-width: 900px;
                margin: 0 auto;
                background: white;
                border-radius: 16px;
                box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
                padding: 30px;
            }

            .screen { display: none; }
            .screen.active { display: block; }

            .header {
                text-align: center;
                margin-bottom: 30px;
            }

            .header h1 {
                font-size: 32px;
                color: #2563eb;
                margin-bottom: 10px;
            }

            .header p {
                font-size: 16px;
                color: #64748b;
            }

            .form-group {
                margin-bottom: 20px;
            }

            .form-group label {
                display: block;
                margin-bottom: 8px;
                font-weight: 600;
                color: #2c3e50;
            }

            .form-group input {
                width: 100%;
                padding: 12px;
                border: 2px solid #e2e8f0;
                border-radius: 8px;
                font-size: 16px;
                transition: border-color 0.3s;
            }

            .form-group input:focus {
                outline: none;
                border-color: #2563eb;
                box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
            }

            .btn {
                padding: 12px 24px;
                border: none;
                border-radius: 8px;
                font-size: 16px;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s;
            }

            .btn-primary {
                background: #2563eb;
                color: white;
                width: 100%;
            }

            .btn-primary:hover {
                background: #1d4ed8;
                transform: translateY(-2px);
            }

            .btn-logout {
                background: #ef4444;
                color: white;
                padding: 8px 16px;
                font-size: 14px;
            }

            .user-info {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 30px;
                padding: 15px;
                background: #f0f9ff;
                border-radius: 8px;
            }

            .subject-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                gap: 20px;
                margin-bottom: 30px;
            }

            .subject-card {
                background: linear-gradient(135deg, #96e6a1 0%, #d4fc79 100%);
                padding: 30px;
                border-radius: 12px;
                text-align: center;
                cursor: pointer;
                transition: transform 0.3s;
            }

            .subject-card:hover {
                transform: translateY(-5px);
            }

            .subject-icon {
                font-size: 48px;
                margin-bottom: 10px;
            }

            .subject-card h3 {
                font-size: 24px;
                margin-bottom: 10px;
            }

            .question-card {
                background: #f8fafc;
                padding: 20px;
                border-radius: 12px;
                margin-bottom: 20px;
            }

            .question-text {
                font-size: 18px;
                font-weight: 600;
                margin-bottom: 20px;
                line-height: 1.5;
            }

            .options-list {
                list-style: none;
            }

            .option-item {
                background: white;
                border: 2px solid #e2e8f0;
                border-radius: 8px;
                padding: 15px;
                margin-bottom: 12px;
                cursor: pointer;
                transition: all 0.2s;
            }

            .option-item:hover {
                border-color: #2563eb;
                background: #eff6ff;
            }

            .option-item.selected {
                border-color: #2563eb;
                background: #dbeafe;
                font-weight: 600;
            }

            .stats-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                gap: 15px;
                margin-bottom: 30px;
            }

            .stat-card {
                background: linear-gradient(135deg, #96e6a1 0%, #d4fc79 100%);
                padding: 20px;
                border-radius: 12px;
                text-align: center;
            }

            .stat-card h3 {
                font-size: 14px;
                color: #64748b;
                margin-bottom: 10px;
            }

            .stat-value {
                font-size: 28px;
                font-weight: bold;
                color: #2563eb;
            }

            .timer {
                font-size: 24px;
                font-weight: bold;
                color: #dc2626;
                margin-bottom: 20px;
                text-align: center;
            }

            .progress-bar {
                width: 100%;
                height: 8px;
                background: #e2e8f0;
                border-radius: 4px;
                margin-bottom: 20px;
                overflow: hidden;
            }

            .progress-fill {
                height: 100%;
                background: #2563eb;
                transition: width 0.3s;
            }

            .results-container {
                text-align: center;
            }

            .score-circle {
                width: 200px;
                height: 200px;
                border-radius: 50%;
                background: linear-gradient(135deg, #96e6a1 0%, #d4fc79 100%);
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 60px;
                font-weight: bold;
                color: #2563eb;
                margin: 30px auto;
            }

            .btn-group {
                display: flex;
                gap: 10px;
                justify-content: center;
                margin-top: 20px;
            }

            .btn-group .btn {
                flex: 1;
                max-width: 200px;
            }
        </style>
    </head>
    <body>
        <!-- Login Screen -->
        <div id="loginScreen" class="screen active">
            <div class="container">
                <div class="header">
                    <h1>🎓 NEET Preparer</h1>
                    <p>Master NEET with Smart Learning</p>
                </div>
                <form onsubmit="handleLogin(event)">
                    <div class="form-group">
                        <label for="nameInput">Full Name</label>
                        <input type="text" id="nameInput" placeholder="Enter your name" required>
                    </div>
                    <div class="form-group">
                        <label for="emailInput">Email Address</label>
                        <input type="email" id="emailInput" placeholder="Enter your email" required>
                    </div>
                    <button type="submit" class="btn btn-primary">Start Learning</button>
                </form>
            </div>
        </div>

        <!-- Dashboard Screen -->
        <div id="dashboardScreen" class="screen">
            <div class="container">
                <div class="user-info">
                    <div>
                        <strong id="userName">User</strong>
                        <p style="font-size: 14px; color: #64748b;" id="userEmail">email@example.com</p>
                    </div>
                    <div style="text-align: right;">
                        <div>Level <strong id="levelDisplay">1</strong></div>
                        <div style="font-size: 14px; color: #64748b;" id="xpDisplay">0 XP</div>
                    </div>
                    <button class="btn btn-logout" onclick="handleLogout()">Logout</button>
                </div>

                <div class="stats-grid">
                    <div class="stat-card">
                        <h3>Tests Today</h3>
                        <div class="stat-value" id="testsToday">0/2</div>
                    </div>
                    <div class="stat-card">
                        <h3>Accuracy</h3>
                        <div class="stat-value" id="accuracy">0%</div>
                    </div>
                    <div class="stat-card">
                        <h3>Best Score</h3>
                        <div class="stat-value" id="bestScore">0%</div>
                    </div>
                </div>

                <h2 style="margin-bottom: 20px;">Select a Subject</h2>
                <div class="subject-grid" id="subjectGrid"></div>
            </div>
        </div>

        <!-- Quiz Screen -->
        <div id="quizScreen" class="screen">
            <div class="container">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                    <h2 id="subjectTitle">Physics</h2>
                    <div class="timer" id="timer">30:00</div>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" id="progressFill"></div>
                </div>
                <div id="questionsContainer"></div>
                <div style="display: flex; justify-content: space-between; gap: 10px; margin-top: 30px;">
                    <button class="btn btn-primary" onclick="previousQuestion()" style="max-width: 150px;">← Previous</button>
                    <div style="text-align: center; font-weight: bold;" id="questionIndicator">1/10</div>
                    <button class="btn btn-primary" onclick="nextQuestion()" style="max-width: 150px;">Next →</button>
                </div>
                <button class="btn btn-primary" onclick="submitTest()" style="margin-top: 20px; max-width: 300px; margin-left: auto; margin-right: auto;">Submit Test</button>
            </div>
        </div>

        <!-- Results Screen -->
        <div id="resultsScreen" class="screen">
            <div class="container results-container">
                <h1 style="color: #2563eb; margin-bottom: 10px;">Test Complete! 🎉</h1>
                <p id="subjectResult" style="color: #64748b; margin-bottom: 30px;">Physics Test Results</p>
                <div class="score-circle" id="scoreCircle">75%</div>
                <h2 id="scoreMessage" style="margin-bottom: 30px;">Great Job!</h2>
                <div class="stats-grid">
                    <div class="stat-card">
                        <h3>Questions</h3>
                        <div class="stat-value" id="correctAnswers">7/10</div>
                    </div>
                    <div class="stat-card">
                        <h3>XP Earned</h3>
                        <div class="stat-value" id="xpEarned">+350 XP</div>
                    </div>
                    <div class="stat-card">
                        <h3>Time Taken</h3>
                        <div class="stat-value" id="timeTaken">15:42</div>
                    </div>
                </div>
                <div id="levelUpNotif" style="display: none; background: #fef9c3; padding: 20px; border-radius: 8px; margin: 20px 0;">
                    <h3 style="color: #854d0e;">🎊 Level Up!</h3>
                    <p style="color: #854d0e;">You've reached Level <span id="newLevel">2</span></p>
                </div>
                <div class="btn-group">
                    <button class="btn btn-primary" onclick="goToDashboard()">Back to Dashboard</button>
                    <button class="btn btn-primary" onclick="retakeTest()">Retake Test</button>
                </div>
            </div>
        </div>

        <script>
            let currentUser = null;
            let currentSubject = null;
            let currentQuestionIndex = 0;
            let timeLeft = 1800;
            let timerInterval = null;
            let startTime = null;
            let testAnswers = {};
            let currentQuestions = [];

            const questions = {
                Physics: [
                    {
                        text: "What is the SI unit of force?",
                        options: ["Dyne", "Newton", "Erg", "Joule"],
                        correct: 1
                    },
                    {
                        text: "The velocity of light is:",
                        options: ["3 × 10^7 m/s", "3 × 10^8 m/s", "3 × 10^9 m/s", "3 × 10^6 m/s"],
                        correct: 1
                    },
                    {
                        text: "What is Newton's first law of motion?",
                        options: ["F = ma", "An object at rest stays at rest", "Action = Reaction", "None of these"],
                        correct: 1
                    },
                    {
                        text: "The SI unit of energy is:",
                        options: ["Erg", "Watt", "Joule", "Newton"],
                        correct: 2
                    },
                    {
                        text: "What is the value of gravitational constant G?",
                        options: ["6.67 × 10^-10", "6.67 × 10^-11", "6.67 × 10^-12", "6.67 × 10^-9"],
                        correct: 1
                    },
                    {
                        text: "The SI unit of pressure is:",
                        options: ["Bar", "Pascal", "Atmosphere", "Torr"],
                        correct: 1
                    },
                    {
                        text: "What is the SI unit of frequency?",
                        options: ["Radian", "Hertz", "Radian/sec", "Second"],
                        correct: 1
                    },
                    {
                        text: "The refractive index of water is approximately:",
                        options: ["1.33", "1.5", "1.0", "1.73"],
                        correct: 0
                    },
                    {
                        text: "What is the SI unit of power?",
                        options: ["Joule", "Newton", "Watt", "Volt"],
                        correct: 2
                    },
                    {
                        text: "The speed of sound in air at 20°C is approximately:",
                        options: ["300 m/s", "330 m/s", "340 m/s", "350 m/s"],
                        correct: 2
                    }
                ],
                Chemistry: [
                    {
                        text: "What is the atomic number of Carbon?",
                        options: ["4", "6", "8", "12"],
                        correct: 1
                    },
                    {
                        text: "What is the pH of pure water at 25°C?",
                        options: ["6", "7", "8", "5"],
                        correct: 1
                    },
                    {
                        text: "The molecular formula of glucose is:",
                        options: ["C5H10O5", "C6H12O6", "C7H14O7", "C4H8O4"],
                        correct: 1
                    },
                    {
                        text: "Which gas is used for welding?",
                        options: ["Oxygen", "Nitrogen", "Acetylene", "Helium"],
                        correct: 2
                    },
                    {
                        text: "What is the valency of carbon?",
                        options: ["2", "3", "4", "5"],
                        correct: 2
                    },
                    {
                        text: "The compound with ionic bond is:",
                        options: ["CO2", "NH3", "NaCl", "O2"],
                        correct: 2
                    },
                    {
                        text: "What is the chemical formula of rust?",
                        options: ["Fe2O3", "FeO", "Fe3O4", "Fe2O3·xH2O"],
                        correct: 0
                    },
                    {
                        text: "The SI unit of concentration is:",
                        options: ["Ppm", "Molarity", "Mole/liter", "Both B and C"],
                        correct: 3
                    },
                    {
                        text: "What is the boiling point of water?",
                        options: ["90°C", "100°C", "110°C", "98°C"],
                        correct: 1
                    },
                    {
                        text: "The general formula of alkanes is:",
                        options: ["CnH2n", "CnH2n+2", "CnH2n-2", "Cn H2n+1"],
                        correct: 1
                    }
                ],
                Biology: [
                    {
                        text: "How many chambers does a human heart have?",
                        options: ["2", "3", "4", "5"],
                        correct: 2
                    },
                    {
                        text: "What is the function of mitochondria?",
                        options: ["Protein synthesis", "Energy production", "Photosynthesis", "Storage"],
                        correct: 1
                    },
                    {
                        text: "The powerhouse of the cell is:",
                        options: ["Nucleus", "Ribosome", "Mitochondria", "Chloroplast"],
                        correct: 2
                    },
                    {
                        text: "How many chromosomes does a human have?",
                        options: ["23", "46", "48", "92"],
                        correct: 1
                    },
                    {
                        text: "The basic unit of life is:",
                        options: ["Atom", "Molecule", "Cell", "Organ"],
                        correct: 2
                    },
                    {
                        text: "What is the function of hemoglobin?",
                        options: ["Digestion", "Oxygen transport", "Muscle contraction", "Bone formation"],
                        correct: 1
                    },
                    {
                        text: "Photosynthesis occurs mainly in:",
                        options: ["Stem", "Root", "Leaf", "Flower"],
                        correct: 2
                    },
                    {
                        text: "The enzyme that breaks down lactose is:",
                        options: ["Pepsin", "Lactase", "Amylase", "Protease"],
                        correct: 1
                    },
                    {
                        text: "What percentage of human body is water?",
                        options: ["50%", "60%", "70%", "80%"],
                        correct: 2
                    },
                    {
                        text: "The smallest bone in human body is:",
                        options: ["Stapes", "Malleus", "Incus", "Vomer"],
                        correct: 0
                    }
                ]
            };

            function handleLogin(event) {
                event.preventDefault();
                const name = document.getElementById('nameInput').value;
                const email = document.getElementById('emailInput').value;
                
                currentUser = { name, email };
                loadUserData(email, name);
                showScreen('dashboardScreen');
            }

            function loadUserData(email, name) {
                google.script.run.withSuccessHandler(function(data) {
                    if (data) {
                        currentUser = data;
                    } else {
                        currentUser = {
                            email: email,
                            name: name,
                            level: 1,
                            xp: 0,
                            accuracy: 0,
                            totalTests: 0,
                            bestScore: 0,
                            testsToday: 0,
                            physicsAttempts: 0,
                            chemistryAttempts: 0,
                            biologyAttempts: 0
                        };
                    }
                    updateDashboard();
                }).getUserData(email);
            }

            function updateDashboard() {
                document.getElementById('userName').textContent = currentUser.name;
                document.getElementById('userEmail').textContent = currentUser.email;
                document.getElementById('levelDisplay').textContent = currentUser.level || 1;
                document.getElementById('xpDisplay').textContent = (currentUser.xp || 0) + ' XP';
                document.getElementById('testsToday').textContent = (currentUser.testsToday || 0) + '/2';
                document.getElementById('accuracy').textContent = (currentUser.accuracy || 0) + '%';
                document.getElementById('bestScore').textContent = (currentUser.bestScore || 0) + '%';
                
                const subjectGrid = document.getElementById('subjectGrid');
                subjectGrid.innerHTML = '';
                
                ['Physics', 'Chemistry', 'Biology'].forEach(subject => {
                    const attempts = currentUser[subject.toLowerCase() + 'Attempts'] || 0;
                    const card = document.createElement('div');
                    card.className = 'subject-card';
                    card.onclick = () => startTest(subject);
                    card.innerHTML = `
                        <div class="subject-icon">${subject === 'Physics' ? '⚛️' : subject === 'Chemistry' ? '🧪' : '🧬'}</div>
                        <h3>${subject}</h3>
                        <p>Attempt ${attempts + 1}</p>
                    `;
                    subjectGrid.appendChild(card);
                });
            }

            function startTest(subject) {
                if (currentUser.testsToday >= 2) {
                    alert('You have reached your 2 tests per day limit. Come back tomorrow!');
                    return;
                }
                
                currentSubject = subject;
                currentQuestionIndex = 0;
                testAnswers = {};
                timeLeft = 1800;
                startTime = new Date();
                
                // Shuffle questions
                currentQuestions = [...questions[subject]].sort(() => Math.random() - 0.5);
                
                showScreen('quizScreen');
                document.getElementById('subjectTitle').textContent = subject;
                renderQuestion();
                startTimer();
            }

            function startTimer() {
                if (timerInterval) clearInterval(timerInterval);
                timerInterval = setInterval(() => {
                    timeLeft--;
                    const mins = Math.floor(timeLeft / 60);
                    const secs = timeLeft % 60;
                    document.getElementById('timer').textContent = `${mins}:${secs.toString().padStart(2, '0')}`;
                    
                    if (timeLeft <= 0) {
                        clearInterval(timerInterval);
                        submitTest();
                    }
                }, 1000);
            }

            function renderQuestion() {
                const question = currentQuestions[currentQuestionIndex];
                const container = document.getElementById('questionsContainer');
                container.innerHTML = '';
                
                const card = document.createElement('div');
                card.className = 'question-card';
                card.innerHTML = `
                    <div class="question-text">${question.text}</div>
                    <ul class="options-list">
                        ${question.options.map((opt, idx) => `
                            <li class="option-item ${testAnswers[currentQuestionIndex] === idx ? 'selected' : ''}" onclick="selectAnswer(${idx})">
                                <strong>${String.fromCharCode(65 + idx)}.</strong> ${opt}
                            </li>
                        `).join('')}
                    </ul>
                `;
                container.appendChild(card);
                
                document.getElementById('questionIndicator').textContent = `${currentQuestionIndex + 1}/${currentQuestions.length}`;
                document.getElementById('progressFill').style.width = ((currentQuestionIndex + 1) / currentQuestions.length) * 100 + '%';
            }

            function selectAnswer(idx) {
                testAnswers[currentQuestionIndex] = idx;
                renderQuestion();
            }

            function previousQuestion() {
                if (currentQuestionIndex > 0) {
                    currentQuestionIndex--;
                    renderQuestion();
                }
            }

            function nextQuestion() {
                if (currentQuestionIndex < currentQuestions.length - 1) {
                    currentQuestionIndex++;
                    renderQuestion();
                }
            }

            function submitTest() {
                clearInterval(timerInterval);
                let correct = 0;
                let answered = 0;
                
                currentQuestions.forEach((q, idx) => {
                    if (testAnswers[idx] !== undefined) {
                        answered++;
                        if (testAnswers[idx] === q.correct) correct++;
                    }
                });
                
                const score = Math.round((correct / currentQuestions.length) * 100);
                const xpEarned = Math.round(score * 0.5);
                const timeTaken = Math.floor((new Date() - startTime) / 1000);
                const mins = Math.floor(timeTaken / 60);
                const secs = timeTaken % 60;
                
                // Update user data
                const newXp = (currentUser.xp || 0) + xpEarned;
                const newLevel = Math.floor(newXp / 200) + 1;
                const oldLevel = currentUser.level || 1;
                const newAccuracy = currentUser.totalTests > 0 
                    ? Math.round(((currentUser.totalTests * currentUser.accuracy + score) / (currentUser.totalTests + 1)))
                    : score;
                const newBestScore = Math.max(currentUser.bestScore || 0, score);
                
                currentUser.level = newLevel;
                currentUser.xp = newXp;
                currentUser.accuracy = newAccuracy;
                currentUser.totalTests = (currentUser.totalTests || 0) + 1;
                currentUser.bestScore = newBestScore;
                currentUser.testsToday = (currentUser.testsToday || 0) + 1;
                currentUser[currentSubject.toLowerCase() + 'Attempts'] = (currentUser[currentSubject.toLowerCase() + 'Attempts'] || 0) + 1;
                
                // Save to Google Sheets
                google.script.run.saveUserData(
                    currentUser.email, currentUser.name, newLevel, newXp, newAccuracy,
                    currentUser.totalTests, newBestScore, currentUser.testsToday,
                    currentUser.physicsAttempts, currentUser.chemistryAttempts, currentUser.biologyAttempts
                );
                
                google.script.run.saveTestResponse(
                    currentUser.email, currentSubject, currentUser[currentSubject.toLowerCase() + 'Attempts'],
                    score, correct, currentQuestions.length, xpEarned, JSON.stringify(testAnswers)
                );
                
                // Show results
                document.getElementById('scoreCircle').textContent = score + '%';
                document.getElementById('subjectResult').textContent = currentSubject + ' Test Results';
                document.getElementById('correctAnswers').textContent = correct + '/' + currentQuestions.length;
                document.getElementById('xpEarned').textContent = '+' + xpEarned + ' XP';
                document.getElementById('timeTaken').textContent = mins + ':' + secs.toString().padStart(2, '0');
                
                if (score >= 80) {
                    document.getElementById('scoreMessage').textContent = 'Excellent!';
                } else if (score >= 60) {
                    document.getElementById('scoreMessage').textContent = 'Good Job!';
                } else {
                    document.getElementById('scoreMessage').textContent = 'Keep Practicing!';
                }
                
                if (newLevel > oldLevel) {
                    document.getElementById('levelUpNotif').style.display = 'block';
                    document.getElementById('newLevel').textContent = newLevel;
                } else {
                    document.getElementById('levelUpNotif').style.display = 'none';
                }
                
                showScreen('resultsScreen');
            }

            function goToDashboard() {
                showScreen('dashboardScreen');
                updateDashboard();
            }

            function retakeTest() {
                startTest(currentSubject);
            }

            function handleLogout() {
                currentUser = null;
                currentSubject = null;
                document.getElementById('nameInput').value = '';
                document.getElementById('emailInput').value = '';
                showScreen('loginScreen');
            }

            function showScreen(screenId) {
                document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
                document.getElementById(screenId).classList.add('active');
            }
        </script>
    </body>
    </html>
  `;
}

// Initialize sheets on first run
initializeSheets();
