function toggleMenu() {
    const navLinks =
        document.getElementById("navLinks");
    navLinks.classList.toggle("active");
}

document
    .querySelectorAll(".nav-links a")
    .forEach(function(link) {
        link.addEventListener("click", function() {
            document
                .getElementById("navLinks")
                .classList.remove("active");

        });

    });

function sendMessage(event) {
    event.preventDefault();
    alert(
        "Thank you! Your message has been submitted."
    );
    event.target.reset();
}