let arr = [];

const update = (result = "")=>{
 
    document.getElementById("output").innerHTML = JSON.stringify(arr),
    document.getElementById("result").innerHTML = result;
}

const inputValue = ()=>{
   return document.getElementById("input").value;
}

const pushValue = ()=>{
    arr.push(inputValue());
    update("Value Pushed");
}

const unshiftValue = ()=>{
    arr.unshift(inputValue());
    update("Value Unshifted");
}

const popValue = ()=>{
    arr.pop();
    update("Value Popped");
}
