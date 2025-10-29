// Assessment functionality
let currentQuestionIndex = 0;
let answers = {
    physical: [],
    mental: []
};
let currentCategory = 'physical';

const assessmentQuestions = {
    physical: [
        {
            question: "What is your body frame?",
            options: ["Thin, slender", "Medium, well-proportioned", "Large, broad"]
        },
        {
            question: "How is your weight?",
            options: ["Thin, hard to gain weight", "Normal weight, maintains easily", "Heavy, gain weight easily"]
        },
        {
            question: "Describe your skin:",
            options: ["Dry, thin, rough", "Smooth, oily, warm", "Thick, smooth, cool"]
        },
        {
            question: "How is your hair?",
            options: ["Dry, thin, wavy", "Fine, straight, oily", "Thick, oily, wavy or curly"]
        },
        {
            question: "What about your appetite?",
            options: ["Irregular", "Strong, can't skip meals", "Slow, steady"]
        },
        {
            question: "How do you digest food?",
            options: ["Irregular, prone to gas", "Fast, strong digestion", "Slow, steady digestion"]
        },
        {
            question: "Describe your energy levels:",
            options: ["Bursts of energy, tire easily", "Steady, moderate energy", "Steady, endure well"]
        },
        {
            question: "How do you handle heat?",
            options: ["Prefer warm weather", "Don't like heat", "Tolerate heat well"]
        },
        {
            question: "What is your body temperature?",
            options: ["Usually cold, prefer warmth", "Warm, often hot", "Cool, steady temperature"]
        },
        {
            question: "How are your joints?",
            options: ["Often stiff, crack easily", "Normal, occasional stiffness", "Well lubricated, flexible"]
        },
        {
            question: "Describe your sweating:",
            options: ["Sweat little, dry skin", "Sweat moderately, average", "Sweat heavily, oily skin"]
        },
        {
            question: "What about your circulation?",
            options: ["Cold hands and feet", "Warm, good circulation", "Steady, moderate"]
        }
    ],
    mental: [
        {
            question: "How do you learn best?",
            options: ["Quickly, but forget easily", "Moderately, clear understanding", "Slowly, but retain well"]
        },
        {
            question: "Describe your mental activity:",
            options: ["Active, restless mind", "Sharp, focused", "Calm, steady"]
        },
        {
            question: "How do you handle stress?",
            options: ["Anxious, worried", "Irritated, short-tempered", "Calm, reluctant to change"]
        },
        {
            question: "What's your sleep pattern?",
            options: ["Light, disturbed", "Moderate, sound", "Deep, heavy sleeper"]
        },
        {
            question: "How's your memory?",
            options: ["Quick to learn, quick to forget", "Sharp, clear", "Slow to learn, never forget"]
        },
        {
            question: "Describe your temperament:",
            options: ["Changeable, enthusiastic", "Intense, focused", "Calm, steady"]
        },
        {
            question: "How do you make decisions?",
            options: ["Quickly, impulsively", "Decisively, confidently", "Slowly, methodically"]
        },
        {
            question: "What motivates you?",
            options: ["New experiences, variety", "Achievement, success", "Security, stability"]
        },
        {
            question: "How do you express emotions?",
            options: ["Quickly change, expressive", "Intense, passionate", "Steady, deep"]
        },
        {
            question: "What's your attention span?",
            options: ["Short, jump between tasks", "Focused, intense concentration", "Long, methodical"]
        },
        {
            question: "How do you handle change?",
            options: ["Love change, adaptable", "Accept change when needed", "Resist change, prefer routine"]
        },
        {
            question: "Describe your creativity:",
            options: ["Very creative, ideas flow quickly", "Innovative, practical creativity", "Slow, methodical creativity"]
        }
    ]
};

function initializeAssessment() {
    const user = JSON.parse(sessionStorage.getItem('currentUser'));
    const existingResult = localStorage.getItem('dosha_' + user.id);
    
    if (existingResult) {
        if (confirm('You already have a Dosha assessment result. Would you like to retake it?')) {
            localStorage.removeItem('dosha_' + user.id);
            resetAssessment();
        } else {
            window.location.href = 'results.html';
            return;
        }
    } else {
        resetAssessment();
    }
}

function resetAssessment() {
    currentQuestionIndex = 0;
    answers.physical = [];
    answers.mental = [];
    currentCategory = 'physical';
    displayQuestion();
}

function displayQuestion() {
    const container = document.getElementById('assessment-questions');
    const categoryQuestions = assessmentQuestions[currentCategory];
    
    if (currentQuestionIndex >= categoryQuestions.length) {
        if (currentCategory === 'physical') {
            currentCategory = 'mental';
            currentQuestionIndex = 0;
            displayQuestion();
            return;
        } else {
            calculateResults();
            return;
        }
    }

    const progress = ((currentCategory === 'physical' ? currentQuestionIndex : assessmentQuestions.physical.length + currentQuestionIndex) / 
                     (assessmentQuestions.physical.length + assessmentQuestions.mental.length) * 100);
    document.getElementById('progressBar').style.width = progress + '%';

    const question = categoryQuestions[currentQuestionIndex];
    
    container.innerHTML = `
        <div class="question-card">
            <div class="question-text">${question.question}</div>
            <div class="options-grid">
                ${question.options.map((option, index) => `
                    <button class="option-btn" onclick="selectAnswer(${index})">
                        ${option}
                    </button>
                `).join('')}
            </div>
        </div>
    `;
}

function selectAnswer(index) {
    answers[currentCategory].push(index);
    currentQuestionIndex++;
    
    // Wait a bit before showing next question
    setTimeout(() => {
        displayQuestion();
    }, 300);
}

function calculateResults() {
    // Simple scoring system
    let vataScore = 0;
    let pittaScore = 0;
    let kaphaScore = 0;

    // Calculate scores for each category
    [...answers.physical, ...answers.mental].forEach(answer => {
        if (answer === 0) vataScore++;
        else if (answer === 1) pittaScore++;
        else kaphaScore++;
    });

    const totalScore = vataScore + pittaScore + kaphaScore;
    
    const doshaResult = {
        vata: Math.round((vataScore / totalScore) * 100),
        pitta: Math.round((pittaScore / totalScore) * 100),
        kapha: Math.round((kaphaScore / totalScore) * 100),
        primary: vataScore > pittaScore && vataScore > kaphaScore ? 'vata' :
                 pittaScore > kaphaScore ? 'pitta' : 'kapha'
    };

    // Save results
    const user = JSON.parse(sessionStorage.getItem('currentUser'));
    localStorage.setItem('dosha_' + user.id, JSON.stringify(doshaResult));

    // Navigate to results page
    window.location.href = 'results.html';
}


