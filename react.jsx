import { useState } from "react";
import "./style.css";
function Greeting({ name, age = "unknown", hobby = "something fun" }) {
  const [bgColor, setBgColor] = useState("blue");
  const [inputColor, setInputColor] = useState("");
  const changeInputColor = () => {
    if (inputColor.trim()) {
      setBgColor(inputColor);
    } else {
      changeColor();
    }
  };
  const changeColor = () => {
    const colors = [
      "red",
      "green",
      "blue",
      "yellow",
      "purple",
      "orange",
      "pink",
      "brown",
      "gray",
      "black",
      "white",
    ];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    setBgColor(randomColor);
  };

  const resetColor = () => {
    setBgColor("blue");
    setInputColor("");
  };

  return (
    <div>
      {" "}
      <p className="greeting-style" style={{ backgroundColor: bgColor }}>
        Hello, {name}! I am {age < 1 ? "a baby" : age} years old, and I love
        playing {hobby === "nothing" ? "exploring new things" : hobby}.
      </p>
      <input
        type="text"
        placeholder="Enter your background color"
        value={inputColor}
        onChange={(e) => setInputColor(e.target.value)}
      />
      <button onClick={changeInputColor} disabled={!inputColor.trim()}>
        set Background
      </button>
      <button onClick={changeColor}>random Background</button>
      <button onClick={resetColor}>reset background</button>
    </div>
  );
}

function App() {
  return (
    <div>
      <Greeting name="John" hobby={"nothing"} />
    </div>
  );
}
