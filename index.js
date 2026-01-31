var num = prompt("enter a number :");

if ( num % 3 === 0 && num % 4 === 0 ){
    document.getElementById("number").innerHTML = "yes";
}
else {
    document.getElementById("number").innerHTML = "no";
}