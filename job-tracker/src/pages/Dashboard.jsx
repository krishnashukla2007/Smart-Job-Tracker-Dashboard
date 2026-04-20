import { useContext } from "react";
import { ApplicationContext } from "../context/ApplicationContext";
import "./Dashboard.css";

function Dashboard() {
  const { jobs } = useContext(ApplicationContext);

  const total = jobs.length;
  const interviews = jobs.filter((j) => j.status === "Interview").length;
  const rejected = jobs.filter((j) => j.status === "Rejected").length;

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Total Applications: {total}</p>
      <p>Interviews: {interviews}</p>
      <p>Rejected: {rejected}</p>
    </div>
  );
}

export default Dashboard;