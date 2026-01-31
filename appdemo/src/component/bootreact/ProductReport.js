import axios from 'axios';
import React, { useEffect, useState } from 'react'

export default function ProductReport() {

    let [product, setProduct] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:1032/product/fetch")
            .then((res) => {
                setProduct(res.data);
                console.log(res.data);
            })
            .catch((err) => {
                console.log(err);
                alert("SOMETHING WENT WRONG WHILE FETCHING DATA!");
            })
    }, []);

    return (
        <div>
            <h2 className="text-primary" >LIST OF PRODUCTS AVAILABLE</h2>
            {
                product.length >= 0 ? 
                <div>
                    <table className="table table-hover table-striped">
                        <thead>
                            <tr>
                                <th>Product ID</th>
                                <th>Product Name</th>
                                <th>Product Quantity</th>
                                <th>Product Price</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                product.map((item) => {
                                    return (
                                        <tr>
                                            <td>{item.pid}</td>
                                            <td>{item.pname}</td>
                                            <td>{item.pqty}</td>
                                            <td>{item.price}</td>
                                        </tr>
                                    )
                                })
                            }
                        </tbody>
                    </table>
                </div>
                :
                <h2>NO PRODUCTS AVAILABLE</h2>
            }
        </div>
    )
}
