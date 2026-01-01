let arr = [];

const update = (result = "") => {

    document.getElementById("output").innerHTML = JSON.stringify(arr),
        document.getElementById("result").innerHTML = result;
}

const inputValue = () => {
    return document.getElementById("input").value;
}

const pushValue = () => {
    arr.push(inputValue());
    update("push() : value added to end of array");
}

const unshiftValue = () => {
    arr.unshift(inputValue());
    update("unshift() : value added to start of array");
}

const popValue = () => {
    arr.pop();
    update("pop() : last element removed");
}

const shiftValue = () => {
    arr.shift();
    update("shift() : first element removed");
}

const spliceValue = () => {
    arr.splice(1, 1);
    update("splice() : element removed at index 1");
}

const sortArray = () => {
    arr.sort();
    update("sort() : array sorted in ascending order");
};

const reverseArray = () => {
    arr.reverse();
    update("reverse() : array order reversed ");
};

const mapArray = () => {
    const result = arr.map(n => Number(n) * 5);
    update("map() : multiply each element by 5 : ", result);
};

const filterArray = () => {
    const result = arr.filter(n => Number(n) < 10);
    update("filter() : values less than 10 : ", result);
};

const reduceArray = () => {
    const result = arr.reduce((sum, n) => sum + Number(n), 0);
    update("reduce() : sum of elements : ", result);
};

const includesValue = () => {
    const result = arr.includes(inputValue());
    update("includes() : value exists? : ", result);
};

const indexofValue = () => {
    const result = arr.indexOf(inputValue());
    update("indexOf() : position of value :", result);
};

const sliceArray = () => {
    const result = arr.slice(0, 2);
    update("slice() : elements from index 0 to 2 : ", result);
};