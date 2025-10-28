// Account page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Tab switching functionality
    const navLinks = document.querySelectorAll('.account-nav a');
    const contentSections = document.querySelectorAll('.content-section');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);

            // Remove active class from all links and sections
            navLinks.forEach(l => l.classList.remove('active'));
            contentSections.forEach(s => s.classList.remove('active'));

            // Add active class to clicked link and corresponding section
            this.classList.add('active');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // Profile form submission
    const profileForm = document.querySelector('.profile-form');
    profileForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);

        console.log('Profile data:', data);
        alert('Profile updated successfully!');
        // In a real implementation, send data to server
    });

    // Settings form submission
    const settingsForm = document.querySelector('.settings-form');
    settingsForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);

        console.log('Settings data:', data);
        alert('Settings saved successfully!');
        // In a real implementation, send data to server
    });

    // Booking actions
    const downloadButtons = document.querySelectorAll('.download-ticket');
    const cancelButtons = document.querySelectorAll('.cancel-booking');

    downloadButtons.forEach(button => {
        button.addEventListener('click', function() {
            alert('Downloading ticket...');
            // In a real implementation, trigger download
        });
    });

    cancelButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (confirm('Are you sure you want to cancel this booking?')) {
                // In a real implementation, send cancellation request to server
                this.closest('.booking-item').remove();
                alert('Booking cancelled successfully!');
            }
        });
    });

    // Remove favorite functionality
    const removeFavoriteButtons = document.querySelectorAll('.remove-favorite');
    removeFavoriteButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (confirm('Remove from favorites?')) {
                this.closest('.favorite-movie').remove();
                alert('Removed from favorites!');
            }
        });
    });

    // Logout functionality
    const logoutLink = document.querySelector('a[href="#logout"]');
    logoutLink.addEventListener('click', function(e) {
        e.preventDefault();
        if (confirm('Are you sure you want to logout?')) {
            // In a real implementation, clear session and redirect
            alert('Logged out successfully!');
            window.location.href = '../index.html';
        }
    });
});