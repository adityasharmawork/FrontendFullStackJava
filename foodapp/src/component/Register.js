import React from 'react'
import { useState } from 'react'
import axios from 'axios'

function Register() {

    let [register, setRegister] = useState({
        uname: "",
        nm: "",
        pass: "",
        email: "",
        phno: ""
    })

    let [msg, setMsg] = useState("");

    let [errors, setErrors] = useState({
        euname: "",
        enm: "",
        epass: "",
        eemail: "",
        ephno: ""
    });

    const refreshData = () => {
        setRegister({
            uname: "",
            nm: "",
            pass: "",
            email: "",
            phno: ""
        })
        setMsg("");
        setErrors({
            euname: "",
            enm: "",
            epass: "",
            eemail: "",
            ephno: ""
        });
    }

    const registerFunc = () => {
        setErrors({
            euname: "",
            enm: "",
            epass: "",
            eemail: "",
            ephno: ""
        });
        axios.post("http://localhost:1032/register/add", register)
            .then((res) => {
                console.log(res.data);
                setMsg(res.data);
            })
            .catch((error) => {
                console.log(error.response.data.uname);
                console.log(error.response.data.nm);
                console.log(error.response.data.pass);
                console.log(error.response.data.email);
                console.log(error.response.data.phno);
                setErrors({ ...errors, euname: error.response.data.uname, enm: error.response.data.nm, epass: error.response.data.pass, eemail: error.response.data.email, ephno: error.response.data.phno });

            })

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

            <input type='text' className='form-control' value={register.nm} placeholder='ENTER THE NAME'
                onChange={(event) => {
                    setRegister({
                        ...register,
                        nm: event.target.value
                    })

                }} />

            <h5 style={{ color: "red" }}>{errors.enm}</h5>

            <input type='text' className='form-control' value={register.pass} placeholder='ENTER THE PASSWORD'
                onChange={(event) => {
                    setRegister({
                        ...register,
                        pass: event.target.value
                    })

                }} />

            <h5 style={{ color: "red" }}>{errors.epass}</h5>

            <input type='text' className='form-control' value={register.email} placeholder='ENTER THE EMAIL'
                onChange={(event) => {
                    setRegister({
                        ...register,
                        email: event.target.value
                    })

                }} />

            <h5 style={{ color: "red" }}>{errors.eemail}</h5>

            <input type='text' className='form-control' value={register.phno} placeholder='ENTER THE PHONE NUMBER'
                onChange={(event) => {
                    setRegister({
                        ...register,
                        phno: event.target.value
                    })

                }} />

            <h5 style={{ color: "red" }}>{errors.ephno}</h5>

            <button className='btn btn-outline-primary' onClick={registerFunc}>ADD</button> &nbsp;&nbsp;
            <button className='btn btn-outline-secondary' onClick={refreshData}>REFRESH</button>
            <h3 className='text-warning'>{msg}</h3>
        </div>

    )

}

export default Register