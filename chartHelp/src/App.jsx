import "./App.css";
import Greeting from "./components/greeting";
import ParentComponent from "./components/components";
import Pcomponent from "./components/parentconponent";

function App() {
  return (
    <div>
      <Greeting name="John" age={6} hobby={"nothing"} />
      <ParentComponent />
      <Pcomponent />
    </div>
  );
}
export default App;
