import PartySize from "./PartySize";

function BookingFlow({ onClose, modalTitleId }) {
  return (
    <div className="modal-backdrop">
      <div className="booking-modal">
        <h2>Booking Test</h2>

        {/* Direct test - render PartySize without BookingFlow */}
        <PartySize />

        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export default BookingFlow;
