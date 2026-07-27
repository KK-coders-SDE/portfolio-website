//================ MOBILE MENU =================//

const menuIcon = document.querySelector(".menu-icon");
const navbar = document.querySelector(".navbar");

menuIcon.onclick = () => {

    navbar.classList.toggle("active");

    menuIcon.classList.toggle("bx-menu");
    menuIcon.classList.toggle("bx-x");

};

//================ CLOSE MENU =================//

document.querySelectorAll(".navbar a").forEach(link => {

    link.onclick = () => {

        navbar.classList.remove("active");

        menuIcon.classList.remove("bx-x");
        menuIcon.classList.add("bx-menu");

    };

});

//================ ACTIVE NAVBAR =================//

let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll(".navbar a");

window.onscroll = () => {

    let top = window.scrollY;

    sections.forEach(sec => {

        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute("id");

        if(top >= offset && top < offset + height){

            navLinks.forEach(link => {
                link.classList.remove("active");
            });

            document.querySelector(".navbar a[href*=" + id + "]").classList.add("active");

        }

    });

    // Sticky Header Shadow
    const header = document.querySelector(".header");

    if(window.scrollY > 50){
        header.style.boxShadow = "0 0 15px rgba(0,0,0,.5)";
    }else{
        header.style.boxShadow = "none";
    }

};

//================ SCROLL ANIMATION =================//

const cards = document.querySelectorAll(
".skill-card,.service-card,.project-card,.box,.about-container"
);

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

},{
    threshold:0.2
});

cards.forEach(card=>{

    card.style.opacity="0";
    card.style.transform="translateY(40px)";
    card.style.transition="0.8s";

    observer.observe(card);

});