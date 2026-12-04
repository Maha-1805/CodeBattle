
document.getElementById("contestForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let language = document.getElementById("language").value;
    let experience = document.getElementById("experience").value;

    let valid = true;

    document.getElementById("nameError").innerHTML = "";
    document.getElementById("languageError").innerHTML = "";
    document.getElementById("experienceError").innerHTML = "";
    document.getElementById("result").innerHTML = "";

    if (name === "") {
        document.getElementById("nameError").innerHTML = "Enter your name";
        valid = false;
    }

    if (language === "") {
        document.getElementById("languageError").innerHTML = "Select a language";
        valid = false;
    }

    if (experience === "") {
        document.getElementById("experienceError").innerHTML = "Select your experience";
        valid = false;
    }

    if (valid === true) {
        document.getElementById("result").innerHTML =
            "Registration Successful! Welcome " + name;
    }

});
