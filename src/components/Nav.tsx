import { NavLink } from "react-router-dom";
import {
  CurrencyCircleDollar,
  HouseLine,
  List,
} from "phosphor-react";

import "../App.css";

function Nav() {
  return (
    <div className="fab fixed bottom-6 right-6 z-50">
  
      <div
        tabIndex={0}
        role="button"
        className="btn btn-lg btn-circle bg-red text-white"
      >
        <CurrencyCircleDollar size={24} weight="fill" />
      </div>


      <NavLink to="/">
        <button className="btn btn-lg btn-circle bg-cream text-black">
          <HouseLine size={20} weight="fill" />
        </button>
      </NavLink>


      <NavLink to="/list">
        <button className="btn btn-lg btn-circle bg-cream text-black">
          <List size={20} />
        </button>
      </NavLink>
    </div>
  );
}

export default Nav;
