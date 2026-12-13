import { useEffect, useState } from "react";
import { readError, readMessage } from "../api/api";
import {
  createHouseholdCategory,
  deleteHouseholdCategory,
  getAllHouseholdCategories,
  updateHouseholdCategory,
} from "../services/householdCategoryService";

function HouseholdCategoryPage() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: "" });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadItems() {
    setLoading(true);
    setError("");
    try {
      const response = await getAllHouseholdCategories();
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
    setForm({ name: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setError("");
    try {
      if (editingId) {
        const response = await updateHouseholdCategory(editingId, form);
        setMessage(readMessage(response.data, "Household category updated successfully"));
      } else {
        const response = await createHouseholdCategory(form);
        setMessage(readMessage(response.data, "Household category saved successfully"));
      }
      setForm({ name: "" });
      setEditingId(null);
      loadItems();
    } catch (err) {
      setError(readError(err));
    }
  }

  function handleEdit(item) {
    setEditingId(item.id);
    setForm({ name: item.name || "" });
    setMessage("");
    setError("");
  }

  function handleCancelEdit() {
    setEditingId(null);
    setForm({ name: "" });
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this household category?")) {
      return;
    }
    setMessage("");
    setError("");
    try {
      const response = await deleteHouseholdCategory(id);
      setMessage(readMessage(response.data, "Household category deleted successfully"));
      loadItems();
    } catch (err) {
      setError(readError(err));
    }
  }

  return (
    <div className="card">
      <h1>Household categories</h1>
      <p className="muted">Manage household categories used by enrollment officers.</p>

      {message && <div className="message message-success">{message}</div>}
      {error && <div className="message message-error">{error}</div>}

      <form onSubmit={handleSubmit} className="row">
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" value={form.name} onChange={handleChange} required />
        </div>
        <button type="submit" className="btn">{editingId ? "Update" : "Save"}</button>
        {editingId && (
          <button type="button" className="btn btn-secondary" onClick={handleCancelEdit}>
            Cancel
          </button>
        )}
      </form>

      {loading && <p>Loading...</p>}
      {!loading && items.length === 0 && <p>No household categories found.</p>}
      {!loading && items.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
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

export default HouseholdCategoryPage;
