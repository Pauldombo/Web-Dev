import { useState } from "react";

function Greeting({ name, age = "unknown", hobby = "something fun" }) {
  const [bgColor, setBgColor] = useState("white");
  const [inputColor, setInputColor] = useState("");

  const isValidColor = (color) => {
    const s = new Option().style;
    s.color = color;
    return s.color !== ""; // Fix invalid color check
  };

  const changeInputColor = () => {
    if (inputColor.trim() && isValidColor(inputColor.trim())) {
      setBgColor(inputColor.trim());
    } else {
      alert("Invalid color! please enter a valid color");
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
    setBgColor("white");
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
      <button onClick={changeInputColor}>set Background</button>
      <button onClick={changeColor}>random Background</button>
      <button onClick={resetColor}>reset background</button>
    </div>
  );
}

export default Greeting;
