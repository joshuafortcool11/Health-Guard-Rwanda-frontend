import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { readError, readMessage } from "../api/api";
import { getAllHouseholdCategories } from "../services/householdCategoryService";
import { getFreeSectors } from "../services/sectorService";
import { getCitizensOfEnrollmentOfficer } from "../services/citizenService";
import {
  addHouseholdCategoryToEnrollmentOfficer,
  changeEnrollmentOfficerSector,
  getEnrollmentOfficerById,
} from "../services/enrollmentOfficerService";

function EnrollmentOfficerDetailPage() {
  const { id } = useParams();
  const [officer, setOfficer] = useState(null);
  const [citizens, setCitizens] = useState([]);
  const [householdCategories, setHouseholdCategories] = useState([]);
  const [freeSectors, setFreeSectors] = useState([]);
  const [chosenHouseholdCategoryId, setChosenHouseholdCategoryId] = useState("");
  const [chosenSectorNumber, setChosenSectorNumber] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadOfficer() {
    const response = await getEnrollmentOfficerById(id);
    setOfficer(response.data);
  }

  async function loadCitizens() {
    const response = await getCitizensOfEnrollmentOfficer(id);
    setCitizens(response.data);
  }

  async function loadSelections() {
    const hcRes = await getAllHouseholdCategories();
    const secRes = await getFreeSectors();
    setHouseholdCategories(hcRes.data || []);
    setFreeSectors(secRes.data || []);
    if (hcRes.data && hcRes.data.length > 0) {
      setChosenHouseholdCategoryId(String(hcRes.data[0].id));
    }
    if (secRes.data && secRes.data.length > 0) {
      setChosenSectorNumber(String(secRes.data[0].sectorNumber));
    }
  }

  async function loadAll() {
    setLoading(true);
    setError("");
    try {
      await loadOfficer();
      await loadCitizens();
      await loadSelections();
    } catch (err) {
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAll();
  }, [id]);

  async function handleAddHouseholdCategory() {
    setMessage("");
    setError("");
    try {
      const response = await addHouseholdCategoryToEnrollmentOfficer(id, chosenHouseholdCategoryId);
      setMessage(readMessage(response.data, "Household category added successfully"));
      await loadOfficer();
    } catch (err) {
      setError(readError(err));
    }
  }

  async function handleChangeSector() {
    setMessage("");
    setError("");
    try {
      const response = await changeEnrollmentOfficerSector(id, chosenSectorNumber);
      setMessage(readMessage(response.data, "Sector updated successfully"));
      await loadOfficer();
      await loadSelections();
    } catch (err) {
      setError(readError(err));
    }
  }

  if (loading) {
    return <div className="card"><p>Loading...</p></div>;
  }

  if (error && !officer) {
    return (
      <div className="card">
        <div className="message message-error">{error}</div>
        <Link to="/enrollment-officers" className="btn">Back to enrollment officers</Link>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="topbar">
        <h1>Enrollment officer details</h1>
        <Link to="/enrollment-officers" className="btn btn-secondary">Back to enrollment officers</Link>
      </div>

      {message && <div className="message message-success">{message}</div>}
      {error && <div className="message message-error">{error}</div>}

      {officer && (
        <>
          <div className="detail-grid">
            <div className="detail-label">First name</div><div>{officer.firstName}</div>
            <div className="detail-label">Last name</div><div>{officer.lastName}</div>
            <div className="detail-label">Email</div><div>{officer.email}</div>
            <div className="detail-label">Sector</div><div>{officer.sector ? officer.sector.sectorNumber + " - " + (officer.sector.name || "") : "-"}</div>
            <div className="detail-label">Household categories</div><div>{officer.householdCategories && officer.householdCategories.length > 0
              ? officer.householdCategories.map((c) => c.name).join(", ")
              : "-"}</div>
          </div>

          <h2>Assign actions</h2>
          <div className="inline-form">
            <div className="field">
              <label htmlFor="hcSelect">Household category</label>
              <select id="hcSelect" value={chosenHouseholdCategoryId} onChange={(e) => setChosenHouseholdCategoryId(e.target.value)}>
                {householdCategories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <button type="button" className="btn" onClick={handleAddHouseholdCategory}>Add household category</button>
          </div>

          <div className="inline-form">
            <div className="field">
              <label htmlFor="sectorSelect">Free sector</label>
              <select id="sectorSelect" value={chosenSectorNumber} onChange={(e) => setChosenSectorNumber(e.target.value)}>
                {freeSectors.map((s) => (
                  <option key={s.id} value={s.sectorNumber}>{s.sectorNumber} - {s.name}</option>
                ))}
              </select>
            </div>
            <button type="button" className="btn" onClick={handleChangeSector}>Change sector</button>
          </div>

          <h2>Citizens of this enrollment officer</h2>
          {citizens.length === 0 && <p>No citizens found.</p>}
          {citizens.length > 0 && (
            <table>
              <thead>
                <tr>
                  <th>First name</th>
                  <th>Last name</th>
                  <th>National ID</th>
                  <th>Village</th>
                </tr>
              </thead>
              <tbody>
                {citizens.map((c) => (
                  <tr key={c.id}>
                    <td>{c.firstName}</td>
                    <td>{c.lastName}</td>
                    <td>{c.nationalId}</td>
                    <td>{c.village}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </>
      )}
    </div>
  );
}

export default EnrollmentOfficerDetailPage;
