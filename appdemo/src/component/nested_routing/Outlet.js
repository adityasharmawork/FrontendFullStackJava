import React from 'react'
import Electronics from './Electronics';
import Retails from './Retails';
import Jewellery from './Jewellery';
import Garments from './Garments';
import { Route, Routes } from "react-router-dom";

export default function Outlet() {
    return (
        <div>
            <Routes>
                <Route path="electronics" element={<Electronics />} />
                <Route path="retails" element={<Retails />} />
                <Route path="jewellery" element={<Jewellery />} />
                <Route path="garments" element={<Garments />} />
            </Routes>
        </div>
    )
}
