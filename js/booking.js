// Booking page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const seats = document.querySelectorAll('.seat.available');
    const selectedSeatsList = document.getElementById('selected-seats-list');
    const selectedSeatsCount = document.getElementById('selected-seats-count');
    const ticketCount = document.getElementById('ticket-count');
    const totalPrice = document.getElementById('total-price');
    const finalTotal = document.getElementById('final-total');
    const proceedPaymentBtn = document.getElementById('proceed-payment');

    const ticketPrice = 150;
    const convenienceFee = 50;
    let selectedSeats = [];

    seats.forEach(seat => {
        seat.addEventListener('click', function() {
            const seatId = this.dataset.seat;

            if (this.classList.contains('selected')) {
                // Deselect seat
                this.classList.remove('selected');
                this.classList.add('available');
                selectedSeats = selectedSeats.filter(seat => seat !== seatId);
            } else {
                // Select seat
                this.classList.remove('available');
                this.classList.add('selected');
                selectedSeats.push(seatId);
            }

            updateSelectedSeats();
        });
    });

    function updateSelectedSeats() {
        selectedSeatsCount.textContent = selectedSeats.length;
        ticketCount.textContent = selectedSeats.length;
        totalPrice.textContent = selectedSeats.length * ticketPrice;
        finalTotal.textContent = selectedSeats.length * ticketPrice + convenienceFee;

        selectedSeatsList.innerHTML = '';
        selectedSeats.forEach(seat => {
            const seatElement = document.createElement('span');
            seatElement.textContent = seat;
            seatElement.style.cssText = `
                display: inline-block;
                background-color: #ff6b35;
                color: white;
                padding: 0.2rem 0.5rem;
                margin: 0.2rem;
                border-radius: 4px;
                font-size: 0.9rem;
            `;
            selectedSeatsList.appendChild(seatElement);
        });

        proceedPaymentBtn.disabled = selectedSeats.length === 0;
    }

    proceedPaymentBtn.addEventListener('click', function() {
        if (selectedSeats.length > 0) {
            alert(`Proceeding to payment for ${selectedSeats.length} seat(s): ${selectedSeats.join(', ')}`);
            // In a real implementation, this would redirect to a payment gateway
            // window.location.href = 'payment.html';
        }
    });

    // Initialize some seats as occupied (for demo purposes)
    const occupiedSeats = ['A2', 'A5', 'B3', 'B7'];
    seats.forEach(seat => {
        if (occupiedSeats.includes(seat.dataset.seat)) {
            seat.classList.remove('available');
            seat.classList.add('occupied');
            seat.style.cursor = 'not-allowed';
        }
    });
});