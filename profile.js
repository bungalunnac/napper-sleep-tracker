// VARIABLE GLOBAL untuk menyimpan data sementara
let userProfile = null;

// FUNGSI SAVE PROFILE
function saveProfile(event) {
    if (event) event.preventDefault();
    
    const ageInput = document.getElementById('userAge');
    if (!ageInput) return;
    
    const age = parseInt(ageInput.value);
    if (isNaN(age) || age < 1 || age > 120) {
        alert('Please enter a valid age (1-120)');
        return;
    }
    
    const gender = document.querySelector('input[name="gender"]:checked')?.value || '';
    const sleepGoal = document.getElementById('sleepGoal')?.value || '';
    
    // SIMPAN DI VARIABLE
    userProfile = {
        age: age,
        gender: gender,
        sleepGoal: sleepGoal,
        ageCategory: getAgeCategory(age),
        savedAt: new Date()
    };
    
    console.log("Profile saved to variable:", userProfile);
    
    // Tampilkan konfirmasi
    const profileForm = document.getElementById('profileForm');
    const profileSaved = document.getElementById('profileSaved');
    
    if (profileForm) profileForm.style.display = 'none';
    if (profileSaved) {
        profileSaved.style.display = 'block';
        
        // Tampilkan rekomendasi
        const recommendation = sleepRecommendations[userProfile.ageCategory];
        const ageRecElement = document.getElementById('ageRecommendation');
        if (ageRecElement) {
            ageRecElement.innerHTML = `
                Based on your age (<strong>${age} years</strong>), 
                recommended sleep is <strong>${recommendation.min}-${recommendation.max} hours</strong> 
                (${recommendation.description})
            `;
        }
    }
    
    // Update tampilan profil di tracker
    updateProfileDisplay();
    
    // Scroll ke tracker section
    setTimeout(() => {
        const trackerSection = document.getElementById('tracker');
        if (trackerSection) {
            trackerSection.scrollIntoView({ behavior: 'smooth' });
        }
    }, 500);
    
    return false;
}

// UPDATE TAMPILAN PROFIL DI TRACKER
function updateProfileDisplay() {
    if (!userProfile || !userProfile.age) {
        console.log("No profile data in variable");
        return;
    }
    
    const category = getAgeCategory(userProfile.age);
    const recommendation = sleepRecommendations[category];
    
    // Tampilkan info profil di tracker
    const profileInfo = document.getElementById('userProfileInfo');
    const ageDisplay = document.getElementById('userAgeDisplay');
    const sleepDisplay = document.getElementById('recommendedSleepDisplay');
    
    if (profileInfo) profileInfo.style.display = 'block';
    if (ageDisplay) {
        ageDisplay.innerHTML = `<strong>Age:</strong> ${userProfile.age} years (${recommendation.description})`;
    }
    if (sleepDisplay) {
        sleepDisplay.innerHTML = `<strong>Recommended sleep:</strong> ${recommendation.min}-${recommendation.max} hours`;
    }
}

// EDIT PROFIL
function editProfile() {
    if (!userProfile) return;
    
    // Scroll ke form profil
    document.querySelector('#profile').scrollIntoView({ behavior: 'smooth' });
    
    // Isi form dengan data yang ada
    const ageInput = document.getElementById('userAge');
    if (ageInput) ageInput.value = userProfile.age;
    
    if (userProfile.gender) {
        const genderRadio = document.querySelector(`input[name="gender"][value="${userProfile.gender}"]`);
        if (genderRadio) genderRadio.checked = true;
    }
    
    const sleepGoalSelect = document.getElementById('sleepGoal');
    if (sleepGoalSelect && userProfile.sleepGoal) {
        sleepGoalSelect.value = userProfile.sleepGoal;
    }
    
    // Reset tampilan
    const profileForm = document.getElementById('profileForm');
    const profileSaved = document.getElementById('profileSaved');
    
    if (profileForm) profileForm.style.display = 'block';
    if (profileSaved) profileSaved.style.display = 'none';
    
    // Close dropdown jika terbuka
    closeDropdown();
}

// FUNGSI SAVE PROFILE (update untuk panggil smart defaults)
function saveProfile(event) {
    if (event) event.preventDefault();
    
    const ageInput = document.getElementById('userAge');
    if (!ageInput) return;
    
    const age = parseInt(ageInput.value);
    if (isNaN(age) || age < 1 || age > 120) {
        alert('Please enter a valid age (1-120)');
        return;
    }
    
    const gender = document.querySelector('input[name="gender"]:checked')?.value || '';
    const sleepGoal = document.getElementById('sleepGoal')?.value || '';
    
    // SIMPAN DI VARIABLE
    userProfile = {
        age: age,
        gender: gender,
        sleepGoal: sleepGoal,
        ageCategory: getAgeCategory(age),
        savedAt: new Date()
    };
    
    console.log("Profile saved to variable:", userProfile);
    
    // Tampilkan konfirmasi
    const profileForm = document.getElementById('profileForm');
    const profileSaved = document.getElementById('profileSaved');
    
    if (profileForm) profileForm.style.display = 'none';
    if (profileSaved) {
        profileSaved.style.display = 'block';
        
        // Tampilkan rekomendasi
        const recommendation = sleepRecommendations[userProfile.ageCategory];
        const ageRecElement = document.getElementById('ageRecommendation');
        if (ageRecElement) {
            ageRecElement.innerHTML = `
                Based on your age (<strong>${age} years</strong>), 
                recommended sleep is <strong>${recommendation.min}-${recommendation.max} hours</strong> 
                (${recommendation.description})
            `;
        }
    }
    
    // Update tampilan profil di tracker
    updateProfileDisplay();
    
    // SETELAH profile disimpan, set smart defaults di calculator
    setTimeout(() => {
        setSmartDefaults();
    }, 300);
    
    // Scroll ke tracker section
    setTimeout(() => {
        const trackerSection = document.getElementById('tracker');
        if (trackerSection) {
            trackerSection.scrollIntoView({ behavior: 'smooth' });
        }
    }, 500);
    
    return false;
}