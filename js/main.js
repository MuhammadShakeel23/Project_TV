/* ============================================
   ONLINE QUIZ SYSTEM - MAIN JAVASCRIPT
   ============================================
   This file contains all the quiz logic:
   - Topic selection
   - Quiz navigation
   - Timer functionality
   - Score tracking
   - Results display
   ============================================ */

// ============================================
// STATE MANAGEMENT
// ============================================
// Store current quiz state
const quizState = {
    currentTopic: null,        // Selected topic key
    currentQuestionIndex: 0,   // Current question number (0-based)
    userAnswers: [],           // Array to store user's answers
    startTime: null,           // Quiz start timestamp
    endTime: null,             // Quiz end timestamp
    timerInterval: null        // Timer interval reference
};

// ============================================
// DOM ELEMENT REFERENCES
// ============================================
// Get references to all screen elements
const topicSelectionScreen = document.getElementById('topic-selection-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');
const reviewScreen = document.getElementById('review-screen');

// Topic selection elements
const topicsGrid = document.getElementById('topics-grid');

// Quiz screen elements
const timerDisplay = document.getElementById('timer-display');
const progressFill = document.getElementById('progress-fill');
const progressText = document.getElementById('progress-text');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const submitBtn = document.getElementById('submit-btn');

// Results screen elements
const resultsIcon = document.getElementById('results-icon');
const scorePercentage = document.getElementById('score-percentage');
const correctAnswers = document.getElementById('correct-answers');
const totalQuestions = document.getElementById('total-questions');
const timeTaken = document.getElementById('time-taken');
const correctCount = document.getElementById('correct-count');
const incorrectCount = document.getElementById('incorrect-count');
const reviewBtn = document.getElementById('review-btn');
const restartBtn = document.getElementById('restart-btn');

// Review screen elements
const reviewQuestionsContainer = document.getElementById('review-questions-container');
const backToResultsBtn = document.getElementById('back-to-results-btn');
const restartFromReviewBtn = document.getElementById('restart-from-review-btn');

// ============================================
// INITIALIZATION
// ============================================
// Initialize the application when page loads
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

/**
 * Initialize the application
 * Loads topics and sets up event listeners
 */
function initializeApp() {
    loadTopics();
    setupEventListeners();
}

/**
 * Load and display all available topics
 */
function loadTopics() {
    // Clear existing topics
    topicsGrid.innerHTML = '';

    // Iterate through all topics in quizData
    Object.keys(quizData).forEach(topicKey => {
        const topic = quizData[topicKey];
        
        // Create topic card element
        const topicCard = document.createElement('div');
        topicCard.className = 'topic-card';
        topicCard.setAttribute('data-topic', topicKey);
        
        // Topic card HTML structure
        topicCard.innerHTML = `
            <span class="topic-icon">${topic.icon}</span>
            <h3 class="topic-name">${topic.name}</h3>
            <p class="topic-description">${topic.description}</p>
            <p class="topic-questions">${topic.questions.length} Questions</p>
        `;

        // Add click event listener to topic card
        topicCard.addEventListener('click', () => startQuiz(topicKey));
        
        // Add card to grid
        topicsGrid.appendChild(topicCard);
    });
}

/**
 * Set up all event listeners for buttons and interactions
 */
function setupEventListeners() {
    // Quiz navigation buttons
    prevBtn.addEventListener('click', goToPreviousQuestion);
    nextBtn.addEventListener('click', goToNextQuestion);
    submitBtn.addEventListener('click', submitQuiz);
    
    // Results screen buttons
    reviewBtn.addEventListener('click', reviewAnswers);
    restartBtn.addEventListener('click', restartQuiz);
    
    // Review screen buttons
    backToResultsBtn.addEventListener('click', () => showScreen('results-screen'));
    restartFromReviewBtn.addEventListener('click', restartQuiz);
}

// ============================================
// QUIZ FLOW CONTROL
// ============================================

/**
 * Start a new quiz for the selected topic
 * @param {string} topicKey - The key of the selected topic
 */
function startQuiz(topicKey) {
    // Reset quiz state
    quizState.currentTopic = topicKey;
    quizState.currentQuestionIndex = 0;
    quizState.userAnswers = [];
    quizState.startTime = Date.now();
    
    // Initialize user answers array with null values
    const topic = quizData[topicKey];
    quizState.userAnswers = new Array(topic.questions.length).fill(null);
    
    // Switch to quiz screen
    showScreen('quiz-screen');
    
    // Start timer
    startTimer(topic.timeLimit);
    
    // Display first question
    displayQuestion();
    
    // Update navigation buttons
    updateNavigationButtons();
}

/**
 * Display the current question and options
 */
function displayQuestion() {
    const topic = quizData[quizState.currentTopic];
    const question = topic.questions[quizState.currentQuestionIndex];
    
    // Display question text
    questionText.textContent = question.question;
    
    // Clear previous options
    optionsContainer.innerHTML = '';
    
    // Create option buttons
    question.options.forEach((option, index) => {
        const optionBtn = document.createElement('button');
        optionBtn.className = 'option-btn';
        optionBtn.textContent = option;
        optionBtn.setAttribute('data-option-index', index);
        
        // Check if this option was previously selected
        if (quizState.userAnswers[quizState.currentQuestionIndex] === index) {
            optionBtn.classList.add('selected');
        }
        
        // Add click event listener
        optionBtn.addEventListener('click', () => selectOption(index));
        
        // Add to container
        optionsContainer.appendChild(optionBtn);
    });
    
    // Update progress
    updateProgress();
    
    // Update navigation buttons state
    updateNavigationButtons();
}

/**
 * Handle option selection
 * @param {number} optionIndex - Index of selected option (0-based)
 */
function selectOption(optionIndex) {
    // Store user's answer
    quizState.userAnswers[quizState.currentQuestionIndex] = optionIndex;
    
    // Update UI to show selected option
    const optionButtons = optionsContainer.querySelectorAll('.option-btn');
    optionButtons.forEach((btn, index) => {
        btn.classList.remove('selected');
        if (index === optionIndex) {
            btn.classList.add('selected');
        }
    });
    
    // Update navigation buttons (enables Next/Submit button)
    updateNavigationButtons();
}

/**
 * Update progress bar and progress text
 */
function updateProgress() {
    const topic = quizData[quizState.currentTopic];
    const totalQuestions = topic.questions.length;
    const currentQuestion = quizState.currentQuestionIndex + 1;
    
    // Calculate progress percentage
    const progress = (currentQuestion / totalQuestions) * 100;
    
    // Update progress bar
    progressFill.style.width = `${progress}%`;
    
    // Update progress text
    progressText.textContent = `Question ${currentQuestion} of ${totalQuestions}`;
}

/**
 * Update navigation button states
 */
function updateNavigationButtons() {
    const topic = quizData[quizState.currentTopic];
    const totalQuestions = topic.questions.length;
    const currentIndex = quizState.currentQuestionIndex;
    
    // Previous button - disable on first question
    prevBtn.disabled = currentIndex === 0;
    
    // Next button - disable if no answer selected
    const hasAnswer = quizState.userAnswers[currentIndex] !== null;
    nextBtn.disabled = !hasAnswer;
    
    // Show submit button on last question if answer selected
    if (currentIndex === totalQuestions - 1) {
        nextBtn.style.display = hasAnswer ? 'none' : 'inline-block';
        submitBtn.style.display = hasAnswer ? 'inline-block' : 'none';
    } else {
        nextBtn.style.display = 'inline-block';
        submitBtn.style.display = 'none';
    }
}

/**
 * Navigate to previous question
 */
function goToPreviousQuestion() {
    if (quizState.currentQuestionIndex > 0) {
        quizState.currentQuestionIndex--;
        displayQuestion();
        updateNavigationButtons();
    }
}

/**
 * Navigate to next question
 */
function goToNextQuestion() {
    const topic = quizData[quizState.currentTopic];
    const totalQuestions = topic.questions.length;
    
    if (quizState.currentQuestionIndex < totalQuestions - 1) {
        quizState.currentQuestionIndex++;
        displayQuestion();
        updateNavigationButtons();
    }
}

/**
 * Submit the quiz and calculate results
 */
function submitQuiz() {
    // Stop the timer
    stopTimer();
    
    // Record end time
    quizState.endTime = Date.now();
    
    // Calculate and display results
    calculateResults();
    showResults();
}

// ============================================
// TIMER FUNCTIONALITY
// ============================================

/**
 * Start the quiz timer
 * @param {number} timeLimit - Time limit in seconds
 */
function startTimer(timeLimit) {
    let timeLeft = timeLimit;
    
    // Update timer display immediately
    updateTimerDisplay(timeLeft);
    
    // Set interval to update timer every second
    quizState.timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay(timeLeft);
        
        // Auto-submit when time runs out
        if (timeLeft <= 0) {
            stopTimer();
            submitQuiz();
        }
    }, 1000);
}

/**
 * Update the timer display
 * @param {number} seconds - Remaining seconds
 */
function updateTimerDisplay(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    
    // Format as MM:SS
    const formattedTime = `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
    timerDisplay.textContent = formattedTime;
    
    // Change color when time is running low (less than 60 seconds)
    if (seconds < 60) {
        timerDisplay.style.color = '#ef4444'; // Red color
    } else {
        timerDisplay.style.color = '#f59e0b'; // Amber color
    }
}

/**
 * Stop the timer
 */
function stopTimer() {
    if (quizState.timerInterval) {
        clearInterval(quizState.timerInterval);
        quizState.timerInterval = null;
    }
}

// ============================================
// RESULTS CALCULATION AND DISPLAY
// ============================================

/**
 * Calculate quiz results
 * @returns {Object} Results object with score and statistics
 */
function calculateResults() {
    const topic = quizData[quizState.currentTopic];
    const questions = topic.questions;
    let correctCount = 0;
    
    // Check each answer
    quizState.userAnswers.forEach((userAnswer, index) => {
        if (userAnswer === questions[index].correct) {
            correctCount++;
        }
    });
    
    // Calculate score percentage
    const totalQuestions = questions.length;
    const scorePercentage = Math.round((correctCount / totalQuestions) * 100);
    
    // Calculate time taken
    const timeTakenMs = quizState.endTime - quizState.startTime;
    const timeTakenSeconds = Math.floor(timeTakenMs / 1000);
    const timeTakenMinutes = Math.floor(timeTakenSeconds / 60);
    const remainingSeconds = timeTakenSeconds % 60;
    
    return {
        correctCount: correctCount,
        totalQuestions: totalQuestions,
        incorrectCount: totalQuestions - correctCount,
        scorePercentage: scorePercentage,
        timeTakenMinutes: timeTakenMinutes,
        timeTakenSeconds: remainingSeconds,
        timeTakenMs: timeTakenMs
    };
}

/**
 * Display results screen with calculated scores
 */
function showResults() {
    const results = calculateResults();
    
    // Update results icon based on score
    if (results.scorePercentage >= 80) {
        resultsIcon.textContent = '🎉';
    } else if (results.scorePercentage >= 60) {
        resultsIcon.textContent = '👍';
    } else {
        resultsIcon.textContent = '📚';
    }
    
    // Update score display
    scorePercentage.textContent = `${results.scorePercentage}%`;
    correctAnswers.textContent = results.correctCount;
    totalQuestions.textContent = results.totalQuestions;
    
    // Update statistics
    const formattedTime = `${String(results.timeTakenMinutes).padStart(2, '0')}:${String(results.timeTakenSeconds).padStart(2, '0')}`;
    timeTaken.textContent = formattedTime;
    correctCount.textContent = results.correctCount;
    incorrectCount.textContent = results.incorrectCount;
    
    // Switch to results screen
    showScreen('results-screen');
}

/**
 * Show detailed review of all questions and answers
 * Displays each question with user's answer and correct answer
 */
function reviewAnswers() {
    const topic = quizData[quizState.currentTopic];
    const questions = topic.questions;
    
    // Clear previous review content
    reviewQuestionsContainer.innerHTML = '';
    
    // Create review for each question
    questions.forEach((question, index) => {
        const userAnswerIndex = quizState.userAnswers[index];
        const correctAnswerIndex = question.correct;
        const isAnswered = userAnswerIndex !== null;
        const isCorrect = isAnswered && userAnswerIndex === correctAnswerIndex;
        
        // Create question review card
        const questionCard = document.createElement('div');
        questionCard.className = `review-question-card ${isCorrect ? 'correct' : 'incorrect'}`;
        
        // Question number and status
        let statusIcon, statusText, statusClass;
        if (!isAnswered) {
            statusIcon = '○';
            statusText = 'Unanswered';
            statusClass = 'unanswered-status';
        } else if (isCorrect) {
            statusIcon = '✓';
            statusText = 'Correct';
            statusClass = 'correct-status';
        } else {
            statusIcon = '✗';
            statusText = 'Incorrect';
            statusClass = 'incorrect-status';
        }
        
        questionCard.innerHTML = `
            <div class="review-question-header">
                <span class="review-question-number">Question ${index + 1}</span>
                <span class="review-status ${statusClass}">${statusIcon} ${statusText}</span>
            </div>
            
            <h3 class="review-question-text">${question.question}</h3>
            
            <div class="review-options">
                ${question.options.map((option, optIndex) => {
                    let optionClass = 'review-option';
                    let statusBadge = '';
                    
                    // Check if this is the user's answer
                    const isUserAnswer = userAnswerIndex !== null && optIndex === userAnswerIndex;
                    // Check if this is the correct answer
                    const isCorrectAnswer = optIndex === correctAnswerIndex;
                    
                    // Handle badges and styling
                    if (isUserAnswer && isCorrectAnswer) {
                        // User selected the correct answer
                        optionClass += ' correct-answer';
                        statusBadge = '<span class="answer-badge correct-badge">✓ Your Answer (Correct)</span>';
                    } else if (isUserAnswer && !isCorrectAnswer) {
                        // User selected an incorrect answer
                        optionClass += ' user-answer-incorrect';
                        statusBadge = '<span class="answer-badge incorrect-badge">✗ Your Answer</span>';
                    } else if (!isUserAnswer && isCorrectAnswer) {
                        // Show correct answer (user didn't select it)
                        optionClass += ' correct-answer';
                        statusBadge = '<span class="answer-badge correct-badge">✓ Correct Answer</span>';
                    }
                    
                    return `
                        <div class="${optionClass}">
                            ${statusBadge ? `<div style="margin-bottom: 8px;">${statusBadge}</div>` : ''}
                            <div class="option-text">${option}</div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
        
        reviewQuestionsContainer.appendChild(questionCard);
    });
    
    // Show review screen
    showScreen('review-screen');
    
    // Scroll to top of review container
    reviewQuestionsContainer.scrollTop = 0;
}

/**
 * Restart the quiz - return to topic selection
 */
function restartQuiz() {
    // Stop any running timer
    stopTimer();
    
    // Reset quiz state
    quizState.currentTopic = null;
    quizState.currentQuestionIndex = 0;
    quizState.userAnswers = [];
    quizState.startTime = null;
    quizState.endTime = null;
    
    // Return to topic selection screen
    showScreen('topic-selection-screen');
}

// ============================================
// SCREEN NAVIGATION
// ============================================

/**
 * Show a specific screen and hide others
 * @param {string} screenId - ID of the screen to show
 */
function showScreen(screenId) {
    // Hide all screens
    topicSelectionScreen.classList.remove('active');
    quizScreen.classList.remove('active');
    resultsScreen.classList.remove('active');
    reviewScreen.classList.remove('active');
    
    // Show requested screen
    document.getElementById(screenId).classList.add('active');
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Format time in MM:SS format
 * @param {number} seconds - Total seconds
 * @returns {string} Formatted time string
 */
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
}

