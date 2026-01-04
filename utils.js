// Fungsi untuk mendapatkan kategori usia
function getAgeCategory(age) {
    if (age <= 0.25) return 'newborn';
    if (age <= 1) return 'infant';
    if (age <= 2) return 'toddler';
    if (age <= 5) return 'preschooler';
    if (age <= 12) return 'schoolAge';
    if (age <= 18) return 'teenager';
    if (age <= 64) return 'adult';
    return 'senior';
}

// Fungsi helper untuk format time
function formatTime(timeString) {
    if (!timeString) return 'N/A';
    const [hours, minutes] = timeString.split(':');
    return `${hours}:${minutes}`;
}

// Fungsi helper untuk sleep goal text
function getSleepGoalText(goal) {
    const goals = {
        'more-energy': 'Get more energy',
        'better-schedule': 'Fix sleep schedule',
        'deep-sleep': 'Improve sleep quality',
        'wake-up-easier': 'Wake up easier',
        'other': 'Other'
    };
    return goals[goal] || goal || 'Not specified';
}

// Fungsi untuk rating stars
function getRatingStars(rating) {
    if (!rating) return 'N/A';
    const num = parseInt(rating);
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        stars += i <= num ? '★' : '☆';
    }
    return stars + ` (${rating}/5)`;
}

// Fungsi untuk memberikan tips berdasarkan usia
function getAgeSpecificTips(age, actualHours, recommendation) {
    let tips = "<br><br><strong>💡 Tips for your age group:</strong><ul style='margin-top: 5px; padding-left: 20px;'>";
    
    if (age <= 12) {
        tips += "<li>Consistent bedtime routine is key</li>";
        tips += "<li>Limit screen time 1 hour before bed</li>";
        tips += "<li>Make sure bedroom is dark and quiet</li>";
    } else if (age <= 18) {
        tips += "<li>Try to avoid late-night studying</li>";
        tips += "<li>Keep weekends sleep schedule within 2 hours of weekdays</li>";
        tips += "<li>Reduce caffeine intake, especially after 3 PM</li>";
    } else if (age <= 64) {
        tips += "<li>Regular exercise helps, but not right before bed</li>";
        tips += "<li>Manage stress with relaxation techniques</li>";
        tips += "<li>Limit alcohol as it disrupts sleep quality</li>";
    } else {
        tips += "<li>Short naps (20-30 min) can help, but avoid long naps</li>";
        tips += "<li>Get morning sunlight to regulate circadian rhythm</li>";
        tips += "<li>Stay hydrated but reduce fluids before bedtime</li>";
    }
    
    if (actualHours < recommendation.min) {
        tips += "<li>Try going to bed 15 minutes earlier each night until you reach your target</li>";
    } else if (actualHours > recommendation.max) {
        tips += "<li>Consider setting a consistent wake-up time, even on weekends</li>";
    }
    
    tips += "</ul>";
    return tips;
}

// Fungsi untuk tips dalam list (versi sederhana)
function getAgeSpecificTipsList(age) {
    let tips = '';
    
    if (age <= 12) {
        tips = '<li>Consistent bedtime routine</li><li>Limit screen time before bed</li><li>Dark and quiet bedroom</li>';
    } else if (age <= 18) {
        tips = '<li>Avoid late-night studying</li><li>Consistent weekend schedule</li><li>Reduce caffeine after 3 PM</li>';
    } else if (age <= 64) {
        tips = '<li>Regular exercise</li><li>Stress management</li><li>Limit alcohol</li>';
    } else {
        tips = '<li>Short naps (20-30 min)</li><li>Morning sunlight</li><li>Manage fluids before bed</li>';
    }
    
    return tips;
}