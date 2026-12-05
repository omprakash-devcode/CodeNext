

// MOBILE NAVIGATION


const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");

menuToggle.addEventListener("click", function () {
    menu.classList.toggle("active");
});

document.querySelectorAll(".menu a").forEach(function (link) {

    link.addEventListener("click", function () {
        menu.classList.remove("active");
    });

});



// GET STARTED BUTTON


function goToCourses() {

    document.getElementById("services").scrollIntoView({
        behavior: "smooth"
    });

}

document.getElementById("getStarted").addEventListener("click", goToCourses);

document.getElementById("exploreCourses").addEventListener("click", goToCourses);



// SEARCH FUNCTIONALITY


const searchForm = document.getElementById("searchForm");

searchForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const searchValue = document.getElementById("searchInput")
        .value.trim().toLowerCase();

    if (searchValue === "") {
        alert("Please enter something to search.");
        return;
    }

    const sections = document.querySelectorAll(
        "#home, #about, #services, #learning, #design, #contact"
    );

    let found = false;

    sections.forEach(function (section) {

        if (!found && section.innerText.toLowerCase().includes(searchValue)) {

            section.scrollIntoView({
                behavior: "smooth"
            });

            found = true;
        }

    });

    if (!found) {
        alert("No matching content found.");
    }

});


// ==================================
// LOGIN AND SIGNUP DEMO
// ==================================

const loginBox = document.getElementById("loginBox");
const authForm = document.getElementById("authForm");

const formTitle = document.getElementById("formTitle");
const authButton = document.getElementById("authButton");
const toggleForm = document.getElementById("toggleForm");

const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const passwordInput = document.getElementById("passwordInput");

const authMessage = document.getElementById("authMessage");

let isSignup = false;


// Switch between Login and Signup

toggleForm.addEventListener("click", function (event) {

    event.preventDefault();

    isSignup = !isSignup;

    loginBox.classList.toggle("signup-mode");

    authMessage.textContent = "";

    if (isSignup) {

        formTitle.textContent = "Sign Up Here";
        authButton.textContent = "Create Account";
        toggleForm.textContent = "Login";
        nameInput.required = true;

    } else {

        formTitle.textContent = "Login Here";
        authButton.textContent = "Login";
        toggleForm.textContent = "Sign Up";
        nameInput.required = false;

    }

});


// Handle Login / Signup Form

authForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (password.length < 6) {

        authMessage.textContent =
            "Password must contain at least 6 characters.";

        return;
    }

    if (isSignup) {

        const name = nameInput.value.trim();

        if (name === "") {
            authMessage.textContent = "Please enter your name.";
            return;
        }

        authMessage.textContent =
            "Account demo completed successfully, " + name + "!";

    } else {

        authMessage.textContent =
            "Login demo successful! Welcome to CodeNext.";

    }

    authForm.reset();

});



// COURSE DATA


const courseData = {

    "HTML": [

        {
            title: "Introduction to HTML",
            description: "HTML is used to create the structure of a webpage.",
            code: `<h1>Hello World</h1>
<p>Welcome to HTML</p>`
        },

        {
            title: "HTML Headings",
            description: "HTML provides six heading levels from h1 to h6.",
            code: `<h1>Heading 1</h1>
<h2>Heading 2</h2>
<h3>Heading 3</h3>`
        },

        {
            title: "HTML Links",
            description: "The anchor tag is used to create links.",
            code: `<a href="https://google.com">
Visit Google
</a>`
        },

        {
            title: "HTML Images",
            description: "The img tag is used to display images.",
            code: `<img src="image.jpg" alt="My Image">`
        }

    ],


    "CSS": [

        {
            title: "Introduction to CSS",
            description: "CSS is used to style HTML elements.",
            code: `h1 {
    color: orange;
    font-size: 30px;
}`
        },

        {
            title: "CSS Colors",
            description: "CSS allows you to change text and background colors.",
            code: `body {
    background-color: black;
    color: white;
}`
        },

        {
            title: "CSS Flexbox",
            description: "Flexbox helps arrange elements in rows or columns.",
            code: `.container {
    display: flex;
    justify-content: center;
    align-items: center;
}`
        },

        {
            title: "CSS Grid",
            description: "CSS Grid helps create layouts using rows and columns.",
            code: `.container {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
}`
        }

    ],


    "JavaScript": [

        {
            title: "Introduction to JavaScript",
            description: "JavaScript makes websites interactive.",
            code: `console.log("Hello World");`
        },

        {
            title: "Variables",
            description: "Variables store data in JavaScript.",
            code: `let name = "Om";
const age = 19;

console.log(name);
console.log(age);`
        },

        {
            title: "Functions",
            description: "Functions are reusable blocks of code.",
            code: `function greet() {
    console.log("Hello!");
}

greet();`
        },

        {
            title: "Conditions",
            description: "Conditions help a program make decisions.",
            code: `let age = 18;

if (age >= 18) {
    console.log("Adult");
} else {
    console.log("Minor");
}`
        }

    ],


    "Web Development": [

        {
            title: "What is Web Development?",
            description: "Web development involves creating and maintaining websites.",
            code: `HTML + CSS + JavaScript

HTML = Structure
CSS = Styling
JavaScript = Functionality`
        },

        {
            title: "Frontend Development",
            description: "Frontend development focuses on the visible part of a website.",
            code: `HTML
CSS
JavaScript`
        },

        {
            title: "Backend Development",
            description: "Backend development handles server-side operations.",
            code: `Node.js
Express.js
Databases`
        },

        {
            title: "Full Stack Development",
            description: "Full stack development includes both frontend and backend.",
            code: `Frontend + Backend + Database`
        }

    ]

};



// DISPLAY COURSE TOPICS


const learningContainer =
    document.getElementById("learningContainer");

const learningDescription =
    document.getElementById("learningDescription");

const lessonContent =
    document.getElementById("lessonContent");


function showCourse(courseName) {

    const topics = courseData[courseName];

    learningDescription.textContent =
        "Explore the topics available in " + courseName + ".";

    learningContainer.innerHTML = "";

    topics.forEach(function (topic, index) {

        const topicCard = document.createElement("button");

        topicCard.className = "topic-card";

        topicCard.textContent = (index + 1) + ". " + topic.title;

        topicCard.addEventListener("click", function () {

            document.querySelectorAll(".topic-card").forEach(function (card) {
                card.classList.remove("active");
            });

            topicCard.classList.add("active");

            lessonContent.innerHTML = "";

            const heading = document.createElement("h3");
            heading.textContent = topic.title;

            const description = document.createElement("p");
            description.textContent = topic.description;

            const code = document.createElement("pre");
            code.textContent = topic.code;

            lessonContent.appendChild(heading);
            lessonContent.appendChild(description);
            lessonContent.appendChild(code);

        });

        learningContainer.appendChild(topicCard);

    });

    lessonContent.innerHTML = `
        <h3>${courseName} Course</h3>
        <p>Select a topic above to view its explanation and code example.</p>
    `;

}


// COURSE BUTTONS


document.querySelectorAll(".course-btn").forEach(function (button) {

    button.addEventListener("click", function () {

        const courseName = button.getAttribute("data-course");

        showCourse(courseName);

        document.getElementById("learning").scrollIntoView({
            behavior: "smooth"
        });

    });

});
