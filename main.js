document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generate-btn');
    const themeToggle = document.getElementById('theme-toggle');
    const numberContainer = document.getElementById('number-container');
    const modeIcon = document.querySelector('.mode-icon');
    const html = document.documentElement;

    function generateLottoNumbers() {
        const numbers = [];
        while (numbers.length < 6) {
            const num = Math.floor(Math.random() * 45) + 1;
            if (!numbers.includes(num)) {
                numbers.push(num);
            }
        }
        return numbers.sort((a, b) => a - b);
    }

    function getRangeClass(num) {
        if (num <= 10) return 'range-1';
        if (num <= 20) return 'range-2';
        if (num <= 30) return 'range-3';
        if (num <= 40) return 'range-4';
        return 'range-5';
    }

    generateBtn.addEventListener('click', () => {
        const numbers = generateLottoNumbers();
        numberContainer.innerHTML = ''; 

        numbers.forEach((num, index) => {
            setTimeout(() => {
                const ball = document.createElement('div');
                ball.className = `ball ${getRangeClass(num)}`;
                ball.textContent = num;
                numberContainer.appendChild(ball);
            }, index * 120); 
        });
    });

    themeToggle.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        html.setAttribute('data-theme', newTheme);
        modeIcon.textContent = newTheme === 'light' ? '🌞' : '🌙';
        localStorage.setItem('theme', newTheme);
    });

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        html.setAttribute('data-theme', savedTheme);
        modeIcon.textContent = savedTheme === 'light' ? '🌞' : '🌙';
    }
});