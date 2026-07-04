// Welcome message
window.onload = function () {
    console.log("Welcome to Glow Beauty Salon Website!");
};

// Book Appointment Button
function bookAppointment() {
    alert(
`✨ Thank you for choosing Glow Beauty Salon!

📞 Call us: +91 8247383721
📧 Email: saisaranya89544@gmail.com

We look forward to serving you!`
);
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});