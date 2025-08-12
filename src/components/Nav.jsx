import React, { useState } from "react";
import { Spin as Hamburger } from "hamburger-react";
import { NavLink } from "react-router-dom";
import "./Nav.css";

export const Nav = () => {
  const [isOpen, setOpen] = useState(false);

  const handleToggle = () => {
    console.log("object");
    setOpen(!isOpen);
  }

  return (
    <nav className={`nav ${isOpen ? "nav-open" : ""}`}>
      <ul>
        <li className="hamburger" onClick={handleToggle}>
          <Hamburger onClick={handleToggle}/>
        </li>
        <li>
          <NavLink
            to="/"
            className={({ isActive, isPending }) =>
              isPending ? "pending" : isActive ? "active" : ""
            }
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/top-interest"
            className={({ isActive, isPending }) =>
              isPending ? "pending" : isActive ? "active" : ""
            }
          >
            Top by interest
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/brands"
            className={({ isActive, isPending }) =>
              isPending ? "pending" : isActive ? "active" : ""
            }
          >
            Brands
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/latest-phones"
            className={({ isActive, isPending }) =>
              isPending ? "pending" : isActive ? "active" : ""
            }
          >
            Latest Phones
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/about"
            className={({ isActive, isPending }) =>
              isPending ? "pending" : isActive ? "active" : ""
            }
          >
            About
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};
