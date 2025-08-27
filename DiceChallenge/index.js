const Player1 = Math.floor(Math.random() * 6) + 1;
const Player2 = Math.floor(Math.random() * 6) + 1;

document.getElementById("Image1").src = `images/dice${Player1}.png`;
document.getElementById("Image2").src = `images/dice${Player2}.png`;

if (Player1 > Player2) {
  document.querySelector("h1").innerHTML = "Player 1 Won ";
} else {
  ocument.querySelector("h1").innerHTML = "Player 1 Lost ";
}

if (Player2 > Player1) {
  document.querySelector("h1").innerHTML = "Player 2 won ";
} else {
  ocument.querySelector("h1").innerHTML = "Player 2 Lost ";
}

console.log(`${Player1} and ${Player2}`);
