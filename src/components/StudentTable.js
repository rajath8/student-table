import React from "react";
import Swal from "sweetalert2";
import ExcelDownload from "./ExcelDownload";

function StudentTable({ students, setEditStudent, deleteStudent }) {

  const confirmDelete = (id) => {

    Swal.fire({
      title: "Are you sure?",
      text: "Student will be deleted",
      icon: "warning",
      showCancelButton: true
    }).then((result) => {

      if (result.isConfirmed) {
        deleteStudent(id);
      }

    });

  };

  return (
    <div>

      <ExcelDownload students={students} />

      <table border="1" cellPadding="10">

        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {students.map((s) => (

            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.age}</td>

              <td>

                <button
                  onClick={() => setEditStudent(s)}
                >
                  Edit
                </button>

                <button
                  onClick={() => confirmDelete(s.id)}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default StudentTable;