import { useState, useContext } from "react";
import { ApplicationContext } from "../context/ApplicationContext";
import "./AddApplication.css";

function AddApplication() {
  const { addJob } = useContext(ApplicationContext);

  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!company || !role) {
      setError("Please fill all fields");
      return;
    }

    const newJob = {
      id: Date.now(),
      company,
      role,
      status,
    };

    addJob(newJob);

    // reset form
    setCompany("");
    setRole("");
    setStatus("Applied");
    setError("");
  }

  return (
    <div className="container">
      <h1>Add Application</h1>

      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />

        <input
          type="text"
          placeholder="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option>Applied</option>
          <option>Interview</option>
          <option>Rejected</option>
        </select>

        <button type="submit">Add</button>
      </form>
    </div>
  );
}

export default AddApplication;