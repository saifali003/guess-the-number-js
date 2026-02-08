const randomNumber = Math.floor(Math.random()*100)+1;
const input = document.getElementById("guessInput");
const button = document.getElementById("checkBtn");
const message = document.getElementById("message");

button.addEventListener("click", function(){
    const userGuess = Number(input.value);
    if(userGuess<1 || userGuess>100){
        message.textContent = "❌ Enter a number between 1 and 100";
    }else if(userGuess<randomNumber){
        message.textContent = "📉 Too low! Try again.";
    }else if(userGuess>randomNumber){
        message.textContent = "📈 Too high! Try again.";
    }else{
        message.textContent = "🎉 Correct! You guessed the number!";
    }
})