document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let message = document.getElementById("message").value.trim();

    let result = document.getElementById("form-result");

    if (name === "" || email === "" || subject === "" || message === "") {

        result.style.color = "#ff4d24";
        result.innerHTML = "Please fill in all fields!";
        return;
    }

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        result.style.color = "#ff4d24";
        result.innerHTML = "Please enter a valid email!";
        return;
    }

    result.style.color = "#4caf50";
    result.innerHTML = "Your message has been submitted successfully!";

    document.getElementById("contactForm").reset();

});