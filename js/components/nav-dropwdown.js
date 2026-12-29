/*--------------------------------------------------
        CLOSE NAV DROPDOWN FUNCTIONALITY
-------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {

    const dropDownMenu = document.querySelector('details[name="nav-dropdown"]');

    document.addEventListener("click", (e) => {

        // Ignore if not open
        if(!dropDownMenu.open) return
        
        
        // Close it if the click occurred outside the dropdown
        if (!dropDownMenu.contains(e.target)) {

            dropDownMenu.removeAttribute("open");

        }

    });

});



