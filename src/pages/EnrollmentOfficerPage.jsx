import { useEffect, useState } from "react";
import { Link } from "react-router";
import { readError, readMessage } from "../api/api";
import {
  createEnrollmentOfficer,
  deleteEnrollmentOfficer,
  getAllEnrollmentOfficers,
  updateEnrollmentOfficer,
} from "../services/enrollmentOfficerService";

const emptyForm = { firstName: "", lastName: "", email: "" };

function EnrollmentOfficerPage() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadItems() {
    setLoading(true);
    setError("");
    try {
      const response = await getAllEnrollmentOfficers();
      setItems(response.data);
    } catch (err) {
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadItems();
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setError("");
    try {
      if (editingId) {
        const response = await updateEnrollmentOfficer(editingId, form);
        setMessage(readMessage(response.data, "Enrollment officer updated successfully"));
      } else {
        const response = await createEnrollmentOfficer(form);
        setMessage(readMessage(response.data, "Enrollment officer saved successfully"));
      }
      setForm(emptyForm);
      setEditingId(null);
      loadItems();
    } catch (err) {
      setError(readError(err));
    }
  }

  function handleEdit(item) {
    setEditingId(item.id);
    setForm({
      firstName: item.firstName || "",
      lastName: item.lastName || "",
      email: item.email || "",
    });
    setMessage("");
    setError("");
  }

  function handleCancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this enrollment officer?")) {
      return;
    }
    setMessage("");
    setError("");
    try {
      const response = await deleteEnrollmentOfficer(id);
      setMessage(readMessage(response.data, "Enrollment officer deleted successfully"));
      loadItems();
    } catch (err) {
      setError(readError(err));
    }
  }

  return (
    <div className="card">
      <h1>Enrollment officers</h1>
      <p className="muted">Manage enrollment officers and open one officer page for more actions.</p>

      {message && <div className="message message-success">{message}</div>}
      {error && <div className="message message-error">{error}</div>}

      <form onSubmit={handleSubmit} className="row">
        <div className="field">
          <label htmlFor="firstName">First name</label>
          <input id="firstName" name="firstName" value={form.firstName} onChange={handleChange} required />
        </div>
        <div className="field">
          <label htmlFor="lastName">Last name</label>
          <input id="lastName" name="lastName" value={form.lastName} onChange={handleChange} required />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" value={form.email} onChange={handleChange} required />
        </div>
        <button type="submit" className="btn">{editingId ? "Update" : "Save"}</button>
        {editingId && (
          <button type="button" className="btn btn-secondary" onClick={handleCancelEdit}>
            Cancel
          </button>
        )}
      </form>

      {loading && <p>Loading...</p>}
      {!loading && items.length === 0 && <p>No enrollment officers found.</p>}
      {!loading && items.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>First name</th>
              <th>Last name</th>
              <th>Email</th>
              <th>Sector</th>
              <th>Household categories</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td><Link to={`/enrollment-officers/${item.id}`}>{item.firstName}</Link></td>
                <td>{item.lastName}</td>
                <td>{item.email}</td>
                <td>{item.sector ? item.sector.sectorNumber : "-"}</td>
                <td>{item.householdCategories && item.householdCategories.length > 0
                  ? item.householdCategories.map((c) => c.name).join(", ")
                  : "-"}</td>
                <td className="actions">
                  <button className="btn btn-small btn-secondary" onClick={() => handleEdit(item)}>Edit</button>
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

export default EnrollmentOfficerPage;
