// Movies page JavaScript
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

    // Filter functionality
    const applyFiltersBtn = document.getElementById('apply-filters');
    const genreCheckboxes = document.querySelectorAll('.filter-group input[type="checkbox"][value]');
    const languageCheckboxes = document.querySelectorAll('.filter-group input[type="checkbox"][value]');
    const ratingRadios = document.querySelectorAll('.filter-group input[type="radio"][name="rating"]');

    applyFiltersBtn.addEventListener('click', function() {
        const selectedGenres = Array.from(genreCheckboxes).filter(cb => cb.checked).map(cb => cb.value);
        const selectedLanguages = Array.from(languageCheckboxes).filter(cb => cb.checked).map(cb => cb.value);
        const selectedRating = document.querySelector('.filter-group input[type="radio"][name="rating"]:checked')?.value;

        console.log('Selected genres:', selectedGenres);
        console.log('Selected languages:', selectedLanguages);
        console.log('Selected rating:', selectedRating);

        // Implement filtering logic here
        alert('Filters applied!');
    });

    // Sort functionality
    const sortSelect = document.getElementById('sort-by');
    sortSelect.addEventListener('change', function() {
        const sortBy = this.value;
        console.log('Sorting by:', sortBy);
        // Implement sorting logic here
        alert(`Sorting by ${sortBy}`);
    });

    // Pagination
    const prevBtn = document.querySelector('.pagination .prev');
    const nextBtn = document.querySelector('.pagination .next');
    let currentPage = 1;
    const totalPages = 10;

    prevBtn.addEventListener('click', function() {
        if (currentPage > 1) {
            currentPage--;
            updatePagination();
        }
    });

    nextBtn.addEventListener('click', function() {
        if (currentPage < totalPages) {
            currentPage++;
            updatePagination();
        }
    });

    function updatePagination() {
        document.querySelector('.pagination span').textContent = `Page ${currentPage} of ${totalPages}`;
        prevBtn.disabled = currentPage === 1;
        nextBtn.disabled = currentPage === totalPages;
    }

    // Movie card interactions
    const movieCards = document.querySelectorAll('.movie-card');
    movieCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});