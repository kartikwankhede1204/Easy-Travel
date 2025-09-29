import React,{useState} from "react";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import Login from "./Pages/Login";
import Home from "./Pages/Home";
import Contact from "./Pages/Contact";
import Bronze from "./Pages/Bronze";
import Silver from "./Pages/Silver";
import Gold from "./Pages/Gold";
import Europe from "./Pages/Europe";
import Italy from "./Pages/Italy";
import Uk from "./Pages/Uk";
import Andaman from "./Pages/Andaman";
import Book from"./Pages/Book";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);


  return (
    <Router>
      <Routes>
        <Route path="/" element={ isAuthenticated ? <Home/> : <Navigate to="/Login" replace />
      }/>
        <Route path="/Home" element={isAuthenticated ? <Home /> : <Navigate to="/Login" replace />}/>

        <Route path="/Login" element={<Login onLogin={() => setIsAuthenticated(true)}/>}/>

          <Route path="/Contact" element={<Contact/> }/>
          <Route path="/Book" element={<Book/>}/>
          <Route path="/Bronze" element={<Bronze/> }/>
          <Route path="/Silver" element={<Silver/> }/>
          <Route path="/Gold" element={<Gold/>} />
          <Route path="/Europe" element={<Europe/>}/>
          <Route path="/italy" element={<Italy/>}/>
          <Route path="/uk" element={<Uk/>}/>
          <Route path="/Andaman" element={<Andaman/>}/>
          
      </Routes>
    </Router>
  );
};

export default App;
