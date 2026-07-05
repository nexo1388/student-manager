// src/pages/StudentDetail.js

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";

function StudentDetail() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [student, setStudent] = useState({
    first_name: "",
    last_name: "",
    email: "",
  });

  useEffect(() => {
    async function getStudent() {
      const { data } = await api.get(`/users/${id}`);
      setStudent(data.data);
    }

    getStudent();
  }, [id]);

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  const updateStudent = async () => {
    await api.put(`/users/${id}`, student);
    navigate("/students");
  };

  const deleteStudent = async () => {
    await api.delete(`/users/${id}`);
    navigate("/students");
  };

  return (
    <div className="card">
      <h2>Edit Student</h2>

      <form>
        <input
          type="text"
          name="first_name"
          value={student.first_name}
          onChange={handleChange}
        />

        <input
          type="text"
          name="last_name"
          value={student.last_name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          value={student.email}
          onChange={handleChange}
        />

        <button type="button" onClick={updateStudent}>
          Update
        </button>

        <button
          type="button"
          onClick={deleteStudent}
          style={{ marginTop: "10px", background: "#e53935" }}
        >
          Delete
        </button>
      </form>
    </div>
  );
}

export default StudentDetail;