/*
    This updates the footer year and adds helpful form feedback.
*/

function setYear() {
    const year = document.querySelector(".year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }
}

function countText() {
    const text = document.getElementById("request");
    const count = document.getElementById("count");

    if (text && count) {
        const max = text.maxLength > 0 ? text.maxLength : 500;
        count.textContent = text.value.length + " of " + max + " characters";
    }
}

function sendForm(event) {
    event.preventDefault();

    const form = document.getElementById("help-form");
    const msg = document.getElementById("form-message");
    const name = document.getElementById("name");

    if (!form || !msg) {
        return;
    }

    const checks = form.querySelectorAll("input[name='topics']:checked");
    msg.hidden = false;

    if (checks.length === 0) {
        msg.textContent = "Please choose at least one topic before sending your request.";
        document.getElementById("topic-email").focus();
        return;
    }

    const person = name && name.value.trim() ? name.value.trim() : "friend";
    msg.textContent = "Thank you, " + person + ". Your answers are complete. Because this is a class project, no information has been sent.";
    form.reset();
    countText();
}

const form = document.getElementById("help-form");
const text = document.getElementById("request");

if (form) {
    form.addEventListener("submit", sendForm);
}

if (text) {
    text.addEventListener("input", countText);
}

setYear();