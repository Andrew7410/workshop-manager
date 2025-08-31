import React from "react";

function Efficiency({ jobs }) {
  const staffNames = [...new Set(jobs.map(job => job.staff))];

  const calculateEfficiency = (staff) => {
    const staffJobs = jobs.filter(job => job.staff === staff);
    let bookedTotal = 0;
    let workedTotal = 0;

    staffJobs.forEach((job) => {
      bookedTotal += job.bookedHours || 0;
      workedTotal += job.workedHours || 0;
    });

    if (workedTotal === 0) return 0; // avoid division by zero
    return ((bookedTotal / workedTotal) * 100).toFixed(1);
  };

  const getColor = (eff) => {
    if (eff < 80) return "red";
    if (eff <= 120) return "green";
    return "orange";
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Staff Efficiency</h3>
      {staffNames.length === 0 ? (
        <p>No data yet.</p>
      ) : (
        <ul>
          {staffNames.map((staff) => {
            const eff = calculateEfficiency(staff);
            return (
              <li key={staff} style={{ color: getColor(eff), fontWeight: "bold" }}>
                {staff}: {eff}% efficient
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default Efficiency;

