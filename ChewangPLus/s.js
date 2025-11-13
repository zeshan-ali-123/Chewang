document.addEventListener('DOMContentLoaded', () => {
    const slider = document.getElementById('testimonial-slider');
    const leftArrow = document.querySelector('.left-arrow');
    const rightArrow = document.querySelector('.right-arrow');

    // Simple scroll function to emulate a slider
    const scrollAmount = 480; // Approximate width of one card + gap

    rightArrow.addEventListener('click', () => {
        // Scrolls the container to the right by the defined amount
        slider.scrollLeft += scrollAmount;
    });

    leftArrow.addEventListener('click', () => {
        // Scrolls the container to the left by the defined amount
        slider.scrollLeft -= scrollAmount;
    });

    // Optional: Log a message for interactive sections
    const exploreButtons = document.querySelectorAll('.explore-btn');
    exploreButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            console.log("Exploring Programs! (In a real site, this would navigate to a new page)");
        });
    });
});