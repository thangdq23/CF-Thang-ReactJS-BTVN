import "../App.css";
function Player({ player, isCurrent }) {
  return (
    <div
      style={{
        width: 500,
        borderRadius: 10,
        padding: 10,
        marginBottom: 8,
        border: "1px solid #ccc",
        backgroundColor: isCurrent ? "#45cee0" : "#fff",
      }}
    >
      <strong>{player.name}</strong>
      <p>Vị trí: Ô {player.position}</p>
    </div>
  );
}

export default Player;
