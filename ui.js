// FUNGSI UNTUK MENAMPILKAN SEMUA DATA DI POPUP
function showAllDataPopup() {
    if (!userProfile) {
        alert("No data available. Please fill the profile form first.");
        return;
    }
    
    const modal = document.getElementById('dataModal');
    const modalContent = document.getElementById('modalContent');
    
    let html = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 30px;">
            <!-- Kolom Kiri: Profile & Calculation -->
            <div>
                <!-- Profile Card -->
                <div style="background: #f8f9fa; padding: 20px; border-radius: 10px; margin-bottom: 20px; border-left: 4px solid var(--primary);">
                    <h3 style="color: var(--primary); margin-bottom: 15px;">
                        <i class="fas fa-user-circle"></i> Profile Information
                    </h3>
                    <table style="width: 100%;">
                        <tr>
                            <td style="padding: 8px 0; border-bottom: 1px solid #eee;"><strong>Age:</strong></td>
                            <td style="padding: 8px 0; border-bottom: 1px solid #eee; text-align: right;">${userProfile.age} years</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px 0; border-bottom: 1px solid #eee;"><strong>Gender:</strong></td>
                            <td style="padding: 8px 0; border-bottom: 1px solid #eee; text-align: right;">${userProfile.gender || 'Not specified'}</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px 0; border-bottom: 1px solid #eee;"><strong>Sleep Goal:</strong></td>
                            <td style="padding: 8px 0; border-bottom: 1px solid #eee; text-align: right;">${getSleepGoalText(userProfile.sleepGoal)}</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px 0;"><strong>Age Category:</strong></td>
                            <td style="padding: 8px 0; text-align: right;">${userProfile.ageCategory}</td>
                        </tr>
                    </table>
                </div>
                
                <!-- Sleep Calculation Card -->
                ${sleepCalculation ? `
                <div style="background: #f0f7ff; padding: 20px; border-radius: 10px; border-left: 4px solid #4A6FA5;">
                    <h3 style="color: #4A6FA5; margin-bottom: 15px;">
                        <i class="fas fa-moon"></i> Sleep Calculation
                    </h3>
                    <table style="width: 100%;">
                        <tr>
                            <td style="padding: 8px 0; border-bottom: 1px solid #ddd;"><strong>Bedtime:</strong></td>
                            <td style="padding: 8px 0; border-bottom: 1px solid #ddd; text-align: right;">${formatTime(sleepCalculation.bedtime)}</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px 0; border-bottom: 1px solid #ddd;"><strong>Wake-up Time:</strong></td>
                            <td style="padding: 8px 0; border-bottom: 1px solid #ddd; text-align: right;">${formatTime(sleepCalculation.waketime)}</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px 0;"><strong>Sleep Duration:</strong></td>
                            <td style="padding: 8px 0; text-align: right; font-weight: bold; color: #166088;">
                                ${sleepCalculation.sleepHours}h ${sleepCalculation.sleepMinutes}m
                            </td>
                        </tr>
                    </table>
                </div>
                ` : '<p style="color: #666; text-align: center;">No sleep calculation yet</p>'}
            </div>
            
            <!-- Kolom Kanan: Recommendations & Feedback -->
            <div>
                <!-- Recommendations Card -->
                ${userProfile.age ? `
                <div style="background: #e8f5e9; padding: 20px; border-radius: 10px; margin-bottom: 20px; border-left: 4px solid #00b894;">
                    <h3 style="color: #00b894; margin-bottom: 15px;">
                        <i class="fas fa-star"></i> Recommendations
                    </h3>
                    ${getRecommendationsHTML()}
                </div>
                ` : ''}
                
                <!-- Feedback Card -->
                ${userFeedback ? `
                <div style="background: #fff3cd; padding: 20px; border-radius: 10px; border-left: 4px solid #ffc107;">
                    <h3 style="color: #ffc107; margin-bottom: 15px;">
                        <i class="fas fa-comment-dots"></i> Your Feedback
                    </h3>
                    ${getFeedbackHTML()}
                </div>
                ` : '<p style="color: #666; text-align: center;">No feedback submitted yet</p>'}
            </div>
        </div>
        
        <!-- Summary Stats -->
        <div style="background: linear-gradient(135deg, #667eea, #764ba2); color: white; 
                    padding: 20px; border-radius: 10px; margin-top: 30px; text-align: center;">
            <h3 style="margin-bottom: 15px;">Session Summary</h3>
            <div style="display: flex; justify-content: space-around;">
                <div>
                    <div style="font-size: 2rem; font-weight: bold;">${userProfile ? '✓' : '✗'}</div>
                    <div>Profile</div>
                </div>
                <div>
                    <div style="font-size: 2rem; font-weight: bold;">${sleepCalculation ? '✓' : '✗'}</div>
                    <div>Calculation</div>
                </div>
                <div>
                    <div style="font-size: 2rem; font-weight: bold;">${userFeedback ? '✓' : '✗'}</div>
                    <div>Feedback</div>
                </div>
                <div>
                    <div style="font-size: 2rem; font-weight: bold;">${userProfile?.age || 'N/A'}</div>
                    <div>Age</div>
                </div>
            </div>
        </div>
        
        <div style="background: #f8f9fa; padding: 15px; border-radius: 8px; margin-top: 20px; font-size: 0.9rem; color: #666;">
            <i class="fas fa-info-circle"></i> 
            <strong>Note:</strong> This data is temporary and will be lost when you refresh or close this page.
            ${userFeedback ? 'Thank you for your valuable feedback!' : 'Please submit your feedback to complete the session.'}
        </div>
    `;
    
    modalContent.innerHTML = html;
    modal.style.display = 'flex';
    
    // Close dropdown jika terbuka
    closeDropdown();
}

// Fungsi untuk mendapatkan rekomendasi HTML
function getRecommendationsHTML() {
    if (!userProfile || !userProfile.age) return '';
    
    const category = getAgeCategory(userProfile.age);
    const recommendation = sleepRecommendations[category];
    
    return `
        <p><strong>For ${userProfile.age} years (${recommendation.description}):</strong></p>
        <p style="background: white; padding: 10px; border-radius: 5px; text-align: center; margin: 10px 0;">
            <span style="font-size: 1.5rem; color: #166088; font-weight: bold;">
                ${recommendation.min} - ${recommendation.max} hours
            </span><br>
            <small>Recommended sleep duration</small>
        </p>
        <p><strong>Tips:</strong></p>
        <ul style="padding-left: 20px; margin-top: 5px;">
            ${getAgeSpecificTipsList(userProfile.age)}
        </ul>
    `;
}

// FUNGSI DROPDOWN
function toggleDropdown() {
    const dropdown = document.getElementById('moreOptionsMenu');
    const button = document.getElementById('moreOptionsBtn');
    
    if (dropdown.style.display === 'block') {
        dropdown.style.display = 'none';
        button.querySelector('p').innerHTML = 'Other actions ▼';
    } else {
        dropdown.style.display = 'block';
        button.querySelector('p').innerHTML = 'Other actions ▲';
        
        // Tutup dropdown jika klik di luar
        setTimeout(() => {
            document.addEventListener('click', closeDropdownOnClickOutside);
        }, 10);
    }
}

function closeDropdown() {
    const dropdown = document.getElementById('moreOptionsMenu');
    const button = document.getElementById('moreOptionsBtn');
    
    if (dropdown) dropdown.style.display = 'none';
    if (button) button.querySelector('p').innerHTML = 'Other actions ▼';
    document.removeEventListener('click', closeDropdownOnClickOutside);
}

function closeDropdownOnClickOutside(event) {
    const dropdown = document.getElementById('moreOptionsMenu');
    const button = document.getElementById('moreOptionsBtn');
    
    if (dropdown && button) {
        if (!dropdown.contains(event.target) && !button.contains(event.target)) {
            closeDropdown();
        }
    }
}

// NAVIGASI FUNCTIONS (TOMBOL TIDAK HILANG)
function goToEducation() {
    // Scroll ke Education section (TOMBOLL TETAP ADA)
    document.querySelector('#education').scrollIntoView({ behavior: 'smooth' });
    
    // Close dropdown
    closeDropdown();
    
    // Optional: Highlight section
    setTimeout(() => {
        const educationSection = document.getElementById('education');
        educationSection.style.transition = 'background-color 0.5s';
        educationSection.style.backgroundColor = '#f0f7ff';
        setTimeout(() => {
            educationSection.style.backgroundColor = '';
        }, 2000);
    }, 500);
}

function goToFeatures() {
    // Scroll ke Features section (TOMBOLL TETAP ADA)
    document.querySelector('#features').scrollIntoView({ behavior: 'smooth' });
    
    // Close dropdown
    closeDropdown();
    
    // Optional: Highlight section
    setTimeout(() => {
        const featuresSection = document.getElementById('features');
        featuresSection.style.transition = 'background-color 0.5s';
        featuresSection.style.backgroundColor = '#e8f5e9';
        setTimeout(() => {
            featuresSection.style.backgroundColor = '';
        }, 2000);
    }, 500);
}

// Fungsi untuk close modal
function closeModal() {
    document.getElementById('dataModal').style.display = 'none';
    // Close dropdown jika terbuka
    closeDropdown();
}