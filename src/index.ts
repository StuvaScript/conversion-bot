// ---- GLOBAL VARIABLES ----
const button = document.querySelector("button");
const input = document.querySelector("input");
const display = document.querySelector<HTMLParagraphElement>(".display");
let valuesArray: string[];

if (!button || !input || !display) throw new Error("Missing elements");

// ---- CONVERSION LOGIC ----
button.addEventListener("click", (e): void => {
  e.preventDefault();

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
  let finalValue: string = valuesArray.reverse().join(" ");
  display.innerText = finalValue;
  if (display.innerText === "") {
    display.innerText = "zero";
  }
});

// ---- FUNCTIONS ----
function loopyDoop() {
  // Loops thru the array
  for (let i = 0; i < valuesArray.length; i++) {
    // At the different array positions, calls on the correct function.
    if (!isDigit(valuesArray[i])) return;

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
        } else {
          extendedTensDigits(valuesArray[i], i);
        }
        break;
    }
  }
}

function addSuffixes() {
  // Loops thru the array
  for (let i = 0; i < valuesArray.length; i++) {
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
        if (
          valuesArray[i] === "" &&
          valuesArray[i + 1] === "" &&
          valuesArray[i + 2] === ""
        ) {
          break;
        }
        valuesArray[i] = valuesArray[i] + " thousand";
        break;
      case 6:
        if (
          valuesArray[i] === "" &&
          valuesArray[i + 1] === "" &&
          valuesArray[i + 2] === ""
        ) {
          break;
        }
        valuesArray[i] = valuesArray[i] + " million";
        break;
      case 9:
        if (
          valuesArray[i] === "" &&
          valuesArray[i + 1] === "" &&
          valuesArray[i + 2] === ""
        ) {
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
} as const;

// type SinglesObj = typeof singlesObj; //* <-- Defines the new type as the same "typeof" object as the object you're pointing at (singlesObj in this case)
// type Digit = keyof SinglesObj; //* <-- Makes a union type of only the keys of (keyof) the object type you're pointing at (SinglesObj in this case)

//* Short hand
type Digit = keyof typeof singlesObj;

function isDigit(x: string | undefined): x is Digit {
  return x !== undefined && x in singlesObj;
}
function singleDigits(digit: Digit | undefined, index: number): void {
  if (!digit) return;

  // 'Digit' is the input value
  // 'Index' is the location in the array

  valuesArray[index] = singlesObj[digit];
}

function teensDigits(index: number): void {
  // 'index' is the location in the array
  // Removes the '1' from the array's current index.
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
  // Checks the previous array index value and changes it to the correct value.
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
} as const;

type TensDigit = keyof typeof tensObj;

function extendedTensDigits(digit: TensDigit, index: number): void {
  // 'Digit' is the input value
  // 'index' is the location in the array
  valuesArray[index] = tensObj[digit];
}
