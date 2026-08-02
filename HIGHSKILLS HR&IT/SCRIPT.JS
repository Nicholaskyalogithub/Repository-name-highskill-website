// =============================
// HighSkill Contact Form
// =============================

const form = document.getElementById("contactForm");
const success = document.getElementById("successMessage");

if(form){

form.addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if(name === "" || email === "" || message === ""){

        alert("Please fill in all required fields.");

        return;

    }

    const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email)){

        alert("Please enter a valid email address.");

        return;

    }

    success.innerHTML =
    "✅ Thank you for contacting HighSkill! Your message has been received successfully.";

    success.style.color = "green";
    success.style.fontWeight = "600";
    success.style.marginTop = "20px";

    form.reset();

});

}