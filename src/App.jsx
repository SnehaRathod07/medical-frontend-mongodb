import { Routes, Route, Navigate } from "react-router-dom"
import Login from "./components/Login"
import Registration from "./components/Registration"
import Dashboard from "./components/Dashboard"
import ProtectedRoute from "./routes/ProtectedRoutes"
import { useAuth } from "./auth/AuthContext"
import AddMedical from "./components/AddMedical"
import ViewMedical from "./components/ViewMedical"

function App() {
  const { user } = useAuth()

  return (
    <Routes>
      <Route path="/" element={user ? <Navigate to="/dashboard" /> : <Login />} />
      <Route path="/registration" element={<Registration />} />

    <Route
    path="/dashboard"
    element={
        <ProtectedRoute>
            <Dashboard />
        </ProtectedRoute>
    }
>
    <Route path="add-medical" element={<AddMedical />} />
    <Route path="view-medical" element={<ViewMedical />} />
    <Route index element={<Navigate to="add-medical" />} /> 
</Route>
    </Routes>
  )
}

export default App
