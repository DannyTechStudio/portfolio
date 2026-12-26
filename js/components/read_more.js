//-------------- Initialize Descriptions Collapsed Functionality
function initializeReadMore() {

    document.querySelectorAll(".project-description-wrapper").forEach((wrapper) => {

        const description = wrapper.querySelector(".project-descriptions");
        const button = wrapper.querySelector(".read-more-btn");

        if (!description || !button) return;

        // Set the initial collapsed state
        description.classList.add("collapsed");
        button.setAttribute("aria-expanded", "false");

        button.addEventListener("click", () => {
            const expanding = button.getAttribute("aria-expanded") !== "true";

            // Current height, then stop any running animation
            const start = description.offsetHeight;
            description.getAnimations().forEach((a) => a.cancel());

            // Measure the target height
            description.classList.toggle("collapsed", !expanding);
            const end = description.offsetHeight;

            // Show the full text while animating
            description.classList.remove("collapsed");
            const animation = description.animate(
                [{ height: `${start}px` }, { height: `${end}px` }],
                { duration: 300, easing: "ease" }
            );

            // Re-apply the ellipsis once collapsing finishes
            animation.onfinish = () => {
                description.classList.toggle("collapsed", !expanding);
            };

            button.textContent = expanding ? "Read less" : "Read more";
            button.setAttribute("aria-expanded", String(expanding));
        });
    });
}


//-------------- Read more button Functionality on page load
document.addEventListener("DOMContentLoaded", () => {

    // Initialize Description Collapsed
    initializeReadMore();
});

