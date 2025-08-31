import React, { useState } from "react";

function JobForm({ addJob, staffList }) {
  const [customer, setCustomer] = useState("");
  const [registration, setRegistration] = useState("");
  const [makeModel, setMakeModel] = useState("");
  const [description, setDescription] = useState("");
  const [bookedHours, setBookedHours] = useState("");
  const [staff, setStaff] = useState(staffList[0] || "");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!customer || !registration || !makeModel || !description || !bookedHours || !staff) {
      alert("Please fill in all fields.");
      return;
    }

    await addJob({
      customer,
      registration,
      makeModel,
      description,
      bookedHours: parseFloat(bookedHours),
      staff,
      workedHours: 0,
      notes: "",
      complete: false,
    });

    // Reset form
    setCustomer("");
    setRegistration("");
    setMakeModel("");
    setDescription("");
    setBookedHours("");
    setStaff(staffList[0] || "");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px", padding: "10px", border: "1px solid #ccc", borderRadius: "5px" }}>
      <h3>Add New Job</h3>

      <div>
        <label>Customer Name:</label><br />
        <input value={customer} onChange={(e) => setCustomer(e.target.value)} required />
      </div>

      <div>
        <label>Vehicle Registration:</label><br />
        <input value={registration} onChange={(e) => setRegistration(e.target.value)} required />
      </div>

      <div>
        <label>Vehicle Make & Model:</label><br />
        <input value={makeModel} onChange={(e) => setMakeModel(e.target.value)} required />
      </div>

      <div>
        <label>Job Description:</label><br />
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows="3" required />
      </div>

      <div>
        <label>Booked Hours:</label><br />
        <input
          type="number"
          step="0.1"
          value={bookedHours}
          onChange={(e) => setBookedHours(e.target.value)}
          required
        />
      </div>

      <div>
        <label>Assign Staff:</label><br />
        <select value={staff} onChange={(e) => setStaff(e.target.value)}>
          {staffList.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <button type="submit" style={{ marginTop: "10px", padding: "5px 10px" }}>Add Job</button>
    </form>
  );
}

export default JobForm;

