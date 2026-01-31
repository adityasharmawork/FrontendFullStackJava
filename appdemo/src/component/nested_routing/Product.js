import React from 'react'
import { Link } from "react-router-dom";
import "./Product.css";
import Outlet from './Outlet';

export default function Product() {
    return (
        <div className="pmContainer">

            <div className="plContainer">
                <Link to="electronics">ELECTRONICS</Link>
                <Link to="retails">RETALES</Link>
                <Link to="jewellery">JEWELLERY</Link>
                <Link to="garments">GARMENTS</Link>
            </div>

            <div className="prContainer">
                <Outlet />
            </div>

        </div>
    )
}
