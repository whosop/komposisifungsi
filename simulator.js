// Simulator Functions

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
    
    // Smooth scroll to result
    setTimeout(() => {
        resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
}

function resetSimulator() {
    document.getElementById('funcF').value = '';
    document.getElementById('funcG').value = '';
    document.getElementById('valueX').value = '';
    document.getElementById('simulatorResult').classList.add('hidden');
}

// Allow Enter key to calculate
document.addEventListener('DOMContentLoaded', () => {
    const inputs = ['funcF', 'funcG', 'valueX'];
    inputs.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    calculateComposition();
                }
            });
        }
    });
});
