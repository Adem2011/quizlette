const quizzesData = {
    math: [
        {
            id: 'math-1',
            title: "Multiples de 10",
            questions: [
                {
                    text: "Quel est le plus petit multiple de 10 à deux chiffres ?",
                    type: "single-choice",
                    options: ["5", "10", "20", "100"],
                    answer: "10"
                },
                {
                    text: "250 est-il un multiple de 10 ?",
                    type: "true-false",
                    options: ["Vrai", "Faux"],
                    answer: "Vrai"
                },
                {
                    text: "Sélectionnez tous les multiples de 10 :",
                    type: "multiple-select",
                    options: ["10", "15", "30", "45", "60"],
                    answer: ["10", "30", "60"]
                }
            ]
        },
        {
            id: 'math-2',
            title: "Additions de base",
            questions: [
                {
                    text: "Combien font 7 + 8 ?",
                    type: "single-choice",
                    options: ["14", "15", "16", "17"],
                    answer: "15"
                },
                {
                    text: "La somme de 5 et 9 est 14.",
                    type: "true-false",
                    options: ["Vrai", "Faux"],
                    answer: "Vrai"
                }
            ]
        }
    ],
    history: [
        {
            id: 'history-1',
            title: "La Révolution Française",
            questions: [
                {
                    text: "En quelle année a eu lieu la prise de la Bastille ?",
                    type: "single-choice",
                    options: ["1788", "1789", "1790", "1791"],
                    answer: "1789"
                },
                {
                    text: "Louis XVI a-t-il été guillotiné ?",
                    type: "true-false",
                    options: ["Vrai", "Faux"],
                    answer: "Vrai"
                }
            ]
        },
        {
            id: 'history-2',
            title: "L'Antiquité Romaine",
            questions: [
                {
                    text: "Qui était le premier empereur romain ?",
                    type: "single-choice",
                    options: ["Jules César", "Néron", "Auguste", "Caligula"],
                    answer: "Auguste"
                },
                {
                    text: "La célèbre bataille de Zama a eu lieu pendant les guerres puniques.",
                    type: "true-false",
                    options: ["Vrai", "Faux"],
                    answer: "Vrai"
                }
            ]
        },
        {
            id: 'history-3',
            title: "La Seconde Guerre Mondiale",
            questions: [
                {
                    text: "En quelle année la Seconde Guerre Mondiale a-t-elle pris fin en Europe ?",
                    type: "single-choice",
                    options: ["1944", "1945", "1946", "1947"],
                    answer: "1945"
                },
                {
                    text: "Sélectionnez les pays de l'Axe :",
                    type: "multiple-select",
                    options: ["Allemagne", "France", "Japon", "États-Unis", "Italie"],
                    answer: ["Allemagne", "Japon", "Italie"]
                }
            ]
        }
    ],
    science: [
        {
            id: 'science-1',
            title: "Le système solaire",
            questions: [
                {
                    text: "Quelle est la planète la plus proche du Soleil ?",
                    type: "single-choice",
                    options: ["Vénus", "Terre", "Mercure", "Mars"],
                    answer: "Mercure"
                },
                {
                    text: "La Terre est la troisième planète du Soleil.",
                    type: "true-false",
                    options: ["Vrai", "Faux"],
                    answer: "Vrai"
                }
            ]
        },
        {
            id: 'science-2',
            title: "Le corps humain",
            questions: [
                {
                    text: "Quel est l'organe le plus grand du corps humain ?",
                    type: "single-choice",
                    options: ["Cœur", "Cerveau", "Peau", "Foie"],
                    answer: "Peau"
                },
                {
                    text: "Le cœur est un muscle.",
                    type: "true-false",
                    options: ["Vrai", "Faux"],
                    answer: "Vrai"
                }
            ]
        },
        {
            id: 'science-3',
            title: "La physique",
            questions: [
                {
                    text: "Quelle est l'unité de mesure de la force ?",
                    type: "single-choice",
                    options: ["Watt", "Joule", "Newton", "Volt"],
                    answer: "Newton"
                },
                {
                    text: "L'eau bout à 100°C au niveau de la mer.",
                    type: "true-false",
                    options: ["Vrai", "Faux"],
                    answer: "Vrai"
                }
            ]
        }
    ],
    geography: [
        {
            id: 'geo-1',
            title: "Capitales du monde",
            questions: [
                {
                    text: "Quelle est la capitale de la France ?",
                    type: "single-choice",
                    options: ["Londres", "Paris", "Berlin", "Madrid"],
                    answer: "Paris"
                },
                {
                    text: "La capitale de l'Australie est Sydney.",
                    type: "true-false",
                    options: ["Vrai", "Faux"],
                    answer: "Faux"
                },
                {
                    text: "Sélectionnez les villes qui sont des capitales :",
                    type: "multiple-select",
                    options: ["Rome", "New York", "Tokyo", "Barcelone"],
                    answer: ["Rome", "Tokyo"]
                }
            ]
        }
    ]
};

document.addEventListener('DOMContentLoaded', () => {
    const mainContent = document.querySelector('.main-content');
    const navMenu = document.querySelector('.nav-menu');
    const menuToggle = document.querySelector('.menu-toggle');

    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    const urlParams = new URLSearchParams(window.location.search);
    const quizId = urlParams.get('quiz');

    if (quizId) {
        renderQuizPage(quizId);
    } else {
        renderHomePage();
    }
});

function renderHomePage() {
    const mainContent = document.querySelector('.main-content');
    mainContent.innerHTML = `
        <section class="container categories-container">
            <h2>Choisissez une catégorie pour commencer</h2>
            <div class="quiz-list" id="category-list"></div>
        </section>
    `;
    const categoryList = document.getElementById('category-list');

    for (const category in quizzesData) {
        const categoryElement = document.createElement('div');
        categoryElement.className = 'quiz-card';
        categoryElement.classList.add(category);
        categoryElement.innerHTML = `
            <h3>${category.charAt(0).toUpperCase() + category.slice(1)}</h3>
            <p>Cliquez pour voir les quiz de cette catégorie.</p>
        `;
        categoryElement.addEventListener('click', () => {
            renderCategoryPage(category);
        });
        categoryList.appendChild(categoryElement);
    }
}

function renderCategoryPage(category) {
    const mainContent = document.querySelector('.main-content');
    mainContent.innerHTML = `
        <section class="container quiz-container">
            <h2>Quiz de ${category.charAt(0).toUpperCase() + category.slice(1)}</h2>
            <div class="quiz-list" id="quiz-list"></div>
        </section>
    `;
    const quizList = document.getElementById('quiz-list');
    const quizzes = quizzesData[category];

    quizzes.forEach(quiz => {
        const quizElement = document.createElement('a');
        quizElement.href = `?quiz=${quiz.id}`;
        quizElement.className = `quiz-card ${category}`;
        quizElement.textContent = quiz.title;
        quizList.appendChild(quizElement);
    });
}

function renderQuizPage(quizId) {
    let quizFound;
    let quizCategory;
    for (const category in quizzesData) {
        const found = quizzesData[category].find(q => q.id === quizId);
        if (found) {
            quizFound = found;
            quizCategory = category;
            break;
        }
    }

    if (!quizFound) {
        return;
    }

    const mainContent = document.querySelector('.main-content');
    mainContent.innerHTML = `
        <section class="container quiz-page">
            <h2>${quizFound.title}</h2>
            <div id="questions-container"></div>
            <button id="submit-quiz-btn" class="submit-btn">Terminer le quiz</button>
            <div id="results-container" class="hidden"></div>
        </section>
    `;

    const questionsContainer = document.getElementById('questions-container');
    const submitButton = document.getElementById('submit-quiz-btn');
    const resultsContainer = document.getElementById('results-container');
    const userAnswers = {};

    quizFound.questions.forEach((q, index) => {
        const questionCard = document.createElement('div');
        questionCard.className = 'question-card';
        questionCard.innerHTML = `<h4>${index + 1}. ${q.text}</h4>`;
        
        const optionsContainer = document.createElement('div');
        optionsContainer.className = 'options-container';

        q.options.forEach(option => {
            if (q.type === 'single-choice' || q.type === 'true-false') {
                const button = document.createElement('button');
                button.className = 'option-button';
                button.textContent = option;
                button.addEventListener('click', () => {
                    document.querySelectorAll(`.question-card:nth-child(${index + 1}) .option-button`).forEach(btn => {
                        btn.classList.remove('selected');
                    });
                    button.classList.add('selected');
                    userAnswers[index] = [option];
                });
                optionsContainer.appendChild(button);
            } else if (q.type === 'multiple-select') {
                 const checkboxId = `q${index}-option-${option.replace(/\s/g, '-')}`;
                 const checkbox = document.createElement('input');
                 checkbox.type = 'checkbox';
                 checkbox.id = checkboxId;
                 checkbox.value = option;
                 checkbox.addEventListener('change', () => {
                     if (!userAnswers[index]) userAnswers[index] = [];
                     if (checkbox.checked) {
                         userAnswers[index].push(option);
                     } else {
                         userAnswers[index] = userAnswers[index].filter(item => item !== option);
                     }
                 });
                 const label = document.createElement('label');
                 label.htmlFor = checkboxId;
                 label.textContent = option;
                 optionsContainer.appendChild(checkbox);
                 optionsContainer.appendChild(label);
                 optionsContainer.appendChild(document.createElement('br'));
            }
        });

        questionCard.appendChild(optionsContainer);
        questionsContainer.appendChild(questionCard);
    });

    submitButton.addEventListener('click', () => {
        let score = 0;
        resultsContainer.innerHTML = '<h3>Résultats</h3>';

        quizFound.questions.forEach((q, index) => {
            const resultItem = document.createElement('p');
            const userResponse = userAnswers[index] || [];
            
            let isCorrect = false;
            
            if (q.type === 'multiple-select') {
                const sortedUser = [...userResponse].sort();
                const sortedAnswer = [...q.answer].sort();
                isCorrect = JSON.stringify(sortedUser) === JSON.stringify(sortedAnswer);
            } else {
                isCorrect = userResponse[0] === q.answer;
            }

            if (isCorrect) {
                score++;
                resultItem.textContent = `Question ${index + 1} : Correct`;
                resultItem.style.color = 'var(--primary-color)';
            } else {
                resultItem.textContent = `Question ${index + 1} : Incorrect. La bonne réponse était "${Array.isArray(q.answer) ? q.answer.join(', ') : q.answer}".`;
                resultItem.style.color = 'var(--accent-color)';
            }
            resultsContainer.appendChild(resultItem);
        });

        const finalScore = document.createElement('h4');
        finalScore.textContent = `Votre score final est de ${score} sur ${quizFound.questions.length}.`;
        resultsContainer.prepend(finalScore);

        questionsContainer.classList.add('hidden');
        submitButton.classList.add('hidden');
        resultsContainer.classList.remove('hidden');
    });
}
