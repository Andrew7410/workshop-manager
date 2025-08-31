import React, { useState, useEffect } from "react";
import JobList from "./JobList";
import SplashScreen from "./SplashScreen";
import { fetchJobs, addJob } from "./firebase";

const users = [
  { name: "Chris", role: "admin", password: "admin123" },
  { name: "Andrew", role: "staff", password: "andrew123" },
  { name: "Shea", role: "staff", password: "shea123" },
];

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [user, setUser] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [completedJobs, setCompletedJobs] = useState([]);
  const [loginName, setLoginName] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  useEffect(() => {
    if (user) {
      fetchJobs((allJobs) => {
        setJobs(allJobs.filter(job => job.status !== "Completed"));
        setCompletedJobs(allJobs.filter(job => job.status === "Completed"));
      });
    }
  }, [user]);

  const handleLogin = () => {
    const found = users.find(u => u.name === loginName && u.password === loginPassword);
    if (found) setUser(found);
    else alert("Invalid credentials");
  };

  const handleLogout = () => setUser(null);

  const handleAddJob = async (job) => {
    const docId = await addJob(job);
    setJobs(prev => [...prev, { ...job, id: docId }]);
  };

  const handleCompleteJob = (jobId) => {
    const job = jobs.find(j => j.id === jobId);
    setJobs(prev => prev.filter(j => j.id !== jobId));
    setCompletedJobs(prev => [...prev, { ...job, status: "Completed" }]);
  };

  if (showSplash) return <SplashScreen onFinish={() => setShowSplash(false)} />;

  if (!user) return (
    <div style={{ padding: 20 }}>
      <h2>Login</h2>
      <input placeholder="Name" value={loginName} onChange={e => setLoginName(e.target.value)} />
      <input placeholder="Password" type="password" value={loginPassword} onChange={e => setLoginPassword(e.target.value)} />
      <button onClick={handleLogin}>Login</button>
    </div>
  );

  return (
    <div style={{ padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h1>Workshop Manager</h1>
        <button onClick={handleLogout}>Logout</button>
      </div>

      {user.role === "admin" && (
        <div style={{ marginBottom: 20 }}>
          <h3>Add Job</h3>
          <AddJobForm onAdd={handleAddJob} />
        </div>
      )}

      <JobList jobs={jobs} user={user} completeJob={handleCompleteJob} />

      <h2>Previous Jobs</h2>
      <JobList jobs={completedJobs} user={user} completeJob={() => {}} />
    </div>
  );
}

function AddJobForm({ onAdd }) {
  const [customer, setCustomer] = useState("");
  const [vehicle, setVehicle] = useState("");
  const [description, setDescription] = useState("");
  const [bookedHours, setBookedHours] = useState("");

  const handleSubmit = () => {
    if (!customer || !vehicle || !description || !bookedHours) return alert("Fill all fields");
    onAdd({
      customer,
      vehicle,
      description,
      bookedHours: parseFloat(bookedHours),
      workedHours: 0,
      staff: "Unassigned",
      status: "In Progress",
      notes: "",
    });
    setCustomer(""); setVehicle(""); setDescription(""); setBookedHours("");
  };

  return (
    <div>
      <input placeholder="Customer Name" value={customer} onChange={e => setCustomer(e.target.value)} />
      <input placeholder="Vehicle" value={vehicle} onChange={e => setVehicle(e.target.value)} />
      <input placeholder="Job Description" value={description} onChange={e => setDescription(e.target.value)} />
      <input placeholder="Booked Hours" type="number" step="0.1" value={bookedHours} onChange={e => setBookedHours(e.target.value)} />
      <button onClick={handleSubmit}>Add Job</button>
    </div>
  );
}

export default App;

