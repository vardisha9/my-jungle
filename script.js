// ===== SPLASH SCREEN + BACKGROUND MUSIC =====
// כשהמשתמש לוחץ Enter, מסך הפתיחה נעלם והמוזיקה מתחילה.
// כך עוקפים את חסימת ה-autoplay של הדפדפן.
document.getElementById("enter-btn").addEventListener("click", function () {
    // play background music
    var jungleAudio = new Audio("./sounds/beggining sound.m4a");
    jungleAudio.volume = 0.4;
    jungleAudio.play();

    // stop music after 7 seconds
    setTimeout(function () {
        jungleAudio.pause();
    }, 7000);

    // fade out splash screen
    var splash = document.getElementById("splash-screen");
    splash.classList.add("fade-out");

    // after fade, hide splash and show main content
    setTimeout(function () {
        splash.style.display = "none";
        document.getElementById("main-content").classList.remove("hidden");
    }, 800);
});

// ===== select all animal buttons =====
var buttons = document.querySelectorAll(".animal");

// ===== click event on each button =====
for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function () {
        var buttonInnerHTML = this.innerHTML;
        makeSound(buttonInnerHTML);
        buttonAnimation(buttonInnerHTML);
        updateCounter(buttonInnerHTML); // update localStorage counter
    });
}

// ===== keyboard event =====
document.addEventListener("keypress", function (event) {
    makeSound(event.key.toUpperCase());
    buttonAnimation(event.key.toUpperCase());
    updateCounter(event.key.toUpperCase()); // update localStorage counter
});

// ===== play sound based on key =====
var currentAudio;
function makeSound(key) {
    if (currentAudio) {
        currentAudio.pause();
    }
    switch (key) {
        case 'Q':
            currentAudio = new Audio("./sounds/dog bark.wav");
            break;
        case 'E':
            currentAudio = new Audio("./sounds/cat howl.wav");
            break;
        case 'R':
            currentAudio = new Audio("./sounds/chicken crock.wav");
            break;
        case 'T':
            currentAudio = new Audio("./sounds/cow moo.wav");
            break;
        case 'U':
            currentAudio = new Audio("./sounds/lion roar.wav");
            break;
        case 'I':
            currentAudio = new Audio("./sounds/elephant scream.wav");
            break;
        case 'O':
            currentAudio = new Audio("./sounds/sheep voice.wav");
            break;
        default:
            return;
    }
    currentAudio.play();
}

// ===== button animation =====
function buttonAnimation(currentKey) {
    var activeButton = document.querySelector("." + currentKey);
    if (!activeButton) return;
    activeButton.classList.add("pressed");
    setTimeout(function () {
        activeButton.classList.remove("pressed");
    }, 150);
}

// =====================================================
// localStorage - אלמנט שלא נלמד בכיתה
// localStorage מאפשר לשמור מידע בדפדפן של המשתמש
// כך שהנתונים נשמרים גם אחרי סגירת הדפדפן.
// כאן אנחנו משתמשים בו כדי לספור כמה פעמים
// לחצו על כל חיה, ולהציג את החיה הפופולרית ביותר.
// =====================================================
var animalNames = {
    'Q': 'Dog 🐶',
    'E': 'Cat 🐱',
    'R': 'Chicken 🐔',
    'T': 'Cow 🐄',
    'U': 'Lion 🦁',
    'I': 'Elephant 🐘',
    'O': 'Sheep 🐑'
};

function updateCounter(key) {
    if (!animalNames[key]) return;

    // get current count from localStorage (or 0 if not set yet)
    var count = parseInt(localStorage.getItem("count_" + key)) || 0;
    count++;
    // save updated count back to localStorage
    localStorage.setItem("count_" + key, count);

    // find which animal has the highest count
    updateMostClicked();
}

function updateMostClicked() {
    var maxCount = 0;
    var maxAnimal = "None yet!";

    for (var key in animalNames) {
        var count = parseInt(localStorage.getItem("count_" + key)) || 0;
        if (count > maxCount) {
            maxCount = count;
            maxAnimal = animalNames[key] + " (" + count + " clicks)";
        }
    }
    document.getElementById("most-clicked").textContent = maxAnimal;
}

// ===== reset button =====
document.getElementById("reset-btn").addEventListener("click", function () {
    for (var key in animalNames) {
        localStorage.removeItem("count_" + key);
    }
    document.getElementById("most-clicked").textContent = "None yet!";
});

// show most clicked on load (in case user already has data saved)
updateMostClicked();