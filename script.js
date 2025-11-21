//Hämtar formuläret och gör submit-knappen otillgänglig efter submit
const formSubmit = document.querySelector("form");
formSubmit.addEventListener("submit", e => {
    e.preventDefault();
    formSubmit.querySelector("button").disabled = true;

    //Skapar element som egenskaper för ett objekt och lägger till dem i dom:en
    const elements = {
        nameRow: document.createElement("p"),
        roundsRow: document.createElement("p"),
        numberRow: document.createElement("p"),
        pointsRow: document.createElement("p"),
        totPointsRow: document.createElement("p"),
        rollNumber: document.createElement("button"),
        freezeNumber: document.createElement("button")
    };

    Object.values(elements).forEach(element => document.body.appendChild(element));

    //Speldata
    let rounds = 1; //antalet rundor
    let number = 0; //tärningssiffran
    let points = 0; //rundans nuvarande poäng
    let totPoints = 0; //totalpoäng

    //Lägger till startvärdena på sidan
    const name = formSubmit.querySelector("input").value;
    elements.nameRow.textContent = `Name: ${name}`;
    elements.rollNumber.textContent = "Roll";
    elements.freezeNumber.textContent = "Freeze";
    updateRows();

    //Funktion som uppdaterar värdena varje gång något i spelet ändras
    function updateRows(){
        elements.roundsRow.textContent = `Round: ${rounds}`;
        elements.numberRow.textContent = `Number: ${number}`;
        elements.pointsRow.textContent = `Points: ${points}`;
        elements.totPointsRow.textContent = `Total points: ${totPoints}`;
    }

    //När man klickar på roll slumpas ett tal mellan 1 och 6
    elements.rollNumber.addEventListener("click", () => {
        number = Math.floor(Math.random() * 6) + 1;

        //Får man en etta förlorar man rundans poäng och rundan avslutas
        if(number === 1){
            points = 0;
            rounds++;
        }
        //Får man resterande siffror läggs de till i rundpoängen
        else points += number;
        updateRows();
    })

    //När man trycker på freeze läggs rundpoängen till i totalpoängen, rundpoängen nollställs och rundan avslutas
    elements.freezeNumber.addEventListener("click", () => {
        totPoints += points;
        points = 0;
        number = 0;
        rounds++;

        //Om totalpoängen når 100 eller mer stängs spelknapparna av och displayar ett meddelande och en "Spela igen"-knapp
        if(totPoints >= 100){
            rounds--;  //Ser även till att antalet rundor blir rätt, då antalet rundor ökar även när vi fryser våra värden för sista gången
            elements.rollNumber.disabled = true;
            elements.freezeNumber.disabled = true;

            const finalText = document.createElement("p");
            const playAgain = document.createElement("button");
            document.body.appendChild(finalText);
            document.body.appendChild(playAgain);

            finalText.textContent = `Congrats, you got ${totPoints} points in total in ${rounds} rounds.`;
            playAgain.textContent = "Play again";
            playAgain.addEventListener("click", () => location.reload()); //När man trycker på spela igen laddas sidan om och spelet börjar om
        }

        updateRows();
    })
})