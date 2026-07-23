import { useState } from "react";
import DetailsModal from "./DetailsModal";

function Navbar() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <header className="navbar">
        <h2>Conference Expense Planner</h2>

        <nav>
          <a href="#rooms">Rooms</a>
          <a href="#addons">Add-ons</a>
          <a href="#meals">Meals</a>

          <button onClick={() => setShowModal(true)}>Show Details</button>
        </nav>
      </header>

      {showModal && <DetailsModal onClose={() => setShowModal(false)} />}
    </>
  );
}

export default Navbar;
