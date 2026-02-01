import React, { useState } from "react";
import LightDisplay from "./LightDisplay";
// Component cha: TrafficLight
// Sử dụng useState để lưu:
// light: trạng thái hiện tại ("red" | "yellow" | "green")
// Có một nút Next để chuyển sang trạng thái tiếp theo theo thứ tự:
// red → green → yellow → red

const TrafficLight = () => {
  const [light, setLight] = useState("red");

  const nextLight = () => {
    if (light === "red") {
      setLight("green");
    } else if (light === "green") {
      setLight("yellow");
    } else {
      setLight("red");
    }
  };
  return (
    <div>
      <LightDisplay light={light} />
      <button onClick={nextLight}>Next</button>
    </div>
  );
};

export default TrafficLight;
