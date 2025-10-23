import React, { useState } from "react";
import "./App.css";

// Display Component Function
function Display({ value }) {
  return (
    <input
      className="display"
      type="text"
      value={value}
      disabled
    />
  );
}

// Button Component Function
function Button({ label, className = "", onClick }) {
  return (
    <button className={className} onClick={onClick}>
      {label}
    </button>
  );
}

export default function App() {
  const [display, setDisplay] = useState ("");

  const click = (value) => {
    setDisplay(value);
  }
 
  return (
    <div className="container">
      <div className="calculator">
        <h1 className="header">COELI THERESE BRILLANTE - IT3B</h1>
        <h3 className="header">10 Things That Require Zero Talent</h3>
        <Display value={display}/>
        <div className="buttons">
          <Button label="7" onClick={() => click("Being Coachable")}/>
          <Button label="8" onClick={() => click("Doing A Little Extra")}/>
          <Button label="9" onClick={() => click("Being Prepared")}/>

          <Button label="4" onClick={() => click("Having A Positive Attitude")}/>
          <Button label="5" onClick={() => click("Being Passionate")}/>
          <Button label="6" onClick={() => click("Using Good Body Language")}/>

          <Button label="1" onClick={() => click("Being On Time")}/>
          <Button label="2" onClick={() => click("Making An Effort")}/>
          <Button label="3" onClick={() => click("Being High Energy")}/>

          <Button label="NAME" onClick={() => click("COELI THERESE BRILLANTE")}/>
          <Button label="0" onClick={() => click("Having A Strong Work Ethic")}/>
          <Button label="SUBJ" onClick={() => click("C-PCIT9")}/>
        </div>
      </div>
    </div>
  );
}