let secretNum = 24;
let userNum = prompt("Guess the secret number");

while (userNum != secretNum){
    if (!userNum || isNaN(userNum)) {
        alert("You guessed wrong try again");
    } else {
        let guess = Number(userNum);
        if (guess < secretNum) {
            alert ("Too low try again");
        } else if (guess > secretNum) {
            alert("Too high");
        }
    }
    userNum = prompt("Guess again");
}
alert ("You guessed it right");