document.addEventListener("DOMContentLoaded", () => {

    /*-----------------------------------------------
            Active Tab Fucntionality
    -----------------------------------------------*/
    const sections = document.querySelectorAll("section[id]");
    
    const navLinks = document.querySelectorAll("nav ul li a");
    
    const observer = new IntersectionObserver((entries) => {
        
        entries.forEach(entry => {
            
            if (entry.isIntersecting) {
                
                navLinks.forEach(link => link.classList.remove("active"));
                
                const id = entry.target.getAttribute("id");
                
                const activeLink = document.querySelector(`nav ul li a[href="#${id}"]`);
                
                if (activeLink) activeLink.classList.add("active");
            }
        });
    }, {
        threshold: 0.4
    });
    
    sections.forEach(section => observer.observe(section));


    /*-----------------------------------------------
            Dynamic Hero Headline Fucntionality
    -----------------------------------------------*/
    const heroHeadlineTexts = [
        "I Build <span class='accent'>Secure</span> and <span class='accent'>Scalable</span> Backend Systems That Power Modern Businesses.",
        
        "I Design, Build, & Optimize <span class='accent'>Backend Solutions</span> for Modern Digital Products.",
        
        "I Create <span class='accent'>Secure APIs</span> & <span class='accent'>Database Solutions</span> That Modern Businesses Can Rely On.",
        
        "I Help Businesses <span class='accent'>Build Faster, Scale Smarter</span>, and Grow with Technology.",
        
        "I Turn Business Ideas into <span class='accent'>Secure Backend Solutions</span> for Web and Mobile Apps."
    ];

    
    const heroHeadline = document.querySelector(".hero-headline");
    
    let currentIndex = 0;
    
    heroHeadline.innerHTML = heroHeadlineTexts[currentIndex];

    const displayTime = 12000;
    
    const fadeTime = 2000;

    function changeHeadline() {
        
        heroHeadline.classList.add("fade-out");

        setTimeout(() => {
            
            currentIndex = (currentIndex + 1) % heroHeadlineTexts.length;

            heroHeadline.innerHTML = heroHeadlineTexts[currentIndex];

            heroHeadline.classList.remove("fade-out");

        }, fadeTime);
    }

    setInterval(changeHeadline, displayTime + fadeTime);


    /*------------------------------------------------------
        AUTO-FILL FORM SUBJECT FIELD
    ------------------------------------------------------*/
    const discussServiceLinks = document.querySelectorAll(".discuss-service-link");

    const formSubjectSelect = document.getElementById("subject-input");

    discussServiceLinks.forEach(link => {

        link.addEventListener("click", () => {

            const selectedService = link.dataset.service;

            formSubjectSelect.value = selectedService;

        });

    });

    
});

