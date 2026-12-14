import { useEffect, useState } from "react";
import { Link } from "react-router";
import { readError, readMessage } from "../api/api";
import {
  createCitizen,
  deleteCitizen,
  getAllCitizens,
  searchCitizensByVillage,
  updateCitizen,
} from "../services/citizenService";

const emptyForm = { firstName: "", lastName: "", nationalId: "", phone: "", village: "" };

function CitizenPage() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [searchVillage, setSearchVillage] = useState("");
  const [notFoundText, setNotFoundText] = useState("");

  async function loadItems() {
    setLoading(true);
    setError("");
    setNotFoundText("");
    try {
      const response = await getAllCitizens();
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
        const response = await updateCitizen(editingId, form);
        setMessage(readMessage(response.data, "Citizen updated successfully"));
      } else {
        const response = await createCitizen(form);
        setMessage(readMessage(response.data, "Citizen saved successfully"));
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
      nationalId: item.nationalId || "",
      phone: item.phone || "",
      village: item.village || "",
    });
    setMessage("");
    setError("");
  }

  function handleCancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this citizen?")) {
      return;
    }
    setMessage("");
    setError("");
    try {
      const response = await deleteCitizen(id);
      setMessage(readMessage(response.data, "Citizen deleted successfully"));
      loadItems();
    } catch (err) {
      setError(readError(err));
    }
  }

  async function handleSearch() {
    setMessage("");
    setError("");
    setNotFoundText("");
    setLoading(true);
    try {
      const response = await searchCitizensByVillage(searchVillage.trim());
      setItems(response.data);
      if (Array.isArray(response.data) && response.data.length === 0) {
        setNotFoundText("No citizen found");
      }
    } catch (err) {
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  }

  function handleShowAll() {
    setSearchVillage("");
    setNotFoundText("");
    loadItems();
  }

  return (
    <div className="card">
      <h1>Citizens</h1>
      <p className="muted">Manage citizens and search by village.</p>

      {message && <div className="message message-success">{message}</div>}
      {error && <div className="message message-error">{error}</div>}

      <div className="row">
        <div className="field">
          <label htmlFor="searchVillage">Search by village</label>
          <input id="searchVillage" value={searchVillage} onChange={(e) => setSearchVillage(e.target.value)} />
        </div>
        <button type="button" className="btn btn-secondary" onClick={handleSearch}>Search</button>
        <button type="button" className="btn btn-secondary" onClick={handleShowAll}>Show all</button>
      </div>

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
          <label htmlFor="nationalId">National ID</label>
          <input id="nationalId" name="nationalId" value={form.nationalId} onChange={handleChange} required />
        </div>
        <div className="field">
          <label htmlFor="phone">Phone</label>
          <input id="phone" name="phone" value={form.phone} onChange={handleChange} required />
        </div>
        <div className="field">
          <label htmlFor="village">Village</label>
          <input id="village" name="village" value={form.village} onChange={handleChange} required />
        </div>
        <button type="submit" className="btn">{editingId ? "Update" : "Save"}</button>
        {editingId && (
          <button type="button" className="btn btn-secondary" onClick={handleCancelEdit}>
            Cancel
          </button>
        )}
      </form>

      {loading && <p>Loading...</p>}
      {!loading && notFoundText && <p>{notFoundText}</p>}
      {!loading && !notFoundText && items.length === 0 && <p>No citizens found.</p>}
      {!loading && !notFoundText && items.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>First name</th>
              <th>Last name</th>
              <th>National ID</th>
              <th>Phone</th>
              <th>Village</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.firstName}</td>
                <td>{item.lastName}</td>
                <td>{item.nationalId}</td>
                <td>{item.phone}</td>
                <td>{item.village}</td>
                <td className="actions">
                  <Link className="btn btn-small btn-secondary" to={`/citizens/${item.nationalId}/coverage-verifications`}>History</Link>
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

export default CitizenPage;
