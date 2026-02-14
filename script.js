document.addEventListener('DOMContentLoaded', () => {
    const openHeartBtn = document.getElementById('open-heart-btn');
    const messageSection = document.getElementById('message-section');
    const flowerSection = document.getElementById('flower-section');
    const heartsContainer = document.getElementById('hearts-container');

    
    openHeartBtn.addEventListener('click', () => {
        messageSection.classList.toggle('reveal');
        
        if (messageSection.classList.contains('reveal')) {
            openHeartBtn.textContent = 'Close My Heart ❤️';
           
            flowerSection.classList.remove('reveal');
            
           
            setTimeout(() => {
                messageSection.scrollIntoView({ behavior: 'smooth' });
            }, 300);
        } else {
            openHeartBtn.textContent = 'Open My Heart ❤️';
            
           
            setTimeout(() => {
                flowerSection.classList.add('reveal');
                flowerSection.scrollIntoView({ behavior: 'smooth' });
            }, 500);
        }
    });

    
    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = '❤️';
        
        const startLeft = Math.random() * 100;
        const size = Math.random() * (25 - 10) + 10;
        const duration = Math.random() * (8 - 4) + 4;
        
        heart.style.left = `${startLeft}vw`;
        heart.style.fontSize = `${size}px`;
        heart.style.animationDuration = `${duration}s`;
        
        const colors = ['#ffb6c1', '#ffc0cb', '#ff69b4', '#ff4d6d', '#ff85a1'];
        heart.style.color = colors[Math.floor(Math.random() * colors.length)];

        heartsContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, duration * 1000);
    }

    setInterval(createHeart, 300);

    for(let i = 0; i < 15; i++) {
        setTimeout(createHeart, Math.random() * 2000);
    }
});
