import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Home() {
    const navigate = useNavigate();
    return (
        <div>
            <h2>HOME PAGE</h2>
            <img
                src="https://lesroches.edu/wp-content/uploads/2022/08/Restaurant_business_plan_main.jpg"
                height={700}
                width={1400}
                alt="NO IMAGE"
            />
            <br /> <br />
            <button className="btn btn-outline-success" onClick={() => { navigate("/register") }} >REGISTER</button> &nbsp;&nbsp;
            <button className="btn btn-outline-secondary" onClick={() => { navigate("/login") }} >LOGIN</button>
        </div>
    )
}
