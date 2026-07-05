// src/pages/AddStudent.js

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

function AddStudent() {
  const navigate = useNavigate();

  const [student, setStudent] = useState({
    first_name: "",
    last_name: "",
    email: "",
  });

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await api.post("/users", student);

    navigate("/students");
  };

  return (
    <div className="card">
      <form onSubmit={handleSubmit}>
        <h2>Add Student</h2>

        <input
          type="text"
          placeholder="First Name"
          name="first_name"
          value={student.first_name}
          onChange={handleChange}
        />

        <input
          type="text"
          placeholder="Last Name"
          name="last_name"
          value={student.last_name}
          onChange={handleChange}
        />

        <input
          type="email"
          placeholder="Email"
          name="email"
          value={student.email}
          onChange={handleChange}
        />

        <button type="submit">
          Save Student
        </button>
      </form>
    </div>
  );
}

export default AddStudent;