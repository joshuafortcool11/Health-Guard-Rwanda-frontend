import { useEffect, useState } from "react";
import { readError } from "../api/api";
import { getAllCitizens } from "../services/citizenService";
import { getAllEnrollmentOfficers } from "../services/enrollmentOfficerService";
import { getFreeSectors } from "../services/sectorService";
import { getEnrollmentStatsByStatus } from "../services/enrollmentService";

function HomePage() {
  const [citizenCount, setCitizenCount] = useState(0);
  const [officerCount, setOfficerCount] = useState(0);
  const [freeSectorCount, setFreeSectorCount] = useState(0);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadNumbers() {
    setLoading(true);
    setError("");
    try {
      const citizensRes = await getAllCitizens();
      const officersRes = await getAllEnrollmentOfficers();
      const sectorsRes = await getFreeSectors();
      const statsRes = await getEnrollmentStatsByStatus();
      setCitizenCount((citizensRes.data || []).length);
      setOfficerCount((officersRes.data || []).length);
      setFreeSectorCount((sectorsRes.data || []).length);
      setStats(statsRes.data || {});
    } catch (err) {
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadNumbers();
  }, []);

  return (
    <div className="card">
      <h1>Welcome to HealthGuard Rwanda</h1>
      <p className="lead">
        HealthGuard Rwanda helps communities enroll in the mutuelle de sante. Use the menu to manage
        household categories, sectors, citizens, enrollment officers, and enrollments from your
        Spring Boot backend.
      </p>

      {error && <div className="message message-error">{error}</div>}
      {loading && <p>Loading...</p>}
      {!loading && !error && (
        <>
          <h2>Overview</h2>
          <p>Citizens: {citizenCount}</p>
          <p>Enrollment officers: {officerCount}</p>
          <p>Free sectors: {freeSectorCount}</p>
          <h3>Enrollments by status</h3>
          {Array.isArray(stats) && stats.length === 0 && <p>No status stats found.</p>}
          {!Array.isArray(stats) && Object.keys(stats).length === 0 && <p>No status stats found.</p>}
          {Array.isArray(stats)
            ? stats.map((item, index) => (
                <p key={index}>{item.status || item.name}: {item.count ?? item.total ?? item.value ?? JSON.stringify(item)}</p>
              ))
            : Object.keys(stats).map((key) => (
                <p key={key}>{key}: {String(stats[key])}</p>
              ))}
        </>
      )}
    </div>
  );
}

export default HomePage;
