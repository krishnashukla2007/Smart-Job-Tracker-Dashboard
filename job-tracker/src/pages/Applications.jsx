import { useContext, useState } from "react";
import { ApplicationContext } from "../context/ApplicationContext";
import "./Applications.css";

function Applications() {
  const { jobs, deleteJob } = useContext(ApplicationContext);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredJobs = jobs
    .filter((job) =>
      (job.company || "").toLowerCase().includes(search.toLowerCase())
    )
    .filter((job) =>
      filter === "All" ? true : (job.status || "Applied") === filter
    );

  return (
    <div className="container">
      <h1>Applications</h1>

      <input
        type="text"
        placeholder="Search company..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option>All</option>
        <option>Applied</option>
        <option>Interview</option>
        <option>Rejected</option>
      </select>

      {filteredJobs.length === 0 ? (
        <p>No applications found</p>
      ) : (
        filteredJobs.map((job) => (
          <div key={job.id} className="card">
            <h3>{job.company || "No Company"}</h3>
            <p>{job.role || "No Role"}</p>

            <p className={`status ${job.status.toLowerCase()}`}>
              {job.status}
            </p>

            <button onClick={() => deleteJob(job.id)}>Delete</button>
          </div>
        ))
      )}
    </div>
  );
}

export default Applications;