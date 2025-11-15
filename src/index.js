// ---- GLOBAL VARIABLES ----
var button = document.querySelector("button");
var input = document.querySelector("input");
var display = document.querySelector(".display");
var valuesArray;
if (!button || !input || !display)
    throw new Error("Missing elements");
// ---- CONVERSION LOGIC ----
button.addEventListener("click", function (e) {
    e.preventDefault();
    console.log("howdy");
    // Removes unnecessary zeros from the beginning of the input value.
    input.value = input.value.replace(/^0+/, "");
    // This limits the input value to the single billions.
    if (input.value.length > 10) {
        return;
    }
    // Creates an array of the input numbers and reverses their order.
    valuesArray = input.value.split("").reverse();
    loopyDoop();
    addSuffixes();
    // Reverses the array and joins the array values together into a single string.
    var finalValue = valuesArray.reverse().join(" ");
    display.innerText = finalValue;
    if (display.innerText === "") {
        display.innerText = "zero";
    }
});
// ---- FUNCTIONS ----
function loopyDoop() {
    // Loops thru the array
    for (var i = 0; i < valuesArray.length; i++) {
        // At the different array positions, calls on the correct function.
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
    // Loops thru the array
    for (var i = 0; i < valuesArray.length; i++) {
        // At the different array positions, adds the correct suffixes.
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
var singlesObj = {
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
    // 'Digit' is the input value
    // 'Index' is the location in the array
    valuesArray[index] = singlesObj[digit];
}
function teensDigits(index) {
    // 'index' is the location in the array
    // Removes the '1' from the array's current index.
    valuesArray[index] = "";
    var teensObj = {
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
    // Checks the previous array index value and changes it to the correct value.
    valuesArray[index - 1] = teensObj[valuesArray[index - 1]];
}
var tensObj = {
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
    // 'Digit' is the input value
    // 'index' is the location in the array
    valuesArray[index] = tensObj[digit];
}
