import { useState } from "react";

export default function GuessingGame() {
  const [difficulty, setDifficulty] = useState("medium");
  const [maxNumber, setMaxNumber] = useState(100);
  const [secretNumber, setSecretNumber] = useState(
    Math.floor(Math.random() * 100) + 1,
  );
  const [guess, setGuess] = useState("");
  const [history, setHistory] = useState([]);
  const [status, setStatus] = useState("playing");
  const [remaining, setRemaining] = useState(10);
  const [hint, setHint] = useState("");

  const changeDifficulty = (level) => {
    let max = 100;
    if (level === "easy") max = 50;
    if (level === "medium") max = 100;
    if (level === "hard") max = 200;

    setDifficulty(level);
    setMaxNumber(max);
    resetGame(max);
  };

  const handleGuess = () => {
    if (status !== "playing") return;

    const value = Number(guess);
    if (!value || value < 1 || value > maxNumber) return;

    setHistory((prev) => [...prev, value]);
    setRemaining((prev) => prev - 1);

    if (value === secretNumber) {
      setStatus("win");
      setHint("Bạn đã đoán đúng!");
      return;
    }

    if (value > secretNumber) {
      setHint("Số bạn đoán LỚN hơn số bí mật");
    } else {
      setHint("Số bạn đoán NHỎ hơn số bí mật");
    }

    if (remaining - 1 === 0) {
      setStatus("lose");
      setHint(`Bạn đã thua! Số đúng là ${secretNumber}`);
    }

    setGuess("");
  };

  const resetGame = (max = maxNumber) => {
    setSecretNumber(Math.floor(Math.random() * max) + 1);
    setGuess("");
    setHistory([]);
    setStatus("playing");
    setRemaining(10);
    setHint("");
  };

  const getColor = (value) => {
    const diff = Math.abs(secretNumber - value);
    const percent = diff / maxNumber;

    if (percent <= 0.3) return "green";
    return "red";
  };

  return (
    <div style={{ maxWidth: 500, margin: "40px auto", textAlign: "center" }}>
      <h2>Trò chơi đoán số</h2>

      <div style={{ marginBottom: 10 }}>
        <button onClick={() => changeDifficulty("easy")}>Dễ</button>
        <button
          style={{ marginLeft: 10, marginRight: 10 }}
          onClick={() => changeDifficulty("medium")}
        >
          Trung bình
        </button>
        <button onClick={() => changeDifficulty("hard")}>Khó</button>
      </div>

      <p>Đoán số từ 1 đến {maxNumber}</p>
      <p>Lượt còn lại: {remaining}</p>

      <input
        type="number"
        value={guess}
        onChange={(e) => setGuess(e.target.value)}
        disabled={status !== "playing"}
      />
      <button onClick={handleGuess} disabled={status !== "playing"}>
        Đoán
      </button>

      <p>{hint}</p>

      <h4>Lịch sử đoán</h4>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {history.map((item, index) => (
          <li key={index} style={{ color: getColor(item) }}>
            {item}
          </li>
        ))}
      </ul>

      {(status === "win" || status === "lose") && (
        <button onClick={() => resetGame()}>Chơi lại</button>
      )}
    </div>
  );
}
