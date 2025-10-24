// FitTrack App - Main JavaScript File

class FitTrack {
    constructor() {
        this.workouts = this.loadWorkouts();
        this.currentSetCount = 1;
        this.init();
    }

    init() {
        this.setupTabs();
        this.setupWorkoutForm();
        this.updateDashboard();
        this.renderHistory();
        this.renderAnalytics();
    }

    // Local Storage Methods
    loadWorkouts() {
        const workouts = localStorage.getItem('fittrack-workouts');
        return workouts ? JSON.parse(workouts) : [];
    }

    saveWorkouts() {
        localStorage.setItem('fittrack-workouts', JSON.stringify(this.workouts));
    }

    // Tab Navigation
    setupTabs() {
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetTab = link.getAttribute('data-tab');
                this.switchTab(targetTab);
            });
        });
    }

    switchTab(tabName) {
        // Update nav links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

        // Update tab content
        document.querySelectorAll('.tab-content').forEach(tab => {
            tab.classList.remove('active');
        });
        document.getElementById(tabName).classList.add('active');

        // Update content if needed
        if (tabName === 'history') {
            this.renderHistory();
        } else if (tabName === 'analytics') {
            this.renderAnalytics();
        } else if (tabName === 'dashboard') {
            this.updateDashboard();
        }
    }

    // Workout Form Setup
    setupWorkoutForm() {
        const form = document.getElementById('workoutForm');
        const addSetBtn = document.getElementById('addSetBtn');

        addSetBtn.addEventListener('click', () => this.addSet());
        form.addEventListener('submit', (e) => this.handleWorkoutSubmit(e));
    }

    addSet() {
        this.currentSetCount++;
        const setsContainer = document.getElementById('setsContainer');
        const setItem = document.createElement('div');
        setItem.className = 'set-item';
        setItem.innerHTML = `
            <div class="set-inputs">
                <div class="input-group">
                    <label>Set ${this.currentSetCount}</label>
                    <input type="number" class="set-reps" placeholder="Ponavljanja" min="1" required>
                    <input type="number" class="set-weight" placeholder="Težina (kg)" min="0" step="0.5" required>
                </div>
            </div>
            <button type="button" class="remove-set-btn" onclick="this.parentElement.remove()">Ukloni Set</button>
        `;
        setsContainer.appendChild(setItem);
    }

    handleWorkoutSubmit(e) {
        e.preventDefault();

        const exerciseName = document.getElementById('exerciseName').value;
        const muscleGroup = document.getElementById('muscleGroup').value;
        const notes = document.getElementById('notes').value;

        // Collect all sets
        const sets = [];
        const setItems = document.querySelectorAll('.set-item');
        setItems.forEach(item => {
            const reps = parseInt(item.querySelector('.set-reps').value);
            const weight = parseFloat(item.querySelector('.set-weight').value);
            sets.push({ reps, weight });
        });

        // Create workout object
        const workout = {
            id: Date.now(),
            exerciseName,
            muscleGroup,
            sets,
            notes,
            date: new Date().toISOString()
        };

        // Save workout
        this.workouts.unshift(workout);
        this.saveWorkouts();

        // Show success message
        alert('Vežba uspešno sačuvana! 💪');

        // Reset form
        e.target.reset();
        this.resetSets();

        // Update dashboard
        this.updateDashboard();
    }

    resetSets() {
        this.currentSetCount = 1;
        const setsContainer = document.getElementById('setsContainer');
        setsContainer.innerHTML = `
            <h3>Setovi</h3>
            <div class="set-item">
                <div class="set-inputs">
                    <div class="input-group">
                        <label>Set 1</label>
                        <input type="number" class="set-reps" placeholder="Ponavljanja" min="1" required>
                        <input type="number" class="set-weight" placeholder="Težina (kg)" min="0" step="0.5" required>
                    </div>
                </div>
            </div>
        `;
    }

    // Dashboard Methods
    updateDashboard() {
        this.updateStats();
        this.updateRecentWorkouts();
    }

    updateStats() {
        const totalWorkouts = this.workouts.length;
        const thisWeek = this.getThisWeekWorkouts();
        const streak = this.calculateStreak();
        const totalSets = this.workouts.reduce((sum, w) => sum + w.sets.length, 0);

        document.getElementById('totalWorkouts').textContent = totalWorkouts;
        document.getElementById('thisWeek').textContent = thisWeek;
        document.getElementById('streak').textContent = streak;
        document.getElementById('totalSets').textContent = totalSets;
    }

    getThisWeekWorkouts() {
        const now = new Date();
        const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        return this.workouts.filter(w => new Date(w.date) > weekAgo).length;
    }

    calculateStreak() {
        if (this.workouts.length === 0) return 0;

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        let streak = 0;
        let currentDate = new Date(today);

        for (let i = 0; i < 365; i++) {
            const hasWorkout = this.workouts.some(w => {
                const workoutDate = new Date(w.date);
                workoutDate.setHours(0, 0, 0, 0);
                return workoutDate.getTime() === currentDate.getTime();
            });

            if (hasWorkout) {
                streak++;
                currentDate.setDate(currentDate.getDate() - 1);
            } else {
                if (i === 0) {
                    // Check yesterday if no workout today
                    currentDate.setDate(currentDate.getDate() - 1);
                    continue;
                }
                break;
            }
        }

        return streak;
    }

    updateRecentWorkouts() {
        const recentContainer = document.getElementById('recentWorkouts');
        const recentWorkouts = this.workouts.slice(0, 5);

        if (recentWorkouts.length === 0) {
            recentContainer.innerHTML = '<p class="empty-state">Nemaš još vežbi. Dodaj prvu vežbu! 💪</p>';
            return;
        }

        recentContainer.innerHTML = recentWorkouts.map(workout => `
            <div class="recent-item">
                <div class="recent-header">
                    <span class="recent-name">${workout.exerciseName}</span>
                    <span class="recent-date">${this.formatDate(workout.date)}</span>
                </div>
                <div class="recent-details">
                    ${workout.sets.length} setova • ${this.calculateTotalVolume(workout.sets)} kg ukupan volumen
                </div>
                <span class="muscle-badge">${this.getMuscleGroupName(workout.muscleGroup)}</span>
            </div>
        `).join('');
    }

    // History Methods
    renderHistory() {
        const historyList = document.getElementById('historyList');
        const filterSelect = document.getElementById('filterMuscleGroup');

        // Setup filter
        filterSelect.removeEventListener('change', this.handleFilterChange);
        filterSelect.addEventListener('change', () => this.renderHistory());

        const filter = filterSelect.value;
        let filteredWorkouts = this.workouts;

        if (filter !== 'all') {
            filteredWorkouts = this.workouts.filter(w => w.muscleGroup === filter);
        }

        if (filteredWorkouts.length === 0) {
            historyList.innerHTML = '<p class="empty-state">Nema zapisanih vežbi.</p>';
            return;
        }

        historyList.innerHTML = filteredWorkouts.map(workout => `
            <div class="history-item">
                <div class="history-header">
                    <div>
                        <div class="history-name">${workout.exerciseName}</div>
                        <span class="muscle-badge">${this.getMuscleGroupName(workout.muscleGroup)}</span>
                    </div>
                    <div class="history-date">${this.formatDate(workout.date)}</div>
                </div>
                <div class="sets-list">
                    ${workout.sets.map((set, index) => `
                        <div class="set-row">
                            <span>Set ${index + 1}</span>
                            <span>${set.reps} ponavljanja × ${set.weight} kg</span>
                        </div>
                    `).join('')}
                </div>
                <div class="set-row" style="background: var(--bg-color); font-weight: 600; margin-top: 0.5rem;">
                    <span>Ukupan Volumen</span>
                    <span>${this.calculateTotalVolume(workout.sets)} kg</span>
                </div>
                ${workout.notes ? `
                    <div class="notes-section">
                        <div class="notes-label">Napomene:</div>
                        <div>${workout.notes}</div>
                    </div>
                ` : ''}
                <button class="delete-btn" onclick="app.deleteWorkout(${workout.id})">Obriši Vežbu</button>
            </div>
        `).join('');
    }

    deleteWorkout(id) {
        if (confirm('Da li si siguran da želiš da obrišeš ovu vežbu?')) {
            this.workouts = this.workouts.filter(w => w.id !== id);
            this.saveWorkouts();
            this.renderHistory();
            this.updateDashboard();
            this.renderAnalytics();
        }
    }

    // Analytics Methods
    renderAnalytics() {
        this.renderMuscleGroupChart();
        this.renderVolumeChart();
        this.renderWeeklyChart();
    }

    renderMuscleGroupChart() {
        const chartContainer = document.getElementById('muscleGroupChart');

        if (this.workouts.length === 0) {
            chartContainer.innerHTML = '<p class="empty-state">Dodaj vežbe da vidiš statistiku.</p>';
            return;
        }

        const muscleGroups = {};
        this.workouts.forEach(workout => {
            muscleGroups[workout.muscleGroup] = (muscleGroups[workout.muscleGroup] || 0) + 1;
        });

        const maxCount = Math.max(...Object.values(muscleGroups));

        chartContainer.innerHTML = `
            <div class="bar-chart">
                ${Object.entries(muscleGroups).map(([group, count]) => `
                    <div class="bar-item">
                        <div class="bar-label">${this.getMuscleGroupName(group)}</div>
                        <div class="bar-container">
                            <div class="bar-fill" style="width: ${(count / maxCount) * 100}%">
                                ${count}
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    renderVolumeChart() {
        const chartContainer = document.getElementById('volumeChart');

        if (this.workouts.length === 0) {
            chartContainer.innerHTML = '<p class="empty-state">Dodaj vežbe da vidiš volumen.</p>';
            return;
        }

        const exerciseVolumes = {};
        this.workouts.forEach(workout => {
            const volume = this.calculateTotalVolume(workout.sets);
            exerciseVolumes[workout.exerciseName] = (exerciseVolumes[workout.exerciseName] || 0) + volume;
        });

        // Sort by volume and take top 10
        const topExercises = Object.entries(exerciseVolumes)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 10);

        if (topExercises.length === 0) {
            chartContainer.innerHTML = '<p class="empty-state">Dodaj vežbe da vidiš volumen.</p>';
            return;
        }

        const maxVolume = topExercises[0][1];

        chartContainer.innerHTML = `
            <div class="bar-chart">
                ${topExercises.map(([exercise, volume]) => `
                    <div class="bar-item">
                        <div class="bar-label">${exercise}</div>
                        <div class="bar-container">
                            <div class="bar-fill" style="width: ${(volume / maxVolume) * 100}%">
                                ${volume} kg
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    renderWeeklyChart() {
        const chartContainer = document.getElementById('weeklyChart');

        if (this.workouts.length === 0) {
            chartContainer.innerHTML = '<p class="empty-state">Dodaj vežbe da vidiš aktivnost.</p>';
            return;
        }

        const days = ['Pon', 'Uto', 'Sre', 'Čet', 'Pet', 'Sub', 'Ned'];
        const today = new Date();
        const weekData = [];

        for (let i = 6; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            date.setHours(0, 0, 0, 0);

            const dayWorkouts = this.workouts.filter(w => {
                const workoutDate = new Date(w.date);
                workoutDate.setHours(0, 0, 0, 0);
                return workoutDate.getTime() === date.getTime();
            });

            weekData.push({
                day: days[date.getDay() === 0 ? 6 : date.getDay() - 1],
                count: dayWorkouts.length
            });
        }

        const maxCount = Math.max(...weekData.map(d => d.count), 1);

        chartContainer.innerHTML = `
            <div class="weekly-chart">
                ${weekData.map(data => `
                    <div class="day-bar">
                        <div class="day-fill" style="height: ${(data.count / maxCount) * 100}%"></div>
                        <div class="day-label">${data.day}</div>
                        ${data.count > 0 ? `<div class="day-value">${data.count}</div>` : ''}
                    </div>
                `).join('')}
            </div>
        `;
    }

    // Helper Methods
    calculateTotalVolume(sets) {
        return sets.reduce((sum, set) => sum + (set.reps * set.weight), 0);
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        const options = {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        return date.toLocaleDateString('sr-RS', options);
    }

    getMuscleGroupName(group) {
        const names = {
            'grudi': 'Grudi',
            'ledja': 'Leđa',
            'noge': 'Noge',
            'ramena': 'Ramena',
            'ruke': 'Ruke',
            'trbuh': 'Trbuh'
        };
        return names[group] || group;
    }
}

// Initialize app when DOM is loaded
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new FitTrack();
});
