import "./App.css";
import { students } from "./data/students.js";
import OutStandingStudent from "./components/OutStandingStudent";
import StudentList from "./components/StudentList";

function App() {
  const outstandingStudent = students.reduce((max, sv) =>
    sv.score > max.score ? sv : max,
  );

  return (
    <div style={{ padding: 24, fontFamily: "Arial" }}>
      <h1 className="gradient-text">Thống kê sinh viên</h1>
      <OutStandingStudent student={outstandingStudent} />
      <StudentList students={students} />
    </div>
  );
}

export default App;
