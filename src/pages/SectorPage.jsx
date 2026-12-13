import { useEffect, useState } from "react";
import { readError, readMessage } from "../api/api";
import {
  createSector,
  deleteSector,
  getAllSectors,
  getFreeSectors,
  updateSector,
} from "../services/sectorService";

function SectorPage() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ sectorNumber: "", name: "" });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadAllSectors() {
    setLoading(true);
    setError("");
    try {
      const response = await getAllSectors();
      setItems(response.data);
    } catch (err) {
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  }

  async function loadFreeSectors() {
    setLoading(true);
    setError("");
    try {
      const response = await getFreeSectors();
      setItems(response.data);
    } catch (err) {
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAllSectors();
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setError("");
    const payload = {
      sectorNumber: Number(form.sectorNumber),
      name: form.name,
    };
    try {
      if (editingId) {
        const response = await updateSector(editingId, payload);
        setMessage(readMessage(response.data, "Sector updated successfully"));
      } else {
        const response = await createSector(payload);
        setMessage(readMessage(response.data, "Sector saved successfully"));
      }
      setForm({ sectorNumber: "", name: "" });
      setEditingId(null);
      loadAllSectors();
    } catch (err) {
      setError(readError(err));
    }
  }

  function handleEdit(item) {
    setEditingId(item.id);
    setForm({ sectorNumber: String(item.sectorNumber ?? ""), name: item.name || "" });
    setMessage("");
    setError("");
  }

  function handleCancelEdit() {
    setEditingId(null);
    setForm({ sectorNumber: "", name: "" });
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this sector?")) {
      return;
    }
    setMessage("");
    setError("");
    try {
      const response = await deleteSector(id);
      setMessage(readMessage(response.data, "Sector deleted successfully"));
      loadAllSectors();
    } catch (err) {
      setError(readError(err));
    }
  }

  return (
    <div className="card">
      <h1>Sectors</h1>
      <p className="muted">Manage sectors and view which sectors are free.</p>

      {message && <div className="message message-success">{message}</div>}
      {error && <div className="message message-error">{error}</div>}

      <div className="row">
        <button type="button" className="btn btn-secondary" onClick={loadAllSectors}>All sectors</button>
        <button type="button" className="btn btn-secondary" onClick={loadFreeSectors}>Free sectors</button>
      </div>

      <form onSubmit={handleSubmit} className="row">
        <div className="field">
          <label htmlFor="sectorNumber">Sector number</label>
          <input id="sectorNumber" name="sectorNumber" type="number" value={form.sectorNumber} onChange={handleChange} required />
        </div>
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
      {!loading && items.length === 0 && <p>No sectors found.</p>}
      {!loading && items.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Sector number</th>
              <th>Name</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.sectorNumber}</td>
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

export default SectorPage;
