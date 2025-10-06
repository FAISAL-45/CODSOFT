const display = document.getElementById('display-text');
const buttons = document.querySelectorAll('button');
const historyBtn = document.getElementById('history-btn');
const historyPanel = document.getElementById('history-panel');
const historyList = document.getElementById('history-list');
const clearHistoryBtn = document.getElementById('clear-history-btn');

let currentInput = '';
let history = [];

const updateHistoryDisplay = () => {
    historyList.innerHTML = '';
    history.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        historyList.appendChild(li);
    });
};

const addToHistory = (calculation) => {
    history.push(calculation);
    updateHistoryDisplay();
};

const clearHistory = () => {
    history = [];
    updateHistoryDisplay();
};

const toggleHistory = () => {
    historyPanel.classList.toggle('show');
};

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const buttonText = button.textContent;

        if (button.classList.contains('history-btn')) return;
        if (button.classList.contains('clear-history-btn')) return;

        if (buttonText === 'C') {
            currentInput = '';
            display.textContent = '0';
        } else if (buttonText === 'DEL') {
            currentInput = currentInput.slice(0, -1);
            display.textContent = currentInput || '0';
        } else if (buttonText === '=') {
            try {
                if (currentInput) {
                    const result = eval(currentInput.replace('%', '/100'));
                    const calculation = `${currentInput} = ${result}`;
                    addToHistory(calculation);
                    currentInput = result.toString();
                    display.textContent = currentInput;
                }
            } catch {
                display.textContent = 'Error';
                currentInput = '';
            }
        } else {
            if (currentInput === '' && '/*-+.%'.includes(buttonText)) {
                return;
            }
            if (display.textContent === '0' && !'/*-+.%'.includes(buttonText)) {
                currentInput = buttonText;
            } else {
                currentInput += buttonText;
            }
            display.textContent = currentInput;
        }
    });
});

historyBtn.addEventListener('click', toggleHistory);
clearHistoryBtn.addEventListener('click', clearHistory);