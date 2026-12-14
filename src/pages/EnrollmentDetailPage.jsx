import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { readError, readMessage } from "../api/api";
import { saveCoverageVerification } from "../services/coverageVerificationService";
import { getEnrollmentById } from "../services/enrollmentService";

function EnrollmentDetailPage() {
  const { id } = useParams();
  const [enrollment, setEnrollment] = useState(null);
  const [form, setForm] = useState({ healthCenter: "", remarks: "", dependents: "" });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadEnrollment() {
    setLoading(true);
    setError("");
    try {
      const response = await getEnrollmentById(id);
      setEnrollment(response.data);
    } catch (err) {
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadEnrollment();
  }, [id]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setError("");
    const payload = {
      healthCenter: form.healthCenter,
      remarks: form.remarks,
      dependents: Number(form.dependents),
    };
    try {
      const response = await saveCoverageVerification(id, payload);
      setMessage(readMessage(response.data, "Coverage verification saved successfully"));
      setForm({ healthCenter: "", remarks: "", dependents: "" });
    } catch (err) {
      setError(readError(err));
    }
  }

  if (loading) return <div className="card"><p>Loading...</p></div>;
  if (error && !enrollment) {
    return (
      <div className="card">
        <div className="message message-error">{error}</div>
        <Link to="/enrollments" className="btn">Back to enrollments</Link>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="topbar">
        <h1>Enrollment</h1>
        <Link to="/enrollments" className="btn btn-secondary">Back to enrollments</Link>
      </div>
      {message && <div className="message message-success">{message}</div>}
      {error && <div className="message message-error">{error}</div>}
      {enrollment && (
        <>
          <div className="detail-grid">
            <div className="detail-label">Enrollment date</div><div>{enrollment.enrollmentDate}</div>
            <div className="detail-label">Citizen</div><div>{enrollment.citizen ? enrollment.citizen.firstName + " " + enrollment.citizen.lastName : "-"}</div>
            <div className="detail-label">Enrollment officer</div><div>{enrollment.enrollmentOfficer ? enrollment.enrollmentOfficer.firstName + " " + enrollment.enrollmentOfficer.lastName : "-"}</div>
            <div className="detail-label">Coverage year</div><div>{enrollment.coverageYear}</div>
            <div className="detail-label">Premium</div><div>{enrollment.premium}</div>
            <div className="detail-label">Status</div><div><span className={"status status-" + enrollment.status}>{enrollment.status}</span></div>
          </div>
          {enrollment.status === "COVERED" ? (
            <>
              <h2>Add coverage verification</h2>
              <form onSubmit={handleSubmit} className="row">
                <div className="field">
                  <label htmlFor="healthCenter">Health center</label>
                  <input id="healthCenter" name="healthCenter" value={form.healthCenter} onChange={handleChange} required />
                </div>
                <div className="field">
                  <label htmlFor="remarks">Remarks</label>
                  <input id="remarks" name="remarks" value={form.remarks} onChange={handleChange} required />
                </div>
                <div className="field">
                  <label htmlFor="dependents">Dependents</label>
                  <input id="dependents" name="dependents" type="number" value={form.dependents} onChange={handleChange} required />
                </div>
                <button type="submit" className="btn">Save coverage verification</button>
              </form>
            </>
          ) : (
            <p>Coverage verifications are only for COVERED enrollments</p>
          )}
          {enrollment.citizen && (
            <p>
              <Link to={"/citizens/" + enrollment.citizen.nationalId + "/coverage-verifications"}>
                See all the coverage verifications of this citizen
              </Link>
            </p>
          )}
        </>
      )}
    </div>
  );
}

export default EnrollmentDetailPage;
