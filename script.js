// INISIALISASI
document.addEventListener('DOMContentLoaded', function() {
    console.log("DOM fully loaded");
    
    // Reset semua variable (pastikan kosong saat halaman dimuat)
    userProfile = null;
    sleepCalculation = null;
    userFeedback = null;
    isFirstCalculation = true;
    
    // Setup event listener untuk form profile
    const profileForm = document.getElementById('profileForm');
    if (profileForm) {
        profileForm.addEventListener('submit', saveProfile, false);
    }
    
    // Setup event listener untuk feedback form
    const feedbackForm = document.getElementById('finalFeedbackForm');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', submitFinalFeedback, false);
    }
    
    // Setup event listener untuk dropdown button
    const moreOptionsBtn = document.getElementById('moreOptionsBtn');
    if (moreOptionsBtn) {
        moreOptionsBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleDropdown();
        });
    }
    
    // Star rating system
    document.querySelectorAll('.star').forEach(star => {
        star.addEventListener('click', function() {
            const value = this.getAttribute('data-value');
            const ratingInput = document.getElementById('rating');
            if (ratingInput) ratingInput.value = value;
            
            // Update tampilan bintang
            document.querySelectorAll('.star').forEach((s, index) => {
                s.textContent = index < value ? '★' : '☆';
                s.style.color = index < value ? '#FFD700' : '#ccc';
            });
        });
    });
});