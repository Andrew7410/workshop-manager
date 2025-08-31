import React from "react";

function PreviousJobs({ jobs }) {
  const getStatusColor = (status) => {
    switch (status) {
      case "In Progress":
        return "orange";
      case "Waiting on Parts":
        return "yellow";
      case "Completed":
        return "green";
      default:
        return "white";
    }
  };

  const getEfficiencyColor = (eff) => {
    if (eff < 70) return "red";
    if (eff <= 100) return "green";
    return "lightblue";
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Previous Jobs</h2>
      <table>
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
              ? ((job.workedHours / job.bookedHours) * 100).toFixed(1)
              : 0;

            return (
              <tr key={job.id}>
                <td>{job.customer}</td>
                <td>{job.vehicle}</td>
                <td>{job.description}</td>
                <td>{job.bookedHours}</td>
                <td>{job.workedHours || 0}</td>
                <td>{job.staff}</td>
                <td style={{ color: getStatusColor(job.status) }}>{job.status}</td>
                <td style={{ color: getEfficiencyColor(efficiency) }}>{efficiency}%</td>
                <td>{job.notes}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div style={{ marginTop: "15px" }}>
        <strong>Efficiency Legend:</strong>{" "}
        <span style={{ color: "red" }}>Below 70%</span> |{" "}
        <span style={{ color: "green" }}>70–100%</span> |{" "}
        <span style={{ color: "lightblue" }}>Above 100%</span>
      </div>
    </div>
  );
}

export default PreviousJobs;
