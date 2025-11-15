const button = document.querySelector("button");
const input = document.querySelector("input");
const display = document.querySelector(".display");
let valuesArray;
if (!button || !input || !display)
    throw new Error("Missing elements");
button.addEventListener("click", (e) => {
    e.preventDefault();
    input.value = input.value.replace(/^0+/, "");
    if (input.value.length > 10) {
        return;
    }
    valuesArray = input.value.split("").reverse();
    loopyDoop();
    addSuffixes();
    let finalValue = valuesArray.reverse().join(" ");
    display.innerText = finalValue;
    if (display.innerText === "") {
        display.innerText = "zero";
    }
});
function loopyDoop() {
    for (let i = 0; i < valuesArray.length; i++) {
        if (!isDigit(valuesArray[i]))
            return;
        switch (i) {
            case 0:
            case 2:
            case 3:
            case 5:
            case 6:
            case 8:
            case 9:
                singleDigits(valuesArray[i], i);
                break;
            case 1:
            case 4:
            case 7:
                if (valuesArray[i] === "1") {
                    teensDigits(i);
                }
                else {
                    extendedTensDigits(valuesArray[i], i);
                }
                break;
        }
    }
}
function addSuffixes() {
    for (let i = 0; i < valuesArray.length; i++) {
        switch (i) {
            case 2:
            case 5:
            case 8:
                if (valuesArray[i] !== "") {
                    valuesArray[i] = valuesArray[i] + " hundred";
                }
                break;
            case 3:
                if (valuesArray[i] === "" &&
                    valuesArray[i + 1] === "" &&
                    valuesArray[i + 2] === "") {
                    break;
                }
                valuesArray[i] = valuesArray[i] + " thousand";
                break;
            case 6:
                if (valuesArray[i] === "" &&
                    valuesArray[i + 1] === "" &&
                    valuesArray[i + 2] === "") {
                    break;
                }
                valuesArray[i] = valuesArray[i] + " million";
                break;
            case 9:
                if (valuesArray[i] === "" &&
                    valuesArray[i + 1] === "" &&
                    valuesArray[i + 2] === "") {
                    break;
                }
                valuesArray[i] = valuesArray[i] + " billion";
                break;
        }
    }
}
const singlesObj = {
    "0": "",
    "1": "one",
    "2": "two",
    "3": "three",
    "4": "four",
    "5": "five",
    "6": "six",
    "7": "seven",
    "8": "eight",
    "9": "nine",
};
function isDigit(x) {
    return x !== undefined && x in singlesObj;
}
function singleDigits(digit, index) {
    if (!digit)
        return;
    valuesArray[index] = singlesObj[digit];
}
function teensDigits(index) {
    valuesArray[index] = "";
    const teensObj = {
        "": "ten",
        one: "eleven",
        two: "twelve",
        three: "thirteen",
        four: "fourteen",
        five: "fifteen",
        six: "sixteen",
        seven: "seventeen",
        eight: "eighteen",
        nine: "nineteen",
    };
    valuesArray[index - 1] = teensObj[valuesArray[index - 1]];
}
const tensObj = {
    0: "",
    2: "twenty",
    3: "thirty",
    4: "forty",
    5: "fifty",
    6: "sixty",
    7: "seventy",
    8: "eighty",
    9: "ninety",
};
function extendedTensDigits(digit, index) {
    valuesArray[index] = tensObj[digit];
}
export {};
//# sourceMappingURL=index.js.map