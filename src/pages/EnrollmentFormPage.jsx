import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { readError, readMessage } from "../api/api";
import { getAllCitizens } from "../services/citizenService";
import { getAllEnrollmentOfficers } from "../services/enrollmentOfficerService";
import { createEnrollment } from "../services/enrollmentService";

function EnrollmentFormPage() {
  const navigate = useNavigate();
  const [citizens, setCitizens] = useState([]);
  const [officers, setOfficers] = useState([]);
  const [form, setForm] = useState({ citizenId: "", enrollmentOfficerId: "", enrollmentDate: "", coverageYear: "", premium: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadData() {
      try {
        const cRes = await getAllCitizens();
        const oRes = await getAllEnrollmentOfficers();
        setCitizens(cRes.data || []);
        setOfficers(oRes.data || []);
        if (cRes.data && cRes.data.length > 0) {
          setForm((f) => ({ ...f, citizenId: String(cRes.data[0].id) }));
        }
        if (oRes.data && oRes.data.length > 0) {
          setForm((f) => ({ ...f, enrollmentOfficerId: String(oRes.data[0].id) }));
        }
      } catch (err) {
        setError(readError(err));
      }
    }
    loadData();
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setError("");
    const payload = {
      enrollmentDate: form.enrollmentDate,
      coverageYear: Number(form.coverageYear),
      premium: Number(form.premium),
      citizen: { id: form.citizenId },
      enrollmentOfficer: { id: form.enrollmentOfficerId },
    };
    try {
      const response = await createEnrollment(payload);
      readMessage(response.data, "Enrollment saved successfully");
      navigate("/enrollments");
    } catch (err) {
      setError(readError(err));
    }
  }

  return (
    <div className="card">
      <div className="topbar">
        <h1>New enrollment</h1>
        <Link to="/enrollments" className="btn btn-secondary">Back to enrollments</Link>
      </div>
      {message && <div className="message message-success">{message}</div>}
      {error && <div className="message message-error">{error}</div>}
      <form onSubmit={handleSubmit} className="row">
        <div className="field">
          <label htmlFor="citizenId">Citizen</label>
          <select id="citizenId" name="citizenId" value={form.citizenId} onChange={handleChange} required>
            {citizens.map((c) => (
              <option key={c.id} value={c.id}>{c.firstName} {c.lastName} ({c.nationalId})</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="enrollmentOfficerId">Enrollment officer</label>
          <select id="enrollmentOfficerId" name="enrollmentOfficerId" value={form.enrollmentOfficerId} onChange={handleChange} required>
            {officers.map((o) => (
              <option key={o.id} value={o.id}>{o.firstName} {o.lastName}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="enrollmentDate">Enrollment date</label>
          <input id="enrollmentDate" name="enrollmentDate" type="date" value={form.enrollmentDate} onChange={handleChange} required />
        </div>
        <div className="field">
          <label htmlFor="coverageYear">Coverage year</label>
          <input id="coverageYear" name="coverageYear" type="number" value={form.coverageYear} onChange={handleChange} required />
        </div>
        <div className="field">
          <label htmlFor="premium">Premium</label>
          <input id="premium" name="premium" type="number" value={form.premium} onChange={handleChange} required />
        </div>
        <button type="submit" className="btn">Save</button>
      </form>
    </div>
  );
}

export default EnrollmentFormPage;
