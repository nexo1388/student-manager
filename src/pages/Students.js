// src/pages/Students.js

import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import api from "../api/axios";

function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get("search") || "";

  useEffect(() => {
    async function getStudents() {
      try {
        const { data } = await api.get("/users");
        setStudents(data.data);
      } finally {
        setLoading(false);
      }
    }

    getStudents();
  }, []);

  const filteredStudents = students.filter((student) =>
  ` ${student.first_name} ${student.last_name}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  if (loading) return <h2>Loading...</h2>;

  return (
    <div>
      <h2>Students</h2>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search Student..."
          value={search}
          onChange={(e) =>
            setSearchParams({
              search: e.target.value,
            })
          }
        />
      </div>

      {filteredStudents.map((student) => (
        <div
          className="student-card"
          key={student.id}
        >
          <div className="student-info">
            <Link
              className="student-name"
              to={`/students/${student.id}`}
            >
              {student.first_name} {student.last_name}
            </Link>

            <span className="student-email">
              {student.email}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Students;