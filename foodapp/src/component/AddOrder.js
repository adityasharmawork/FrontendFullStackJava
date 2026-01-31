import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import NavClient from './NavClient';

function AddOrder() {


    let [order, setOrder] = useState({
        fid: "",
        oqty: 0,
        uname: ""
    })

    let [msg, setMsg] = useState("");

    let [errors, setErrors] = useState({
        efid: "",
        eoqty: "",
        euname: ""
    });

    const refreshData = () => {
        setOrder({
            fid: "",
            oqty: 0,
            uname: ""
        })
        setMsg("");
        setErrors({
            efid: "",
            eoqty: "",
            euname: ""
        });
    }

    const addOrderFunc = (fid, oqty, uname) => {
        setErrors({
            efid: "",
            eoqty: "",
            euname: ""
        });

        axios.post(`http://localhost:1032/order/add`, order)
            .then((res) => {
                console.log(res.data);
                setMsg(res.data);
            })
            .catch((error) => {
                console.log(error.response.data.efid);
                console.log(error.response.data.eoqty);
                console.log(error.response.data.euname);
                setErrors({ ...errors, efid: error.response.data.efid, eoqty: error.response.data.eoqty, euname: error.response.data.euname });

            })
        }



    return (

        <div>
            <NavClient />
            <div style={{ width: "30%", margin: "50px auto" }}>
                <h2 className='text-secondary'>PLACE ORDER FORM</h2>
                <input type='text' className='form-control' value={order.fid} placeholder='ENTER THE FOOD ID'
                    onChange={(event) => {
                        setOrder({
                            ...order,
                            fid: event.target.value
                        })

                    }} />

                <h5 style={{ color: "red" }}>{errors.efid}</h5>

                <input type='text' className='form-control' value={order.oqty} placeholder='ENTER THE ORDER QUANTITY'
                    onChange={(event) => {
                        setOrder({
                            ...order,
                            oqty: event.target.value
                        })

                    }} />

                <h5 style={{ color: "red" }}>{errors.eoqty}</h5>

                <input type='text' className='form-control' value={order.uname} placeholder='ENTER THE USERNAME'
                    onChange={(event) => {
                        setOrder({
                            ...order,
                            uname: event.target.value
                        })

                    }} />

                <h5 style={{ color: "red" }}>{errors.euname}</h5>

                <button className='btn btn-outline-primary' onClick={addOrderFunc}>ADD ORDER</button> &nbsp;&nbsp;
                <button className='btn btn-outline-secondary' onClick={refreshData}>REFRESH</button>
                <h3 className='text-warning'>{msg}</h3>
            </div>
        </div>

    )

}

export default AddOrder
