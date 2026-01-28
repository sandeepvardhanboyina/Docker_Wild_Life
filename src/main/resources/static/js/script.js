document.addEventListener('DOMContentLoaded', () => {
    console.log('Forest Interactive Simulation Ready');

    const animals = document.querySelectorAll('.animal');

    animals.forEach(animal => {
        animal.addEventListener('click', () => {
            // Simple interaction: wobble effect
            animal.style.animation = 'none';
            animal.offsetHeight; /* trigger reflow */
            animal.style.animation = 'wobble 0.5s ease';
            
            setTimeout(() => {
                // Restore original roaming animation
                // Note: In a real app we'd manage classes better to not lose the roam loop
                // For simplicity, we just reset inline style to let CSS class take over if we used classes
                // But here we are overwriting animation, so let's just clear it to fallback to CSS class rule if priority allows,
                // or re-apply specific animation.
                const className = animal.classList[1];
                let animationName = 'roam';
                let duration = '8s';
                
                if (className === 'tiger') {
                    duration = '7s';
                    animal.style.animation = `roam ${duration} infinite ease-in-out reverse`;
                } else if (className === 'elephant') {
                    duration = '10s';
                    animal.style.animation = `roam ${duration} infinite ease-in-out 1s`;
                } else {
                    animal.style.animation = `roam ${duration} infinite ease-in-out`;
                }
            }, 500);
        });
    });

    // Defining wobble keyframes dynamically if not in CSS
    const styleSheet = document.createElement("style");
    styleSheet.innerText = `
        @keyframes wobble {
            0% { transform: translateX(0%); }
            15% { transform: translateX(-25%) rotate(-5deg); }
            30% { transform: translateX(20%) rotate(3deg); }
            45% { transform: translateX(-15%) rotate(-3deg); }
            60% { transform: translateX(10%) rotate(2deg); }
            75% { transform: translateX(-5%) rotate(-1deg); }
            100% { transform: translateX(0%); }
        }
    `;
    document.head.appendChild(styleSheet);
});
