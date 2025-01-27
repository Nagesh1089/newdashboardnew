import { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useNavigate,
  Outlet,
} from "react-router-dom";
import Addorder from "./components/Addorder";
import Orderlist from "./components/Orderlist";

import 'bootstrap/dist/css/bootstrap.min.css';
function App() {
  // const navigate = useNavigate();

  return (
    <>
      <Router>
        <nav>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/addorder">Add Order</Link>
            </li>
          </ul>
        </nav>
        {/*Implementing Routes for respective Path */}
        <Routes>
          <Route path="/" element={<Orderlist />} />
          <Route path="/addorder" element={<Addorder />}></Route>
        </Routes>
      </Router>
    </>
  );
}

export default App;
