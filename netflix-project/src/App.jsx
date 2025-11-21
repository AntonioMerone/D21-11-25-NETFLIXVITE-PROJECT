import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import React from "react";
import { Component } from "react";
import Navbar from "./components/Navbar.jsx";
import MainNet from "./components/MainNet.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  return (
    <div className="bg-dark">
      <Navbar
        brand="MyNetflix"
        logoSrc="assets/logo.png"
        links={[
          { label: "Home", href: "#", active: true },
          { label: "TV Shows", href: "#" },
          { label: "Movies", href: "#" },
          { label: "Recently Added", href: "#" },
          { label: "My List", href: "#" },
        ]}
      />
      <MainNet />
      <Footer />;
    </div>
  );
}
export default App;
