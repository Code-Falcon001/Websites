// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    
    // ==================================
    // Custom Antigravity Cursor Logic
    // ==================================
    const cursorDot = document.querySelector('[data-cursor-dot]');
    const cursorOutline = document.querySelector('[data-cursor-outline]');
    const hoverTargets = document.querySelectorAll('.hover-target');

    // State for mouse positions
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let outlineX = mouseX;
    let outlineY = mouseY;

    // Listen for mouse movement
    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Immediate update for the tiny dot
        cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
    });

    // Smooth animation loop for the outline (lerp)
    function animateCursor() {
        // Easing factor (lower = smoother/slower, higher = faster)
        const easing = 0.12;
        
        // Calculate distance
        outlineX += (mouseX - outlineX) * easing;
        outlineY += (mouseY - outlineY) * easing;
        
        // Apply position
        cursorOutline.style.transform = `translate(${outlineX}px, ${outlineY}px)`;
        
        // Loop
        requestAnimationFrame(animateCursor);
    }
    
    // Start animation loop if we are not on a touch device
    if(window.matchMedia("(pointer: fine)").matches) {
        animateCursor();
    }

    // Add 'magnetic' class expansion when hovering over interactive elements
    hoverTargets.forEach(target => {
        target.addEventListener('mouseenter', () => {
            cursorOutline.classList.add('hover-active');
            cursorDot.style.opacity = '0'; // hide the dot when expanded
        });
        target.addEventListener('mouseleave', () => {
            cursorOutline.classList.remove('hover-active');
            cursorDot.style.opacity = '1';
        });
    });

    // ==================================
    // Scroll Reveal Logic
    // ==================================
    function reveal() {
        const reveals = document.querySelectorAll('.reveal');

        for (let i = 0; i < reveals.length; i++) {
            const windowHeight = window.innerHeight;
            const elementTop = reveals[i].getBoundingClientRect().top;
            // The point at which the element should start revealing
            const elementVisible = 100;

            if (elementTop < windowHeight - elementVisible) {
                reveals[i].classList.add('active');
            }
        }
    }

    // Listen for scroll events
    window.addEventListener('scroll', reveal);
    
    // Trigger once on initial load to show top elements
    setTimeout(reveal, 100); 
    
    // ==================================
    // Navbar Scroll Effect
    // ==================================
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.backgroundColor = 'rgba(3, 3, 5, 0.8)';
            nav.style.borderBottom = '1px solid rgba(255, 255, 255, 0.1)';
        } else {
            nav.style.backgroundColor = 'transparent';
            nav.style.borderBottom = '1px solid rgba(255, 255, 255, 0.05)';
        }
    });
});
