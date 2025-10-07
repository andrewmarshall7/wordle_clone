const wordURL = "https://words.dev-apis.com/word-of-the-day";
const VeriURL = "https://words.dev-apis.com/validate-word";

async function getWordOfDay() {
  let response = await fetch(wordURL);
  let data = await response.json();
  return data.word;
}

getWordOfDay().then((word) => console.log("Word of the day:", word));

async function verifyGuess(userGuess) {
  let response = await fetch(VeriURL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ word: userGuess }),
  });
  let data = await response.json();
  return data.validWord;
}

function getGuessFromInputs(inputs) {
  let userGuess = "";
  inputs.forEach((inp) => {
    userGuess += inp.value;
  });
  return userGuess;
}

const inputs = document.querySelectorAll(".input");

inputs.forEach((el) => {
  el.addEventListener("input", checker);
});
function checker(e) {
  let next = +e.target.id + 1;
  let focusThis = document.getElementById(`${next}`);
  if (focusThis && e.target.value.length === 1) {
    focusThis.focus();
  } else {
    return;
  }
}

const guessIndex = ["first", "second", "third", "fourth", "fifth", "sixth"];
const broadcastBox = document.querySelector(".broadcast-box");

for (let x = 0; x < guessIndex.length; x++) {
  const groupClass = `.${guessIndex[x]}-guess input`;
  const inputs = document.querySelectorAll(groupClass);

  inputs.forEach((input) => {
    input.addEventListener("input", async () => {
      const filled = Array.from(inputs).every((inp) => inp.value.length === 1);
      if (filled) {
        let fullGuess = getGuessFromInputs(inputs);
        let lowerFullGuess = fullGuess.toLowerCase();

        console.log("User guess:", lowerFullGuess);

        let verified = await verifyGuess(lowerFullGuess);

        if (verified) {
          let wordOfDay = await getWordOfDay();
          wordOfDay = String(wordOfDay);
          if (lowerFullGuess == wordOfDay) {
            console.log("correct word");
            for (let i = 0; i < 5; i++) {
              let characterCorrect = i + 5 * x;
              let correctIndex = document.getElementById(characterCorrect);
              correctIndex.style.backgroundColor = "green";
            }
            broadcastBox.style.backgroundColor = "green";
            broadcastBox.textContent = "you win!!";
          } else {
            broadcastBox.style.backgroundColor = "yellow";
            broadcastBox.textContent = "wrong!!";
            for (let i = 0; i < 5; i++) {
              let inWord = wordOfDay.includes(lowerFullGuess[i]);
              console.log(inWord);
              if (inWord) {
                let characterCorrect = i + 5 * x;
                console.log("char corr", characterCorrect - 5 * x);
                let correctIndex = document.getElementById(characterCorrect);
                let indexInWOTD = wordOfDay.indexOf(lowerFullGuess[i]);
                console.log("indexwordofday", indexInWOTD);
                if (indexInWOTD == characterCorrect - 5 * x) {
                  wordOfDay =
                    wordOfDay.substring(0, indexInWOTD) +
                    " " +
                    wordOfDay.substring(indexInWOTD + 1);
                  console.log(wordOfDay);
                  correctIndex.style.backgroundColor = "green";
                } else {
                  correctIndex.style.backgroundColor = "yellow";
                }
                //make sure duplicates are not highlighted
              }
            }
          }
        } else {
          broadcastBox.style.backgroundColor = "red";
          broadcastBox.textContent = "Invalid Word!!";
        }
      }
    });
  });
}
