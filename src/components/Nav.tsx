import { NavLink } from "react-router-dom";
import {
  CurrencyCircleDollar,
  HouseLine,
  List,

} from "phosphor-react";

import "../App.css";

function Nav() {
 

  return (
    <nav className="w-full bg-red dark:bg-gray-900 px-6 py-4 flex items-center justify-between">
      <div className="text-white text-xl font-bold flex items-center gap-2">
        <CurrencyCircleDollar size={24} weight="fill" />
        Expense
      </div>

      <div className="flex gap-6 items-center">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex items-center gap-2 text-white ${
              isActive ? "font-semibold" : ""
            }`
          }
        >
          <HouseLine size={24} weight="fill" />
          Home
        </NavLink>

        <NavLink
          to="/list"
          className={({ isActive }) =>
            `flex items-center gap-2 text-white ${
              isActive ? "font-semibold" : ""
            }`
          }
        >
          <List size={24} />
          List
        </NavLink>

      </div>
    </nav>
  );
}

export default Nav;
