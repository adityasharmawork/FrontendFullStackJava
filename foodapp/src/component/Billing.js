import React from 'react'
import axios from 'axios'
import { useEffect } from 'react'
import { useState } from 'react'

function Billing() {

    let [uname, setUname] = useState("");
    let [order, setOrder] = useState([]);

    const getOrders = () => {
        axios.get(`http://localhost:1032/order/billing/${uname}`)
            .then((res) => {
                console.log(res.data);
                setOrder(res.data);
            })
            .catch((error) => {
                console.log(error);
                alert("SOMETHING WENT WRONG FOR FETCHING DATA ");
            })
    };

    return (
        <div>
            <input placeholder='ENTER THE USERNAME' value={uname} onChange={(event) => { setUname(event.target.value) }} />
            <button onClick={getOrders}>FETCH ORDERS</button>
            <h2 className='text-primary'>LIST OF ORDERS</h2>
            {
                order.length > 0 ?
                    <div style={{ width: "30%", margin: "50px auto" }}>
                        <table className='table table-hover table-striped'>
                            <thead className='table table-dark'>
                                <tr>
                                    <th>FOOD ID</th>
                                    <th>FOOD NAME</th>
                                    <th>ORDER QUANTITY</th>
                                    <th>ORDER DATE</th>
                                    <th>PRICE</th>
                                    <th>TOTAL PRICE</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    order.map((element, index) => {
                                        return (
                                            <tr>
                                                <td>{element[0]}</td>
                                                <td>{element[1]}</td>
                                                <td>{element[2]}</td>
                                                <td>{element[3]}</td>
                                                <td>{element[4]}</td>
                                                <td>{element[5]}</td>
                                            </tr>
                                        )
                                    })
                                }
                            </tbody>
                        </table>
                    </div>
                    : <h2>NO FOODS AVILABLE</h2>
            }
        </div>

    )

}

export default Billing
