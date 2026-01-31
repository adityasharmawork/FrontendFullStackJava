import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Login() {

    const navigate = useNavigate();

    let [register, setRegister] = useState({
        uname: "",
        pass: "",
    })

    let [msg, setMsg] = useState("");

    let [errors, setErrors] = useState({
        euname: "",
        epass: "",
    });

    const refreshData = () => {
        setRegister({
            uname: "",
            pass: "",
        })
        setMsg("");
        setErrors({
            euname: "",
            epass: "",
        });
    }

    const loginFunc = (uname, pass) => {
        setErrors({
            euname: "",
            epass: "",
        });

        if (register.uname === 'admins' && register.pass === 'admins') {
            navigate("/nav");
        } else {

            axios.get(`http://localhost:1032/register/login/${register.uname}/${register.pass}`)
                .then((res) => {
                    console.log(res.data);

                    if (res.data === "LOGIN SUCCESSFUL!") {
                        navigate("/navclient");
                    } else {
                        setMsg(res.data);
                    }

                    setMsg(res.data);
                })
                .catch((error) => {
                    console.log(error.response.data.uname);
                    console.log(error.response.data.pass);
                    setErrors({ ...errors, euname: error.response.data.uname, epass: error.response.data.pass });

                })
        }

    }


    return (

        <div style={{ width: "30%", margin: "50px auto" }}>
            <h2 className='text-secondary'>REGISTER FORM</h2>
            <input type='text' className='form-control' value={register.uname} placeholder='ENTER THE USERNAME'
                onChange={(event) => {
                    setRegister({
                        ...register,
                        uname: event.target.value
                    })

                }} />

            <h5 style={{ color: "red" }}>{errors.euname}</h5>

            <input type='text' className='form-control' value={register.pass} placeholder='ENTER THE PASSWORD'
                onChange={(event) => {
                    setRegister({
                        ...register,
                        pass: event.target.value
                    })

                }} />

            <h5 style={{ color: "red" }}>{errors.epass}</h5>

            <button className='btn btn-outline-primary' onClick={loginFunc}>LOGIN</button> &nbsp;&nbsp;
            <button className='btn btn-outline-secondary' onClick={refreshData}>REFRESH</button>
            <h3 className='text-warning'>{msg}</h3>
        </div>

    )

}

export default Login