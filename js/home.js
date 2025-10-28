// Home page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Search functionality
    const searchInput = document.querySelector('.search input');
    const searchButton = document.querySelector('.search button');

    searchButton.addEventListener('click', function() {
        const query = searchInput.value.trim();
        if (query) {
            alert(`Searching for: ${query}`);
            // Implement actual search functionality here
        }
    });

    // Movie card hover effects
    const movieCards = document.querySelectorAll('.movie-card');
    movieCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.3s ease';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Load more movies functionality (placeholder)
    const loadMoreBtn = document.createElement('button');
    loadMoreBtn.textContent = 'Load More Movies';
    loadMoreBtn.style.cssText = `
        display: block;
        margin: 2rem auto;
        padding: 1rem 2rem;
        background-color: #ff6b35;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
    `;

    document.querySelector('.featured-movies').appendChild(loadMoreBtn);

    loadMoreBtn.addEventListener('click', function() {
        alert('Loading more movies...');
        // Implement load more functionality here
    });
});