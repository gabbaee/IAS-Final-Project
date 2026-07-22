const inputText = document.getElementById("inputText");
const shiftNumber = document.getElementById("shiftNumber");
const resultDisplay = document.getElementById("resultDisplay");
const inputCount = document.getElementById("inputCount");
const resultCount = document.getElementById("resultCount");
const resultTitle = document.getElementById("resultTitle");
const encryptMode = document.getElementById("encryptMode");
const decryptMode = document.getElementById("decryptMode");
const processButton = document.getElementById("processBtn");
const clearButton = document.getElementById("clearBtn");
const useResultButton = document.getElementById("useResultBtn");
const decreaseShift = document.getElementById("decreaseShift");
const increaseShift = document.getElementById("increaseShift");

let mode = "encrypt";

function caesarCipher(text, shift) {
    let result = "";

    for (const character of text) {
        const code = character.charCodeAt(0);

        if (code >= 65 && code <= 90) {
            result += String.fromCharCode(
                ((code - 65 + shift + 26) % 26) + 65
            );
        } else if (code >= 97 && code <= 122) {
            result += String.fromCharCode(
                ((code - 97 + shift + 26) % 26) + 97
            );
        } else {
            result += character;
        }
    }

    return result;
}

function getShift() {
    return Number(shiftNumber.value);
}

function setShift(value) {
    shiftNumber.value = Math.max(1, Math.min(25, value));
}

function showResult(text) {
    if (text === "") {
        resultDisplay.classList.remove("has-result");
        resultDisplay.innerHTML = 
            `<span class="placeholder">Your ${mode === "encrypt" ? "encrypted" : "decrypted"} text will appear here</span>`;

        resultCount.textContent = "0";
        return;
    }

    resultDisplay.classList.add("has-result");
    resultDisplay.textContent = text;
    resultCount.textContent = text.length;
}

function changeMode(selectedMode) {
    mode = selectedMode;

    const isEncrypting = mode === "encrypt";

    encryptMode.classList.toggle("active", isEncrypting);
    decryptMode.classList.toggle("active", !isEncrypting);

    processButton.textContent = isEncrypting
        ? "Encrypt Text"
        : "Decrypt Text";

    resultTitle.textContent = isEncrypting
        ? "Ciphertext"
        : "Plaintext";

    showResult("");
}

function processText() {
    const shift = mode === "encrypt"
        ? getShift()
        : -getShift();

    showResult(caesarCipher(inputText.value, shift));
}

function clearAll() {
    inputText.value = "";
    inputCount.textContent = "0";
    setShift(3);
    showResult("");
}

function useResultAsInput() {
    if (!resultDisplay.classList.contains("has-result")) {
        return;
    }

    inputText.value = resultDisplay.textContent;
    inputCount.textContent = inputText.value.length;
    showResult("");
}

inputText.addEventListener("input", function () {
    inputCount.textContent = inputText.value.length;
});

decreaseShift.addEventListener("click", function () {
    setShift(getShift() - 1);
});

increaseShift.addEventListener("click", function () {
    setShift(getShift() + 1);
});

encryptMode.addEventListener("click", function () {
    changeMode("encrypt");
});

decryptMode.addEventListener("click", function () {
    changeMode("decrypt");
});

processButton.addEventListener("click", processText);
clearButton.addEventListener("click", clearAll);
useResultButton.addEventListener("click", useResultAsInput);

changeMode("encrypt");
setShift(3);