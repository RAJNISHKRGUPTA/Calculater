class Calculator {
    constructor() {
        this.display = document.getElementById('mainDisplay');
        this.currentInput = "";
    }

    handleInput(val) {
        // Prevent multiple decimals
        if (val === '.' && this.currentInput.includes('.')) return;
        this.currentInput += val;
        this.updateDisplay();
    }

    clear() {
        this.currentInput = "";
        this.updateDisplay();
    }

    delete() {
        this.currentInput = this.currentInput.slice(0, -1);
        this.updateDisplay();
    }

    calculate() {
        try {
            let expression = this.currentInput;
            
            // Logic to handle BigInt for large numbers automatically
            // We find sequences of 10+ digits and wrap them in BigInt()
            const sanitizedExpression = expression.replace(/\d{10,}/g, (match) => `BigInt("${match}")`);

            // Use Function constructor for a safer alternative to eval
            const result = new Function(`return ${sanitizedExpression}`)();
            
            this.currentInput = result.toString();
            this.updateDisplay();
        } catch (e) {
            this.display.value = "Limit Error";
            this.currentInput = "";
        }
    }

    updateDisplay() {
        // Format large numbers with commas for readability
        let parts = this.currentInput.split(/([\+\-\*\/])/);
        this.display.value = parts.map(p => {
            return isNaN(p) ? p : p.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        }).join("");
    }
}

const calc = new Calculator();

// Attach Event Listeners
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', () => {
        const val = button.dataset.val;
        const type = button.dataset.type;

        if (type === 'clear') calc.clear();
        else if (type === 'delete') calc.delete();
        else if (val) calc.handleInput(val);
    });
});

document.getElementById('equalsBtn').addEventListener('click', () => calc.calculate());

// Dark Mode Toggle
document.getElementById('themeToggle').addEventListener('click', () => {
    const theme = document.body.getAttribute('data-theme');
    document.body.setAttribute('data-theme', theme === 'light' ? 'dark' : 'light');
});