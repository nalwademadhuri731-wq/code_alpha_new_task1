/**
 * AlphaCalc - Calculator Logic & Interactions
 * Features: High-precision calculations, theme management, keyboard support,
 * visual feedback, auto-scaling fonts, history tracking.
 */

class Calculator {
    constructor(displayCurrent, displayHistory, operatorIndicator) {
        this.displayCurrent = displayCurrent;
        this.displayHistory = displayHistory;
        this.operatorIndicator = operatorIndicator;
        this.clear();
    }

    clear() {
        this.currentValue = '0';
        this.previousValue = '';
        this.operator = null;
        this.history = '';
        this.shouldResetScreen = false;
        this.updateDisplay();
    }

    delete() {
        if (this.shouldResetScreen) {
            this.clear();
            return;
        }
        if (this.currentValue === '0' || this.currentValue === '-0') return;
        
        if (this.currentValue.length === 1 || (this.currentValue.length === 2 && this.currentValue.startsWith('-'))) {
            this.currentValue = '0';
        } else {
            this.currentValue = this.currentValue.slice(0, -1);
        }
        this.updateDisplay();
    }

    appendNumber(number) {
        if (this.shouldResetScreen) {
            this.currentValue = '';
            this.shouldResetScreen = false;
        }

        // Prevent multiple decimals
        if (number === '.' && this.currentValue.includes('.')) return;

        // Prevent multiple leading zeros
        if (this.currentValue === '0' && number !== '.') {
            this.currentValue = number;
        } else if (this.currentValue === '-0' && number !== '.') {
            this.currentValue = '-' + number;
        } else {
            this.currentValue += number;
        }

        this.updateDisplay();
    }

    toggleSign() {
        if (this.currentValue === '0') return;
        
        if (this.currentValue.startsWith('-')) {
            this.currentValue = this.currentValue.slice(1);
        } else {
            this.currentValue = '-' + this.currentValue;
        }
        this.updateDisplay();
    }

    percent() {
        if (this.currentValue === '0') return;
        const value = parseFloat(this.currentValue);
        this.currentValue = this.round(value / 100).toString();
        this.updateDisplay();
    }

    chooseOperator(op) {
        if (this.operator !== null && this.currentValue === '') {
            // User changed the operator mid-operation
            this.operator = op;
            this.updateDisplay();
            return;
        }

        if (this.previousValue !== '') {
            this.compute();
        }

        this.operator = op;
        this.previousValue = this.currentValue;
        this.currentValue = '';
        this.shouldResetScreen = false;
        this.updateDisplay();
    }

    compute() {
        let computation;
        const prev = parseFloat(this.previousValue);
        const current = parseFloat(this.currentValue || this.previousValue); // fallback to self if operator pressed again

        if (isNaN(prev) || isNaN(current)) return;

        switch (this.operator) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '*':
                computation = prev * current;
                break;
            case '/':
                if (current === 0) {
                    this.currentValue = 'Error';
                    this.history = `${prev} ÷ 0`;
                    this.operator = null;
                    this.previousValue = '';
                    this.shouldResetScreen = true;
                    this.updateDisplay();
                    return;
                }
                computation = prev / current;
                break;
            default:
                return;
        }

        computation = this.round(computation);
        
        this.history = `${this.formatDisplayValue(this.previousValue)} ${this.getOperatorSymbol(this.operator)} ${this.formatDisplayValue(this.currentValue || this.previousValue)} =`;
        this.currentValue = computation.toString();
        this.operator = null;
        this.previousValue = '';
        this.shouldResetScreen = true;
        this.updateDisplay();
    }

    // Solve float precision bugs (e.g. 0.1 + 0.2)
    round(num) {
        return parseFloat(Number(num).toPrecision(12));
    }

    getOperatorSymbol(op) {
        switch (op) {
            case '+': return '+';
            case '-': return '−';
            case '*': return '×';
            case '/': return '÷';
            default: return '';
        }
    }

    formatDisplayValue(valueString) {
        if (valueString === '' || valueString === undefined || valueString === null) return '';
        if (valueString === 'Error') return 'Error';

        const parts = valueString.split('.');
        const integerPart = parts[0];
        const decimalPart = parts[1];

        // Format integer part with commas
        let integerFormatted = '';
        if (!isNaN(parseFloat(integerPart))) {
            integerFormatted = parseFloat(integerPart).toLocaleString('en-US', {
                maximumFractionDigits: 0
            });
            // Handle negative zero special case
            if (integerPart === '-0') {
                integerFormatted = '-' + integerFormatted;
            }
        } else {
            integerFormatted = integerPart;
        }

        if (decimalPart !== undefined) {
            return `${integerFormatted}.${decimalPart}`;
        }
        return integerFormatted;
    }

    updateDisplay() {
        this.displayCurrent.innerText = this.formatDisplayValue(this.currentValue);
        
        if (this.operator) {
            this.displayHistory.innerText = `${this.formatDisplayValue(this.previousValue)} ${this.getOperatorSymbol(this.operator)}`;
            this.operatorIndicator.innerText = this.getOperatorSymbol(this.operator);
        } else {
            this.displayHistory.innerText = this.history;
            this.operatorIndicator.innerText = '';
        }

        // Auto-scale font size if content overflows
        this.adjustFontSize();
    }

    adjustFontSize() {
        const containerWidth = this.displayCurrent.parentElement.clientWidth;
        let fontSize = 2.5; // starting font size in rem
        this.displayCurrent.style.fontSize = `${fontSize}rem`;

        // Iteratively shrink font size until it fits within the display container
        while (this.displayCurrent.scrollWidth > containerWidth && fontSize > 1.2) {
            fontSize -= 0.1;
            this.displayCurrent.style.fontSize = `${fontSize}rem`;
        }
    }
}

// Initialize application components on DOM loaded
document.addEventListener('DOMContentLoaded', () => {
    // Theme toggle Setup
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    const savedTheme = localStorage.getItem('theme') || 'dark';
    htmlElement.setAttribute('data-theme', savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // Calculator Elements
    const displayCurrent = document.getElementById('display-current');
    const displayHistory = document.getElementById('display-history');
    const operatorIndicator = document.getElementById('operator-indicator');
    const displayContainer = document.getElementById('display-container');

    const calculator = new Calculator(displayCurrent, displayHistory, operatorIndicator);

    // Grid Button Click Listeners
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            handleInput(button);
        });
    });

    // Handler for both click and keyboard triggers
    function handleInput(button) {
        const val = button.getAttribute('data-val');
        const action = button.getAttribute('data-action');

        if (action === 'clear') {
            calculator.clear();
        } else if (action === 'backspace') {
            calculator.delete();
        } else if (action === 'toggle-sign') {
            calculator.toggleSign();
        } else if (action === 'percent') {
            calculator.percent();
        } else if (action === 'operator') {
            calculator.chooseOperator(val);
        } else if (action === 'equals') {
            calculator.compute();
        } else {
            // It's a number or decimal
            calculator.appendNumber(val);
        }
    }

    // Keyboard bindings mapping
    const keyMap = {
        '0': 'btn-0',
        '1': 'btn-1',
        '2': 'btn-2',
        '3': 'btn-3',
        '4': 'btn-4',
        '5': 'btn-5',
        '6': 'btn-6',
        '7': 'btn-7',
        '8': 'btn-8',
        '9': 'btn-9',
        '.': 'btn-decimal',
        '+': 'btn-add',
        '-': 'btn-subtract',
        '*': 'btn-multiply',
        'x': 'btn-multiply',
        'X': 'btn-multiply',
        '/': 'btn-divide',
        '%': 'btn-percent',
        'Enter': 'btn-equals',
        '=': 'btn-equals',
        'Backspace': 'btn-backspace',
        'Escape': 'btn-clear',
        'c': 'btn-clear',
        'C': 'btn-clear'
    };

    // Keyboard Keydown Event Listener
    document.addEventListener('keydown', (e) => {
        const buttonId = keyMap[e.key];
        if (buttonId) {
            e.preventDefault(); // Prevent page scrolling or default browser shortcuts
            const button = document.getElementById(buttonId);
            if (button) {
                // Add visual click animation class
                button.classList.add('keyboard-active');
                handleInput(button);

                // Remove class after animation finishes
                setTimeout(() => {
                    button.classList.remove('keyboard-active');
                }, 120);
            }
        }
    });

    // Resize listener to adjust text size dynamically if window size changes
    window.addEventListener('resize', () => {
        calculator.adjustFontSize();
    });
});
