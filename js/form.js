document.addEventListener("DOMContentLoaded", () => {

    const contactForm = document.getElementById("contact-form");
    const submitBtn = document.getElementById("submit-btn");
    const loader = document.querySelector(".loader");
    const submitBtnText = document.querySelector(".submit-btn-text");
    const formStatus = document.getElementById("form-status");
    
    contactForm.addEventListener("submit", async (event) => {
        
        event.preventDefault();

        const formData = new FormData(contactForm)

        setLoadingState(true);

        try {

            const response = await fetch(contactForm.action, {
                
                method: "POST",
                body: formData

            });
            
            const result = await response.json();

            if (!response.ok || !result.success) {

                throw new Error(result.message || "Something went wrong. Please Try again.");
            }
            
            formStatus.innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#09cc40"
                    stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check preview-icon">
                    <path d="M20 6 9 17l-5-5"/>
                </svg>
                ${result.message}
            `;
                
            formStatus.classList.add("msg-success");
                
            contactForm.reset();

            setTimeout(() => {

                formStatus.innerHTML = "";
                formStatus.classList.remove("msg-success");
                
            }, 3000);
            
            
        } catch (error) {

            formStatus.innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24"
                    fill="none" stroke="#ff3300e7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                    class="lucide lucide-x preview-icon"><path d="M18 6 6 18"/><path d="m6 6 12 12"/>
                </svg>
                ${error}
            `;

            formStatus.classList.add("msg-error");

            setTimeout(() => {

                formStatus.innerHTML = "";
                formStatus.classList.remove("msg-error");
                
            }, 3000);
            
        } finally {

            submitBtnText.innerHTML = `
                Send message
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-send preview-icon">
                    <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
                    <path d="m21.854 2.147-10.94 10.939" />
                </svg>
            `;

            loader.style.display = "none";
            setLoadingState(false);
            
        }
        
    });


    function setLoadingState(isLoading) {
        submitBtn.disabled = isLoading;
        
        if (isLoading) {
            
            loader.style.display = "block";
            submitBtn.disabled = true;
            submitBtnText.innerHTML = "";
            
        } else {
            
            submitBtn.disabled = false;
            loader.style.display = "none";
            submitBtnText.innerHTML = `
                Send Message
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-send preview-icon">
                    <path
                        d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
                    <path d="m21.854 2.147-10.94 10.939" />
                </svg>
            `;
        }
    }

});

