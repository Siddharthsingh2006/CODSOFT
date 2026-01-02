function addValues(val){
    var screen = document.getElementById("display");

    if(val >= 0 && val <= 9){
        screen.value = screen.value+val;
    }
    else{
        screen.value = screen.value+val;
    }
}

function clearScreen() {
    var screen = document.getElementById("display");
    screen.value = "";
}

function solve() {
    var screen = document.getElementById("display");
    screen.value = eval(screen.value);
}