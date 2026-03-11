import "./App.css";
import React, { useState, useEffect } from "react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import studentsData from "./data/students";

function App() {

  const [students, setStudents] = useState([]);
  const [editStudent, setEditStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setStudents(studentsData);
      setLoading(false);
    }, 1500);
  }, []);

  const addStudent = (student) => {
    const newStudent = {
      ...student,
      id: Date.now()
    };

    setStudents([...students, newStudent]);
  };

  const updateStudent = (student) => {

    const updated = students.map((s) =>
      s.id === student.id ? student : s
    );

    setStudents(updated);
    setEditStudent(null);
  };

  const deleteStudent = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  return (
    <div style={{ padding: "30px" }} className="container">

      <h2>Students Management</h2>

      <StudentForm
        addStudent={addStudent}
        editStudent={editStudent}
        updateStudent={updateStudent}
      />

      {loading ? (
        <h3>Loading Students...</h3>
      ) : (
        <StudentTable
          students={students}
          setEditStudent={setEditStudent}
          deleteStudent={deleteStudent}
        />
      )}

    </div>
  );
}

export default App;