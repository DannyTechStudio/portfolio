document.addEventListener("DOMContentLoaded", () => {
    
    /*-----------------------------------------------
            Scroll Reveal Fucntionality
    -----------------------------------------------*/
    const revealElements = document.querySelectorAll(".reveal");
    
    const revealObjects = new IntersectionObserver((entries) => {
        
        entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in"); });
    
    }, { threshold: 0.1, rootMargin: "0px 0px -36px 0px" });
    
    revealElements.forEach((el) => revealObjects.observe(el));
  
});

