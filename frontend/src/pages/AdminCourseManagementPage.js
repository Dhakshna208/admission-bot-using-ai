import React, { useEffect, useState } from "react";
import { courseApi } from "../services/api";

const initialForm = { name: "", duration: "", eligibility: "", fees: "", seats: "", description: "" };

const AdminCourseManagementPage = () => {
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState(initialForm);

  const load = async () => {
    const { data } = await courseApi.list();
    setCourses(data);
  };

  useEffect(() => {
    load();
  }, []);

  const createCourse = async (e) => {
    e.preventDefault();
    await courseApi.create({ ...form, fees: Number(form.fees), seats: Number(form.seats) });
    setForm(initialForm);
    load();
  };

  const remove = async (id) => {
    await courseApi.remove(id);
    load();
  };

  return (
    <div className="page">
      <h2>Course Management</h2>
      <form className="card form" onSubmit={createCourse}>
        {Object.keys(initialForm).map((key) => (
          <input
            key={key}
            placeholder={key}
            value={form[key]}
            onChange={(e) => setForm({ ...form, [key]: e.target.value })}
            required
          />
        ))}
        <button type="submit">Add Course</button>
      </form>
      <div className="card">
        {courses.map((course) => (
          <p key={course._id}>
            {course.name} - ₹{course.fees} <button onClick={() => remove(course._id)}>Delete</button>
          </p>
        ))}
      </div>
    </div>
  );
};

export default AdminCourseManagementPage;
