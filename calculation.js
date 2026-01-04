// VARIABLE GLOBAL untuk menyimpan data sementara
let sleepCalculation = null;
let isFirstCalculation = true;

// FUNGSI SMART DEFAULTS
function setSmartDefaults() {
    console.log("Setting smart defaults for user:", userProfile);
    
    if (!userProfile || !userProfile.age) {
        console.log("No user profile, skipping smart defaults");
        return;
    }
    
    const age = userProfile.age;
    const bedtimeInput = document.getElementById('bedtime');
    const waketimeInput = document.getElementById('waketime');
    
    // Jika input sudah ada nilai, jangan ganti (respect user input)
    if (bedtimeInput && bedtimeInput.value) {
        console.log("Bedtime already has value, not changing");
        return;
    }
    
    // Default bedtime berdasarkan usia (berdasarkan penelitian)
    let defaultBedtime;
    
    if (age <= 5) {
        defaultBedtime = "20:00"; // Balita & anak kecil
    } else if (age <= 12) {
        defaultBedtime = "21:00"; // Anak sekolah
    } else if (age <= 18) {
        defaultBedtime = "23:00"; // Remaja
    } else if (age >= 65) {
        defaultBedtime = "21:30"; // Lansia
    } else {
        defaultBedtime = "22:30"; // Dewasa (19-64)
    }
    
    console.log(`Smart default for age ${age}: ${defaultBedtime}`);
    
    // Hitung wake time (8 jam tidur standar)
    const [bedHour, bedMinute] = defaultBedtime.split(':').map(Number);
    let wakeHour = bedHour + 8;
    if (wakeHour >= 24) wakeHour -= 24;
    
    const defaultWaketime = `${wakeHour.toString().padStart(2, '0')}:${bedMinute.toString().padStart(2, '0')}`;
    
    // Set nilai ke input fields
    bedtimeInput.value = defaultBedtime;
    waketimeInput.value = defaultWaketime;
    
    // Tampilkan suggestion message
    showSuggestionMessage(defaultBedtime, defaultWaketime);
}

// Tampilkan pesan suggestion
function showSuggestionMessage(bedtime, waketime) {
    // Hapus suggestion sebelumnya jika ada
    const existingSuggestion = document.getElementById('timeSuggestion');
    if (existingSuggestion) {
        existingSuggestion.remove();
    }
    
    const bedtimeContainer = document.getElementById('bedtime')?.parentElement;
    if (!bedtimeContainer) return;
    
    const suggestion = document.createElement('div');
    suggestion.id = 'timeSuggestion';
    suggestion.innerHTML = `
        <div style="margin-top: 8px; padding: 10px; background: #f0f7ff; border-radius: 8px; font-size: 0.85rem;">
            <i class="fas fa-lightbulb" style="color: #FFD700; margin-right: 5px;"></i>
            <strong>Suggested for your age:</strong> ${bedtime} to ${waketime} 
            <span style="color: #666;">(8 hours sleep)</span>
            <br>
            <small style="color: #666;">Feel free to change these times</small>
        </div>
    `;
    
    bedtimeContainer.parentNode.insertBefore(suggestion, bedtimeContainer.nextSibling);
}

// FUNGSI HITUNG TIDUR (Dengan tambahan smart defaults)
function calculateSleep() {
    console.log("calculateSleep called");
    console.log("Current userProfile:", userProfile);
    console.log("isFirstCalculation:", isFirstCalculation);
    
    // Cek profil
    if (!userProfile || !userProfile.age) {
        alert('Please fill in your profile first to get personalized recommendations. Click "OK" to go to profile section.');
        
        // Scroll ke profile section
        setTimeout(() => {
            const profileSection = document.getElementById('profile');
            if (profileSection) {
                profileSection.scrollIntoView({ behavior: 'smooth' });
            }
        }, 100);
        
        return;
    }
    
    const bedtime = document.getElementById('bedtime').value;
    const waketime = document.getElementById('waketime').value;

    if (!bedtime || !waketime) {
        alert('Please enter both bedtime and wake-up time');
        return;
    }

    const [bedHour, bedMinute] = bedtime.split(':').map(Number);
    const [wakeHour, wakeMinute] = waketime.split(':').map(Number);

    let bedDate = new Date(2024, 0, 1, bedHour, bedMinute);
    let wakeDate = new Date(2024, 0, 1, wakeHour, wakeMinute);

    if (wakeDate < bedDate) {
        wakeDate.setDate(wakeDate.getDate() + 1);
    }

    const diffMs = wakeDate - bedDate;
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

    // SIMPAN DATA PERHITUNGAN
    sleepCalculation = {
        bedtime: bedtime,
        waketime: waketime,
        sleepHours: diffHours,
        sleepMinutes: diffMinutes,
        calculatedAt: new Date()
    };

    // Dapatkan rekomendasi berdasarkan usia user
    const category = getAgeCategory(userProfile.age);
    const recommendation = sleepRecommendations[category];
    
    let message = `You slept for ${diffHours} hours and ${diffMinutes} minutes. `;
    
    // Evaluasi berdasarkan rekomendasi usia
    if (diffHours >= recommendation.min && diffHours <= recommendation.max) {
        message += `🎉 <strong>Perfect!</strong> This is within the recommended range for ${recommendation.description} (${recommendation.min}-${recommendation.max} hours).`;
    } else if (diffHours < recommendation.min) {
        const deficit = recommendation.min - diffHours;
        message += `😴 <strong>You need more sleep!</strong> ${recommendation.description} need ${recommendation.min}-${recommendation.max} hours. You're about ${deficit} hour${deficit > 1 ? 's' : ''} short.`;
    } else if (diffHours > recommendation.max) {
        const excess = diffHours - recommendation.max;
        message += `⚠️ <strong>You might be oversleeping.</strong> ${recommendation.description} need ${recommendation.min}-${recommendation.max} hours. Try reducing by about ${excess} hour${excess > 1 ? 's' : ''}.`;
    }
    
    // Tambahkan tips berdasarkan usia
    message += getAgeSpecificTips(userProfile.age, diffHours, recommendation);

    document.getElementById('sleepOutput').innerHTML = message;
    document.getElementById('result').style.display = 'block';
    
    // Jika ini HITUNGAN PERTAMA, tampilkan feedback form
    if (isFirstCalculation) {
        // Tampilkan form feedback akhir setelah 1 detik
        setTimeout(() => {
            const feedbackDiv = document.getElementById('post-calc-feedback');
            if (feedbackDiv) {
                feedbackDiv.style.display = 'block';
                feedbackDiv.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'nearest' 
                });
            }
        }, 1000);
        
        // Sembunyikan tombol aksi
        const actionButtons = document.getElementById('action-buttons');
        if (actionButtons) {
            actionButtons.style.display = 'none';
        }
        
        isFirstCalculation = false;
    } 
    // Jika ini HITUNGAN ULANGAN (Calculate Again), langsung tampilkan tombol aksi
    else {
        // Sembunyikan feedback form
        const feedbackDiv = document.getElementById('post-calc-feedback');
        if (feedbackDiv) {
            feedbackDiv.style.display = 'none';
        }
        
        // Tampilkan tombol aksi setelah hasil
        setTimeout(() => {
            const actionButtons = document.getElementById('action-buttons');
            if (actionButtons) {
                actionButtons.style.display = 'block';
                actionButtons.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'nearest' 
                });
            }
        }, 500);
    }
    
    // Tampilkan semua data yang sudah diinput
    console.log("=== ALL INPUT DATA ===");
    console.log("1. Profile:", userProfile);
    console.log("2. Sleep Calculation:", sleepCalculation);
    console.log("3. User Feedback:", userFeedback);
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

// FUNGSI RESET KALKULATOR (Update untuk set defaults lagi)
function resetCalculator() {
    if (confirm("Are you sure you want to calculate again? This will reset your sleep times but keep your profile.")) {
        // Reset form kalkulator
        document.getElementById('bedtime').value = '';
        document.getElementById('waketime').value = '';
        document.getElementById('result').style.display = 'none';
        
        // Set smart defaults lagi jika ada profile
        if (userProfile && userProfile.age) {
            setTimeout(() => {
                setSmartDefaults();
            }, 100);
        }
        
        // Reset sleep calculation data (tapi keep profile)
        sleepCalculation = null;
        
        // Sembunyikan feedback form jika masih terbuka
        const feedbackDiv = document.getElementById('post-calc-feedback');
        if (feedbackDiv) feedbackDiv.style.display = 'none';
        
        // Sembunyikan tombol aksi
        const actionButtons = document.getElementById('action-buttons');
        if (actionButtons) actionButtons.style.display = 'none';
        
        // Reset thank you message
        const thankYouDiv = document.getElementById('finalThankYou');
        if (thankYouDiv) thankYouDiv.style.display = 'none';
        
        // Reset feedback form
        const feedbackForm = document.getElementById('finalFeedbackForm');
        if (feedbackForm) {
            feedbackForm.reset();
            feedbackForm.style.display = 'block';
        }
        
        // Reset star rating
        document.querySelectorAll('.star').forEach(star => {
            star.textContent = '☆';
            star.style.color = '#ccc';
        });
        const ratingInput = document.getElementById('rating');
        if (ratingInput) ratingInput.value = '';
        
        // Close dropdown jika terbuka
        closeDropdown();
        
        // Scroll ke kalkulator
        document.getElementById('bedtime').focus();
        
        alert("Calculator reset! Enter new sleep times to calculate again.");
    }
}

// FUNGSI RESET SEMUA DATA (Update untuk handle suggestion)
function resetAllData() {
    if (confirm("Are you sure you want to reset ALL data? This will delete your profile, sleep calculation, and feedback. You'll need to start from the beginning.")) {
        // Reset semua variable
        userProfile = null;
        sleepCalculation = null;
        userFeedback = null;
        isFirstCalculation = true;
        
        // RESET FORM PROFILE BENAR-BENAR KOSONG
        document.getElementById('userAge').value = '';
        
        // Uncheck semua radio button gender
        document.querySelectorAll('input[name="gender"]').forEach(radio => {
            radio.checked = false;
        });
        
        // Reset select sleep goal
        document.getElementById('sleepGoal').value = '';
        
        // Reset form kalkulator
        document.getElementById('bedtime').value = '';
        document.getElementById('waketime').value = '';
        document.getElementById('result').style.display = 'none';
        
        // Hapus suggestion message
        const suggestion = document.getElementById('timeSuggestion');
        if (suggestion) suggestion.remove();
        
        // Reset feedback form
        const feedbackForm = document.getElementById('finalFeedbackForm');
        if (feedbackForm) {
            feedbackForm.reset();
            feedbackForm.style.display = 'block';
        }
        
        // Reset star rating
        document.querySelectorAll('.star').forEach(star => {
            star.textContent = '☆';
            star.style.color = '#ccc';
        });
        const ratingInput = document.getElementById('rating');
        if (ratingInput) ratingInput.value = '';
        
        // Reset thank you message
        const thankYouDiv = document.getElementById('finalThankYou');
        if (thankYouDiv) thankYouDiv.style.display = 'none';
        
        // Sembunyikan semua section yang muncul setelah save
        document.getElementById('profileForm').style.display = 'block';
        document.getElementById('profileSaved').style.display = 'none';
        document.getElementById('userProfileInfo').style.display = 'none';
        document.getElementById('post-calc-feedback').style.display = 'none';
        document.getElementById('action-buttons').style.display = 'none';
        
        // Close dropdown jika terbuka
        closeDropdown();
        
        // Scroll ke profile section
        document.querySelector('#profile').scrollIntoView({ behavior: 'smooth' });
        
        alert("All data has been reset! Please fill in your profile to start over.");
    }
}