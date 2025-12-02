class DexterScientificCalculator {
    constructor() {
        this.display = document.getElementById('display');
        this.currentValue = '0';
        this.previousValue = '';
        this.operation = null;
        this.waitingForOperand = false;
        this.memory = 0;
        this.mode = 'basic';
        this.expression = [];
        this.parenthesesCount = 0;

        // High precision constants
        this.PI = Math.PI;
        this.E = Math.E;

        this.init();
    }

    init() {
        // Mode switching
        document.querySelectorAll('.mode-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                this.switchMode(e.target.dataset.mode);
            });
        });

        // Button event listeners
        this.setupButtonListeners();

        // Keyboard support
        document.addEventListener('keydown', (e) => {
            this.handleKeyPress(e);
        });
    }

    setupButtonListeners() {
        document.querySelectorAll('.btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const action = e.target.dataset.action;
                const value = e.target.textContent;
                const func = e.target.dataset.function;
                const constValue = e.target.dataset.value;

                this.handleButtonClick(action, value, func, constValue);
                this.addClickEffect(e.target);
            });
        });
    }

    switchMode(mode) {
        this.mode = mode;

        // Update mode buttons
        document.querySelectorAll('.mode-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.mode === mode) {
                btn.classList.add('active');
            }
        });

        // Show/hide button layouts
        const basicButtons = document.getElementById('basic-buttons');
        const scientificButtons = document.getElementById('scientific-buttons');

        if (mode === 'basic') {
            basicButtons.style.display = 'grid';
            scientificButtons.style.display = 'none';
        } else {
            basicButtons.style.display = 'none';
            scientificButtons.style.display = 'grid';
        }
    }

    handleButtonClick(action, value, func, constValue) {
        switch (action) {
            case 'number':
                this.inputNumber(value);
                break;
            case 'operator':
                this.inputOperator(value);
                break;
            case 'function':
                this.applyFunction(func);
                break;
            case 'constant':
                this.inputConstant(constValue);
                break;
            case 'memory-clear':
                this.memoryClear();
                break;
            case 'memory-recall':
                this.memoryRecall();
                break;
            case 'memory-store':
                this.memoryStore();
                break;
            case 'memory-add':
                this.memoryAdd();
                break;
            case 'calculate':
                this.calculate();
                break;
            case 'clear':
                this.clear();
                break;
            case 'delete':
                this.delete();
                break;
        }
        this.updateDisplay();
    }

    inputNumber(num) {
        if (this.waitingForOperand) {
            this.currentValue = num === '.' ? '0.' : num;
            this.waitingForOperand = false;
        } else {
            if (num === '.' && this.currentValue.includes('.')) return;
            this.currentValue = this.currentValue === '0' && num !== '.' ? num : this.currentValue + num;
        }
    }

    inputOperator(operator) {
        if (operator === '(') {
            this.parenthesesCount++;
            this.expression.push(operator);
            this.currentValue = '0';
            this.waitingForOperand = true;
            return;
        }

        if (operator === ')') {
            if (this.parenthesesCount > 0) {
                this.parenthesesCount--;
                this.expression.push(parseFloat(this.currentValue));
                this.expression.push(operator);
                this.waitingForOperand = true;
                return;
            }
        }

        // Handle basic operators
        if (this.currentValue !== '0' || this.expression.length > 0) {
            this.expression.push(parseFloat(this.currentValue));
            this.expression.push(operator);
            this.waitingForOperand = true;
        }
    }

    applyFunction(func) {
        const value = parseFloat(this.currentValue);

        if (isNaN(value)) return;

        let result;
        switch (func) {
            case 'sin':
                result = Math.sin(value * Math.PI / 180); // Convert to radians
                break;
            case 'cos':
                result = Math.cos(value * Math.PI / 180);
                break;
            case 'tan':
                result = Math.tan(value * Math.PI / 180);
                break;
            case 'asin':
                result = Math.asin(value) * 180 / Math.PI; // Convert to degrees
                break;
            case 'acos':
                result = Math.acos(value) * 180 / Math.PI;
                break;
            case 'atan':
                result = Math.atan(value) * 180 / Math.PI;
                break;
            case 'log':
                result = Math.log10(value);
                break;
            case 'ln':
                result = Math.log(value);
                break;
            case 'exp':
                result = Math.exp(value);
                break;
            case 'sqrt':
                result = Math.sqrt(value);
                break;
            case 'square':
                result = value * value;
                break;
            case 'cube':
                result = value * value * value;
                break;
            case 'reciprocal':
                result = 1 / value;
                break;
            case 'factorial':
                result = this.factorial(value);
                break;
            default:
                return;
        }

        this.currentValue = this.formatResult(result);
        this.waitingForOperand = true;
    }

    inputConstant(constValue) {
        switch (constValue) {
            case 'pi':
                this.currentValue = this.PI.toString();
                break;
            case 'e':
                this.currentValue = this.E.toString();
                break;
        }
        this.waitingForOperand = true;
    }

    factorial(n) {
        if (n < 0) return NaN;
        if (n === 0 || n === 1) return 1;
        let result = 1;
        for (let i = 2; i <= n; i++) {
            result *= i;
        }
        return result;
    }

    memoryClear() {
        this.memory = 0;
    }

    memoryRecall() {
        this.currentValue = this.memory.toString();
        this.waitingForOperand = true;
    }

    memoryStore() {
        this.memory = parseFloat(this.currentValue) || 0;
    }

    memoryAdd() {
        this.memory += parseFloat(this.currentValue) || 0;
    }

    calculate() {
        try {
            if (this.expression.length > 0) {
                // Add current value if not waiting for operand
                if (!this.waitingForOperand) {
                    this.expression.push(parseFloat(this.currentValue));
                }

                const result = this.evaluateExpression(this.expression);
                this.currentValue = this.formatResult(result);
                this.expression = [];
                this.parenthesesCount = 0;
            } else {
                // Simple calculation
                const prev = parseFloat(this.previousValue);
                const current = parseFloat(this.currentValue);

                if (!isNaN(prev) && !isNaN(current) && this.operation) {
                    let result;
                    switch (this.operation) {
                        case '+':
                            result = prev + current;
                            break;
                        case '-':
                            result = prev - current;
                            break;
                        case '*':
                            result = prev * current;
                            break;
                        case '/':
                            result = prev / current;
                            break;
                        case '%':
                            result = prev % current;
                            break;
                        default:
                            return;
                    }
                    this.currentValue = this.formatResult(result);
                }
            }

            this.operation = null;
            this.previousValue = '';
            this.waitingForOperand = true;
            this.addCalculationEffect();
        } catch (error) {
            this.currentValue = 'Error';
            this.clear();
        }
    }

    evaluateExpression(expr) {
        // Simple expression evaluator for scientific mode
        // This is a basic implementation - for production, consider using a proper math parser
        if (expr.length === 1) return expr[0];

        // Handle basic operations in order of precedence
        let result = expr[0];

        for (let i = 1; i < expr.length; i += 2) {
            const operator = expr[i];
            const operand = expr[i + 1];

            switch (operator) {
                case '+':
                    result += operand;
                    break;
                case '-':
                    result -= operand;
                    break;
                case '*':
                    result *= operand;
                    break;
                case '/':
                    result /= operand;
                    break;
                case '%':
                    result %= operand;
                    break;
            }
        }

        return result;
    }

    formatResult(value) {
        if (isNaN(value) || !isFinite(value)) {
            return 'Error';
        }

        // High precision formatting
        if (Math.abs(value) < 1e-10 && value !== 0) {
            return value.toExponential(10);
        }

        if (Math.abs(value) > 1e10) {
            return value.toExponential(10);
        }

        // Limit decimal places for display
        const str = value.toString();
        if (str.length > 12) {
            return value.toPrecision(10);
        }

        return str;
    }

    clear() {
        this.currentValue = '0';
        this.previousValue = '';
        this.operation = null;
        this.waitingForOperand = false;
        this.expression = [];
        this.parenthesesCount = 0;
    }

    delete() {
        if (this.currentValue.length > 1) {
            this.currentValue = this.currentValue.slice(0, -1);
        } else {
            this.currentValue = '0';
        }
    }

    handleKeyPress(e) {
        const key = e.key;

        if (key >= '0' && key <= '9') {
            this.inputNumber(key);
        } else if (key === '.') {
            this.inputNumber(key);
        } else if (['+', '-', '*', '/', '%', '(', ')'].includes(key)) {
            this.inputOperator(key);
        } else if (key === 'Enter' || key === '=') {
            this.calculate();
        } else if (key === 'Escape') {
            this.clear();
        } else if (key === 'Backspace') {
            this.delete();
        }

        this.updateDisplay();
    }

    updateDisplay() {
        this.display.textContent = this.currentValue;

        // Add glow effect for long numbers
        if (this.currentValue.length > 10) {
            this.display.classList.add('long-number');
        } else {
            this.display.classList.remove('long-number');
        }
    }

    addClickEffect(button) {
        button.classList.add('clicked');
        setTimeout(() => {
            button.classList.remove('clicked');
        }, 150);
    }

    addCalculationEffect() {
        this.display.classList.add('calculated');
        setTimeout(() => {
            this.display.classList.remove('calculated');
        }, 300);
    }
}

// Initialize the calculator when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new DexterScientificCalculator();
});
