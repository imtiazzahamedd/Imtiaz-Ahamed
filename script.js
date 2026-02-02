AOS.init({
    duration: 1200, // Slightly longer for a more fluid, premium feel
    easing: 'ease-out-expo', // One of the smoothest easing curves
    once: false,
    mirror: true,
    offset: 50, // Small trigger offset for better timing
    delay: 0,
    anchorPlacement: 'top-bottom', // Triggers as soon as the top of the element hits the bottom of the window
});
// Typewriter Effect
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';

    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else {
            // Keep the cursor blinking after typing is done
            element.classList.add('typing-complete');
        }
    }

    type();
}

// Initialize typewriter on page load
window.addEventListener('DOMContentLoaded', () => {
    const typewriterElement = document.querySelector('.typewriter');
    if (typewriterElement) {
        const text = typewriterElement.getAttribute('data-text');
        typeWriter(typewriterElement, text, 80);
    }
});