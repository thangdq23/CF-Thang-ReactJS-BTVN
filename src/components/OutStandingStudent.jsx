import { getRank } from "../utils/getRank";

function OutStandingStudent({ student }) {
  const rank = getRank(student.score);

  return (
    <div
      style={{
        padding: 16,
        border: "2px solid #ddd",
        borderRadius: 8,
        marginBottom: 24,
      }}
    >
      <h3>Sinh viên tổng điểm cao nhất:</h3>
      <p>
        <b>Họ tên:</b> {student.fullName}
      </p>
      <p>
        <b>Chuyên ngành:</b> {student.major}
      </p>
      <p>
        <b>Điểm trung bình:</b> {student.score}
      </p>
      <p>
        <b>Danh hiệu:</b>{" "}
        <span style={{ color: rank.color, fontWeight: "bold" }}>
          {rank.label}
        </span>
      </p>
    </div>
  );
}

export default OutStandingStudent;
