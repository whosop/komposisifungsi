// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
let isDark = true;

themeToggle.addEventListener('click', () => {
    isDark = !isDark;
    document.body.classList.toggle('light-theme');
    themeToggle.textContent = isDark ? '🌙' : '☀️';
});

// Smooth Scroll for Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== SIMULATOR FUNCTIONS =====

function evaluateFunction(funcStr, x) {
    try {
        // Replace x with the value and ^ with **
        let expression = funcStr.replace(/x/g, `(${x})`).replace(/\^/g, '**');
        // Evaluate the expression
        return eval(expression);
    } catch (error) {
        return null;
    }
}

function calculateComposition() {
    const funcF = document.getElementById('funcF').value;
    const funcG = document.getElementById('funcG').value;
    const valueX = parseFloat(document.getElementById('valueX').value);

    if (!funcF || !funcG || isNaN(valueX)) {
        alert('Mohon isi semua field dengan benar!');
        return;
    }

    // Calculate f(x) first (inner function)
    const fResult = evaluateFunction(funcF, valueX);
    if (fResult === null) {
        alert('Error dalam fungsi f(x). Periksa format penulisan!');
        return;
    }

    // Calculate g(f(x)) (outer function)
    const gResult = evaluateFunction(funcG, fResult);
    if (gResult === null) {
        alert('Error dalam fungsi g(x). Periksa format penulisan!');
        return;
    }

    // Display results
    const resultDiv = document.getElementById('simulatorResult');
    const stepByStep = document.getElementById('stepByStep');
    const finalResult = document.getElementById('finalResult');

    stepByStep.innerHTML = `
        <div class="step">
            <p><strong>Langkah 1:</strong> Hitung f(${valueX}) terlebih dahulu</p>
            <p class="ml-4">f(x) = ${funcF}</p>
            <p class="ml-4">f(${valueX}) = ${fResult}</p>
        </div>
        <div class="step mt-4">
            <p><strong>Langkah 2:</strong> Hitung g(f(${valueX})) = g(${fResult})</p>
            <p class="ml-4">g(x) = ${funcG}</p>
            <p class="ml-4">g(${fResult}) = ${gResult}</p>
        </div>
        <div class="step mt-4">
            <p><strong>Kesimpulan:</strong></p>
            <p class="ml-4">(g ∘ f)(${valueX}) = ${gResult}</p>
        </div>
    `;

    finalResult.textContent = gResult;
    resultDiv.classList.remove('hidden');
    resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function resetSimulator() {
    document.getElementById('funcF').value = '';
    document.getElementById('funcG').value = '';
    document.getElementById('valueX').value = '';
    document.getElementById('simulatorResult').classList.add('hidden');
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 100) {
        nav.style.background = 'rgba(15, 23, 42, 0.95)';
    } else {
        nav.style.background = 'rgba(15, 23, 42, 0.8)';
    }
});

// Add active state to navigation links
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('text-blue-400');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('text-blue-400');
        }
    });
});

