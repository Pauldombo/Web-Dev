import React from "react";
import { useState } from "react";
import ChildComponent from "./childComponents";

function ParentComponent() {
  const [color, setcolor] = useState("Green");
  const [textColor, setTextcolor] = useState("black");

  const randomBackgroundcolor = () => {
    const colors = [
      "Red",
      "Orange",
      "Yellow",
      "Green",
      "Blue",
      "Purple",
      "Pink",
      "Brown",
      "Black",
      "White",
      "Grey",
      "Teal",
      "Turquoise",
      "Lavender",
      "Magenta",
      "Maroon",
      "Navy",
      "Coral",
      "Salmon",
      "Olive",
      "Gold",
      "Silver",
      "Beige",
      "Crimson",
      "Indigo",
      "Cyan",
      "Peach",
      "Mint",
      "Charcoal",
      "Amber",
    ];
    const randomColors = colors[Math.floor(Math.random() * colors.length)];
    setcolor(randomColors);
  };

  const randomTextColor = () => {
    const Tcolor = [
      "Red",
      "Orange",
      "Yellow",
      "Green",
      "Blue",
      "Purple",
      "Pink",
      "Brown",
      "Black",
      "White",
      "Grey",
      "Teal",
      "Turquoise",
      "Lavender",
      "Magenta",
      "Maroon",
      "Navy",
      "Coral",
      "Salmon",
      "Olive",
      "Gold",
      "Silver",
      "Beige",
      "Crimson",
      "Indigo",
      "Cyan",
      "Peach",
      "Mint",
      "Charcoal",
      "Amber",
    ];
    const ranTcolor = Tcolor[Math.floor(Math.random() * Tcolor.length)];
    setTextcolor(ranTcolor);
  };

  const reset = () => {
    setcolor("white");
  };

  return (
    <div>
      <h2>This is a parent component</h2>
      <button onClick={randomBackgroundcolor}>Set background color</button>
      <button onClick={randomTextColor}>Set text color</button>
      <button onClick={reset}>Reset background color</button>
      <ChildComponent color={color} textColor={textColor} />
    </div>
  );
}

export default ParentComponent;
