// useState is a React "hook" it is a special function that lets a
// component remember a value between renders and re-draw itself
// automatically whenever that value changes.

import { useState } from "react";


import players from "./players";
// Importing our player data from the file we just created.
// Note: no curly braces around "players" -- that's because
// players.js used "export default", so we just name it whatever
// we want on this side.

function App(){
  const[currentSpin, setCurrentSpin] = useState(null);
  // currentSpin holds whatever team+era we last landed on.
  // null means "haven't spun yet" -- we use that to decide
  // whether to show the result text at all.

  function handleSpin(){

    const combos = players.map((p) => `${p.team}| ${p.era}`);
    // Build a list like ["India|2007", "India|2007", "West Indies|2016", ...]
    // -- one entry per PLAYER, so teams with more players in our
    // data would currently appear more often. We fix that next line.

  
    const uniqueCombos = [...new Set(combos)];
    // Set() automatically removes duplicates, so we end up with
    // just the unique team+era combos, each counted once --
    // this is what makes the spin fair regardless of how many
    // players we've entered for each team.

    const randomIndex = Math.floor(Math.random()* uniqueCombos.length);
    const picked = uniqueCombos[randomIndex];
    // Pick a random index into that list of unique combos.

    const[team,era] = picked.split("|");
    // picked looks like "India|2007" -- split it back into two
    // separate pieces so we can store them individually.

    setCurrentSpin({team, era});
    // This is the only line that actually changes state.
    // Calling setCurrentSpin tells React: "update this, then
    // redraw anything on screen that depends on currentSpin."
  
  }
  // Everything below is JSX: HTML-looking syntax mixed with JS.
  // {count} drops the current value into the page.
  // onClick={handleClick} -- note: no parentheses. We're handing
  // React the function itself, so it can call it LATER when
  // clicked, not running it immediately while the page loads.
  return(
    <div>
      <button onClick = {handleSpin}>Spin</button>

      {/* currentSpin && (...) means: only show this paragraph
          if currentSpin is NOT null. Before the first spin,
          currentSpin is null, so nothing renders here yet. */}
        {currentSpin &&(
          <p>
            You got: <strong>{currentSpin.team}, {currentSpin.era}</strong>
          </p>
        )}
    </div>
  );
}

export default App;

