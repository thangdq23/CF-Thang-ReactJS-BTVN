import { getRank } from "../utils/getRank";


function StudentRow({ student }) {
  const rank = getRank(student.score);

  return (
    <tr>
      <td>{student.id}</td>
      <td>{student.fullName}</td>
      <td>{student.gender === "male" ? "Nam" : "Nữ"}</td>
      <td>{student.age}</td>
      <td>{student.major}</td>
      <td>{student.score}</td>
      <td style={{ color: rank.color, fontWeight: "bold" }}>{rank.label}</td>
    </tr>
  );
}

export default StudentRow;
