import logo from './logo.svg';
import './App.css';
// import Profile from './component/state/Profile';
import Parent from './component/prop/Parent';
import A from './component/props_drilling/a';
import Parent1 from './component/context_api/Parent1';
// import FunctionalComponent from './component/FunctionalComponent';
// import StateDemo from './component/state/StateDemo';
import "bootstrap/dist/css/bootstrap.css";
import Main from './component/conditional_rendering/Main';
import User from './component/axios/User';
import UserInfo from './component/useeffect/UserInfo';
import Nav from './component/route/Nav';
import { Route, Routes } from "react-router-dom";
import StateDemo from './component/state/StateDemo';
import Profile from './component/state/Profile';
import Product from './component/nested_routing/Product';
import Electronics from './component/nested_routing/Electronics';
import Retails from './component/nested_routing/Retails';
import Jewellery from './component/nested_routing/Jewellery';
import Garments from './component/nested_routing/Garments';
import ProductReport from './component/bootreact/ProductReport';

function App() {
  return (
    <div className="App">
      <h2>REACT APP</h2>
      {/* <FunctionalComponent/> */}
      {/* <StateDemo /> */}
      {/* <Profile /> */}
      {/* <Parent /> */}
      {/* <A /> */}
      {/* <Parent1 /> */}
      {/* <Main /> */}
      {/* <User /> */}
      {/* <UserInfo /> */}
      <Nav />
      <Routes>
        <Route path="/state" element={<StateDemo />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/props" element={<Parent />} />
        <Route path="/pdrilling" element={<A />} />
        <Route path="/condrend" element={<Main />} />
        <Route path="/context" element={<Parent1 />} />
        <Route path="/axios" element={<User />} />
        <Route path="/useEffect" element={<UserInfo />} />
        <Route path="/preport" element={<ProductReport />} />
        <Route path="/product" element={<Product />} >
          <Route path="Electronics" element={<Electronics />} />
          <Route path="Retails" element={<Retails />} />
          <Route path="Jewellery" element={<Jewellery />} />
          <Route path="Garments" element={<Garments />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
