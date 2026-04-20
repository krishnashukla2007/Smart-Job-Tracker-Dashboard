import { createContext, useState, useEffect } from "react";

export const ApplicationContext = createContext();

export function ApplicationProvider({ children }) {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        const statuses = ["Applied", "Interview", "Rejected"];

        const formatted = data.products.map((item) => ({
          id: item.id,
          company: item.brand || "Unknown",
          role: item.title || "Unknown",
          status: statuses[Math.floor(Math.random() * statuses.length)],
        }));

        setJobs((prev) => [...prev, ...formatted]);
      })
      .catch((err) => console.error(err));
  }, []);

  function addJob(newJob) {
    setJobs((prev) => [...prev, newJob]);
  }

  function deleteJob(id) {
    setJobs((prev) => prev.filter((job) => job.id !== id));
  }

  return (
    <ApplicationContext.Provider value={{ jobs, addJob, deleteJob }}>
      {children}
    </ApplicationContext.Provider>
  );
}