import "./App.css";
import Demo from "./components/Demo";
import Timer from "./components/Timer";
import TrafficLight from "./components/TrafficLight";
function App() {
  return (
    <div>
      <TrafficLight />
      <Demo />
      <Timer />
    </div>
  );
}

export default App;
