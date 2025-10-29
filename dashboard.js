// Dashboard functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check authentication
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }

    // Display user info
    document.getElementById('userName').textContent = 'Welcome, ' + currentUser.name;
    document.getElementById('userEmail').textContent = currentUser.email;

    // Load user profile data
    loadProfile();
    loadDoshaResults();
});

function showSection(sectionName) {
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(s => s.classList.add('hidden'));

    // Show selected section
    const section = document.getElementById(sectionName + '-section');
    if (section) {
        section.classList.remove('hidden');
    }

    // If assessment section is shown, initialize it
    if (sectionName === 'assessment') {
        initializeAssessment();
    }

    // Update nav buttons
    const navBtns = document.querySelectorAll('.nav-btn');
    navBtns.forEach(btn => {
        btn.style.background = 'rgba(255, 255, 255, 0.2)';
        if (btn.textContent.toLowerCase().includes(sectionName)) {
            btn.style.background = 'rgba(255, 255, 255, 0.3)';
        }
    });
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        sessionStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    }
}

function loadProfile() {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    const userProfile = JSON.parse(localStorage.getItem('profile_' + currentUser.id) || '{}');

    document.getElementById('profile-name').value = userProfile.name || currentUser.name;
    document.getElementById('profile-email').value = userProfile.email || currentUser.email;
    document.getElementById('profile-dob').value = userProfile.dob || '';
    document.getElementById('profile-gender').value = userProfile.gender || '';
}

function saveProfile() {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    
    const profileData = {
        name: document.getElementById('profile-name').value,
        email: document.getElementById('profile-email').value,
        dob: document.getElementById('profile-dob').value,
        gender: document.getElementById('profile-gender').value
    };

    localStorage.setItem('profile_' + currentUser.id, JSON.stringify(profileData));
    alert('Profile saved successfully!');
}

function loadDoshaResults() {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    const doshaData = JSON.parse(localStorage.getItem('dosha_' + currentUser.id));

    if (doshaData) {
        document.getElementById('dosha-summary').style.display = 'block';
        displayDoshaResults(doshaData);
    }
}

function displayDoshaResults(doshaData) {
    const doshaDiv = document.getElementById('dosha-display');
    const doshaType = doshaData.primary;
    
    doshaDiv.innerHTML = `
        <div class="dosha-result dosha-${doshaType}">
            <div class="dosha-title">Your Dosha: ${doshaType.toUpperCase()}</div>
            <div class="dosha-description">
                ${getDoshaDescription(doshaType)}
            </div>
        </div>
        
        <div style="margin-top: 20px;">
            <h3>Your Dosha Breakdown</h3>
            <p><strong>Vata:</strong> ${doshaData.vata}%</p>
            <p><strong>Pitta:</strong> ${doshaData.pitta}%</p>
            <p><strong>Kapha:</strong> ${doshaData.kapha}%</p>
        </div>
    `;
}

function getDoshaDescription(doshaType) {
    const descriptions = {
        vata: 'Vata represents the elements of air and space. Vata-dominant people are energetic, creative, and spontaneous. They love excitement and new experiences.',
        pitta: 'Pitta represents the elements of fire and water. Pitta-dominant people are intelligent, focused, and driven. They have strong digestion and tend to be natural leaders.',
        kapha: 'Kapha represents the elements of earth and water. Kapha-dominant people are stable, grounded, and compassionate. They have excellent stamina and good memory.'
    };
    return descriptions[doshaType.toLowerCase()] || '';
}

function viewActivity(type) {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    const doshaData = JSON.parse(localStorage.getItem('dosha_' + currentUser.id));
    
    if (!doshaData) {
        alert('Please complete your Prakruti assessment first to get personalized activities!');
        showSection('assessment');
        return;
    }

    const activities = getActivitiesForDosha(doshaData.primary, type);
    
    // Create a modal or navigate to activity details
    showActivityDetails(type, activities);
}

function getActivitiesForDosha(dosha, type) {
    // Simplified activity database
    const activities = {
        vata: {
            yoga: [
                'Slow and grounding yoga poses',
                'Gentle stretching sessions',
                'Restorative yoga for 15-20 minutes',
                'Focus on balance and stability'
            ],
            exercise: [
                'Moderate cardio (30 minutes)',
                'Walking in nature',
                'Swimming',
                'Avoid high-intensity workouts'
            ],
            routine: [
                'Wake up: 7 AM',
                'Morning: Meditation (10 min)',
                'Breakfast: 8 AM',
                'Midday: Gentle exercise',
                'Dinner: 6 PM',
                'Sleep: 10 PM'
            ]
        },
        pitta: {
            yoga: [
                'Cooling yoga poses',
                'Moon salutations',
                'Forward folds',
                'Cooling breathwork'
            ],
            exercise: [
                'Swimming',
                'Moderate intensity workouts',
                'Avoid peak sun exposure',
                'Evening walks'
            ],
            routine: [
                'Wake up: 6:30 AM',
                'Morning: Cool shower',
                'Breakfast: 7:30 AM',
                'Workout: Evening',
                'Dinner: 7 PM',
                'Sleep: 10:30 PM'
            ]
        },
        kapha: {
            yoga: [
                'Vigorous yoga practices',
                'Fast-paced flow sequences',
                'Standing poses',
                'Energizing breathwork'
            ],
            exercise: [
                'High-intensity workouts',
                'Running or jogging',
                'Aerobic exercises',
                'Strength training'
            ],
            routine: [
                'Wake up: 5:30 AM',
                'Morning: Energetic workout',
                'Breakfast: 7 AM',
                'Afternoon: Keep active',
                'Dinner: 6 PM',
                'Sleep: 10 PM'
            ]
        }
    };

    return activities[dosha.toLowerCase()][type] || [];
}

function showActivityDetails(type, activities) {
    const activityNames = {
        yoga: 'Yoga Routine',
        exercise: 'Exercise Schedule',
        routine: 'Daily Schedule',
        todo: 'To-Do & Reminders'
    };

    let content = `<h3>${activityNames[type]}</h3><ul style="list-style: none; padding: 0;">`;
    activities.forEach(activity => {
        content += `<li style="padding: 10px; background: #f3f4f6; margin: 10px 0; border-radius: 8px;">${activity}</li>`;
    });
    content += '</ul>';

    alert(content.replace(/<[^>]*>/g, '\n').replace(/\n\n+/g, '\n'));
}

// Food tracking
let currentFoodRating = 0;

function rateFood(rating) {
    currentFoodRating = rating;
    const stars = document.querySelectorAll('.star');
    stars.forEach((star, index) => {
        if (index < rating) {
            star.textContent = '★';
            star.classList.add('active');
        } else {
            star.textContent = '☆';
            star.classList.remove('active');
        }
    });
}

function saveFood() {
    const foodItem = document.getElementById('food-item').value;
    const mealTime = document.getElementById('meal-time').value;
    
    if (!foodItem) {
        alert('Please enter a food item!');
        return;
    }

    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    const foodEntries = JSON.parse(localStorage.getItem('food_' + currentUser.id) || '[]');
    
    foodEntries.push({
        food: foodItem,
        time: mealTime,
        rating: currentFoodRating,
        date: new Date().toISOString()
    });

    localStorage.setItem('food_' + currentUser.id, JSON.stringify(foodEntries));
    
    alert('Food entry saved!');
    document.getElementById('food-item').value = '';
    document.getElementById('meal-time').value = '';
    currentFoodRating = 0;
    rateFood(0);
}

