import { useEffect, useState } from "react";
import { Link } from "react-router";
import { readError, readMessage } from "../api/api";
import {
  deleteEnrollment,
  getAllEnrollments,
  getEnrollmentsBetween,
  getEnrollmentsByStatus,
  updateEnrollmentStatus,
} from "../services/enrollmentService";

const statusOptions = ["All", "APPLIED", "PAYMENT_PENDING", "COVERED", "REJECTED"];

function EnrollmentPage() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("All");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadItems() {
    setLoading(true);
    setError("");
    try {
      const response = status === "All"
        ? await getAllEnrollments()
        : await getEnrollmentsByStatus(status);
      setItems(response.data);
    } catch (err) {
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadItems();
  }, [status]);

  async function handleShowBetween() {
    setMessage("");
    setError("");
    setLoading(true);
    try {
      const response = await getEnrollmentsBetween(start, end);
      setItems(response.data);
    } catch (err) {
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusChange(id, newStatus) {
    setMessage("");
    setError("");
    try {
      const response = await updateEnrollmentStatus(id, newStatus);
      setMessage(readMessage(response.data, "Enrollment status updated successfully"));
      loadItems();
    } catch (err) {
      setError(readError(err));
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this enrollment?")) {
      return;
    }
    setMessage("");
    setError("");
    try {
      const response = await deleteEnrollment(id);
      setMessage(readMessage(response.data, "Enrollment deleted successfully"));
      loadItems();
    } catch (err) {
      setError(readError(err));
    }
  }

  return (
    <div className="card">
      <div className="topbar">
        <div>
          <h1>Enrollments</h1>
          <p className="muted">View enrollments and change status.</p>
        </div>
        <Link to="/enrollments/new" className="btn">+ New enrollment</Link>
      </div>

      {message && <div className="message message-success">{message}</div>}
      {error && <div className="message message-error">{error}</div>}

      <div className="row">
        <div className="field">
          <label htmlFor="statusFilter">Filter by status</label>
          <select id="statusFilter" value={status} onChange={(e) => setStatus(e.target.value)}>
            {statusOptions.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="startDate">From</label>
          <input id="startDate" type="date" value={start} onChange={(e) => setStart(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="endDate">To</label>
          <input id="endDate" type="date" value={end} onChange={(e) => setEnd(e.target.value)} />
        </div>
        <button type="button" className="btn btn-secondary" onClick={handleShowBetween}>Show</button>
      </div>

      {loading && <p>Loading...</p>}
      {!loading && items.length === 0 && <p>No enrollments found.</p>}
      {!loading && items.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Enrollment date</th>
              <th>Citizen</th>
              <th>Enrollment officer</th>
              <th>Coverage year</th>
              <th>Premium</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td><Link to={`/enrollments/${item.id}`}>{item.enrollmentDate}</Link></td>
                <td>{item.citizen ? `${item.citizen.firstName} ${item.citizen.lastName}` : "-"}</td>
                <td>{item.enrollmentOfficer ? `${item.enrollmentOfficer.firstName} ${item.enrollmentOfficer.lastName}` : "-"}</td>
                <td>{item.coverageYear}</td>
                <td>{item.premium}</td>
                <td><span className={`status status-${item.status}`}>{item.status}</span></td>
                <td className="actions">
                  {item.status === "APPLIED" && (
                    <>
                      <button className="btn btn-small" onClick={() => handleStatusChange(item.id, "PAYMENT_PENDING")}>PAYMENT_PENDING</button>
                      <button className="btn btn-small btn-danger" onClick={() => handleStatusChange(item.id, "REJECTED")}>REJECTED</button>
                    </>
                  )}
                  {item.status === "PAYMENT_PENDING" && (
                    <>
                      <button className="btn btn-small" onClick={() => handleStatusChange(item.id, "COVERED")}>COVERED</button>
                      <button className="btn btn-small btn-danger" onClick={() => handleStatusChange(item.id, "REJECTED")}>REJECTED</button>
                    </>
                  )}
                  <button className="btn btn-small btn-danger" onClick={() => handleDelete(item.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default EnrollmentPage;
