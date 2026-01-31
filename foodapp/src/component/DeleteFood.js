import React from 'react'
import { useState } from 'react'
import axios from 'axios'

function DeleteFood() {

    // let[food,setFood]=useState({
    //     fid:"",
    //     fname:"",
    //     price:""
    // })

    let [fid, setFid] = useState("");

    let [msg, setMsg] = useState("");

    let [errors, setErrors] = useState("");

    const refreshData = () => {
        // setFood({
        //     fid:"",
        //     fname:"",
        //     price:""
        // })

        setFid("");

        setMsg("");
        setErrors("");
    }

    const addData = () => {

        setErrors("");
        console.log(fid);

        axios.delete(`http://localhost:1032/food/del/${fid}`)
            .then((res) => {
                console.log(res.data);
                setMsg(res.data);
            })
            .catch((error) => {
                console.log(error);
                console.log(error.response.data.message);
                setErrors(error.response.data.message);

            })

    }


    return (

        <div style={{ width: "30%", margin: "50px auto" }}>
            <h2 className='text-secondary'>FOOD DELETE FORM</h2>
            <input type='text' className='form-control' value={fid} placeholder='ENTER THE FOOD ID'
                onChange={(event) => {
                    setFid(event.target.value)
                }} />

            <h5 style={{ color: "red" }}>{errors}</h5>

            <button className='btn btn-outline-primary' onClick={addData}>DELETE</button> &nbsp;&nbsp;
            <button className='btn btn-outline-secondary' onClick={refreshData}>REFRESH</button>
            <h3 className='text-warning'>{msg}</h3>
        </div>

    )

}

export default DeleteFood