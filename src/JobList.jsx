import React from "react";
import { updateJob } from "./firebase";

function JobList({ jobs, user, completeJob }) {
  const getStatusColor = (status) => {
    switch (status) {
      case "In Progress": return "orange";
      case "Waiting on Parts": return "yellow";
      case "Completed": return "green";
      default: return "white";
    }
  };

  const getEfficiencyColor = (eff) => {
    if (eff < 70) return "red";
    if (eff <= 100) return "green";
    return "lightblue";
  };

  const handleWorkedHoursChange = async (id, value) => {
    const workedHours = parseFloat(value) || 0;
    await updateJob(id, { workedHours });
  };

  const handleStatusChange = async (id, status) => {
    await updateJob(id, { status });
    if (status === "Completed") completeJob(id);
  };

  const handleNotesChange = async (id, notes) => {
    await updateJob(id, { notes });
  };

  return (
    <div style={{ padding: "10px" }}>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Customer</th>
            <th>Vehicle</th>
            <th>Description</th>
            <th>Booked Hours</th>
            <th>Worked Hours</th>
            <th>Staff</th>
            <th>Status</th>
            <th>Efficiency</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((job) => {
            const efficiency = job.workedHours
              ? ((job.bookedHours / job.workedHours) * 100).toFixed(1)
              : 0;

            return (
              <tr key={job.id}>
                <td>{job.customer}</td>
                <td>{job.vehicle}</td>
                <td>{job.description}</td>
                <td>{job.bookedHours}</td>

                <td>
                  {(user.name === job.staff || user.role === "admin") && job.status !== "Completed" ? (
                    <input
                      type="number"
                      step="0.1"
                      value={job.workedHours || ""}
                      onChange={(e) => handleWorkedHoursChange(job.id, e.target.value)}
                    />
                  ) : (
                    job.workedHours || 0
                  )}
                </td>

                <td>{job.staff}</td>

                <td>
                  {(user.name === job.staff || user.role === "admin") && job.status !== "Completed" ? (
                    <select
                      value={job.status}
                      style={{ color: getStatusColor(job.status) }}
                      onChange={(e) => handleStatusChange(job.id, e.target.value)}
                    >
                      <option value="In Progress">In Progress</option>
                      <option value="Waiting on Parts">Waiting on Parts</option>
                      <option value="Completed">Completed</option>
                    </select>
                  ) : (
                    <span style={{ color: getStatusColor(job.status) }}>{job.status}</span>
                  )}
                </td>

                <td style={{ color: getEfficiencyColor(efficiency) }}>{efficiency}%</td>

                <td>
                  {(user.name === job.staff || user.role === "admin") && job.status !== "Completed" ? (
                    <input
                      type="text"
                      value={job.notes || ""}
                      onChange={(e) => handleNotesChange(job.id, e.target.value)}
                      placeholder="Add notes..."
                    />
                  ) : (
                    job.notes
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div style={{ marginTop: "10px" }}>
        <strong>Efficiency Legend:</strong>{" "}
        <span style={{ color: "red" }}>Below 70%</span> |{" "}
        <span style={{ color: "green" }}>70–100%</span> |{" "}
        <span style={{ color: "lightblue" }}>Above 100%</span>
      </div>
    </div>
  );
}

export default JobList;
