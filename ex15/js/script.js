const expressionDisplay = document.getElementById("expression-display");
const resultDisplay = document.getElementById("result-display");
const keypad = document.querySelector(".calc-keypad");

let expression = "";
let lastResult = "0";
let justEvaluated = false;
let hasError = false;

const isOperator = (char) => ["+", "-", "*", "/"].includes(char);
const isDigit = (char) => char >= "0" && char <= "9";

const formatExpressionForDisplay = (rawExpr) => {
  if (!rawExpr) {
    return "";
  }

  let formatted = "";
  for (let i = 0; i < rawExpr.length; i += 1) {
    const ch = rawExpr[i];
    const prev = i > 0 ? rawExpr[i - 1] : "";

    if (ch === "*") {
      formatted += " × ";
    } else if (ch === "/") {
      formatted += " ÷ ";
    } else if (ch === "+") {
      formatted += " + ";
    } else if (ch === "-") {
      const isUnaryMinus = i === 0 || prev === "(" || isOperator(prev);
      formatted += isUnaryMinus ? "−" : " − ";
    } else {
      formatted += ch;
    }
  }
  return formatted;
};

const getTrailingNumberToken = (expr) => {
  const match = expr.match(/(\d+\.?\d*)$/);
  return match ? match[1] : "";
};

const tokenizeExpression = (expr) => {
  const tokens = [];
  let index = 0;

  while (index < expr.length) {
    const ch = expr[index];

    if (ch === " ") {
      index += 1;
      continue;
    }

    if (isDigit(ch) || ch === ".") {
      let numStr = "";
      let dotCount = 0;
      while (index < expr.length && (isDigit(expr[index]) || expr[index] === ".")) {
        if (expr[index] === ".") {
          dotCount += 1;
          if (dotCount > 1) {
            throw new Error("INVALID_SYNTAX");
          }
        }
        numStr += expr[index];
        index += 1;
      }
      const parsed = Number(numStr);
      if (Number.isNaN(parsed)) {
        throw new Error("INVALID_SYNTAX");
      }
      tokens.push({ type: "number", value: parsed });
      continue;
    }

    if (isOperator(ch) || ch === "%" || ch === "(" || ch === ")") {
      tokens.push({ type: "symbol", value: ch });
      index += 1;
      continue;
    }

    throw new Error("INVALID_SYNTAX");
  }

  return tokens;
};

const evaluateMathExpression = (rawExpr) => {
  let balancedExpr = rawExpr;
  const openParens = (balancedExpr.match(/\(/g) || []).length;
  const closeParens = (balancedExpr.match(/\)/g) || []).length;
  if (openParens > closeParens) {
    balancedExpr += ")".repeat(openParens - closeParens);
  }

  const tokens = tokenizeExpression(balancedExpr);
  if (tokens.length === 0) {
    return 0;
  }

  let pos = 0;
  const peek = () => tokens[pos] || null;
  const consume = () => {
    const token = tokens[pos];
    pos += 1;
    return token;
  };

  const parseAddSub = () => {
    let left = parseMulDiv();
    while (peek() && peek().type === "symbol" && (peek().value === "+" || peek().value === "-")) {
      const op = consume().value;
      const right = parseMulDiv();
      left = op === "+" ? left + right : left - right;
    }
    return left;
  };

  const parseMulDiv = () => {
    let left = parseUnary();
    while (peek() && peek().type === "symbol" && (peek().value === "*" || peek().value === "/")) {
      const op = consume().value;
      const right = parseUnary();
      if (op === "/") {
        if (right === 0) {
          throw new Error("DIVIDE_BY_ZERO");
        }
        left /= right;
      } else {
        left *= right;
      }
    }
    return left;
  };

  const parseUnary = () => {
    if (peek() && peek().type === "symbol" && (peek().value === "+" || peek().value === "-")) {
      const op = consume().value;
      const operand = parseUnary();
      return op === "-" ? -operand : operand;
    }
    return parsePostfix();
  };

  const parsePostfix = () => {
    let value = parsePrimary();
    while (peek() && peek().type === "symbol" && peek().value === "%") {
      consume();
      value /= 100;
    }
    return value;
  };

  const parsePrimary = () => {
    const current = peek();
    if (!current) {
      throw new Error("INVALID_SYNTAX");
    }

    if (current.type === "number") {
      consume();
      return current.value;
    }

    if (current.type === "symbol" && current.value === "(") {
      consume();
      const innerValue = parseAddSub();
      if (!peek() || peek().type !== "symbol" || peek().value !== ")") {
        throw new Error("INVALID_SYNTAX");
      }
      consume();
      return innerValue;
    }

    throw new Error("INVALID_SYNTAX");
  };

  const finalValue = parseAddSub();
  if (pos !== tokens.length || !Number.isFinite(finalValue)) {
    throw new Error("INVALID_SYNTAX");
  }

  return finalValue;
};

const formatNumericResult = (num) => {
  if (Object.is(num, -0) || num === 0) {
    return "0";
  }
  const rounded = Number(num.toPrecision(12));
  return String(rounded);
};

const updateScreen = (topText, bottomText) => {
  expressionDisplay.textContent = topText;
  resultDisplay.textContent = bottomText;
};

const renderTypingState = () => {
  if (!expression) {
    updateScreen("", "0");
    return;
  }

  const formattedExpr = formatExpressionForDisplay(expression);
  const candidateExpr = isOperator(expression.slice(-1))
    ? expression.slice(0, -1)
    : expression;

  try {
    if (candidateExpr && candidateExpr !== "-" && !candidateExpr.endsWith("(-")) {
      const liveValue = evaluateMathExpression(candidateExpr);
      updateScreen(formattedExpr, formatNumericResult(liveValue));
      return;
    }
  } catch {
    // Fall back to current operand while expression is still incomplete
  }

  const trailingNumber = getTrailingNumberToken(expression);
  updateScreen(formattedExpr, trailingNumber || lastResult || "0");
};

const resetIfError = () => {
  if (hasError) {
    expression = "";
    lastResult = "0";
    justEvaluated = false;
    hasError = false;
  }
};

const clearAll = () => {
  expression = "";
  lastResult = "0";
  justEvaluated = false;
  hasError = false;
  updateScreen("", "0");
};

const handleDigit = (digit) => {
  resetIfError();

  if (justEvaluated) {
    expression = digit;
    justEvaluated = false;
  } else {
    const lastChar = expression.slice(-1);
    const trailingNumber = getTrailingNumberToken(expression);

    if (lastChar === ")" || lastChar === "%") {
      expression += `*${digit}`;
    } else if (trailingNumber === "0") {
      expression = expression.slice(0, -1) + digit;
    } else {
      expression += digit;
    }
  }

  renderTypingState();
};

const handleDecimal = () => {
  resetIfError();

  if (justEvaluated) {
    expression = "0.";
    justEvaluated = false;
    renderTypingState();
    return;
  }

  const trailingNumber = getTrailingNumberToken(expression);
  if (trailingNumber.includes(".")) {
    return;
  }

  const lastChar = expression.slice(-1);
  if (!expression || isOperator(lastChar) || lastChar === "(") {
    expression += "0.";
  } else if (lastChar === ")" || lastChar === "%") {
    expression += "*0.";
  } else {
    expression += ".";
  }

  renderTypingState();
};

const handleOperator = (operator) => {
  resetIfError();

  if (justEvaluated) {
    expression = `${lastResult}${operator}`;
    justEvaluated = false;
    renderTypingState();
    return;
  }

  if (!expression) {
    expression = operator === "-" ? "-" : `0${operator}`;
    renderTypingState();
    return;
  }

  const lastChar = expression.slice(-1);
  if (lastChar === "(") {
    if (operator === "-") {
      expression += "-";
      renderTypingState();
    }
    return;
  }

  if (isOperator(lastChar)) {
    if (expression === "-" || expression.endsWith("(-")) {
      return;
    }
    expression = expression.slice(0, -1) + operator;
  } else if (lastChar === ".") {
    expression += `0${operator}`;
  } else {
    expression += operator;
  }

  renderTypingState();
};

const handleParenthesis = () => {
  resetIfError();

  if (justEvaluated) {
    expression = "(";
    justEvaluated = false;
    renderTypingState();
    return;
  }

  const openCount = (expression.match(/\(/g) || []).length;
  const closeCount = (expression.match(/\)/g) || []).length;
  const lastChar = expression.slice(-1);
  const canClose =
    openCount > closeCount &&
    (isDigit(lastChar) || lastChar === ")" || lastChar === "%");

  if (canClose) {
    expression += ")";
  } else if (isDigit(lastChar) || lastChar === ")" || lastChar === "%" || lastChar === ".") {
    expression += lastChar === "." ? "0*(" : "*(";
  } else {
    expression += "(";
  }

  renderTypingState();
};

const handlePercent = () => {
  resetIfError();

  if (justEvaluated) {
    expression = `${lastResult}%`;
    justEvaluated = false;
    renderTypingState();
    return;
  }

  const lastChar = expression.slice(-1);
  if (isDigit(lastChar) || lastChar === ")") {
    expression += "%";
    renderTypingState();
  }
};

const handleBackspace = () => {
  if (hasError || justEvaluated) {
    clearAll();
    return;
  }

  expression = expression.slice(0, -1);
  renderTypingState();
};

const handleEquals = () => {
  if (hasError || !expression) {
    return;
  }

  const cleanedExpression = isOperator(expression.slice(-1))
    ? expression.slice(0, -1)
    : expression;

  if (!cleanedExpression) {
    return;
  }

  try {
    const numericValue = evaluateMathExpression(cleanedExpression);
    const formattedResult = formatNumericResult(numericValue);
    const formattedExpr = formatExpressionForDisplay(cleanedExpression);

    lastResult = formattedResult;
    expression = formattedResult;
    justEvaluated = true;
    updateScreen(formattedExpr, formattedResult);
  } catch (error) {
    hasError = true;
    justEvaluated = false;
    const errorMessage =
      error instanceof Error && error.message === "DIVIDE_BY_ZERO"
        ? "Không thể chia 0"
        : "Lỗi phép tính";
    updateScreen(formatExpressionForDisplay(cleanedExpression), errorMessage);
  }
};

keypad.addEventListener("click", (event) => {
  const button = event.target.closest(".calc-key");
  if (!button) {
    return;
  }

  const { action, value } = button.dataset;
  if (action === "digit" && value) {
    handleDigit(value);
  } else if (action === "decimal") {
    handleDecimal();
  } else if (action === "operator" && value) {
    handleOperator(value);
  } else if (action === "paren") {
    handleParenthesis();
  } else if (action === "percent") {
    handlePercent();
  } else if (action === "clear") {
    clearAll();
  } else if (action === "equals") {
    handleEquals();
  }
});

document.addEventListener("keydown", (event) => {
  const { key } = event;

  if (isDigit(key)) {
    event.preventDefault();
    handleDigit(key);
  } else if (key === ".") {
    event.preventDefault();
    handleDecimal();
  } else if (["+", "-", "*", "/"].includes(key)) {
    event.preventDefault();
    handleOperator(key);
  } else if (key === "%") {
    event.preventDefault();
    handlePercent();
  } else if (key === "(" || key === ")") {
    event.preventDefault();
    handleParenthesis();
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    handleEquals();
  } else if (key === "Backspace") {
    event.preventDefault();
    handleBackspace();
  } else if (key === "Escape" || key.toLowerCase() === "c") {
    event.preventDefault();
    clearAll();
  }
});
