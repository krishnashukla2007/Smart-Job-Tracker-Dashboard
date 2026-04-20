import { useContext } from "react";
import { ApplicationContext } from "../context/ApplicationContext";

function Analytics() {
  const { jobs } = useContext(ApplicationContext);

  const total = jobs.length;
  const applied = jobs.filter(j => j.status === "Applied").length;
  const interview = jobs.filter(j => j.status === "Interview").length;
  const rejected = jobs.filter(j => j.status === "Rejected").length;

  return (
    <div>
      <h1>Analytics</h1>

      <p>Total Applications: {total}</p>
      <p>Applied: {applied}</p>
      <p>Interview: {interview}</p>
      <p>Rejected: {rejected}</p>

      <div style={{ marginTop: "20px" }}>
        <p>Applied</p>
        <div style={{ height: "10px", background: "blue", width: `${applied * 20}px` }}></div>

        <p>Interview</p>
        <div style={{ height: "10px", background: "green", width: `${interview * 20}px` }}></div>

        <p>Rejected</p>
        <div style={{ height: "10px", background: "red", width: `${rejected * 20}px` }}></div>
      </div>
    </div>
  );
}

export default Analytics;