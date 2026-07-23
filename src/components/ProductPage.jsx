import Navbar from "./Navbar";
import RoomSelection from "./RoomSelection";
import AddOns from "./AddOns";
import Meals from "./Meals";

function ProductPage() {
  return (
    <>
      <Navbar />

      <main className="page-container">
        <div className="hero">
          <p>
            Plan your conference by selecting rooms, equipment, and catering
            while keeping track of your total budget.
          </p>
        </div>

        <RoomSelection />

        <AddOns />

        <Meals />
      </main>
    </>
  );
}

export default ProductPage;
