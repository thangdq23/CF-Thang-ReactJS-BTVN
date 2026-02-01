import { useEffect, useState } from "react";
import { moods } from "./data";

function App() {
  const [currentMood, setCurrentMood] = useState(moods[0]);

  const [lazyMessage, setLazyMessage] = useState(false);

  const changeMood = () => {
    const randomIndex = Math.floor(Math.random() * moods.length);
    setCurrentMood(moods[randomIndex]);
    setLazyMessage(false);
  };

  useEffect(() => {
    document.body.style.backgroundColor = currentMood.color;

    const timer = setTimeout(() => {
      setLazyMessage(true);
    }, 10000);

    return () => clearTimeout(timer);
  }, [currentMood]);

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h2>
        Bạn đang cảm thấy: {currentMood.name} {currentMood.icon}
      </h2>

      <button
        onClick={changeMood}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        Đổi cảm xúc
      </button>

      {lazyMessage && (
        <p style={{ marginTop: "20px", color: "red" }}>
          Có vẻ bạn đang lười bấm nút!
        </p>
      )}
    </div>
  );
}

export default App;
