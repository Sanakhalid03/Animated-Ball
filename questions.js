// Questions Page JavaScript

// Sample questions database
const questionsDatabase = [
    {
        id: 1,
        university: 'Oxford',
        degree: 'Computer Science',
        difficulty: 'Hard',
        question: 'How would you design a system to handle millions of concurrent users?',
        details: 'Consider scalability, load balancing, database architecture, and caching strategies.',
        category: 'Technical'
    },
    {
        id: 2,
        university: 'Cambridge',
        degree: 'Medicine',
        difficulty: 'Medium',
        question: 'How would you explain a complex medical diagnosis to a patient with limited medical knowledge?',
        details: 'Focus on communication skills, empathy, and clarity.',
        category: 'Communication'
    },
    {
        id: 3,
        university: 'Imperial',
        degree: 'Engineering',
        difficulty: 'Hard',
        question: 'Describe how you would approach designing a sustainable energy solution for a remote community.',
        details: 'Consider environmental, economic, and social factors.',
        category: 'Problem Solving'
    },
    {
        id: 4,
        university: 'LSE',
        degree: 'Economics',
        difficulty: 'Medium',
        question: 'How do you think Brexit has affected the UK economy?',
        details: 'Discuss trade, investment, labor markets, and economic policy.',
        category: 'Current Affairs'
    },
    {
        id: 5,
        university: 'UCL',
        degree: 'Law',
        difficulty: 'Hard',
        question: 'Should artificial intelligence be held legally accountable for its decisions?',
        details: 'Consider legal personhood, liability, and ethical implications.',
        category: 'Ethics'
    },
    {
        id: 6,
        university: 'Oxford',
        degree: 'Philosophy',
        difficulty: 'Hard',
        question: 'If a tree falls in a forest and no one is around to hear it, does it make a sound?',
        details: 'Explore the nature of perception, reality, and existence.',
        category: 'Philosophy'
    },
    {
        id: 7,
        university: 'Cambridge',
        degree: 'Mathematics',
        difficulty: 'Hard',
        question: 'Prove that there are infinitely many prime numbers.',
        details: 'Use Euclid\'s proof or another mathematical approach.',
        category: 'Technical'
    },
    {
        id: 8,
        university: 'Edinburgh',
        degree: 'Psychology',
        difficulty: 'Medium',
        question: 'How does social media affect mental health in young adults?',
        details: 'Discuss research findings, psychological theories, and potential interventions.',
        category: 'Research'
    },
    {
        id: 9,
        university: 'Manchester',
        degree: 'Business',
        difficulty: 'Medium',
        question: 'How would you turn around a failing company?',
        details: 'Consider financial analysis, strategic planning, and change management.',
        category: 'Business Strategy'
    },
    {
        id: 10,
        university: 'Warwick',
        degree: 'History',
        difficulty: 'Medium',
        question: 'To what extent was World War I inevitable?',
        details: 'Analyze political, economic, and social factors leading to the war.',
        category: 'Historical Analysis'
    },
    {
        id: 11,
        university: 'Imperial',
        degree: 'Physics',
        difficulty: 'Hard',
        question: 'Explain quantum entanglement to someone with no physics background.',
        details: 'Use analogies and clear explanations while maintaining accuracy.',
        category: 'Communication'
    },
    {
        id: 12,
        university: 'Oxford',
        degree: 'English',
        difficulty: 'Medium',
        question: 'Is Shakespeare still relevant in the 21st century?',
        details: 'Discuss themes, language, cultural impact, and modern interpretations.',
        category: 'Literary Analysis'
    },
    {
        id: 13,
        university: 'Cambridge',
        degree: 'Chemistry',
        difficulty: 'Hard',
        question: 'How would you synthesize a new drug compound?',
        details: 'Discuss organic chemistry principles, reaction mechanisms, and safety.',
        category: 'Technical'
    },
    {
        id: 14,
        university: 'LSE',
        degree: 'Politics',
        difficulty: 'Medium',
        question: 'What is the role of democracy in the modern world?',
        details: 'Consider different political systems, challenges, and future trends.',
        category: 'Political Theory'
    },
    {
        id: 15,
        university: 'UCL',
        degree: 'Architecture',
        difficulty: 'Medium',
        question: 'How can architecture address climate change?',
        details: 'Discuss sustainable design, materials, and urban planning.',
        category: 'Design'
    },
    {
        id: 16,
        university: 'ETH Zurich',
        degree: 'Computer Science',
        difficulty: 'Hard',
        question: 'What are the ethical implications of artificial general intelligence?',
        details: 'Consider safety, control, societal impact, and philosophical questions.',
        category: 'Ethics'
    },
    {
        id: 17,
        university: 'Amsterdam',
        degree: 'Biology',
        difficulty: 'Medium',
        question: 'How does CRISPR gene editing work and what are its applications?',
        details: 'Explain the mechanism and discuss medical, agricultural, and ethical aspects.',
        category: 'Technical'
    },
    {
        id: 18,
        university: 'Sorbonne',
        degree: 'Philosophy',
        difficulty: 'Hard',
        question: 'What is the nature of consciousness?',
        details: 'Explore different philosophical perspectives and scientific approaches.',
        category: 'Philosophy'
    },
    {
        id: 19,
        university: 'TU Munich',
        degree: 'Engineering',
        difficulty: 'Medium',
        question: 'How would you design an autonomous vehicle system?',
        details: 'Consider sensors, algorithms, safety, and ethical decision-making.',
        category: 'Technical'
    },
    {
        id: 20,
        university: 'Heidelberg',
        degree: 'Medicine',
        difficulty: 'Hard',
        question: 'How would you approach treating a patient with multiple chronic conditions?',
        details: 'Discuss holistic care, prioritization, and patient-centered approaches.',
        category: 'Clinical'
    },
    {
        id: 21,
        university: 'Oxford',
        degree: 'Computer Science',
        difficulty: 'Medium',
        question: 'Why do you want to study Computer Science?',
        details: 'Discuss your motivation, interests, and career goals.',
        category: 'Personal'
    },
    {
        id: 22,
        university: 'Cambridge',
        degree: 'Law',
        difficulty: 'Medium',
        question: 'Should the law always reflect morality?',
        details: 'Consider different legal philosophies and real-world examples.',
        category: 'Legal Theory'
    },
    {
        id: 23,
        university: 'Imperial',
        degree: 'Mathematics',
        difficulty: 'Easy',
        question: 'What is your favorite area of mathematics and why?',
        details: 'Discuss specific topics, problems, or applications that interest you.',
        category: 'Personal'
    },
    {
        id: 24,
        university: 'Edinburgh',
        degree: 'Business',
        difficulty: 'Medium',
        question: 'What makes a successful entrepreneur?',
        details: 'Consider skills, mindset, resources, and market conditions.',
        category: 'Business'
    },
    {
        id: 25,
        university: 'Manchester',
        degree: 'Engineering',
        difficulty: 'Easy',
        question: 'Describe a project you have worked on.',
        details: 'Explain your role, challenges faced, and what you learned.',
        category: 'Experience'
    },
    {
        id: 26,
        university: 'Warwick',
        degree: 'Economics',
        difficulty: 'Hard',
        question: 'How would you design a tax system for optimal economic growth?',
        details: 'Consider efficiency, equity, incentives, and revenue generation.',
        category: 'Policy'
    },
    {
        id: 27,
        university: 'Bristol',
        degree: 'Psychology',
        difficulty: 'Easy',
        question: 'What sparked your interest in psychology?',
        details: 'Share personal experiences or observations that led to your interest.',
        category: 'Personal'
    },
    {
        id: 28,
        university: 'KU Leuven',
        degree: 'Chemistry',
        difficulty: 'Medium',
        question: 'How does catalysis work in chemical reactions?',
        details: 'Explain mechanisms and provide examples from industry or nature.',
        category: 'Technical'
    },
    {
        id: 29,
        university: 'Copenhagen',
        degree: 'Physics',
        difficulty: 'Medium',
        question: 'What is dark matter and why is it important?',
        details: 'Discuss evidence, theories, and implications for cosmology.',
        category: 'Research'
    },
    {
        id: 30,
        university: 'Leiden',
        degree: 'History',
        difficulty: 'Easy',
        question: 'What historical period interests you most and why?',
        details: 'Discuss specific events, figures, or themes that fascinate you.',
        category: 'Personal'
    }
];

let currentPage = 1;
const itemsPerPage = 10;
let filteredQuestions = [...questionsDatabase];

document.addEventListener('DOMContentLoaded', function() {
    // Initial load
    displayQuestions();
    setupPagination();

    // Apply filters button
    const applyFiltersBtn = document.getElementById('applyFilters');
    if (applyFiltersBtn) {
        applyFiltersBtn.addEventListener('click', applyFilters);
    }

    // Reset filters button
    const resetFiltersBtn = document.getElementById('resetFilters');
    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener('click', resetFilters);
    }

    // Sort functionality
    const sortBySelect = document.getElementById('sortBy');
    if (sortBySelect) {
        sortBySelect.addEventListener('change', function() {
            sortQuestions(this.value);
            displayQuestions();
        });
    }

    // Pagination buttons
    const prevPageBtn = document.getElementById('prevPage');
    const nextPageBtn = document.getElementById('nextPage');

    if (prevPageBtn) {
        prevPageBtn.addEventListener('click', function() {
            if (currentPage > 1) {
                currentPage--;
                displayQuestions();
                setupPagination();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    }

    if (nextPageBtn) {
        nextPageBtn.addEventListener('click', function() {
            const totalPages = Math.ceil(filteredQuestions.length / itemsPerPage);
            if (currentPage < totalPages) {
                currentPage++;
                displayQuestions();
                setupPagination();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    }
});

function displayQuestions() {
    const questionsList = document.getElementById('questionsList');
    const resultsCount = document.getElementById('resultsCount');
    
    if (!questionsList) return;

    // Calculate pagination
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const questionsToShow = filteredQuestions.slice(startIndex, endIndex);

    // Update results count
    if (resultsCount) {
        resultsCount.textContent = filteredQuestions.length;
    }

    // Clear current questions
    questionsList.innerHTML = '';

    // Display questions
    if (questionsToShow.length === 0) {
        questionsList.innerHTML = '<div style="text-align: center; padding: 3rem; color: #6b7280;"><p style="font-size: 1.25rem;">No questions found matching your filters.</p><p>Try adjusting your search criteria.</p></div>';
        return;
    }

    questionsToShow.forEach(q => {
        const questionCard = document.createElement('div');
        questionCard.className = 'question-card';
        
        questionCard.innerHTML = `
            <div class="question-header">
                <div class="question-meta">
                    <span class="meta-tag university">${q.university}</span>
                    <span class="meta-tag degree">${q.degree}</span>
                    <span class="meta-tag difficulty ${q.difficulty}">${q.difficulty}</span>
                </div>
            </div>
            <div class="question-text">${q.question}</div>
            <div class="question-details">${q.details}</div>
            <div class="question-actions">
                <button class="btn btn-primary btn-sm" onclick="practiceQuestion(${q.id})">Practice This</button>
                <button class="btn btn-outline btn-sm" onclick="saveQuestion(${q.id})">Save for Later</button>
            </div>
        `;
        
        questionsList.appendChild(questionCard);
    });
}

function applyFilters() {
    const universityFilter = document.getElementById('filterUniversity').value;
    const degreeFilter = document.getElementById('filterDegree').value;
    const difficultyFilter = document.getElementById('filterDifficulty').value;

    filteredQuestions = questionsDatabase.filter(q => {
        const matchUniversity = !universityFilter || q.university === universityFilter;
        const matchDegree = !degreeFilter || q.degree === degreeFilter;
        const matchDifficulty = !difficultyFilter || q.difficulty === difficultyFilter;
        
        return matchUniversity && matchDegree && matchDifficulty;
    });

    currentPage = 1;
    displayQuestions();
    setupPagination();
}

function resetFilters() {
    document.getElementById('filterUniversity').value = '';
    document.getElementById('filterDegree').value = '';
    document.getElementById('filterDifficulty').value = '';
    
    filteredQuestions = [...questionsDatabase];
    currentPage = 1;
    displayQuestions();
    setupPagination();
}

function sortQuestions(sortBy) {
    switch(sortBy) {
        case 'recent':
            filteredQuestions.sort((a, b) => b.id - a.id);
            break;
        case 'popular':
            filteredQuestions.sort((a, b) => a.id - b.id);
            break;
        case 'difficulty':
            const difficultyOrder = { 'Easy': 1, 'Medium': 2, 'Hard': 3 };
            filteredQuestions.sort((a, b) => difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty]);
            break;
    }
}

function setupPagination() {
    const totalPages = Math.ceil(filteredQuestions.length / itemsPerPage);
    const paginationNumbers = document.getElementById('paginationNumbers');
    const prevPageBtn = document.getElementById('prevPage');
    const nextPageBtn = document.getElementById('nextPage');

    if (!paginationNumbers) return;

    // Clear pagination
    paginationNumbers.innerHTML = '';

    // Create page numbers
    for (let i = 1; i <= totalPages; i++) {
        const pageNumber = document.createElement('div');
        pageNumber.className = 'page-number';
        if (i === currentPage) {
            pageNumber.classList.add('active');
        }
        pageNumber.textContent = i;
        pageNumber.addEventListener('click', function() {
            currentPage = i;
            displayQuestions();
            setupPagination();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        paginationNumbers.appendChild(pageNumber);
    }

    // Update button states
    if (prevPageBtn) {
        prevPageBtn.disabled = currentPage === 1;
    }
    if (nextPageBtn) {
        nextPageBtn.disabled = currentPage === totalPages;
    }
}

function practiceQuestion(questionId) {
    const question = questionsDatabase.find(q => q.id === questionId);
    if (question) {
        // Store question in session storage
        sessionStorage.setItem('practiceQuestion', JSON.stringify(question));
        // Redirect to AI practice page
        window.location.href = 'ai-practice.html';
    }
}

function saveQuestion(questionId) {
    const question = questionsDatabase.find(q => q.id === questionId);
    if (question) {
        // Get saved questions from localStorage
        let savedQuestions = JSON.parse(localStorage.getItem('savedQuestions') || '[]');
        
        // Check if already saved
        if (savedQuestions.find(q => q.id === questionId)) {
            alert('This question is already saved!');
            return;
        }
        
        // Add to saved questions
        savedQuestions.push(question);
        localStorage.setItem('savedQuestions', JSON.stringify(savedQuestions));
        
        alert('Question saved successfully!');
    }
}
