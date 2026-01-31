// import logo from './logo.svg';
import './App.css';
import "bootstrap/dist/css/bootstrap.css";
import Nav from './component/Nav';
import { Routes, Route } from 'react-router-dom';
import AddFood from './component/AddFood';
import DeleteFood from './component/DeleteFood';
import UpdateFood from './component/UpdateFood';
import FoodList from './component/FoodList';
import SearchFood from './component/SearchFood';
import Contact from './component/Contact';
import Home from './component/Home';
import Register from './component/Register';
import NavClient from './component/NavClient';
import Login from './component/Login';
import AddOrder from './component/AddOrder';
import Billing from './component/Billing';

function App() {
  return (
    <div className="App">
      <h2>FOOD APP</h2>
      {/* <Nav /> */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/nav" element={<Nav />} />
        <Route path="/navclient" element={<NavClient />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/billing" element={<Billing />} />
        <Route path="/addfood" element={<AddFood />} />
        <Route path="/addorder" element={<AddOrder />} />
        <Route path="/delfood" element={<DeleteFood />} />
        <Route path="/updfood" element={<UpdateFood />} />
        <Route path="/foodlist" element={<FoodList />} />
        <Route path="/searchfood" element={<SearchFood />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
}

export default App;
