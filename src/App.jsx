import { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const [inputSeconds, setInputSeconds] = useState("");
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const intervalRef = useRef(null);

  const formatTime = (seconds) => {
    const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
    const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    return `${h}:${m}:${s}`;
  };

  const handleStart = () => {
    if (inputSeconds <= 0 || isRunning) return;

    setTimeLeft(Number(inputSeconds));
    setIsRunning(true);
    setIsPaused(false);
  };

  const handlePause = () => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
    setIsPaused(true);
  };

  const handleResume = () => {
    setIsRunning(true);
    setIsPaused(false);
  };

  useEffect(() => {
    if (!isRunning) return;

    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          setIsRunning(false);
          setIsPaused(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  const isInputValid = Number(inputSeconds) > 0;

  return (
    <div style={{ padding: 40, textAlign: "center" }}>
      <h2>Đồng hồ đếm ngược</h2>

      <input
        className="btn"
        type="number"
        placeholder="Nhập số giây"
        value={inputSeconds}
        onChange={(e) => setInputSeconds(e.target.value)}
        disabled={isRunning}
      />

      <h1 style={{ margin: "20px 0" }}>{formatTime(timeLeft)}</h1>

      {!isRunning && (
        <button
          className="btn"
          onClick={isPaused ? handleResume : handleStart}
          disabled={!isInputValid}
        >
          {isPaused ? "Tiếp tục" : "Bắt đầu"}
        </button>
      )}

      {isRunning && (
        <button onClick={handlePause} style={{ marginLeft: 10 }}>
          Tạm dừng
        </button>
      )}
    </div>
  );
}

export default App;
