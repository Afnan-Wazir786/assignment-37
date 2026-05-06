function checkEvenOdd() {
    let num = +prompt("Enter The Number");

    if (isNaN(num)) {
        console.log("plz Enter The Valid Number");
    }
    else if (num % 2 === 0) {
        console.log("Even number");
    }
    else {
        console.log("Odd Number");
    }
        
}

checkEvenOdd();