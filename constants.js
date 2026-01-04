// Data rekomendasi tidur berdasarkan usia
const sleepRecommendations = {
    newborn: { min: 14, max: 17, ageRange: "0-3 months", description: "Newborns" },
    infant: { min: 12, max: 16, ageRange: "4-12 months", description: "Infants" },
    toddler: { min: 11, max: 14, ageRange: "1-2 years", description: "Toddlers" },
    preschooler: { min: 10, max: 13, ageRange: "3-5 years", description: "Preschoolers" },
    schoolAge: { min: 9, max: 12, ageRange: "6-12 years", description: "School Age Children" },
    teenager: { min: 8, max: 10, ageRange: "13-18 years", description: "Teenagers" },
    adult: { min: 7, max: 9, ageRange: "19-64 years", description: "Adults" },
    senior: { min: 7, max: 8, ageRange: "65+ years", description: "Older Adults" }
};