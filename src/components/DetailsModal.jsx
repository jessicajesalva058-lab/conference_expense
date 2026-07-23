import { useSelector } from "react-redux";
import { rooms, addons, meals } from "../data/products";

function DetailsModal({ onClose }) {
  const {
    rooms: selectedRooms,
    addons: selectedAddons,
    meals: selectedMeals,
  } = useSelector((state) => state.conference);

  let total = 0;

  const renderRows = (items, selected) =>
    items.map((item) => {
      const quantity = selected[item.name] || 0;

      if (quantity <= 0) return null;

      const subtotal = quantity * item.price;
      total += subtotal;

      return (
        <tr key={item.name}>
          <td>{item.name}</td>
          <td>${item.price.toLocaleString()}</td>
          <td>{quantity}</td>
          <td>${subtotal.toLocaleString()}</td>
        </tr>
      );
    });

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Conference Expense Summary</h2>

        <table>
          <thead>
            <tr>
              <th>Item</th>
              <th>Unit Cost</th>
              <th>Quantity</th>
              <th>Subtotal</th>
            </tr>
          </thead>

          <tbody>
            {renderRows(rooms, selectedRooms)}
            {renderRows(addons, selectedAddons)}
            {renderRows(meals, selectedMeals)}
          </tbody>
        </table>

        <div className="summary-footer">
          <div className="total-cost">
            Total Cost: ${total.toLocaleString()}
          </div>

          <button className="close-btn" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default DetailsModal;
