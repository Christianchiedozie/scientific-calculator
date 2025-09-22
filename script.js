document.addEventListener('DOMContentLoaded', function() {
  const display = document.getElementById('display');
  const expressionDisplay = document.getElementById('expression');
  let current = '';
  let memory = '';
  let lastResult = '';

  const trigFunctions = {
    sin: x => Math.sin(toRadians(x)),
    cos: x => Math.cos(toRadians(x)),
    tan: x => Math.tan(toRadians(x)),
    asin: x => toDegrees(Math.asin(x)),
    acos: x => toDegrees(Math.acos(x)),
    atan: x => toDegrees(Math.atan(x)),
  };

  function toRadians(deg) {
    return deg * Math.PI / 180;
  }
  function toDegrees(rad) {
    return rad * 180 / Math.PI;
  }

  function updateDisplay(val) {
    display.textContent = val;
    expressionDisplay.textContent = current || '';
  }

  function evaluate(expr) {
    try {
      expr = expr.replace(/π/g, Math.PI)
                 .replace(/e/g, Math.E)
                 .replace(/sqrt\s*\(/g, 'Math.sqrt(')
                 .replace(/√\s*\(/g, 'Math.sqrt(')
                 .replace(/log/g, 'Math.log10')
                 .replace(/ln/g, 'Math.log')
                 .replace(/\^/g, '**');
      // Trig functions
      expr = expr.replace(/(sin|cos|tan|asin|acos|atan)\(([^)]+)\)/g, (m, fn, arg) => {
        if (trigFunctions[fn]) {
          return trigFunctions[fn](parseFloat(evaluate(arg)));
        }
        return m;
      });
      // Evaluate
      let result = Function('return ' + expr)();
      if (typeof result === 'number' && !isNaN(result)) {
        return result;
      }
      return 'Error';
    } catch {
      return 'Error';
    }
  }

  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.getAttribute('data-action');
      // Check if action is a digit (0-9) or a dot
      if (/^\d$/.test(action) || action === '.') {
        current += action;
        updateDisplay(current || '0');
      } else if (action === 'clear') {
        current = '';
        updateDisplay('0');
      } else if (action === 'backspace') {
        current = current.slice(0, -1);
        updateDisplay(current || '0');
      } else if (['+', '-', '*', '/', '%', '^', '(', ')'].includes(action)) {
        current += action;
        updateDisplay(current);
      } else if (['sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'log', 'ln', 'sqrt'].includes(action)) {
        current += action + '(';
        updateDisplay(current);
      } else if (action === 'pi') {
        current += 'π';
        updateDisplay(current);
      } else if (action === 'e') {
        current += 'e';
        updateDisplay(current);
      } else if (action === '=') {
        let result = evaluate(current);
        display.textContent = result;
        expressionDisplay.textContent = current;
        lastResult = result;
        current = (typeof result === 'number' && !isNaN(result)) ? '' + result : '';
      }
    });
  });
});
