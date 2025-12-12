const myBtn = document.getElementById("myBtn");
const myLabel = document.getElementById("myLabel");

const minNummer = document.getElementById("minText");
const maxNummer = document.getElementById("maxText");

let randomNumber;

myBtn.onclick = function () {
    const min = Number(minNummer.value);
    const max = Number(maxNummer.value);

    randomNumber = Math.trunc(Math.random() * (max - min + 1)) + min;
    myLabel.textContent = randomNumber;

     if (isNaN(min) || isNaN(max))
        myLabel.textContent = "Not a Number please try again";
    return;
}