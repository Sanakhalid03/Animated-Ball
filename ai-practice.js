// AI Practice Page JavaScript

let interviewData = {
    userName: '',
    university: '',
    degree: '',
    experience: '',
    focus: '',
    currentQuestion: 0,
    totalQuestions: 10,
    answers: [],
    startTime: null,
    questions: []
};

// Sample interview questions database
const questionDatabase = {
    'Computer Science': [
        "Why do you want to study Computer Science?",
        "Can you explain what an algorithm is and give an example?",
        "What programming languages are you familiar with?",
        "How would you approach solving a complex coding problem?",
        "What interests you most about artificial intelligence?",
        "Can you describe a project you've worked on?",
        "How do you stay updated with technology trends?",
        "What do you think is the biggest challenge in computer science today?",
        "Explain the difference between a stack and a queue.",
        "Why did you choose our university for Computer Science?"
    ],
    'Medicine': [
        "Why do you want to become a doctor?",
        "What experience do you have in healthcare settings?",
        "How do you handle stress and pressure?",
        "Can you discuss a recent medical advancement that interests you?",
        "What are the qualities of a good doctor?",
        "How would you deal with a difficult patient?",
        "What ethical dilemmas might doctors face?",
        "Why did you choose our medical school?",
        "How do you balance empathy with professional distance?",
        "What would you do if you made a mistake in patient care?"
    ],
    'Law': [
        "Why do you want to study Law?",
        "What area of law interests you most?",
        "Can you discuss a recent legal case that caught your attention?",
        "What makes a good lawyer?",
        "How would you handle defending someone you believe is guilty?",
        "What is the role of law in society?",
        "How do you approach ethical dilemmas?",
        "Why our law school?",
        "What skills do you think are essential for a lawyer?",
        "How would you balance justice and the law?"
    ],
    'Engineering': [
        "Why do you want to study Engineering?",
        "What type of engineering interests you most?",
        "Can you describe a problem you solved using engineering principles?",
        "What do you think is the biggest engineering challenge today?",
        "How do you approach design problems?",
        "What engineering projects have you worked on?",
        "How does mathematics relate to engineering?",
        "Why our engineering program?",
        "What innovation in engineering excites you?",
        "How would you work in a team on an engineering project?"
    ],
    'Business': [
        "Why do you want to study Business?",
        "What makes a successful business leader?",
        "Can you discuss a business that you admire?",
        "How would you handle a business crisis?",
        "What is your understanding of entrepreneurship?",
        "How do ethics play a role in business?",
        "What business trends are you following?",
        "Why our business school?",
        "How would you approach market analysis?",
        "What skills are essential for business success?"
    ],
    'default': [
        "Why do you want to study this subject?",
        "What interests you most about this field?",
        "Can you discuss a recent development in this area?",
        "What skills do you bring to this program?",
        "How do you approach learning new concepts?",
        "What are your career goals?",
        "Why did you choose our university?",
        "How do you handle challenges?",
        "What makes you a good fit for this program?",
        "What would you contribute to our university community?"
    ]
};

document.addEventListener('DOMContentLoaded', function() {
    const setupForm = document.getElementById('setupForm');
    const practiceSetup = document.getElementById('practiceSetup');
    const interviewInterface = document.getElementById('interviewInterface');
    const interviewResults = document.getElementById('interviewResults');

    // Handle form submission
    if (setupForm) {
        setupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            interviewData.userName = document.getElementById('userName').value;
            interviewData.university = document.getElementById('university').value;
            interviewData.degree = document.getElementById('degree').value;
            interviewData.experience = document.getElementById('experience').value;
            interviewData.focus = document.getElementById('focus').value;
            interviewData.startTime = new Date();

            // Get questions for the degree
            interviewData.questions = questionDatabase[interviewData.degree] || questionDatabase['default'];
            
            // Start interview
            startInterview();
        });
    }

    // Send response button
    const sendResponseBtn = document.getElementById('sendResponse');
    if (sendResponseBtn) {
        sendResponseBtn.addEventListener('click', sendUserResponse);
    }

    // Allow Enter key to send (Shift+Enter for new line)
    const userResponseInput = document.getElementById('userResponse');
    if (userResponseInput) {
        userResponseInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendUserResponse();
            }
        });
    }

    // Skip question button
    const skipBtn = document.getElementById('skipQuestion');
    if (skipBtn) {
        skipBtn.addEventListener('click', function() {
            addMessage('ai', "No problem! Let's move on to the next question.");
            setTimeout(askNextQuestion, 1000);
        });
    }

    // Get hint button
    const hintBtn = document.getElementById('getHint');
    if (hintBtn) {
        hintBtn.addEventListener('click', function() {
            const hints = [
                "Think about your personal experiences and what motivated you.",
                "Consider discussing specific examples or situations.",
                "Try to connect your answer to your future goals.",
                "Think about what makes you unique and passionate about this subject.",
                "Consider the broader impact and why it matters to you."
            ];
            const randomHint = hints[Math.floor(Math.random() * hints.length)];
            addMessage('ai', `💡 Hint: ${randomHint}`);
        });
    }

    // End interview button
    const endInterviewBtn = document.getElementById('endInterview');
    if (endInterviewBtn) {
        endInterviewBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to end the interview?')) {
                showResults();
            }
        });
    }

    // Practice again button
    const practiceAgainBtn = document.getElementById('practiceAgain');
    if (practiceAgainBtn) {
        practiceAgainBtn.addEventListener('click', function() {
            resetInterview();
        });
    }
});

function startInterview() {
    const practiceSetup = document.getElementById('practiceSetup');
    const interviewInterface = document.getElementById('interviewInterface');
    
    // Hide setup, show interview
    practiceSetup.style.display = 'none';
    interviewInterface.style.display = 'block';

    // Update header info
    document.getElementById('displayUniversity').textContent = interviewData.university;
    document.getElementById('displayDegree').textContent = interviewData.degree;
    document.getElementById('totalQuestions').textContent = interviewData.totalQuestions;

    // Clear chat
    const chatContainer = document.getElementById('interviewChat');
    chatContainer.innerHTML = '';

    // Welcome message
    addMessage('ai', `Hello ${interviewData.userName}! Welcome to your ${interviewData.university} interview for ${interviewData.degree}. I'll be conducting your interview today. Are you ready to begin?`);
    
    setTimeout(() => {
        addMessage('ai', "Great! Let's start with our first question.");
        setTimeout(askNextQuestion, 1500);
    }, 2000);
}

function addMessage(sender, text) {
    const chatContainer = document.getElementById('interviewChat');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = sender === 'ai' ? 'AI' : interviewData.userName.charAt(0).toUpperCase();
    
    const content = document.createElement('div');
    content.className = 'message-content';
    content.textContent = text;
    
    if (sender === 'ai') {
        messageDiv.appendChild(avatar);
        messageDiv.appendChild(content);
    } else {
        messageDiv.appendChild(content);
        messageDiv.appendChild(avatar);
    }
    
    chatContainer.appendChild(messageDiv);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

function askNextQuestion() {
    if (interviewData.currentQuestion >= interviewData.totalQuestions) {
        addMessage('ai', "That concludes our interview. Thank you for your time!");
        setTimeout(showResults, 2000);
        return;
    }

    const question = interviewData.questions[interviewData.currentQuestion];
    addMessage('ai', question);
    
    // Update progress
    interviewData.currentQuestion++;
    updateProgress();
}

function sendUserResponse() {
    const userResponseInput = document.getElementById('userResponse');
    const response = userResponseInput.value.trim();
    
    if (!response) return;
    
    // Add user message
    addMessage('user', response);
    
    // Store answer
    interviewData.answers.push({
        question: interviewData.questions[interviewData.currentQuestion - 1],
        answer: response
    });
    
    // Clear input
    userResponseInput.value = '';
    
    // AI feedback
    setTimeout(() => {
        const feedbacks = [
            "That's an interesting perspective. Thank you for sharing.",
            "I appreciate your detailed response.",
            "That's a thoughtful answer.",
            "Good point. I can see you've given this some thought.",
            "Thank you for that insight.",
            "That's a well-considered response."
        ];
        const feedback = feedbacks[Math.floor(Math.random() * feedbacks.length)];
        addMessage('ai', feedback);
        
        // Ask next question
        setTimeout(askNextQuestion, 1500);
    }, 1000);
}

function updateProgress() {
    const progressFill = document.getElementById('progressFill');
    const currentQuestionSpan = document.getElementById('currentQuestion');
    
    const progress = (interviewData.currentQuestion / interviewData.totalQuestions) * 100;
    progressFill.style.width = progress + '%';
    currentQuestionSpan.textContent = interviewData.currentQuestion;
}

function showResults() {
    const interviewInterface = document.getElementById('interviewInterface');
    const interviewResults = document.getElementById('interviewResults');
    
    interviewInterface.style.display = 'none';
    interviewResults.style.display = 'block';
    
    // Calculate results
    const endTime = new Date();
    const timeSpent = Math.round((endTime - interviewData.startTime) / 60000); // minutes
    const questionsAnswered = interviewData.answers.length;
    const score = Math.round((questionsAnswered / interviewData.totalQuestions) * 100);
    
    // Update results
    document.getElementById('questionsAnswered').textContent = questionsAnswered;
    document.getElementById('overallScore').textContent = score + '%';
    document.getElementById('timeSpent').textContent = timeSpent;
    
    // Generate feedback
    const feedbackContent = document.getElementById('feedbackContent');
    let feedbackHTML = '<ul style="list-style: none; padding: 0;">';
    
    if (score >= 80) {
        feedbackHTML += '<li style="margin-bottom: 1rem;">✅ <strong>Excellent completion rate!</strong> You answered most questions thoroughly.</li>';
    } else if (score >= 60) {
        feedbackHTML += '<li style="margin-bottom: 1rem;">👍 <strong>Good effort!</strong> You completed a majority of the interview.</li>';
    } else {
        feedbackHTML += '<li style="margin-bottom: 1rem;">💪 <strong>Keep practicing!</strong> Try to complete more questions in your next session.</li>';
    }
    
    if (timeSpent < 10) {
        feedbackHTML += '<li style="margin-bottom: 1rem;">⚡ <strong>Quick responses:</strong> Consider taking more time to elaborate on your answers.</li>';
    } else if (timeSpent > 30) {
        feedbackHTML += '<li style="margin-bottom: 1rem;">⏰ <strong>Thoughtful responses:</strong> You took your time to provide detailed answers.</li>';
    } else {
        feedbackHTML += '<li style="margin-bottom: 1rem;">⏱️ <strong>Good pacing:</strong> You maintained a steady pace throughout the interview.</li>';
    }
    
    feedbackHTML += '<li style="margin-bottom: 1rem;">📚 <strong>Recommendation:</strong> Review common interview questions for ' + interviewData.degree + ' and practice your responses.</li>';
    feedbackHTML += '<li style="margin-bottom: 1rem;">🎯 <strong>Next steps:</strong> Focus on providing specific examples and connecting your experiences to your goals.</li>';
    feedbackHTML += '</ul>';
    
    feedbackContent.innerHTML = feedbackHTML;
}

function resetInterview() {
    const practiceSetup = document.getElementById('practiceSetup');
    const interviewInterface = document.getElementById('interviewInterface');
    const interviewResults = document.getElementById('interviewResults');
    
    // Reset data
    interviewData = {
        userName: '',
        university: '',
        degree: '',
        experience: '',
        focus: '',
        currentQuestion: 0,
        totalQuestions: 10,
        answers: [],
        startTime: null,
        questions: []
    };
    
    // Reset form
    document.getElementById('setupForm').reset();
    
    // Show setup
    practiceSetup.style.display = 'block';
    interviewInterface.style.display = 'none';
    interviewResults.style.display = 'none';
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
