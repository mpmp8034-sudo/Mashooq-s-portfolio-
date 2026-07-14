// ===== Mobile Navigation =====

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        document.querySelector(".nav-links").classList.remove("active");
    });
});


// ===== Sticky Navbar Shadow =====

window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {
        navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,0.35)";
    } else {
        navbar.style.boxShadow = "none";
    }

});


// ===== Smooth Scroll =====

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e) {

        e.preventDefault();

        document.querySelector(this.getAttribute("href"))
        .scrollIntoView({
            behavior: "smooth"
        });

    });

});
// ===== Back to Top Button =====

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";
topBtn.className = "top-btn";

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ===== Contact Form =====

const form = document.querySelector(".contact-form");

if(form){

form.addEventListener("submit", function(e){

e.preventDefault();

alert("Thank you! Your message has been received. I'll contact you soon.");

form.reset();

});

}
// ===== Typing Effect =====

const typingText = document.querySelector(".hero-text h2");

if (typingText) {

const words = [
"Professional Web Developer",
"Responsive Website Designer",
"Frontend Developer",
"Freelancer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect(){

const current = words[wordIndex];

if(!deleting){
typingText.textContent = current.substring(0,charIndex++);
}else{
typingText.textContent = current.substring(0,charIndex--);
}

if(!deleting && charIndex === current.length + 1){
deleting = true;
setTimeout(typeEffect,1500);
return;
}

if(deleting && charIndex === 0){
deleting = false;
wordIndex = (wordIndex + 1) % words.length;
}

setTimeout(typeEffect,deleting ? 60 : 120);

}

typeEffect();

}


// ===== Scroll Reveal =====

const reveals = document.querySelectorAll(
".about-card,.service-card,.project-card"
);

function revealOnScroll(){

reveals.forEach(card=>{

const top = card.getBoundingClientRect().top;

if(top < window.innerHeight - 100){

card.style.opacity="1";
card.style.transform="translateY(0)";

}

});

}

reveals.forEach(card=>{

card.style.opacity="0";
card.style.transform="translateY(50px)";
card.style.transition=".7s";

});

window.addEventListener("scroll",revealOnScroll);

revealOnScroll();
emailjs.init("xoRhHPwyN5FS3XN3w");

const form = document.querySelector(".contact-form");

form.addEventListener("submit", function(e){
    e.preventDefault();

    emailjs.send("service_w93fgfe", "template_toj9ovc", {
        name: form.querySelector('input[type="text"]').value,
        email: form.querySelector('input[type="email"]').value,
        project: form.querySelectorAll('input')[2].value,
        message: form.querySelector("textarea").value
    }).then(() => {
        alert("Message sent successfully!");
        form.reset();
    }).catch((error) => {
        alert("Failed to send message.");
        console.log(error);
    });
});
