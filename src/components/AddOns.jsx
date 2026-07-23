import { useDispatch, useSelector } from "react-redux";
import { addons } from "../data/products";
import {
  incrementAddon,
  decrementAddon,
} from "../features/conference/conferenceSlice";

function AddOns() {
  const dispatch = useDispatch();
  const selectedAddons = useSelector((state) => state.conference.addons);

  return (
    <section id="addons">
      <h2>Add-ons</h2>

      <div className="card-container">
        {addons.map((addon) => (
          <div key={addon.id} className="card">
            <img src={addon.image} alt={addon.name} className="card-image" />

            <h3>{addon.name}</h3>

            <p>
              💲 <strong>Price:</strong> ${addon.price}
            </p>

            <div className="counter">
              <button onClick={() => dispatch(decrementAddon(addon.name))}>
                −
              </button>

              <span>{selectedAddons[addon.name] || 0}</span>

              <button onClick={() => dispatch(incrementAddon(addon.name))}>
                +
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default AddOns;
