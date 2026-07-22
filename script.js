const inputText = document.getElementById("inputText");
const shiftNumber = document.getElementById("shiftNumber");
const resultDisplay = document.getElementById("resultDisplay");
const resultTitle = document.getElementById("resultTitle");
const encryptMode = document.getElementById("encryptMode");
const decryptMode = document.getElementById("decryptMode");
const processButton = document.getElementById("processBtn");
const clearButton = document.getElementById("clearBtn");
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
        resultDisplay.innerHTML = `<span class="placeholder">Your ${
            mode === "encrypt" ? "encrypted" : "decrypted"
        } text will appear here</span>`;
        return;
    }

    resultDisplay.classList.add("has-result");
    resultDisplay.textContent = text;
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

    const result = caesarCipher(inputText.value, shift);
    showResult(result);
}

function clearAll() {
    inputText.value = "";
    setShift(3);
    showResult("");
}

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

changeMode("encrypt");
setShift(3);