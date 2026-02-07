let x = parseInt(Math.random() * 10)
let guess = Number(prompt(`Enter your guess number here between 0 to 10`))
if (guess == x) {
    console.log("You won")
} else if(guess > x){
    console.log("Too high")
} else if(guess < x){
    console.log("Too low")

}
