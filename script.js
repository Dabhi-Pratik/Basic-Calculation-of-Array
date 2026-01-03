// Array to store all values
let arr = [];

// Update array output and result message on Display

const update = (message = "", result = "") => {

    document.getElementById("output").innerHTML = JSON.stringify(arr),
        document.getElementById("result").innerHTML = message + (result !== "" ? " " + JSON.stringify(result) : "");
}

// Validate input value (only numbers allowed)
const validation = () => {
    const value = document.getElementById("input").value.trim();

    // Check empty input
    if (value === "") {
        update("Please enter a number");
        return null;
    }

    // Check non-numeric input
    if (isNaN(value)) {
        update("Only numbers are allowed");
        return null;
    }

    // Return valid number
    return Number(value);
}


// Check if array is empty
const checkEmpty = () => {
    if (arr.length === 0) {
        update("Array is Empty");
        return true;
    }

    return false;
}

// Add value at the end of the array
const pushValue = () => {
    const value = validation();
    if (value === null) {
        return;
    }

    arr.push(value);
    update("push(): value added");
    input.value = "";
};

// Add value at the beginning of the array
const unshiftValue = () => {
    const value = validation();
    if (value === null) {
        return;
    }

    arr.unshift(value);
    update("unshift(): value added");
    input.value = "";
};

// Remove last element from array
const popValue = () => {
    if (checkEmpty()) {
        return;
    }

    arr.pop();
    update("pop(): last value removed");
};

// Remove first element from array
const shiftValue = () => {
    if (checkEmpty()) {
        return;
    }

    arr.shift();
    update("shift(): first value removed");
};

// Remove element at index 1 using splice
const spliceValue = () => {
    if (arr.length < 2) {
        update("Not enough elements");
        return;
    }

    arr.splice(1, 1);
    update("splice(): element removed at index 1");
};

// Sort array in ascending order
const sortArray = () => {
    if (checkEmpty()) {
        return;
    }

    arr.sort((a, b) => a - b);
    update("sort(): array sorted");
};

// Reverse array order
const reverseArray = () => {
    if (checkEmpty()) {
        return;
    }

    arr.reverse();
    update("reverse(): array reversed");
};

// Multiply each element by 5 using map
const mapArray = () => {
    if (checkEmpty()) {
        return;
    }

    const result = arr.map(n => n * 5);
    update("map(): multiplied by 5 : ", result);
};

// Filter values less than 10
const filterArray = () => {
    if (checkEmpty()) {
        return;
    }

    const result = arr.filter(n => n < 10);
    update("filter(): values < 10 : ", result);
};

// Calculate sum of all elements using reduce
const reduceArray = () => {
    if (checkEmpty()) {
        return;
    }
    const result = arr.reduce((sum, n) => sum + n, 0);
    update("reduce(): sum : ", result);
};

// Check if value exists in array
const includesValue = () => {
    const value = validation();
    if (value === null) {
        return;
    }

    const result = arr.includes(value);
    update("includes(): exists? : ", result);
};

// Find index of entered value
const indexofValue = () => {
    const value = validation();
    if (value === null) {
        return;
    }

    const result = arr.indexOf(value);
    update("indexOf(): position : ", result);
};

// Get first two elements using slice
const sliceArray = () => {
    if (checkEmpty()) {
        return;
    }

    const result = arr.slice(0, 2);
    update("slice(): first 2 elements : ", result);
};