import { NavLink } from "react-router-dom"
import { useForm } from "react-hook-form"
import { useState } from "react"
import axios from "axios"
import "./style.css"
import { backEndURL } from "../utils/api"

export default function Registration() {
    const { register, handleSubmit, reset } = useForm()

    const [resObj, setResObj] = useState({
        isShow: false,
        class: "",
        message: ""
    })

    const onSignUp = async (data) => {
        if (data.password !== data.confirmPassword) {
            setResObj({
                isShow: true,
                class: "error",
                message: "Password doesn't match"
            })
            return
        }

        const res = await axios.post(`${backEndURL}/api/register`, {
            fullName: data.fullName,
            emailAddress: data.emailAddress,
            mobileNo: data.mobileNo,
            password: data.password
        })

        setResObj({
            isShow: true,
            class: res.data.status ? "success" : "error",
            message: res.data.message
        })

        if (res.data.status) reset()
    }

    return (
        <div className="login-container">
            <form onSubmit={handleSubmit(onSignUp)} autoComplete="off">
                <h2>Register</h2>

                <div className="input-field">
                    <label>Full Name</label>
                    <input {...register("fullName")} required />
                </div>

                <div className="input-field">
                    <label>Mobile No</label>
                    <input {...register("mobileNo")} required />
                </div>

                <div className="input-field">
                    <label>Email</label>
                    <input {...register("emailAddress")} type="email" required />
                </div>

                <div className="input-field">
                    <label>Password</label>
                    <input {...register("password")} type="password" required />
                </div>

                <div className="input-field">
                    <label>Confirm Password</label>
                    <input {...register("confirmPassword")} type="password" required />
                </div>

                <button type="submit">Register</button>

                {resObj.isShow && <p className={resObj.class}>{resObj.message}</p>}

                <p>
                    Existing User?
                    <NavLink to="/"> Login</NavLink>
                </p>
            </form>
        </div>
    )
}