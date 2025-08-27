import { useState } from "react";
import ChildComponentsText from "./childtextcomponent";
function Pcomponent() {
  const [text, setText] = useState("Hello from parent");
  return (
    <div>
      <h2>From Pcomonent</h2>
      <p>{text}</p>
      <ChildComponentsText updateText={setText} />
    </div>
  );
}
export default Pcomponent;
