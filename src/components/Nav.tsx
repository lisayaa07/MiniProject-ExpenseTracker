import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  CurrencyCircleDollar,
  HouseLine,
  List,
  Sun,
  Moon,
} from "phosphor-react";

import "../App.css";

function Nav() {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (

    <>
        <button
        onClick={toggleTheme}
        className="fixed bottom-4 right-18 btn btn-lg btn-circle bg-gray-700 text-yellow-300 border-none shadow-lg hover:bg-gray-600 "
      >
        {theme === "light" ? (
          <Moon size={22} weight="fill" />
        ) : (
          <Sun size={22} weight="fill" />
        )}
      </button>



      <div className="fab">

        <div
          tabIndex={0}
          role="button"
          className="btn btn-lg btn-circle bg-red text-white border-none shadow-lg"
        >
          <CurrencyCircleDollar size={24} weight="fill" />
        </div>

        {/* Home */}
        <NavLink to="/">
          <button className="btn btn-lg btn-circle bg-cream text-black border-none shadow-lg hover:bg-gray-200">
            <HouseLine size={20} weight="fill" />
          </button>
        </NavLink>

        {/* List */}
        <NavLink to="/list">
          <button className="btn btn-lg btn-circle bg-cream text-black border-none shadow-lg hover:bg-gray-200">
            <List size={20} />
          </button>
        </NavLink>
      </div>
  </>
  );
}

export default Nav;
