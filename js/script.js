/* =========================================================
   TYPING EFFECT
   - Displays different job titles with a typing/deleting effect.
   ========================================================= */

// Get the element where the typing text will appear.
const typingElement = document.getElementById("typing");

// Words that will appear in the typing animation.
const words = [
    "Software Engineering",
    "UI UX Designer",
    "Front-End Developer"
];

// Keep track of the current word and character.
let wordIndex = 0;
let charIndex = 0;

// Determines whether the text is being deleted.
let deleting = false;


/* =========================================================
   TYPING FUNCTION
   - Writes the current word character by character.
   - Deletes it after a short delay.
   ========================================================= */

function typeEffect() {

    // Stop the function if the typing element doesn't exist.
    if (!typingElement) {
        return;
    }

    // Get the current word.
    const currentWord = words[wordIndex];

    // -------------------------
    // Typing mode
    // -------------------------

    if (!deleting) {

        // Add one character to the displayed text.
        typingElement.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        // When the complete word is displayed.
        if (charIndex === currentWord.length) {

            // Start deleting after displaying the complete word.
            deleting = true;

            // Keep the complete word visible for 1.5 seconds.
            setTimeout(typeEffect, 1500);

            return;
        }

    }

    // -------------------------
    // Deleting mode
    // -------------------------

    else {

        // Remove one character from the displayed text.
        typingElement.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        // When the word has been completely deleted.
        if (charIndex === 0) {

            // Switch back to typing mode.
            deleting = false;

            // Move to the next word.
            wordIndex++;

            // Restart from the first word after the last one.
            if (wordIndex === words.length) {
                wordIndex = 0;
            }
        }
    }

    // Typing is slower than deleting.
    setTimeout(
        typeEffect,
        deleting ? 70 : 120
    );
}


/* =========================================================
   START TYPING EFFECT
   - Wait until the HTML document is completely loaded.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    // Start the typing animation.
    typeEffect();


    /* =====================================================
       COUNTER SECTION
       - Animates the numbers inside elements with
         the ".counter" class.
       ===================================================== */

    const counters = document.querySelectorAll(".counter");

    // Animation speed.
    const speed = 200;


    /* =====================================================
       START COUNTERS
       - Updates every counter until it reaches its target.
       ===================================================== */

    const startCounters = () => {

        counters.forEach(counter => {

            // Get the target number from data-target.
            const target =
                Number(counter.getAttribute("data-target"));

            // Start counting from the current displayed number.
            let count =
                Number(counter.innerText) || 0;


            // Function responsible for updating the number.
            const updateCount = () => {

                // Calculate the increment.
                const inc = target / speed;


                // Continue counting until reaching the target.
                if (count < target) {

                    count += inc;

                    // Prevent the displayed number from exceeding the target.
                    if (count > target) {
                        count = target;
                    }

                    // Display the current number.
                    counter.innerText =
                        Math.ceil(count);

                    // Continue the animation.
                    setTimeout(updateCount, 15);

                } else {

                    // Make sure the final value is exactly the target.
                    counter.innerText = target;
                }
            };


            // Start this counter.
            updateCount();
        });
    };


    /* =====================================================
       COUNTER OBSERVER
       - Starts the counters only when the counter section
         becomes visible on the screen.
       ===================================================== */

    const section =
        document.getElementById("counter");

    // Make sure the counter section exists.
    if (section && counters.length > 0) {

        // Prevent the counters from running more than once.
        let started = false;


        // Check whether the section is visible.
        const checkCounter = () => {

            const sectionPos =
                section.getBoundingClientRect().top;

            const screenPos =
                window.innerHeight;


            // Start counters when the section enters the viewport.
            if (
                sectionPos < screenPos &&
                !started
            ) {

                startCounters();

                started = true;
            }
        };


        // Check immediately when the page loads.
        checkCounter();


        // Check while scrolling.
        window.addEventListener(
            "scroll",
            checkCounter
        );
    }

});