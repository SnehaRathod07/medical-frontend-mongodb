import { NavLink, Outlet, useNavigate } from "react-router-dom"
import { useAuth } from "../auth/AuthContext"

export default function Dashboard() {
    const navigate = useNavigate()
    const { user, logout } = useAuth()

    const onLogout = () => {
        logout()
        navigate("/")
    }

    return (
        <>
            <div className="header">
                <h2>Welcome, {user.fullName}</h2>
                <div className="links">
    <NavLink 
        to="add-medical" 
        className={({ isActive }) => isActive ? "active" : ""}
    >
        Add Medical
    </NavLink>
    <NavLink 
        to="view-medical" 
        className={({ isActive }) => isActive ? "active" : ""}
    >
        View Medical
    </NavLink>
    <button onClick={onLogout}>Logout</button>
</div>
            </div>
            <Outlet />
        </>
    )
}