import React, { useState } from "react";

function C5Q4() {

  // user input state
  const [inputText, setInputText] = useState("");

  // corrected output state
  const [correctedText, setCorrectedText] = useState("");

  // dictionary for corrections
  const corrections = {
    teh: "the",
    recieve: "receive",
    adress: "address",
    wierd: "weird",
    thier: "their",
  };

  function handleChange() {

    // input ko words me split kiya
    let words = inputText.split(" ");

    // har word check karenge
    let corrected = words.map((word) => {

      // agar dictionary me mila
      if (corrections[word]) {
        return corrections[word];
      } else {
        return word;
      }

    });

    // words ko join kar diya
    let result = corrected.join(" ");

    // corrected text set
    setCorrectedText(result);
  }

  return (
    <>
      <h2>Spell Checker</h2>

      {/* input field */}
      <input
        type="text"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
      />

      <button onClick={handleChange}>Correct</button>

      <h3>Corrected Text:</h3>

      <p>{correctedText}</p>
    </>
  );
}

export default C5Q4;