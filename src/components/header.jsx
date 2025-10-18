import { useState, useEffect } from 'react';
import "./header.css";
import { Link, useLocation } from "react-router-dom";

export const Header = () => {
  const [active, setActive] = useState("Home")
  const location = useLocation();
  useEffect(() => {
    if(location.pathname === "/"){
        setActive("Home");
    }else if (location.pathname === "/add"){
        setActive("Add");
    }
    
  }, [location])
  
  return (
    <div className="header">
      <Link to="/" className="logo">
        Kullanici Yonetim Sistemi
      </Link>
      <div >
        <Link to="/" className={`${active === "Home" ? "active" : ""}`} >
          Baslangic
        </Link>
        <Link to="/add" className={`${active === "Add" ? "active" : ""}`} >
          Yeni Kullanici Ekle
        </Link>
      </div>
    </div>
  );
};
