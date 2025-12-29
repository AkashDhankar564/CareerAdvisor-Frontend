// import React from 'react';
// import { Routes, Route, Navigate } from 'react-router-dom';

// import { Login } from './pages/Login';
// import { Signup } from './pages/Signup';
// import { Onboarding } from './pages/Onboarding';
// import { Dashboard } from './pages/DashBoard';
// import { CareerDetail } from './pages/CareerDetail';
// import { CounselorDashboard } from './pages/CounselorDashboard';

// import { PrivateRoute } from './components/shared/PrivateRoute';

// function App() {
//   return (
//     <Routes>
//       {/* ---------- Public ---------- */}
//       <Route path="/login" element={<Login />} />
//       <Route path="/signup" element={<Signup />} />

//       {/* ---------- Student ---------- */}
//       <Route
//         path="/onboarding"
//         element={
//           <PrivateRoute>
//             <Onboarding />
//           </PrivateRoute>
//         }
//       />

//       <Route
//         path="/dashboard"
//         element={
//           <PrivateRoute>
//             <Dashboard />
//           </PrivateRoute>
//         }
//       />

//       <Route
//         path="/careers/:careerId"
//         element={
//           <PrivateRoute>
//             <CareerDetail />
//           </PrivateRoute>
//         }
//       />

//       {/* ---------- Counselor ---------- */}
//       <Route
//         path="/counselor"
//         element={
//           <PrivateRoute role="counselor">
//             <CounselorDashboard />
//           </PrivateRoute>
//         }
//       />

//       {/* ---------- Fallback ---------- */}
//       <Route path="/" element={<Navigate to="/dashboard" replace />} />
//       <Route path="*" element={<Navigate to="/dashboard" replace />} />
//     </Routes>
//   );
// }

// export default App;


// export default function App() {
//   return (
//     <div className="w-screen h-screen bg-red-600 flex items-center justify-center text-white text-4xl">
//       FULL RED SCREEN
//     </div>
//   );
// }


import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { UserProvider } from './contexts/UserContext';
import { PrivateRoute } from './components/shared/PrivateRoute';

import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { Onboarding } from './pages/Onboarding';
import { Dashboard } from './pages/DashBoard';
import { CareerDetail } from './pages/CareerDetail';
import { CounselorDashboard } from './pages/CounselorDashboard';

function App() {
  return (
    <UserProvider>
      <Router>
        <Routes>
          {/* Public */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Student */}
          <Route
            path="/onboarding"
            element={
              <PrivateRoute>
                <Onboarding />
              </PrivateRoute>
            }
          />

          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />

          <Route
            path="/careers/:careerId"
            element={
              <PrivateRoute>
                <CareerDetail />
              </PrivateRoute>
            }
          />

          {/* Counselor */}
          <Route
            path="/counselor"
            element={
              <PrivateRoute role="counselor">
                <CounselorDashboard />
              </PrivateRoute>
            }
          />

          {/* Default */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Router>
    </UserProvider>
  );
}

export default App;
