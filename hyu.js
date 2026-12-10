// Select the back to top button
const button = document.getElementById("topButton");

// Check if the button exists
if (button) {

    // Listen for a click
    button.addEventListener("click", function() {

        // Scroll to the top
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });
}
