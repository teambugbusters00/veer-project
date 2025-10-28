// Movie details page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Theater selection
    const theaterSelect = document.getElementById('theater-select');
    theaterSelect.addEventListener('change', function() {
        const selectedTheater = this.value;
        console.log('Selected theater:', selectedTheater);
        // Update showtimes based on selected theater
        updateShowtimes(selectedTheater);
    });

    // Date selection
    const dateButtons = document.querySelectorAll('.date-btn');
    dateButtons.forEach(button => {
        button.addEventListener('click', function() {
            dateButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            const selectedDate = this.textContent;
            console.log('Selected date:', selectedDate);
            // Update showtimes based on selected date
            updateShowtimes(theaterSelect.value, selectedDate);
        });
    });

    // Book button functionality
    const bookButtons = document.querySelectorAll('.book-btn');
    bookButtons.forEach(button => {
        button.addEventListener('click', function() {
            const time = this.parentElement.querySelector('.time').textContent;
            const format = this.parentElement.querySelector('.format').textContent;
            const price = this.textContent;
            alert(`Booking for ${time} (${format}) - ${price}`);
            // Redirect to seat selection page
            window.location.href = 'booking.html';
        });
    });

    // Trailer play functionality (placeholder)
    const trailerIframe = document.querySelector('.trailer iframe');
    if (trailerIframe) {
        // Add play button or autoplay functionality if needed
    }

    function updateShowtimes(theater, date = 'Today') {
        // Placeholder function to update showtimes based on theater and date
        console.log(`Updating showtimes for ${theater} on ${date}`);
        // In a real implementation, this would fetch data from a server
        // and update the .showtime-grid with new slots
    }

    // Review interactions (placeholder)
    const reviews = document.querySelectorAll('.review');
    reviews.forEach(review => {
        review.addEventListener('click', function() {
            // Could expand review or show more details
            console.log('Review clicked');
        });
    });

    // Search functionality (same as other pages)
    const searchInput = document.querySelector('.search input');
    const searchButton = document.querySelector('.search button');

    searchButton.addEventListener('click', function() {
        const query = searchInput.value.trim();
        if (query) {
            alert(`Searching for: ${query}`);
            // Implement actual search functionality here
        }
    });
});