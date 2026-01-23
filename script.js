// Demographics data
const ageGroups = [
    "Under 18",
    "18-24",
    "25-34",
    "35-44",
    "45-54",
    "55-64",
    "65 or older"
];

const genderOptions = [
    "Male",
    "Female",
    "Prefer not to say"
];

// Survey data
const surveyData = [
    {
        title: "Academic / Work Disruption",
        questions: [
            "My daily routine related to studies/work felt disrupted during the pandemic.",
            "I experienced difficulty maintaining motivation for studies or work.",
            "I found it harder than usual to focus on academic or work-related tasks.",
            "I avoided starting tasks because they felt overwhelming.",
            "My use of social media interfered with my studies or work responsibilities."
        ]
    },
    {
        title: "Physical & Mental Energy Changes",
        questions: [
            "I felt more physically tired or low on energy during the pandemic.",
            "My sleep pattern changed noticeably during this period.",
            "I frequently felt mentally exhausted or burnt out."
        ]
    },
    {
        title: "Emotional & Psychological Distress",
        questions: [
            "I often felt restless or uneasy without a clear reason.",
            "I experienced increased worry about my own or my family's health.",
            "I found myself overthinking or dwelling excessively on situations.",
            "I felt tense, irritable, or on edge more frequently.",
            "I experienced periods of feeling sad, low, or hopeless.",
            "I lost interest in activities I previously enjoyed.",
            "I felt dissatisfied with myself or felt I was not doing enough."
        ]
    },
    {
        title: "Social Isolation & Connectedness",
        questions: [
            "I felt lonelier than usual due to isolation and restrictions.",
            "I depended more on social media to feel socially connected."
        ]
    },
    {
        title: "Digital Coping & Social Media Dependence",
        questions: [
            "I spent significantly more time on my phone or social media than usual.",
            "I used social media to distract myself from negative thoughts or emotions.",
            "I attempted to reduce my social media use but found it difficult."
        ]
    }
];

// Store responses and demographics
let responses = {};
let demographics = {
    ageGroup: '',
    gender: ''
};

// Initialize demographics page
function initDemographics() {
    const ageGroupContainer = document.getElementById('ageGroupButtons');
    const genderContainer = document.getElementById('genderButtons');

    // Create age group buttons
    ageGroups.forEach(age => {
        const button = document.createElement('button');
        button.className = 'demographic-btn';
        button.textContent = age;
        button.dataset.value = age;
        button.addEventListener('click', () => selectAgeGroup(age));
        ageGroupContainer.appendChild(button);
    });

    // Create gender buttons
    genderOptions.forEach(gender => {
        const button = document.createElement('button');
        button.className = 'demographic-btn';
        button.textContent = gender;
        button.dataset.value = gender;
        button.addEventListener('click', () => selectGender(gender));
        genderContainer.appendChild(button);
    });
}

// Select age group
function selectAgeGroup(age) {
    demographics.ageGroup = age;
    const buttons = document.querySelectorAll('#ageGroupButtons .demographic-btn');
    buttons.forEach(btn => {
        if (btn.dataset.value === age) {
            btn.classList.add('selected');
        } else {
            btn.classList.remove('selected');
        }
    });
}

// Select gender
function selectGender(gender) {
    demographics.gender = gender;
    const buttons = document.querySelectorAll('#genderButtons .demographic-btn');
    buttons.forEach(btn => {
        if (btn.dataset.value === gender) {
            btn.classList.add('selected');
        } else {
            btn.classList.remove('selected');
        }
    });
}

// Continue to survey
function continueToSurvey(){
    if (!demographics.ageGroup || !demographics.gender) {
        alert('Please select both age group and gender to continue.');
        return;
    }
    
    document.getElementById('demographicsPage').style.display = 'none';
    document.getElementById('surveyPage').style.display = 'block';
    initSurvey();
}

// Initialize survey
function initSurvey() {
    const surveyContainer = document.getElementById('surveyContainer');
    surveyContainer.innerHTML = '';

    surveyData.forEach((category, catIndex) => {
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'category';

        const categoryTitle = document.createElement('h2');
        categoryTitle.textContent = category.title;
        categoryDiv.appendChild(categoryTitle);

        category.questions.forEach((question, qIndex) => {
            const questionDiv = document.createElement('div');
            questionDiv.className = 'question';

            const questionText = document.createElement('p');
            questionText.textContent = question;
            questionDiv.appendChild(questionText);

            const ratingButtons = document.createElement('div');
            ratingButtons.className = 'rating-buttons';

            for (let i = 1; i <= 5; i++) {
                const button = document.createElement('button');
                button.className = 'rating-btn';
                button.textContent = i;
                button.dataset.category = catIndex;
                button.dataset.question = qIndex;
                button.dataset.value = i;

                button.addEventListener('click', handleRatingClick);
                ratingButtons.appendChild(button);
            }

            questionDiv.appendChild(ratingButtons);
            categoryDiv.appendChild(questionDiv);
        });

        surveyContainer.appendChild(categoryDiv);
    });
}

// Handle rating button click
function handleRatingClick(event) {
    const button = event.target;
    const category = button.dataset.category;
    const question = button.dataset.question;
    const value = button.dataset.value;
    const key = `${category}-${question}`;

    // Remove selected class from all buttons in this question
    const allButtons = document.querySelectorAll(
        `[data-category="${category}"][data-question="${question}"]`
    );
    allButtons.forEach(btn => btn.classList.remove('selected'));

    // Add selected class to clicked button
    button.classList.add('selected');

    // Store response
    responses[key] = value;
}

// Calculate total questions
function getTotalQuestions() {
    return surveyData.reduce((sum, category) => sum + category.questions.length, 0);
}

// Calculate overall score (out of 100)
function calculateOverallScore() {
    let totalScore = 0;
    let questionCount = 0;

    surveyData.forEach((category, catIndex) => {
        category.questions.forEach((_, qIndex) => {
            const key = `${catIndex}-${qIndex}`;
            if (responses[key]) {
                totalScore += parseInt(responses[key]);
                questionCount++;
            }
        });
    });

    // Convert to 100-point scale
    const maxScore = questionCount * 5;
    const percentage = (totalScore / maxScore) * 100;
    return Math.round(percentage);
}

// Get impact level and interpretation
function getImpactLevel(score) {
    if (score >= 20 && score <= 39) {
        return {
            level: "Low Impact",
            color: "#10b981",
            description: "Minimal disruption due to the pandemic",
            details: [
                "Routine, motivation, sleep, and emotional state stable",
                "Low reliance on social media for coping",
                "Good psychological resilience",
                "You adapted relatively well to pandemic-related changes"
            ]
        };
    } else if (score >= 40 && score <= 59) {
        return {
            level: "Mild Impact",
            color: "#f59e0b",
            description: "Some disturbances in routine, motivation, and energy",
            details: [
                "Occasional emotional distress, restlessness, or loneliness",
                "Slight increase in social media use as a coping tool",
                "The pandemic caused noticeable but manageable stress"
            ]
        };
    } else if (score >= 60 && score <= 79) {
        return {
            level: "Moderate Impact",
            color: "#f97316",
            description: "Significant disruptions in daily life and mental well-being",
            details: [
                "Frequent tiredness, reduced focus, sleep problems",
                "Increased emotional distress (sadness, worry, irritability)",
                "Stronger dependence on social media for distraction or connection",
                "You experienced considerable psychological strain during the pandemic"
            ]
        };
    } else if (score >= 80 && score <= 100) {
        return {
            level: "Severe Impact",
            color: "#dc2626",
            description: "Major disturbance in routine, sleep, motivation, and emotional health",
            details: [
                "Persistent feelings of loneliness, hopelessness, mental exhaustion",
                "High dependence on social media despite negative consequences",
                "Difficulty coping with stress and daily responsibilities",
                "The pandemic had a profound and potentially clinically significant impact on mental well-being"
            ]
        };
    } else {
        return {
            level: "Invalid Score",
            color: "#6b7280",
            description: "Score out of range",
            details: []
        };
    }
}

// Calculate category average
function calculateCategoryAverage(categoryIndex) {
    const category = surveyData[categoryIndex];
    let sum = 0;
    let count = 0;

    category.questions.forEach((_, qIndex) => {
        const key = `${categoryIndex}-${qIndex}`;
        if (responses[key]) {
            sum += parseInt(responses[key]);
            count++;
        }
    });

    return count > 0 ? (sum / count).toFixed(2) : 0;
}

// Generate CSV and download
function downloadCSV(overallScore, impactLevel) {
    const timestamp = new Date().toISOString();
    
    // Create CSV header
    let csvContent = "Timestamp,Age_Group,Gender,Overall_Score,Impact_Level,Category,Question_Number,Question,Response,Category_Average\n";
    
    // Add data rows
    surveyData.forEach((category, catIndex) => {
        const categoryAvg = calculateCategoryAverage(catIndex);
        
        category.questions.forEach((question, qIndex) => {
            const key = `${catIndex}-${qIndex}`;
            const response = responses[key] || '';
            const escapedQuestion = question.replace(/"/g, '""');
            
            csvContent += `"${timestamp}","${demographics.ageGroup}","${demographics.gender}",${overallScore},"${impactLevel}","${category.title}",${qIndex + 1},"${escapedQuestion}",${response},${categoryAvg}\n`;
        });
    });
    
    // Create blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `survey_responses_${Date.now()}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Display results
function displayResults() {
    const resultsContent = document.getElementById('resultsContent');
    resultsContent.innerHTML = '';

    // Calculate overall score
    const overallScore = calculateOverallScore();
    const impact = getImpactLevel(overallScore);

    // Overall Score Section
    const overallSection = document.createElement('div');
    overallSection.className = 'overall-score-section';
    overallSection.style.borderColor = impact.color;

    const scoreDisplay = document.createElement('div');
    scoreDisplay.className = 'score-display';
    scoreDisplay.innerHTML = `
        <div class="score-number" style="color: ${impact.color};">${overallScore}</div>
        <div class="score-label">out of 100</div>
    `;
    overallSection.appendChild(scoreDisplay);

    const impactLevel = document.createElement('div');
    impactLevel.className = 'impact-level';
    impactLevel.style.backgroundColor = impact.color;
    impactLevel.textContent = impact.level;
    overallSection.appendChild(impactLevel);

    const impactDesc = document.createElement('p');
    impactDesc.className = 'impact-description';
    impactDesc.textContent = impact.description;
    overallSection.appendChild(impactDesc);

    const detailsList = document.createElement('ul');
    detailsList.className = 'impact-details';
    impact.details.forEach(detail => {
        const li = document.createElement('li');
        li.textContent = detail;
        detailsList.appendChild(li);
    });
    overallSection.appendChild(detailsList);

    resultsContent.appendChild(overallSection);

    // Category Breakdown Section
    const breakdownTitle = document.createElement('h3');
    breakdownTitle.className = 'breakdown-title';
    breakdownTitle.textContent = 'Category Breakdown';
    resultsContent.appendChild(breakdownTitle);

    surveyData.forEach((category, index) => {
        const average = calculateCategoryAverage(index);
        const percentage = (average / 5) * 100;

        const resultItem = document.createElement('div');
        resultItem.className = 'result-item';

        const title = document.createElement('h4');
        title.textContent = category.title;
        resultItem.appendChild(title);

        const progressContainer = document.createElement('div');
        progressContainer.className = 'progress-container';

        const progressBar = document.createElement('div');
        progressBar.className = 'progress-bar';

        const progressFill = document.createElement('div');
        progressFill.className = 'progress-fill';
        progressFill.style.width = `${percentage}%`;

        progressBar.appendChild(progressFill);
        progressContainer.appendChild(progressBar);

        const scoreText = document.createElement('span');
        scoreText.className = 'score-text';
        scoreText.textContent = `${average} / 5`;
        progressContainer.appendChild(scoreText);

        resultItem.appendChild(progressContainer);
        resultsContent.appendChild(resultItem);
    });

    // Hide survey, show results
    document.getElementById('surveyPage').style.display = 'none';
    document.getElementById('resultsPage').style.display = 'block';
}

// Handle submit
function handleSubmit() {
    const totalQuestions = getTotalQuestions();
    const answeredQuestions = Object.keys(responses).length;

    if (answeredQuestions < totalQuestions) {
        alert(`Please answer all questions. You have answered ${answeredQuestions} out of ${totalQuestions} questions.`);
        return;
    }

    const overallScore = calculateOverallScore();
    const impact = getImpactLevel(overallScore);

    console.log('Survey Responses:', responses);
    console.log('Demographics:', demographics);
    console.log('Overall Score:', overallScore);
    console.log('Impact Level:', impact.level);
    
    // Download CSV file
    downloadCSV(overallScore, impact.level);
    
    // Display results
    displayResults();
}

// Handle reset
function handleReset() {
    responses = {};
    demographics = {
        ageGroup: '',
        gender: ''
    };
    
    document.getElementById('resultsPage').style.display = 'none';
    document.getElementById('demographicsPage').style.display = 'block';
    
    // Clear selections
    document.querySelectorAll('.demographic-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
}

// Event listeners
document.getElementById('continueBtn').addEventListener('click', continueToSurvey);
document.getElementById('submitBtn').addEventListener('click', handleSubmit);
document.getElementById('resetBtn').addEventListener('click', handleReset);

// Initialize on page load
initDemographics();