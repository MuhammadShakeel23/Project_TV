/* ============================================
   QUIZ DATA - QUESTIONS FOR ALL TOPICS
   ============================================
   This file contains all quiz questions organized by topic.
   Each topic has an array of question objects.
   ============================================ */

// Quiz data structure
const quizData = {
    // JavaScript Basics Topic
    javascript: {
        name: "JavaScript Basics",
        icon: "💻",
        description: "Test your JavaScript fundamentals",
        timeLimit: 300, // 5 minutes in seconds
        questions: [
            {
                question: "What is the correct way to declare a variable in JavaScript?",
                options: [
                    "var variableName;",
                    "variable variableName;",
                    "v variableName;",
                    "declare variableName;"
                ],
                correct: 0 // Index of correct answer (0-based)
            },
            {
                question: "Which method is used to add an element to the end of an array?",
                options: [
                    "push()",
                    "pop()",
                    "shift()",
                    "unshift()"
                ],
                correct: 0
            },
            {
                question: "What does 'DOM' stand for?",
                options: [
                    "Document Object Model",
                    "Data Object Management",
                    "Dynamic Object Method",
                    "Document Oriented Module"
                ],
                correct: 0
            },
            {
                question: "Which operator is used for strict equality comparison?",
                options: [
                    "==",
                    "===",
                    "=",
                    "!="
                ],
                correct: 1
            },
            {
                question: "What is the output of: typeof null?",
                options: [
                    "null",
                    "undefined",
                    "object",
                    "boolean"
                ],
                correct: 2
            },
            {
                question: "Which keyword is used to declare a constant in JavaScript?",
                options: [
                    "const",
                    "let",
                    "var",
                    "constant"
                ],
                correct: 0
            },
            {
                question: "What does 'NaN' stand for?",
                options: [
                    "Not a Number",
                    "No Argument Needed",
                    "Number and Null",
                    "Not a Null"
                ],
                correct: 0
            },
            {
                question: "Which method is used to remove the last element from an array?",
                options: [
                    "shift()",
                    "pop()",
                    "slice()",
                    "splice()"
                ],
                correct: 1
            },
            {
                question: "What is a closure in JavaScript?",
                options: [
                    "A function that has access to variables in its outer scope",
                    "A way to close a file",
                    "A method to stop execution",
                    "A type of loop"
                ],
                correct: 0
            },
            {
                question: "Which method is used to join elements of an array into a string?",
                options: [
                    "concat()",
                    "join()",
                    "merge()",
                    "combine()"
                ],
                correct: 1
            }
        ]
    },

    // HTML & CSS Topic
    webdesign: {
        name: "HTML & CSS",
        icon: "🎨",
        description: "Master the fundamentals of web design",
        timeLimit: 300, // 5 minutes
        questions: [
            {
                question: "What does HTML stand for?",
                options: [
                    "HyperText Markup Language",
                    "HighTech Modern Language",
                    "Hyperlink and Text Markup Language",
                    "Home Tool Markup Language"
                ],
                correct: 0
            },
            {
                question: "Which CSS property is used to change the text color?",
                options: [
                    "font-color",
                    "text-color",
                    "color",
                    "text-style"
                ],
                correct: 2
            },
            {
                question: "What is the correct HTML element for the largest heading?",
                options: [
                    "<h6>",
                    "<heading>",
                    "<h1>",
                    "<head>"
                ],
                correct: 2
            },
            {
                question: "Which property is used to create space between elements?",
                options: [
                    "spacing",
                    "margin",
                    "padding",
                    "gap"
                ],
                correct: 1
            },
            {
                question: "What does CSS stand for?",
                options: [
                    "Computer Style Sheets",
                    "Creative Style Sheets",
                    "Cascading Style Sheets",
                    "Colorful Style Sheets"
                ],
                correct: 2
            },
            {
                question: "Which CSS property is used to make text bold?",
                options: [
                    "text-weight",
                    "font-weight",
                    "bold",
                    "text-style"
                ],
                correct: 1
            },
            {
                question: "What is the correct way to link an external CSS file?",
                options: [
                    "<style src='style.css'>",
                    "<link rel='stylesheet' href='style.css'>",
                    "<css file='style.css'>",
                    "<import href='style.css'>"
                ],
                correct: 1
            },
            {
                question: "Which CSS property is used for text alignment?",
                options: [
                    "align",
                    "text-align",
                    "alignment",
                    "text-position"
                ],
                correct: 1
            },
            {
                question: "What does the CSS property 'display: flex' do?",
                options: [
                    "Makes elements invisible",
                    "Creates a flexible container layout",
                    "Makes text flexible",
                    "Changes font size"
                ],
                correct: 1
            },
            {
                question: "Which HTML tag is used for creating a hyperlink?",
                options: [
                    "<link>",
                    "<a>",
                    "<href>",
                    "<url>"
                ],
                correct: 1
            }
        ]
    },

    // General Knowledge Topic
    generalknowledge: {
        name: "General Knowledge",
        icon: "🧠",
        description: "Test your general knowledge",
        timeLimit: 300, // 5 minutes
        questions: [
            {
                question: "What is the capital of France?",
                options: [
                    "London",
                    "Berlin",
                    "Paris",
                    "Madrid"
                ],
                correct: 2
            },
            {
                question: "Which planet is known as the Red Planet?",
                options: [
                    "Venus",
                    "Mars",
                    "Jupiter",
                    "Saturn"
                ],
                correct: 1
            },
            {
                question: "What is the largest ocean on Earth?",
                options: [
                    "Atlantic Ocean",
                    "Indian Ocean",
                    "Arctic Ocean",
                    "Pacific Ocean"
                ],
                correct: 3
            },
            {
                question: "How many continents are there?",
                options: [
                    "5",
                    "6",
                    "7",
                    "8"
                ],
                correct: 2
            },
            {
                question: "What is the chemical symbol for gold?",
                options: [
                    "Go",
                    "Gd",
                    "Au",
                    "Ag"
                ],
                correct: 2
            },
            {
                question: "Which is the smallest country in the world?",
                options: [
                    "Monaco",
                    "Vatican City",
                    "San Marino",
                    "Liechtenstein"
                ],
                correct: 1
            },
            {
                question: "What is the longest river in the world?",
                options: [
                    "Amazon",
                    "Nile",
                    "Yangtze",
                    "Mississippi"
                ],
                correct: 1
            },
            {
                question: "In which country would you find the Eiffel Tower?",
                options: [
                    "Italy",
                    "Spain",
                    "France",
                    "Germany"
                ],
                correct: 2
            },
            {
                question: "What is the largest desert in the world?",
                options: [
                    "Sahara",
                    "Arabian",
                    "Gobi",
                    "Antarctica"
                ],
                correct: 3
            },
            {
                question: "Which animal is known as the 'King of the Jungle'?",
                options: [
                    "Tiger",
                    "Lion",
                    "Elephant",
                    "Bear"
                ],
                correct: 1
            }
        ]
    },

    // Science Topic
    science: {
        name: "Science",
        icon: "🔬",
        description: "Explore the world of science",
        timeLimit: 300, // 5 minutes
        questions: [
            {
                question: "What is the speed of light in vacuum?",
                options: [
                    "300,000 km/s",
                    "150,000 km/s",
                    "450,000 km/s",
                    "100,000 km/s"
                ],
                correct: 0
            },
            {
                question: "What is H2O commonly known as?",
                options: [
                    "Hydrogen",
                    "Oxygen",
                    "Water",
                    "Carbon Dioxide"
                ],
                correct: 2
            },
            {
                question: "Which gas do plants absorb from the atmosphere?",
                options: [
                    "Oxygen",
                    "Nitrogen",
                    "Carbon Dioxide",
                    "Hydrogen"
                ],
                correct: 2
            },
            {
                question: "What is the hardest natural substance on Earth?",
                options: [
                    "Gold",
                    "Iron",
                    "Diamond",
                    "Platinum"
                ],
                correct: 2
            },
            {
                question: "How many bones does an adult human have?",
                options: [
                    "196",
                    "206",
                    "216",
                    "226"
                ],
                correct: 1
            },
            {
                question: "What is the chemical symbol for oxygen?",
                options: [
                    "Ox",
                    "O",
                    "Og",
                    "Om"
                ],
                correct: 1
            },
            {
                question: "Which planet is closest to the Sun?",
                options: [
                    "Venus",
                    "Earth",
                    "Mercury",
                    "Mars"
                ],
                correct: 2
            },
            {
                question: "What is the largest organ in the human body?",
                options: [
                    "Liver",
                    "Lungs",
                    "Skin",
                    "Heart"
                ],
                correct: 2
            },
            {
                question: "What is the process by which plants make their food?",
                options: [
                    "Respiration",
                    "Photosynthesis",
                    "Digestion",
                    "Transpiration"
                ],
                correct: 1
            },
            {
                question: "What is the freezing point of water in Celsius?",
                options: [
                    "0°C",
                    "32°C",
                    "-10°C",
                    "100°C"
                ],
                correct: 0
            }
        ]
    },

    // History Topic
    history: {
        name: "History",
        icon: "📜",
        description: "Journey through time",
        timeLimit: 300, // 5 minutes
        questions: [
            {
                question: "In which year did World War II end?",
                options: [
                    "1943",
                    "1944",
                    "1945",
                    "1946"
                ],
                correct: 2
            },
            {
                question: "Who painted the Mona Lisa?",
                options: [
                    "Vincent van Gogh",
                    "Pablo Picasso",
                    "Leonardo da Vinci",
                    "Michelangelo"
                ],
                correct: 2
            },
            {
                question: "What was the name of the ship that brought pilgrims to America in 1620?",
                options: [
                    "Titanic",
                    "Mayflower",
                    "Santa Maria",
                    "Nina"
                ],
                correct: 1
            },
            {
                question: "Who was the first person to step on the Moon?",
                options: [
                    "Buzz Aldrin",
                    "Neil Armstrong",
                    "Michael Collins",
                    "John Glenn"
                ],
                correct: 1
            },
            {
                question: "In which year did the Berlin Wall fall?",
                options: [
                    "1987",
                    "1989",
                    "1991",
                    "1993"
                ],
                correct: 1
            },
            {
                question: "Who wrote the play 'Romeo and Juliet'?",
                options: [
                    "Charles Dickens",
                    "William Shakespeare",
                    "Jane Austen",
                    "Mark Twain"
                ],
                correct: 1
            },
            {
                question: "In which year did World War I begin?",
                options: [
                    "1912",
                    "1914",
                    "1916",
                    "1918"
                ],
                correct: 1
            },
            {
                question: "Which ancient civilization built the pyramids?",
                options: [
                    "Greeks",
                    "Romans",
                    "Egyptians",
                    "Babylonians"
                ],
                correct: 2
            },
            {
                question: "Who was the first President of the United States?",
                options: [
                    "Thomas Jefferson",
                    "George Washington",
                    "John Adams",
                    "Benjamin Franklin"
                ],
                correct: 1
            },
            {
                question: "In which year did the Titanic sink?",
                options: [
                    "1910",
                    "1912",
                    "1914",
                    "1916"
                ],
                correct: 1
            }
        ]
    },

    // Computer Science Basics Topic (6th topic)
    computerscience: {
        name: "Computer Science Basics",
        icon: "🖥️",
        description: "Core CS concepts and terminology",
        timeLimit: 300, // 5 minutes
        questions: [
            {
                question: "What does CPU stand for?",
                options: [
                    "Central Processing Unit",
                    "Computer Personal Unit",
                    "Central Performance Utility",
                    "Control Processing Unit"
                ],
                correct: 0
            },
            {
                question: "Which of the following is an example of an operating system?",
                options: [
                    "Chrome",
                    "Windows",
                    "Google",
                    "Facebook"
                ],
                correct: 1
            },
            {
                question: "What does RAM stand for?",
                options: [
                    "Random Access Memory",
                    "Read Access Memory",
                    "Run Active Memory",
                    "Rapid Access Module"
                ],
                correct: 0
            },
            {
                question: "Which one is a high-level programming language?",
                options: [
                    "Binary",
                    "Assembly",
                    "Python",
                    "Machine code"
                ],
                correct: 2
            },
            {
                question: "What does 'algorithm' mean in computer science?",
                options: [
                    "A type of computer",
                    "A step-by-step procedure to solve a problem",
                    "A programming language",
                    "An error in the code"
                ],
                correct: 1
            },
            {
                question: "Which data structure uses FIFO (First In, First Out)?",
                options: [
                    "Stack",
                    "Queue",
                    "Tree",
                    "Graph"
                ],
                correct: 1
            },
            {
                question: "Which of these is a relational database?",
                options: [
                    "MongoDB",
                    "Firebase",
                    "MySQL",
                    "Redis"
                ],
                correct: 2
            },
            {
                question: "What does 'HTTP' stand for?",
                options: [
                    "Hyperlink Transfer Text Protocol",
                    "Hyper Text Transfer Protocol",
                    "High Text Transfer Protocol",
                    "Hyper Text Transmission Process"
                ],
                correct: 1
            },
            {
                question: "Which of the following is used to uniquely identify a record in a database table?",
                options: [
                    "Foreign key",
                    "Index",
                    "Primary key",
                    "Constraint"
                ],
                correct: 2
            },
            {
                question: "What is the binary representation of the decimal number 5?",
                options: [
                    "1010",
                    "0101",
                    "0011",
                    "1100"
                ],
                correct: 1
            }
        ]
    }
};

