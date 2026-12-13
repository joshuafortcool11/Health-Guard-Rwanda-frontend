import { Route, Routes } from "react-router";
import Layout from "./components/Layout.jsx";
import HomePage from "./pages/HomePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import HouseholdCategoryPage from "./pages/HouseholdCategoryPage.jsx";
import SectorPage from "./pages/SectorPage.jsx";
import CitizenPage from "./pages/CitizenPage.jsx";
import EnrollmentOfficerPage from "./pages/EnrollmentOfficerPage.jsx";
import EnrollmentOfficerDetailPage from "./pages/EnrollmentOfficerDetailPage.jsx";
import EnrollmentPage from "./pages/EnrollmentPage.jsx";
import EnrollmentFormPage from "./pages/EnrollmentFormPage.jsx";
import EnrollmentDetailPage from "./pages/EnrollmentDetailPage.jsx";
import CitizenHistoryPage from "./pages/CitizenHistoryPage.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="household-categories" element={<HouseholdCategoryPage />} />
        <Route path="sectors" element={<SectorPage />} />
        <Route path="citizens" element={<CitizenPage />} />
        <Route path="citizens/:nationalId/coverage-verifications" element={<CitizenHistoryPage />} />
        <Route path="enrollment-officers" element={<EnrollmentOfficerPage />} />
        <Route path="enrollment-officers/:id" element={<EnrollmentOfficerDetailPage />} />
        <Route path="enrollments" element={<EnrollmentPage />} />
        <Route path="enrollments/new" element={<EnrollmentFormPage />} />
        <Route path="enrollments/:id" element={<EnrollmentDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
