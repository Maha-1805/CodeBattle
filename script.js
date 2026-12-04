const contestForm = document.getElementById("contestForm");
const nameInput = document.getElementById("name");
const languageInput = document.getElementById("language");
const experienceInput = document.getElementById("experience");
const submitButton = document.getElementById("submitButton");
const submitLabel = submitButton.querySelector(".button-label");
const resetButton = document.getElementById("resetButton");
const successPanel = document.getElementById("successPanel");
const nameCount = document.getElementById("nameCount");

const fields = {
    name: {
        input: nameInput,
        error: document.getElementById("nameError")
    },
    language: {
        input: languageInput,
        error: document.getElementById("languageError")
    },
    experience: {
        input: experienceInput,
        error: document.getElementById("experienceError")
    }
};

const touchedFields = {
    name: false,
    language: false,
    experience: false
};

let isSubmitting = false;

function getFieldError(fieldName) {
    const fieldValue = fields[fieldName].input.value;

    if (fieldName === "name") {
        const cleanedName = fieldValue.trim().normalize("NFC");

        if (cleanedName === "") {
            return "Enter your full name.";
        }

        if (cleanedName.length < 3) {
            return "Your name must be at least 3 characters.";
        }

        if (!/^[\p{L} ]+$/u.test(cleanedName)) {
            return "Use letters and spaces only.";
        }
    } else if (fieldValue === "") {
        return fieldName === "language"
            ? "Choose a programming language."
            : "Choose your experience level.";
    }

    return "";
}

function validateField(fieldName) {
    const field = fields[fieldName];
    const errorMessage = getFieldError(fieldName);
    field.error.textContent = errorMessage;
    field.input.setAttribute("aria-invalid", String(errorMessage !== ""));
    return errorMessage === "";
}

function validateForm() {
    let formIsValid = true;

    Object.keys(fields).forEach(function(fieldName) {
        touchedFields[fieldName] = true;
        if (!validateField(fieldName)) {
            formIsValid = false;
        }
    });

    return formIsValid;
}

function updateNameCount() {
    nameCount.textContent = nameInput.value.length;
}

function clearForm() {
    if (isSubmitting) {
        return;
    }

    contestForm.reset();
    contestForm.removeAttribute("aria-busy");
    submitButton.removeAttribute("aria-busy");
    submitButton.disabled = false;
    resetButton.disabled = false;
    nameInput.disabled = false;
    languageInput.disabled = false;
    experienceInput.disabled = false;
    submitLabel.textContent = "Register for CodeBattle";
    submitButton.removeAttribute("aria-label");

    const loadingSpinner = submitButton.querySelector(".loading-spinner");
    if (loadingSpinner) {
        loadingSpinner.remove();
    }

    Object.keys(fields).forEach(function(fieldName) {
        touchedFields[fieldName] = false;
        fields[fieldName].error.textContent = "";
        fields[fieldName].input.setAttribute("aria-invalid", "false");
    });

    updateNameCount();
    contestForm.hidden = false;
    successPanel.hidden = true;
    nameInput.focus();
}

nameInput.addEventListener("input", function() {
    updateNameCount();
    if (touchedFields.name) {
        validateField("name");
    }
});

nameInput.addEventListener("blur", function() {
    touchedFields.name = true;
    validateField("name");
});

languageInput.addEventListener("change", function() {
    if (touchedFields.language) {
        validateField("language");
    }
});

languageInput.addEventListener("blur", function() {
    touchedFields.language = true;
    validateField("language");
});

experienceInput.addEventListener("change", function() {
    if (touchedFields.experience) {
        validateField("experience");
    }
});

experienceInput.addEventListener("blur", function() {
    touchedFields.experience = true;
    validateField("experience");
});

contestForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (isSubmitting || !validateForm()) {
        return;
    }

    // Keep a snapshot so the confirmation always matches this submission.
    const registration = {
        name: nameInput.value.trim().normalize("NFC"),
        language: languageInput.value,
        experience: experienceInput.value
    };

    isSubmitting = true;
    contestForm.setAttribute("aria-busy", "true");
    submitButton.disabled = true;
    submitButton.setAttribute("aria-busy", "true");
    resetButton.disabled = true;
    nameInput.disabled = true;
    languageInput.disabled = true;
    experienceInput.disabled = true;
    submitLabel.textContent = "Preparing your entry...";
    submitButton.setAttribute("aria-label", "Submitting registration");

    const spinner = document.createElement("span");
    spinner.className = "loading-spinner";
    spinner.setAttribute("aria-hidden", "true");
    submitButton.appendChild(spinner);

    // This brief client-side delay provides loading feedback; it does not contact a server.
    window.setTimeout(function() {
        document.getElementById("submittedName").textContent = registration.name;
        document.getElementById("submittedLanguage").textContent = registration.language;
        document.getElementById("submittedExperience").textContent = registration.experience;

        contestForm.hidden = true;
        successPanel.hidden = false;
        contestForm.removeAttribute("aria-busy");
        submitButton.removeAttribute("aria-busy");
        isSubmitting = false;
    }, 700);
});

resetButton.addEventListener("click", clearForm);
document.getElementById("registerAgainButton").addEventListener("click", clearForm);

updateNameCount();
