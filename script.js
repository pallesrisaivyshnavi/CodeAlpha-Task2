const display = document.getElementById("display");
const historyList = document.getElementById("historyList");

let history =
    JSON.parse(localStorage.getItem("calcHistory")) || [];

let lastExpression = "";

updateHistory();

function appendValue(value){
    display.value += value;
}

function clearDisplay(){
    display.value = "";
}

function deleteLast(){
    display.value = display.value.slice(0,-1);
}

function calculate(){

    try{

        lastExpression = display.value;

        const result = eval(display.value);

        history.push(
            `${lastExpression} = ${result}`
        );

        localStorage.setItem(
            "calcHistory",
            JSON.stringify(history)
        );

        updateHistory();

        display.value = result;

    }
    catch{

        display.value = "Error";

    }
}

function updateHistory(){

    historyList.innerHTML = "";

    history.forEach(item => {

        const li = document.createElement("li");

        li.textContent = item;

        historyList.appendChild(li);

    });

}

function clearHistory(){

    history = [];

    localStorage.removeItem("calcHistory");

    historyList.innerHTML = "";

}

function restoreLast(){

    if(lastExpression){

        display.value = lastExpression;

    }

}

/* Keyboard Support */

document.addEventListener("keydown", (event)=>{

    const key = event.key;

    if("0123456789+-*/.".includes(key)){

        appendValue(key);

    }
    else if(key === "Enter"){

        event.preventDefault();

        calculate();

    }
    else if(key === "Backspace"){

        deleteLast();

    }
    else if(key === "Escape"){

        clearDisplay();

    }

});