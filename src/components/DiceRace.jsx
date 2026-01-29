import { useState } from "react";
import Player from "./Player";
import "../App.css";
function DiceRace() {
  const [playerCount, setPlayerCount] = useState(2);
  const [players, setPlayers] = useState([]);
  const [currentTurn, setCurrentTurn] = useState(0);
  const [dice, setDice] = useState(null);
  const [history, setHistory] = useState([]);
  const [winner, setWinner] = useState(null);

  const startGame = () => {
    const initPlayers = [];
    for (let i = 0; i < playerCount; i++) {
      initPlayers.push({
        id: i,
        name: `Người chơi ${i + 1}`,
        position: 0,
      });
    }
    setPlayers(initPlayers);
    setCurrentTurn(0);
    setDice(null);
    setHistory([]);
    setWinner(null);
  };

  const rollDice = () => {
    if (winner) return;

    const diceValue = Math.floor(Math.random() * 6) + 1;
    setDice(diceValue);

    const newPlayers = [...players];
    newPlayers[currentTurn].position += diceValue;

    setHistory((prev) => [
      ...prev,
      `${newPlayers[currentTurn].name} tung được ${diceValue}`,
    ]);

    if (newPlayers[currentTurn].position >= 30) {
      setWinner(newPlayers[currentTurn].name);
      setPlayers(newPlayers);
      return;
    }

    setPlayers(newPlayers);

    if (diceValue !== 6) {
      setCurrentTurn((currentTurn + 1) % players.length);
    }
  };

  const resetGame = () => {
    setPlayers([]);
    setWinner(null);
    setHistory([]);
    setDice(null);
  };

  return (
    <div>
      <h2>Cuộc đua xúc xắc</h2>

      {players.length === 0 && (
        <div>
          <label>Số người chơi (2 - 6): </label>
          <input
            type="number"
            min={2}
            max={6}
            value={playerCount}
            onChange={(e) => setPlayerCount(Number(e.target.value))}
          />
          <br />
          <br />
          <button className="btn" onClick={startGame}>
            Bắt đầu chơi
          </button>
        </div>
      )}

      {players.length > 0 && (
        <>
          <h3>Lượt: {players[currentTurn].name}</h3>
          <button className="btn" onClick={rollDice}>
            Tung xúc xắc
          </button>
          {dice && <p>Kết quả xúc xắc: {dice}</p>}

          <h3>Người chơi</h3>
          {players.map((player, index) => (
            <Player
              key={player.id}
              player={player}
              isCurrent={index === currentTurn}
            />
          ))}

          <h3>Lịch sử tung xúc xắc</h3>
          <ul>
            {history.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          {winner && <h2 style={{ color: "green" }}>{winner} chiến thắng!</h2>}

          <button className="btn" onClick={resetGame}>
            {" "}
            Chơi lại
          </button>
        </>
      )}
    </div>
  );
}

export default DiceRace;
