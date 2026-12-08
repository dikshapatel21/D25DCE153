
import { Suspense, lazy } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

// Components
import NavBar from "./components/NavBar";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import LoginPage from "./pages/LoginPage";
import BookParcelPage from "./pages/BookParcelPage";
import MyParcelsPage from "./pages/MyParcelsPage";

// Lazy loading Agent Panel
const AgentPanel = lazy(() =>
  import("./pages/AgentPanel")
);

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>

        {/* Navigation Bar */}
        <NavBar />

        {/* Application Routes */}
        <Suspense
          fallback={
            <div className="loading-container">
              <h2>Loading SwiftParcel...</h2>
              <p>Please wait while your page loads.</p>
            </div>
          }
        >
          <Routes>

            {/* Home / Login Page */}
            <Route
              path="/"
              element={<LoginPage />}
            />

            {/* Customer Protected Routes */}
            <Route
              path="/book"
              element={
                <ProtectedRoute requiredRole="customer">
                  <BookParcelPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/my-parcels"
              element={
                <ProtectedRoute requiredRole="customer">
                  <MyParcelsPage />
                </ProtectedRoute>
              }
            />

            {/* Agent Protected Route */}
            <Route
              path="/agent"
              element={
                <ProtectedRoute requiredRole="agent">
                  <AgentPanel />
                </ProtectedRoute>
              }
            />

            {/* Redirect Unknown Routes */}
            <Route
              path="*"
              element={<Navigate to="/" replace />}
            />

          </Routes>
        </Suspense>

      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
