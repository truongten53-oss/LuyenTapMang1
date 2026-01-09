let value = prompt();
let number = [1,2,3,4,5,6,7,8,9];
let index = -1;
for (i = 0; i < number.length; i++){
    if (value == number[i]) {
        index = i;
    }
}
if (index > -1){
    alert("Value" + value + "found")
} else {
    alert("value" + value + "not found")
}

