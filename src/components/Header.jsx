import React from 'react'
import pizzaBg from "../assets/Images/Header.jpg"


export const Header = () => {
  return (
    <div 
      className="text-center text-white d-flex flex-column justify-content-center align-items-center"
      style={{ 
        height: "230px",
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(${pizzaBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >
      <h1 className="fw-bold m-0 fs-2">¡Pizzería Mamma Mia!</h1>
      <p className="m-0 mt-2 text-light" style={{ fontSize: "0.9rem" }}>
        ¡Tenemos las mejores pizzas que podrás encontrar!
      </p>
      <hr className="w-50 border-light my-2" />
    </div>
  )
}

export default Header;
