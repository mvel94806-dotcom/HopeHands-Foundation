document.addEventListener("DOMContentLoaded", function () {
    
    // --- 1. Scroll Fade-In Animation ---
    const faders = document.querySelectorAll('.fade-in');

    const appearOptions = {
        threshold: 0.1, // Trigger when 10% of the element is visible
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                appearOnScroll.unobserve(entry.target); // Stop observing once it has appeared
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // --- 2. Number Counter Animation ---
    const counters = document.querySelectorAll('.counter');
    
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText.replace(/,/g, ''); // Remove commas to get raw number
            
            // Calculate increment speed
            const inc = target / 200; 

            if (count < target) {
                // Add the increment, round it up, format with commas
                counter.innerText = Math.ceil(count + inc).toLocaleString();
                // Call function again after 10 milliseconds
                setTimeout(updateCount, 10);
            } else {
                // Ensure it ends exactly on the target number
                counter.innerText = target.toLocaleString() + "+";
            }
        };
        
        // Use another observer to start counting only when visible on screen
        let observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if(entry.isIntersecting){
                    updateCount();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(counter);
    });
});