import { useDispatch, useSelector } from "react-redux";
import { rooms } from "../data/products";
import {
  incrementRoom,
  decrementRoom,
} from "../features/conference/conferenceSlice";

function RoomSelection() {
  const dispatch = useDispatch();
  const selectedRooms = useSelector((state) => state.conference.rooms);

  return (
    <section id="rooms">
      <h2>Rooms</h2>

      <div className="card-container">
        {rooms.map((room) => (
          <div key={room.id} className="card">
            <img src={room.image} alt={room.name} className="card-image" />

            <h3>{room.name}</h3>

            <p>
              👥 <strong>Capacity:</strong> {room.capacity} people
            </p>

            <p>
              💲 <strong>Price:</strong> ${room.price}
            </p>

            <div className="counter">
              <button onClick={() => dispatch(decrementRoom(room.name))}>
                −
              </button>

              <span>{selectedRooms[room.name] || 0}</span>

              <button onClick={() => dispatch(incrementRoom(room.name))}>
                +
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default RoomSelection;
