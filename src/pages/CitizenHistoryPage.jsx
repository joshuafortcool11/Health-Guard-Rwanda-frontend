import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { readError, readMessage } from "../api/api";
import { deleteCoverageVerification, getCoverageVerificationsOfCitizen } from "../services/coverageVerificationService";

function CitizenHistoryPage() {
  const { nationalId } = useParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadItems() {
    setLoading(true);
    setError("");
    try {
      const response = await getCoverageVerificationsOfCitizen(nationalId);
      setItems(response.data);
    } catch (err) {
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadItems();
  }, [nationalId]);

  async function handleDelete(id) {
    if (!window.confirm("Delete this coverage verification?")) {
      return;
    }
    setMessage("");
    setError("");
    try {
      const response = await deleteCoverageVerification(id);
      setMessage(readMessage(response.data, "Coverage verification deleted successfully"));
      loadItems();
    } catch (err) {
      setError(readError(err));
    }
  }

  return (
    <div className="card">
      <div className="topbar">
        <h1>Coverage verification history</h1>
        <Link to="/citizens" className="btn btn-secondary">Back to citizens</Link>
      </div>
      <p><strong>National ID:</strong> {nationalId}</p>
      {message && <div className="message message-success">{message}</div>}
      {error && <div className="message message-error">{error}</div>}
      {loading && <p>Loading...</p>}
      {!loading && items.length === 0 && <p>No coverage verification yet</p>}
      {!loading && items.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Verified date</th>
              <th>Health center</th>
              <th>Remarks</th>
              <th>Dependents</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.verifiedDate}</td>
                <td>{item.healthCenter}</td>
                <td>{item.remarks}</td>
                <td>{item.dependents}</td>
                <td className="actions">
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

export default CitizenHistoryPage;
