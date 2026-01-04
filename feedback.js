// VARIABLE GLOBAL untuk menyimpan data sementara
let userFeedback = null;

// SUBMIT FEEDBACK AKHIR
function submitFinalFeedback(event) {
    if (event) event.preventDefault();
    
    // Kumpulkan data feedback
    const usefulness = document.getElementById('usefulness').value;
    const accuracy = document.querySelector('input[name="accuracy"]:checked')?.value;
    const recommend = document.querySelector('input[name="recommend"]:checked')?.value;
    const suggestions = document.getElementById('suggestions').value;
    const rating = document.getElementById('rating').value;
    
    // Validasi
    if (!usefulness || !accuracy || !recommend || !rating) {
        alert('Please fill in all required fields (marked with *)');
        return false;
    }
    
    // Simpan feedback di variable
    userFeedback = {
        usefulness: usefulness,
        accuracy: accuracy,
        recommend: recommend,
        suggestions: suggestions,
        rating: rating,
        submittedAt: new Date()
    };
    
    console.log("Feedback saved:", userFeedback);
    
    // Tampilkan thank you message
    document.getElementById('finalFeedbackForm').style.display = 'none';
    document.getElementById('finalThankYou').style.display = 'block';
    
    // Tampilkan tombol aksi setelah 1 detik
    setTimeout(() => {
        document.getElementById('action-buttons').style.display = 'block';
        document.getElementById('action-buttons').scrollIntoView({ 
            behavior: 'smooth', 
            block: 'nearest' 
        });
    }, 1000);
    
    return false;
}

// Skip feedback
function skipFeedback() {
    const feedbackDiv = document.getElementById('post-calc-feedback');
    if (feedbackDiv) {
        feedbackDiv.style.display = 'none';
    }
    
    // Tampilkan tombol aksi
    document.getElementById('action-buttons').style.display = 'block';
    document.getElementById('action-buttons').scrollIntoView({ 
        behavior: 'smooth', 
        block: 'nearest' 
    });
    
    alert('Thank you for using our sleep calculator!');
}

// Fungsi untuk mendapatkan feedback HTML
function getFeedbackHTML() {
    if (!userFeedback) return '';
    
    return `
        <table style="width: 100%;">
            <tr>
                <td style="padding: 8px 0; border-bottom: 1px solid #ddd;"><strong>Usefulness:</strong></td>
                <td style="padding: 8px 0; border-bottom: 1px solid #ddd; text-align: right;">
                    ${getRatingStars(userFeedback.usefulness)}
                </td>
            </tr>
            <tr>
                <td style="padding: 8px 0; border-bottom: 1px solid #ddd;"><strong>Accuracy:</strong></td>
                <td style="padding: 8px 0; border-bottom: 1px solid #ddd; text-align: right;">
                    ${userFeedback.accuracy}/5
                </td>
            </tr>
            <tr>
                <td style="padding: 8px 0; border-bottom: 1px solid #ddd;"><strong>Recommend:</strong></td>
                <td style="padding: 8px 0; border-bottom: 1px solid #ddd; text-align: right;">
                    ${userFeedback.recommend === 'yes' ? '👍 Yes' : userFeedback.recommend === 'no' ? '👎 No' : '🤔 Maybe'}
                </td>
            </tr>
            <tr>
                <td style="padding: 8px 0;"><strong>Overall Rating:</strong></td>
                <td style="padding: 8px 0; text-align: right;">
                    ${getRatingStars(userFeedback.rating)}
                </td>
            </tr>
        </table>
        ${userFeedback.suggestions ? `
        <div style="margin-top: 15px; padding: 10px; background: white; border-radius: 5px;">
            <strong>Suggestions:</strong><br>
            "${userFeedback.suggestions}"
        </div>
        ` : ''}
    `;
}