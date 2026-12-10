
// ======================================
// A LITTLE SOMETHING FOR KATE 💚
// ======================================


// PAGE NAVIGATION

function showPage(pageId) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    window.scrollTo(0, 0);
}


// PASSWORD VALIDATION

const passwordForm = document.getElementById("passwordForm");

if (passwordForm) {

    passwordForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const passwordInput =
            document.getElementById("passwordInput");

        const passwordError =
            document.getElementById("passwordError");

        const correctPassword = "04242007";

        const enteredPassword = passwordInput.value.trim();

        if (enteredPassword === correctPassword) {

            passwordError.textContent = "";

            passwordInput.value = "";

            showPage("questionPage");

        } else {

            passwordError.textContent =
                "Oops! That's not the right password. Try again. ♡";

            passwordInput.value = "";

            passwordInput.focus();

        }

    });

}


// RUNAWAY NO BUTTON

const noButton = document.getElementById("noButton");

const buttonArena = document.getElementById("buttonArena");

if (noButton && buttonArena) {

    function moveNoButton() {

        const arenaWidth = buttonArena.clientWidth;

        const arenaHeight = buttonArena.clientHeight;

        const buttonWidth = noButton.offsetWidth;

        const buttonHeight = noButton.offsetHeight;

        const maxX = arenaWidth - buttonWidth;

        const maxY = arenaHeight - buttonHeight;

        const randomX = Math.random() * Math.max(0, maxX);

        const randomY = Math.random() * Math.max(0, maxY);

        noButton.style.transform = "none";

        noButton.style.left = randomX + "px";

        noButton.style.top = randomY + "px";

    }

    // Desktop
    noButton.addEventListener("mouseenter", moveNoButton);

    // Mobile
    noButton.addEventListener("touchstart", function(event) {

        event.preventDefault();

        moveNoButton();

    }, { passive: false });

    // Click fallback
    noButton.addEventListener("click", function(event) {

        event.preventDefault();

        moveNoButton();

    });

}
