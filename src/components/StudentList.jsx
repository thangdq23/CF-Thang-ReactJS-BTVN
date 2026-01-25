import StudentRow from "./StudentRow";

function StudentList({ students }) {
  return (
    <div>
      <h2>Danh sách sinh viên</h2>
      <table
        width="100%"
        border="1"
        cellPadding="8"
        style={{ borderCollapse: "collapse" }}
      >
        <thead style={{ background: "#43afca" }}>
          <tr>
            <th>Mã SV</th>
            <th>Họ và tên</th>
            <th>Giới tính</th>
            <th>Tuổi</th>
            <th>Chuyên ngành</th>
            <th>Điểm TB</th>
            <th>Danh hiệu</th>
          </tr>
        </thead>
        <tbody>
          {students.map((sv) => (
            <StudentRow key={sv.id} student={sv} />
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: 16 }}>
        <b>Chú thích màu sắc:</b>
        <ul>
          <li style={{ color: "red" }}>Yếu</li>
          <li style={{ color: "orange" }}>Trung bình</li>
          <li style={{ color: "dodgerblue" }}>Khá</li>
          <li style={{ color: "green" }}>Giỏi</li>
          <li style={{ color: "purple" }}>Xuất sắc</li>
        </ul>
      </div>
    </div>
  );
}

export default StudentList;
