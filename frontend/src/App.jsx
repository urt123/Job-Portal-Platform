
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import ApplyForm from "./pages/ApplyForm";


// Pages
import EmployerDashboard from "./pages/EmployerDashboard";
import EmployerLogin from "./pages/EmployerLogin";
import Homepage from "./pages/Homepage";
import JobListings from "./pages/JobListings";
import JobDetails from "./pages/JobDetails";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/login.jsx";
import Register from "./pages/register.jsx";
import PostJob from "./pages/PostJob";
import EmployerHome from "./pages/EmployerHome";
import MyApplications from "./pages/MyApplications";
import ViewApplicants from "./pages/ViewApplicants";
const EmployerGuard = ({ children }) => {
  const user = localStorage.getItem("user");
  const role = user ? JSON.parse(user).role : null;
  const token = localStorage.getItem("token");
  if (!token || role !== "employer") {
    return <Navigate to="/login" />;
  }
  return children;
};


function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Employer Dashboard - without Navbar/Footer */}
       <Route
  path="/employer"
  element={
    <EmployerGuard>
      <>
        <Navbar />
        <main className="pt-16">
          <EmployerHome />
        </main>
        <Footer />
      </>
    </EmployerGuard>
  }
/>
<Route
  path="/employer/about"
  element={
    <EmployerGuard>
      <>
        <Navbar />
        <main className="pt-16">
          <EmployerHome initialPage="about" />
        </main>
        <Footer />
      </>
    </EmployerGuard>
  }
/>
        
        <Route path="/employer-dashboard" element={<EmployerGuard><EmployerDashboard /></EmployerGuard>} />
<Route path="/employer/applicants/:jobId" element={<EmployerGuard><ViewApplicants /></EmployerGuard>} />

        {/* All other routes - with Navbar/Footer */}
        <Route
          path="/*"
          element={
            <>
              <Navbar />
              <main className="pt-16">
                <Routes>
                  {/* Public Routes */}
                  <Route path="/" element={<Homepage />} />
                  <Route path="/jobs" element={<JobListings />} />
                  <Route path="/jobs/:id" element={<JobDetails />} />
                  <Route
                    path="/jobs/:id/apply"
                    element={
                      <ProtectedRoute requiredRole="jobseeker">
                        <ApplyForm />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/my-applications"
                    element={
                      <ProtectedRoute requiredRole="jobseeker">
                        <MyApplications />
                      </ProtectedRoute>
                    }
                  />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                   <Route path="/employer-login" element={<EmployerLogin />} />
                  {/* Protected Routes */}
                  
                 <Route
  path="/post-job"
  element={
    <EmployerGuard>
      <PostJob />
    </EmployerGuard>
  }
/>
                  
                </Routes>
              </main>
              <Footer />
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
