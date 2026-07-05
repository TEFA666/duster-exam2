// ============================================================
// 1. WARNING SYSTEM
// ============================================================
function showWarning(count) {
    document.getElementById('warningOverlay').classList.add('show');
    document.getElementById('warningCountDisplay').textContent = count;
    document.body.classList.add('warning-active');
}

function closeWarning() {
    document.getElementById('warningOverlay').classList.remove('show');
    document.body.classList.remove('warning-active');
}

// ============================================================
// 2. ANTI-CHEATING
// ============================================================
(function detectDevTools() {
    setInterval(() => {
        const widthDiff = window.outerWidth - window.innerWidth;
        const heightDiff = window.outerHeight - window.innerHeight;
        if ((widthDiff > 160 || heightDiff > 160) && isExamActive) {
            triggerSecurityWarning();
        }
    }, 500);
})();

document.addEventListener('visibilitychange', function() {
    if (document.hidden && isExamActive) {
        triggerSecurityWarning();
    }
});

document.addEventListener("contextmenu", (e) => { if (isExamActive) e.preventDefault(); });
document.addEventListener('dragstart', (e) => { if (isExamActive) e.preventDefault(); });
document.addEventListener('selectstart', (e) => { if (isExamActive) e.preventDefault(); });

document.addEventListener("keydown", (e) => {
    if (!isExamActive) return;
    if (e.key === "Enter") {
        if (e.ctrlKey || e.shiftKey) { e.preventDefault(); return; }
        nextQuestion();
        return;
    }
    if (e.key === "F12" ||
        (e.ctrlKey && (e.key === "c" || e.key === "C" || e.key === "v" || e.key === "V" || e.key === "x" || e.key === "X" || e.key === "u" || e.key === "U")) ||
        (e.ctrlKey && e.shiftKey && (e.key === "I" || e.key === "i" || e.key === "J" || e.key === "j"))) {
        e.preventDefault();
        triggerSecurityWarning();
    }
});

// ============================================================
// 3. QUESTION DATA - 50 CSS Questions (English)
// ============================================================
const defaultQuestions = [
    { "q": "What does CSS stand for?", "options": ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style System", "Colorful Style Sheets"], "answer": 1, "time": 15 },
    { "q": "Which HTML tag is used to link an external CSS file?", "options": ["<css>", "<style>", "<link>", "<script>"], "answer": 2, "time": 12 },
    { "q": "Which property changes text color?", "options": ["font-color", "text-color", "color", "foreground"], "answer": 2, "time": 10 },
    { "q": "Which property changes the background color?", "options": ["bgcolor", "background-color", "color", "background"], "answer": 1, "time": 10 },
    { "q": "Which selector targets an element with id='header'?", "options": [".header", "*header", "#header", "header#"], "answer": 2, "time": 10 },
    { "q": "Which selector targets all elements with class='menu'?", "options": ["#menu", ".menu", "menu", "*menu"], "answer": 1, "time": 10 },
    { "q": "Which selector targets all paragraph elements?", "options": [".p", "#p", "p", "*p"], "answer": 2, "time": 8 },
    { "q": "Which symbol is used for class selectors?", "options": ["#", "@", ".", "&"], "answer": 2, "time": 8 },
    { "q": "Which symbol is used for ID selectors?", "options": ["#", ".", "@", "$"], "answer": 0, "time": 8 },
    { "q": "Which property changes font size?", "options": ["text-size", "font-size", "size", "text-style"], "answer": 1, "time": 10 },
    { "q": "Which property makes text bold?", "options": ["font-weight", "text-weight", "bold", "weight"], "answer": 0, "time": 10 },
    { "q": "Which value makes text bold?", "options": ["strong", "heavy", "bold", "thick"], "answer": 2, "time": 8 },
    { "q": "Which property aligns text horizontally?", "options": ["text-position", "align", "text-align", "position"], "answer": 2, "time": 10 },
    { "q": "Which value centers text?", "options": ["middle", "center", "right", "auto"], "answer": 1, "time": 8 },
    { "q": "Which property changes the font family?", "options": ["font-type", "font-family", "family", "text-font"], "answer": 1, "time": 10 },
    { "q": "Which property adds space inside an element?", "options": ["margin", "padding", "border", "spacing"], "answer": 1, "time": 10 },
    { "q": "Which property adds space outside an element?", "options": ["padding", "margin", "border", "gap"], "answer": 1, "time": 10 },
    { "q": "Which property creates a border?", "options": ["outline", "frame", "border", "line"], "answer": 2, "time": 8 },
    { "q": "Which CSS property rounds corners?", "options": ["corner-radius", "border-radius", "radius", "round"], "answer": 1, "time": 10 },
    { "q": "Which property controls element width?", "options": ["size", "width", "length", "w"], "answer": 1, "time": 8 },
    { "q": "Which property controls element height?", "options": ["size", "height", "length", "h"], "answer": 1, "time": 8 },
    { "q": "Which value hides an element?", "options": ["invisible", "hidden", "display", "remove"], "answer": 2, "time": 10 },
    { "q": "Which display value makes elements appear in a row?", "options": ["block", "inline", "hidden", "none"], "answer": 1, "time": 10 },
    { "q": "Which display value makes elements start on a new line?", "options": ["inline", "block", "flex", "row"], "answer": 1, "time": 10 },
    { "q": "Which property is used for Flexbox?", "options": ["display", "flexbox", "flex", "display"], "answer": 0, "time": 8 },
    { "q": "Which property aligns flex items horizontally?", "options": ["justify-content", "align-items", "text-align", "position"], "answer": 0, "time": 12 },
    { "q": "Which property aligns flex items vertically?", "options": ["justify-content", "align-items", "margin", "float"], "answer": 1, "time": 12 },
    { "q": "Which value centers Flexbox items horizontally?", "options": ["middle", "center", "justify-content", "align"], "answer": 1, "time": 10 },
    { "q": "Which property starts CSS Grid?", "options": ["display", "grid", "enable", "layout"], "answer": 0, "time": 8 },
    { "q": "Which property creates columns in Grid?", "options": ["grid-template-columns", "grid-columns", "columns-grid", "column-template"], "answer": 0, "time": 12 },
    { "q": "Which property changes the mouse cursor?", "options": ["mouse", "pointer", "cursor", "hand"], "answer": 2, "time": 8 },
    { "q": "Which pseudo-class applies when hovering?", "options": [":active", ":hover", ":focus", ":visited"], "answer": 1, "time": 8 },
    { "q": "Which pseudo-class applies when an input is selected?", "options": [":hover", ":active", ":focus", ":visited"], "answer": 2, "time": 8 },
    { "q": "Which pseudo-element inserts content before an element?", "options": ["::start", "::before", "::front", "::prepend"], "answer": 1, "time": 10 },
    { "q": "Which pseudo-element inserts content after an element?", "options": ["::after", "::end", "::append", "::back"], "answer": 0, "time": 10 },
    { "q": "Which property adds shadow to text?", "options": ["font-shadow", "shadow", "text-shadow", "text-effect"], "answer": 2, "time": 10 },
    { "q": "Which property adds shadow to a box?", "options": ["box-shadow", "shadow-box", "border-shadow", "element-shadow"], "answer": 0, "time": 10 },
    { "q": "Which property controls transparency?", "options": ["transparent", "alpha", "opacity", "visibility"], "answer": 2, "time": 10 },
    { "q": "Which value means fully transparent?", "options": ["1", "50", "0", "100"], "answer": 2, "time": 8 },
    { "q": "Which property creates smooth changes?", "options": ["animation", "transition", "effect", "motion"], "answer": 1, "time": 10 },
    { "q": "Which property defines animation name?", "options": ["animation-name", "name-animation", "animate-name", "motion-name"], "answer": 0, "time": 10 },
    { "q": "Which unit is relative to font size?", "options": ["px", "em", "cm", "mm"], "answer": 1, "time": 10 },
    { "q": "Which unit represents percentage?", "options": ["%", "percent", "%", "pct"], "answer": 0, "time": 8 },
    { "q": "Which unit is most common for screen layouts?", "options": ["px", "cm", "mm", "inch"], "answer": 0, "time": 8 },
    { "q": "Which property changes list bullet style?", "options": ["list-style", "bullet-style", "list-type", "marker"], "answer": 0, "time": 10 },
    { "q": "Which property controls stacking order?", "options": ["stack", "order", "z-index", "layer"], "answer": 2, "time": 10 },
    { "q": "Which position value keeps an element fixed on screen?", "options": ["absolute", "relative", "fixed", "static"], "answer": 2, "time": 10 },
    { "q": "Which position value is the default?", "options": ["static", "relative", "fixed", "absolute"], "answer": 0, "time": 8 },
    { "q": "Which media query feature is commonly used for responsive design?", "options": ["screen-width", "width", "max-width", "page-width"], "answer": 2, "time": 10 },
    { "q": "CSS is used for:", "options": ["Database Management", "Styling Web Pages", "Server Programming", "Operating Systems"], "answer": 1, "time": 8 }
];

function loadQuestions() {
    let data = localStorage.getItem('duster_questions');
    return data ? JSON.parse(data) : defaultQuestions;
}

function saveQuestions(data) {
    localStorage.setItem('duster_questions', JSON.stringify(data));
}

let quizData = loadQuestions();
let activeExamQuestions = [];
let studentAnswersReport = [];
let currentQuestionIndex = 0;
let score = 0;
let studentName = "";
let isAnswered = false;
let warningCount = 0;
let isExamActive = false;
let questionTimerInterval;
let timeLeftForQuestion = 0;

// ============================================================
// 4. SMART BULK PARSER - النسخة القوية المُصلحة
// ============================================================
function smartParseQuestions(text, defaultTime) {
    // تقسيم النص لسطور وتنظيفها
    const lines = text.split('\n')
        .map(line => line.trim())
        .filter(line => line.length > 0);
    
    const questions = [];
    let currentQuestion = null;
    let options = [];
    let correctIndex = -1;
    
    // كل العلامات المدعومة
    const correctMarkers = ['*', '✅', '✓', '✔', '★', '⭐', '●', '■'];

    for (let i = 0; i < lines.length; i++) {
        let line = lines[i];
        let isCorrect = false;
        
        // 1. التحقق من وجود علامة إجابة صحيحة (في أي مكان في السطر)
        for (const marker of correctMarkers) {
            if (line.includes(marker)) {
                isCorrect = true;
                line = line.replace(marker, '').trim();
                break;
            }
        }
        
        // 2. إزالة الأرقام من بداية السؤال (مثل "49. " أو "50. ")
        line = line.replace(/^\d+\.\s*/, '');
        
        // 3. التحقق من صيغة الخيار: A) أو A. أو (A) أو 1) أو (1)
        const optionMatch = line.match(/^([A-Da-d])\s*[\)\.]\s*(.*)/);
        
        if (optionMatch) {
            // هذا خيار
            const optionText = optionMatch[2].trim();
            if (optionText) {
                options.push(optionText);
                if (isCorrect) {
                    correctIndex = options.length - 1;
                }
            }
        } else {
            // هذا سؤال جديد
            if (currentQuestion && options.length > 0) {
                if (correctIndex >= 0 && correctIndex < options.length) {
                    questions.push({
                        q: currentQuestion,
                        options: options,
                        answer: correctIndex,
                        time: defaultTime
                    });
                }
                // إعادة تعيين
                currentQuestion = null;
                options = [];
                correctIndex = -1;
            }
            
            if (!currentQuestion) {
                currentQuestion = line;
            } else {
                currentQuestion += ' ' + line;
            }
        }
    }

    // حفظ آخر سؤال
    if (currentQuestion && options.length > 0 && correctIndex >= 0 && correctIndex < options.length) {
        questions.push({
            q: currentQuestion,
            options: options,
            answer: correctIndex,
            time: defaultTime
        });
    }
    
    return questions;
}

// ============================================================
// 5. SCREEN NAVIGATION
// ============================================================
function switchScreen(screen) {
    document.getElementById('login-container').classList.add('hidden');
    document.getElementById('admin-login-container').classList.add('hidden');
    document.getElementById('admin-dashboard-container').classList.add('hidden');
    document.getElementById('quiz-container').classList.add('hidden');
    document.getElementById('result-container').classList.add('hidden');
    document.getElementById('certificate').style.display = 'none';
    document.getElementById('result-container').classList.remove('failed-screen');
    document.getElementById('review-section').classList.add('hidden');

    if (screen === 'login') document.getElementById('login-container').classList.remove('hidden');
    if (screen === 'admin-login') document.getElementById('admin-login-container').classList.remove('hidden');
    if (screen === 'admin-dashboard') {
        document.getElementById('admin-dashboard-container').classList.remove('hidden');
        renderAdminQuestions();
        renderAdminHistory();
        renderLeaderboard('leaderboard-admin');
        document.getElementById('question-count').textContent = quizData.length;
    }
}

// ============================================================
// 6. ADMIN FUNCTIONS
// ============================================================
document.getElementById('admin-login-btn').addEventListener('click', () => {
    if (document.getElementById('admin-password').value === "DUSTER2024") {
        document.getElementById('admin-password').value = "";
        switchScreen('admin-dashboard');
    } else {
        alert("❌ Incorrect password!");
    }
});

function adjustTime(amount) {
    const input = document.getElementById('new-q-time');
    let val = parseInt(input.value) + amount;
    if (val < 5) val = 5;
    if (val > 300) val = 300;
    input.value = val;
}

function adjustBulkTime(amount) {
    const input = document.getElementById('bulk-default-time');
    let val = parseInt(input.value) + amount;
    if (val < 5) val = 5;
    if (val > 300) val = 300;
    input.value = val;
}

// ============================================================
// 7. SMART BULK GENERATOR
// ============================================================
document.getElementById('bulk-smart-btn').addEventListener('click', function() {
    const input = document.getElementById('bulk-smart-input').value;
    if (!input.trim()) {
        alert('⚠️ Please enter some questions!');
        return;
    }

    const result = document.getElementById('bulk-smart-result');
    result.innerHTML = '⏳ Processing...';
    result.style.color = '#a78bfa';

    try {
        const defaultTime = parseInt(document.getElementById('bulk-default-time').value) || 20;
        const questions = smartParseQuestions(input, defaultTime);
        
        if (questions.length === 0) {
            result.innerHTML = '❌ No valid questions found.<br> Make sure format: Question → Options → * or ✅ or ✓ before correct answer';
            result.style.color = '#ff6b6b';
            return;
        }

        questions.forEach(q => {
            const shuffled = shuffleOptions(q.options, q.answer);
            quizData.push({
                q: q.q,
                options: shuffled.options,
                answer: shuffled.newAnswer,
                time: q.time
            });
        });
        
        saveQuestions(quizData);
        renderAdminQuestions();
        document.getElementById('question-count').textContent = quizData.length;
        document.getElementById('bulk-smart-input').value = '';

        result.innerHTML = `✅ Successfully added <strong>${questions.length}</strong> questions! (Options shuffled)`;
        result.style.color = '#4ade80';
        
        triggerConfetti();
        
    } catch(e) {
        result.innerHTML = '❌ Error: ' + e.message;
        result.style.color = '#ff6b6b';
    }
});

function shuffleOptions(options, correctIndex) {
    const optWithIndex = options.map((opt, idx) => ({ text: opt, index: idx }));
    const shuffled = optWithIndex.sort(() => Math.random() - 0.5);
    const newOptions = shuffled.map(item => item.text);
    const newAnswer = shuffled.findIndex(item => item.index === correctIndex);
    return { options: newOptions, newAnswer: newAnswer };
}

function triggerConfetti() {
    const colors = ['#ffd700', '#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#ff9ff3'];
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const piece = document.createElement('div');
            piece.style.cssText = `
                position: fixed;
                left: ${Math.random() * 100}vw;
                top: -10px;
                width: ${Math.random() * 8 + 4}px;
                height: ${Math.random() * 8 + 4}px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
                z-index: 99999;
                pointer-events: none;
                animation: confettiFall ${Math.random() * 2 + 2}s linear forwards;
            `;
            document.body.appendChild(piece);
            setTimeout(() => piece.remove(), 4000);
        }, i * 50);
    }
}

const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
    @keyframes confettiFall {
        0% { transform: translateY(0) rotate(0deg) scale(1); opacity: 1; }
        100% { transform: translateY(110vh) rotate(720deg) scale(0.3); opacity: 0; }
    }
`;
document.head.appendChild(confettiStyle);

// ============================================================
// 8. CLEAR ALL
// ============================================================
document.getElementById('bulk-clear-btn').addEventListener('click', function() {
    if (confirm('⚠️ Are you sure you want to delete ALL questions?')) {
        quizData = [];
        saveQuestions(quizData);
        renderAdminQuestions();
        document.getElementById('question-count').textContent = '0';
        document.getElementById('bulk-smart-result').innerHTML = '🗑️ All questions cleared!';
        document.getElementById('bulk-smart-result').style.color = '#ff6b6b';
    }
});

// ============================================================
// 9. ADD SINGLE QUESTION
// ============================================================
document.getElementById('save-question-btn').addEventListener('click', () => {
    const qTxt = document.getElementById('new-q-text').value.trim();
    const o0 = document.getElementById('opt-0').value.trim();
    const o1 = document.getElementById('opt-1').value.trim();
    const o2 = document.getElementById('opt-2').value.trim();
    const o3 = document.getElementById('opt-3').value.trim();
    const ans = parseInt(document.getElementById('new-q-answer').value);
    const t = parseInt(document.getElementById('new-q-time').value);

    if (!qTxt || !o0 || !o1 || !o2 || !o3 || !t) {
        alert("⚠️ Please fill all fields!");
        return;
    }
    if (t < 5) {
        alert("⚠️ Time must be at least 5 seconds!");
        return;
    }
    const shuffled = shuffleOptions([o0, o1, o2, o3], ans);
    quizData.push({ "q": qTxt, "options": shuffled.options, "answer": shuffled.newAnswer, "time": t });
    saveQuestions(quizData);
    document.getElementById('add-question-form').reset();
    document.getElementById('new-q-time').value = 20;
    renderAdminQuestions();
    document.getElementById('question-count').textContent = quizData.length;
});

// ============================================================
// 10. RENDER FUNCTIONS
// ============================================================
function renderAdminQuestions() {
    const list = document.getElementById('admin-questions-list');
    list.innerHTML = "";
    quizData.forEach((item, index) => {
        let tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${item.q}</td>
            <td>${item.time}s</td>
            <td>${getDifficulty(item)}</td>
            <td><button style="background:#500; width:auto; padding:2px 8px;" onclick="deleteQuestion(${index})">🗑️</button></td>
        `;
        list.appendChild(tr);
    });
}

function getDifficulty(item) {
    let history = JSON.parse(localStorage.getItem('duster_history')) || [];
    let total = 0, wrong = 0;
    history.forEach(record => {
        if (record.questions) {
            record.questions.forEach(q => {
                if (q.q === item.q) {
                    total++;
                    if (!q.isCorrect) wrong++;
                }
            });
        }
    });
    let ratio = total > 0 ? wrong / total : 0.5;
    return ratio > 0.7 ? '🔴 Hard' : ratio > 0.4 ? '🟡 Medium' : '🟢 Easy';
}

window.deleteQuestion = function(index) {
    if (confirm("Are you sure you want to delete this question?")) {
        quizData.splice(index, 1);
        saveQuestions(quizData);
        renderAdminQuestions();
        document.getElementById('question-count').textContent = quizData.length;
    }
};

function renderAdminHistory() {
    const list = document.getElementById('admin-history-list');
    list.innerHTML = "";
    let history = JSON.parse(localStorage.getItem('duster_history')) || [];
    if (history.length === 0) {
        list.innerHTML = `<tr><td colspan="7" style="text-align:center; color:var(--text-muted);">📭 No records found</td></tr>`;
        return;
    }
    history.slice().reverse().forEach(item => {
        let tr = document.createElement('tr');
        let medal = getMedal(parseInt(item.score.split('/')[0]), parseInt(item.score.split('/')[1]) || 1);
        tr.innerHTML = `
            <td>${item.name}</td>
            <td>${item.score}</td>
            <td>${item.percent}%</td>
            <td>${medal.emoji}</td>
            <td style="font-size:9pt; color:var(--warning);">${item.weakTopics ? item.weakTopics.join(', ') : 'None'}</td>
            <td>${item.date}</td>
            <td>${item.cheated ? '🚫 Void' : '✅ Valid'}</td>
        `;
        list.appendChild(tr);
    });
}

window.clearHistory = function() {
    if (confirm("🗑️ Are you sure you want to clear all history?")) {
        localStorage.removeItem('duster_history');
        renderAdminHistory();
        renderLeaderboard('leaderboard-admin');
    }
};

// ============================================================
// 11. LEADERBOARD
// ============================================================
function renderLeaderboard(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = "";
    
    let history = JSON.parse(localStorage.getItem('duster_history')) || [];
    let scores = {};
    history.forEach(item => {
        if (!item.cheated) {
            let scoreNum = parseInt(item.score.split('/')[0]);
            let totalNum = parseInt(item.score.split('/')[1]) || 1;
            let percent = (scoreNum / totalNum) * 100;
            if (!scores[item.name] || scores[item.name].percent < percent) {
                scores[item.name] = { percent, score: item.score };
            }
        }
    });
    
    let sorted = Object.keys(scores).sort((a, b) => scores[b].percent - scores[a].percent);
    let top5 = sorted.slice(0, 5);
    
    if (top5.length === 0) {
        container.innerHTML = '<p style="color:var(--text-muted);">🏆 No leaders yet</p>';
        return;
    }
    
    top5.forEach((name, index) => {
        let entry = document.createElement('div');
        entry.className = 'leaderboard-entry';
        let medalEmoji = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : '🏅';
        entry.innerHTML = `
            <span class="rank">${medalEmoji} #${index + 1}</span>
            <span class="name">${name}</span>
            <span class="score">${scores[name].score} (${Math.round(scores[name].percent)}%)</span>
        `;
        container.appendChild(entry);
    });
}

// ============================================================
// 12. MEDALS
// ============================================================
function getMedal(score, total) {
    let percent = total > 0 ? (score / total) * 100 : 0;
    if (percent >= 95) return { name: '💎 Diamond', class: 'medal-diamond', emoji: '💎' };
    if (percent >= 80) return { name: '⭐ Platinum', class: 'medal-platinum', emoji: '⭐' };
    if (percent >= 65) return { name: '🥇 Gold', class: 'medal-gold', emoji: '🥇' };
    if (percent >= 50) return { name: '🥈 Silver', class: 'medal-silver', emoji: '🥈' };
    return { name: '🥉 Bronze', class: 'medal-bronze', emoji: '🥉' };
}

// ============================================================
// 13. START EXAM
// ============================================================
document.getElementById('start-btn').addEventListener('click', function() {
    studentName = document.getElementById('student-name').value.trim();
    if (!studentName) {
        alert("⚠️ Please enter your full name!");
        return;
    }

    if (quizData.length === 0) {
        alert("⚠️ No questions available! Please contact the admin.");
        return;
    }

    let shuffled = [...quizData].sort(() => Math.random() - 0.5);
    activeExamQuestions = shuffled.map(q => {
        const shuffledOpts = shuffleOptions(q.options, q.answer);
        return {
            q: q.q,
            options: shuffledOpts.options,
            answer: shuffledOpts.newAnswer,
            time: q.time
        };
    });

    document.getElementById('login-container').classList.add('hidden');
    document.getElementById('quiz-container').classList.remove('hidden');
    document.getElementById('display-name').textContent = studentName;

    if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
    }

    studentAnswersReport = [];
    currentQuestionIndex = 0;
    score = 0;
    warningCount = 0;
    isExamActive = true;
    document.getElementById('warnings-count').textContent = "0 / 3";
    showQuestion();
});

// ============================================================
// 14. SHOW QUESTION
// ============================================================
function showQuestion() {
    isAnswered = false;
    document.getElementById('next-btn').classList.add('hidden');
    document.getElementById('skip-btn').classList.remove('hidden');

    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = "";

    let currentQuestion = activeExamQuestions[currentQuestionIndex];
    document.getElementById('q-text').textContent = `📌 Q${currentQuestionIndex + 1}: ${currentQuestion.q}`;
    document.getElementById('q-counter').textContent = `Question: ${currentQuestionIndex + 1} of ${activeExamQuestions.length}`;
    document.getElementById('progress').style.width = `${(currentQuestionIndex / activeExamQuestions.length) * 100}%`;

    const letters = ['A', 'B', 'C', 'D'];
    currentQuestion.options.forEach((option, index) => {
        let li = document.createElement('li');
        li.className = "option-item";
        li.textContent = `${letters[index]}. ${option}`;
        li.addEventListener('click', () => checkAnswer(li, index, currentQuestion.answer));
        optionsContainer.appendChild(li);
    });

    timeLeftForQuestion = currentQuestion.time || 20;
    startQuestionTimer();
}

// ============================================================
// 15. TIMER
// ============================================================
function startQuestionTimer() {
    clearInterval(questionTimerInterval);
    const timerDisplay = document.getElementById('qTimer');
    timerDisplay.textContent = `⏱️ ${timeLeftForQuestion}s`;
    questionTimerInterval = setInterval(() => {
        timeLeftForQuestion--;
        timerDisplay.textContent = `⏱️ ${timeLeftForQuestion}s`;
        if (timeLeftForQuestion <= 0) {
            clearInterval(questionTimerInterval);
            handleQuestionTimeout();
        }
    }, 1000);
}

function handleQuestionTimeout() {
    isAnswered = true;
    document.getElementById('skip-btn').classList.add('hidden');
    let correctIndex = activeExamQuestions[currentQuestionIndex].answer;
    let allOptions = document.getElementById('options-container').children;
    if (allOptions[correctIndex]) allOptions[correctIndex].classList.add('correct');

    studentAnswersReport.push({
        q: activeExamQuestions[currentQuestionIndex].q,
        options: activeExamQuestions[currentQuestionIndex].options,
        correctIndex: correctIndex,
        selectedIndex: -1
    });
    document.getElementById('next-btn').classList.remove('hidden');
}

// ============================================================
// 16. CHECK ANSWER
// ============================================================
function checkAnswer(selectedElement, selectedIndex, correctIndex) {
    if (isAnswered) return;
    isAnswered = true;
    clearInterval(questionTimerInterval);
    document.getElementById('skip-btn').classList.add('hidden');

    let allOptions = document.getElementById('options-container').children;
    let isCorrect = selectedIndex === correctIndex;

    if (isCorrect) {
        selectedElement.classList.add('correct');
        score++;
    } else {
        selectedElement.classList.add('incorrect');
        allOptions[correctIndex].classList.add('correct');
    }

    studentAnswersReport.push({
        q: activeExamQuestions[currentQuestionIndex].q,
        options: activeExamQuestions[currentQuestionIndex].options,
        correctIndex: correctIndex,
        selectedIndex: selectedIndex
    });

    document.getElementById('next-btn').classList.remove('hidden');
}

// ============================================================
// 17. SKIP & NEXT
// ============================================================
document.getElementById('skip-btn').addEventListener('click', () => {
    if (isAnswered) return;
    clearInterval(questionTimerInterval);
    let skipped = activeExamQuestions.splice(currentQuestionIndex, 1)[0];
    activeExamQuestions.push(skipped);
    if (currentQuestionIndex < activeExamQuestions.length) {
        showQuestion();
    } else {
        showResults();
    }
});

function nextQuestion() {
    if (!isAnswered) return;
    currentQuestionIndex++;
    if (currentQuestionIndex < activeExamQuestions.length) {
        showQuestion();
    } else {
        showResults();
    }
}
document.getElementById('next-btn').addEventListener('click', nextQuestion);

// ============================================================
// 18. SECURITY
// ============================================================
function triggerSecurityWarning() {
    if (!isExamActive) return;
    warningCount++;
    document.getElementById('warnings-count').textContent = `${warningCount} / 3`;
    showWarning(warningCount);
    if (warningCount >= 3) {
        setTimeout(() => {
            alert("🚫 Exam cancelled due to repeated violations!");
            showResults(true);
        }, 1000);
    }
}

// ============================================================
// 19. RESULTS
// ============================================================
function showResults(isCheated = false) {
    isExamActive = false;
    clearInterval(questionTimerInterval);
    document.getElementById('quiz-container').classList.add('hidden');
    document.getElementById('result-container').classList.remove('hidden');
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});

    document.getElementById('res-student-name').textContent = studentName;
    const title = document.getElementById('result-title');
    const scoreDisplay = document.getElementById('res-score');
    const feedback = document.getElementById('res-feedback');
    const percent = document.getElementById('res-percent');
    const downloadBtn = document.getElementById('download-cert-btn');
    const exportImageBtn = document.getElementById('export-image-btn');

    downloadBtn.classList.add('hidden');
    exportImageBtn.classList.add('hidden');
    document.getElementById('weakness-report').style.display = 'none';
    document.getElementById('certificate').style.display = 'none';

    let finalGrade = score;
    let totalQuestions = activeExamQuestions.length;
    let successRatio = totalQuestions > 0 ? (finalGrade / totalQuestions) * 100 : 0;

    let weakTopics = analyzeWeakness(studentAnswersReport);
    let medal = getMedal(finalGrade, totalQuestions);

    let medalDisplay = document.getElementById('medal-display');
    medalDisplay.innerHTML = `<span class="medal ${medal.class}">${medal.emoji} ${medal.name}</span>`;

    let currentHistory = JSON.parse(localStorage.getItem('duster_history')) || [];
    if (currentHistory.length > 100) currentHistory = currentHistory.slice(-50);
    currentHistory.push({
        name: studentName,
        score: `${finalGrade} / ${totalQuestions}`,
        percent: Math.round(successRatio),
        date: new Date().toLocaleString('en-US'),
        cheated: isCheated,
        weakTopics: weakTopics,
        questions: studentAnswersReport.map(a => ({
            q: a.q,
            isCorrect: a.selectedIndex === a.correctIndex,
            selectedIndex: a.selectedIndex,
            correctIndex: a.correctIndex
        }))
    });
    localStorage.setItem('duster_history', JSON.stringify(currentHistory));

    let weakReport = document.getElementById('weakness-report');
    weakReport.style.display = 'block';
    let weakText = '';
    if (weakTopics.length > 0) {
        weakText = `📊 **Weakness Areas:** ${weakTopics.join(', ')}<br>💡 We recommend reviewing these topics before retaking the exam`;
    } else if (!isCheated && successRatio >= 50) {
        weakText = '🌟 **Excellent Performance!** No clear weaknesses detected';
    } else {
        weakText = '📚 You may need a comprehensive review of all topics';
    }
    weakReport.innerHTML = weakText;

    renderLeaderboard('leaderboard-result');

    if (isCheated) {
        title.textContent = "🛑 Exam Cancelled";
        title.style.color = "var(--incorrect)";
        scoreDisplay.textContent = "0";
        feedback.textContent = "🚫 Your result has been voided due to security violations.";
        percent.textContent = "Score: 0%";
        document.getElementById('result-container').classList.add('failed-screen');
        buildReviewUI();
        return;
    }

    scoreDisplay.textContent = `${finalGrade} / ${totalQuestions}`;

    document.getElementById('cert-student-name').textContent = studentName;
    document.getElementById('cert-date').textContent = new Date().toLocaleDateString('en-US', {
        year: 'numeric', month: '2-digit', day: '2-digit'
    });

    if (successRatio >= 50) {
        if (finalGrade === totalQuestions) {
            title.textContent = "🏆 Perfect Score!";
            title.style.color = "#ffd700";
            feedback.textContent = "🌟 Amazing! Perfect score, you're a genius!";
            triggerConfetti();
        } else {
            title.textContent = "🎉 Congratulations!";
            title.style.color = "var(--correct)";
            feedback.textContent = "✅ Great performance, excellent work!";
        }
        percent.textContent = `📈 Success Rate: ${Math.round(successRatio)}%`;
        document.getElementById('certificate').style.display = 'block';
        downloadBtn.classList.remove('hidden');
        exportImageBtn.classList.remove('hidden');
    } else {
        title.textContent = "❌ Not Passed";
        title.style.color = "var(--incorrect)";
        feedback.textContent = "💪 Unfortunately, you didn't reach the passing score (50%)";
        percent.textContent = `📉 Success Rate: ${Math.round(successRatio)}%`;
        document.getElementById('result-container').classList.add('failed-screen');
    }

    buildReviewUI();
}

// ============================================================
// 20. ANALYZE WEAKNESS
// ============================================================
function analyzeWeakness(answers) {
    let weaknessCount = {};
    answers.forEach(a => {
        let isCorrect = a.selectedIndex === a.correctIndex;
        let topic = "General";
        let q = a.q;
        if (q.includes("CSS") || q.includes("property") || q.includes("margin") || q.includes("padding") || q.includes("border") || q.includes("background") || q.includes("selector")) 
            topic = "CSS";
        else if (q.includes("HTML") || q.includes("tag") || q.includes("element") || q.includes("image") || q.includes("link")) 
            topic = "HTML";
        else if (q.includes("JavaScript") || q.includes("function") || q.includes("variable") || q.includes("console") || q.includes("DOM")) 
            topic = "JavaScript";
        else if (q.includes("Python") || q.includes("print") || q.includes("input")) 
            topic = "Python";
        else if (q.includes("Java") || q.includes("System.out")) 
            topic = "Java";
        else if (q.includes("SQL") || q.includes("SELECT") || q.includes("INSERT")) 
            topic = "SQL";
        else if (q.includes("Flexbox") || q.includes("flex")) 
            topic = "Flexbox";
        else if (q.includes("Grid")) 
            topic = "CSS Grid";
        
        if (!weaknessCount[topic]) weaknessCount[topic] = { correct: 0, wrong: 0 };
        if (isCorrect) weaknessCount[topic].correct++;
        else weaknessCount[topic].wrong++;
    });
    
    let weakTopics = [];
    for (let topic in weaknessCount) {
        let total = weaknessCount[topic].correct + weaknessCount[topic].wrong;
        if (total > 0 && weaknessCount[topic].wrong / total > 0.5) {
            weakTopics.push(topic);
        }
    }
    return weakTopics;
}

// ============================================================
// 21. REVIEW UI
// ============================================================
function buildReviewUI() {
    const reviewList = document.getElementById('review-list');
    reviewList.innerHTML = "";
    if (studentAnswersReport.length === 0) return;

    studentAnswersReport.forEach((item, index) => {
        let box = document.createElement('div');
        box.className = "review-box";
        let isCorrect = item.selectedIndex === item.correctIndex;
        let statusHeader = isCorrect ?
            `<span style="color:var(--correct); font-weight:bold;">✅ Correct</span>` :
            `<span style="color:var(--incorrect); font-weight:bold;">❌ Incorrect</span>`;
        let userAnswer = item.selectedIndex !== -1 ? item.options[item.selectedIndex] : '⏰ Time ran out';
        const letters = ['A', 'B', 'C', 'D'];

        box.innerHTML = `
            <div style="display:flex; justify-content:space-between; margin-bottom:10px; border-bottom:1px solid #111; padding-bottom:5px;">
                <strong>📌 Question ${index + 1}</strong> ${statusHeader}
            </div>
            <p style="margin-bottom:10px; font-size:11pt;">${item.q}</p>
            <p style="font-size:10pt; color:var(--correct);">✅ Correct Answer: ${letters[item.correctIndex]}) ${item.options[item.correctIndex]}</p>
            <p style="font-size:10pt; color:${isCorrect ? 'var(--correct)' : 'var(--incorrect)'};">📝 Your Answer: ${userAnswer}</p>
        `;
        reviewList.appendChild(box);
    });
}

// ============================================================
// 22. EXPORT BUTTONS
// ============================================================
document.getElementById('toggle-review-btn').addEventListener('click', () => {
    document.getElementById('review-section').classList.toggle('hidden');
});

document.getElementById('download-cert-btn').addEventListener('click', () => {
    const element = document.getElementById('certificate');
    const opt = {
        margin: 0,
        filename: `DUSTER_Certificate_${studentName}.pdf`,
        image: { type: 'jpeg', quality: 1.0 },
        html2canvas: { scale: 2, useCORS: true, letterRendering: true },
        jsPDF: { unit: 'px', format: [842, 595], orientation: 'landscape' }
    };
    html2pdf().set(opt).from(element).save();
});

document.getElementById('export-image-btn').addEventListener('click', function() {
    const certificate = document.getElementById('certificate');
    if (certificate.style.display === 'none') {
        alert('⚠️ No certificate to export!');
        return;
    }
    html2canvas(certificate, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#070707',
        logging: false,
        width: 842,
        height: 595
    }).then(canvas => {
        const link = document.createElement('a');
        link.download = `DUSTER_Certificate_${studentName}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
    }).catch(err => {
        alert('❌ Error: ' + err.message);
    });
});

document.getElementById('restart-btn').addEventListener('click', () => {
    switchScreen('login');
});

// ============================================================
// 23. INIT
// ============================================================
switchScreen('login');
console.log('🌟 DUSTER - System loaded successfully!');
console.log('🔐 Admin Password: DUSTER2024');
console.log('🧠 Smart Paste: Supports ✅ ✓ ✔ * ★ ⭐');
console.log('🔄 Questions change and shuffle every time!');