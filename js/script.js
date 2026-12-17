// Firefly Burger Contact Form

const contactForm = document.getElementById("contactForm");

if (contactForm) {

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const response = document.getElementById("response");

    response.textContent =
        "Thank you " + name + "! Your message was received.";

    response.style.color = "lightgreen";

    contactForm.reset();

});
}

// Welcome message
console.log("Welcome to Firefly Burger Website!");
