// FitTrack PRO - Complete JavaScript Implementation

class FitTrackPro {
    constructor() {
        this.workouts = this.loadWorkouts();
        this.playerData = this.loadPlayerData();
        this.achievements = this.initAchievements();
        this.quests = this.loadQuests();
        this.leaderboard = this.loadLeaderboard();
        this.currentSetCount = 1;
        this.timerInterval = null;
        this.timerSeconds = 0;
        this.init();
    }

    init() {
        this.setupTabs();
        this.setupWorkoutForm();
        this.setupQuickWorkout();
        this.setupLeaderboardTabs();
        this.updateDashboard();
        this.renderHistory();
        this.renderAnalytics();
        this.renderAchievements();
        this.renderQuests();
        this.renderLeaderboard();
        this.checkAndResetQuests();
    }

    // ==================== DATA MANAGEMENT ====================

    loadWorkouts() {
        const workouts = localStorage.getItem('fittrack-workouts');
        return workouts ? JSON.parse(workouts) : [];
    }

    saveWorkouts() {
        localStorage.setItem('fittrack-workouts', JSON.stringify(this.workouts));
    }

    loadPlayerData() {
        const saved = localStorage.getItem('fittrack-player');
        if (saved) {
            return JSON.parse(saved);
        }
        return {
            name: 'Fitness Warrior',
            level: 1,
            xp: 0,
            totalXP: 0,
            unlockedAchievements: []
        };
    }

    savePlayerData() {
        localStorage.setItem('fittrack-player', JSON.stringify(this.playerData));
    }

    loadQuests() {
        const saved = localStorage.getItem('fittrack-quests');
        if (saved) {
            return JSON.parse(saved);
        }
        return this.generateQuests();
    }

    saveQuests() {
        localStorage.setItem('fittrack-quests', JSON.stringify(this.quests));
    }

    loadLeaderboard() {
        const saved = localStorage.getItem('fittrack-leaderboard');
        if (saved) {
            return JSON.parse(saved);
        }
        return this.generateLeaderboard();
    }

    saveLeaderboard() {
        localStorage.setItem('fittrack-leaderboard', JSON.stringify(this.leaderboard));
    }

    // ==================== TAB NAVIGATION ====================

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
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

        document.querySelectorAll('.tab-content').forEach(tab => {
            tab.classList.remove('active');
        });
        document.getElementById(tabName).classList.add('active');

        if (tabName === 'history') {
            this.renderHistory();
        } else if (tabName === 'analytics') {
            this.renderAnalytics();
        } else if (tabName === 'dashboard') {
            this.updateDashboard();
        } else if (tabName === 'achievements') {
            this.renderAchievements();
        } else if (tabName === 'quests') {
            this.renderQuests();
        } else if (tabName === 'leaderboard') {
            this.renderLeaderboard();
        } else if (tabName === 'quick') {
            this.renderQuickWorkout();
        }
    }

    // ==================== GAMIFICATION SYSTEM ====================

    addXP(amount, reason) {
        this.playerData.xp += amount;
        this.playerData.totalXP += amount;

        // Show XP toast
        this.showXPToast(`+${amount} XP - ${reason}`);

        // Check for level up
        const xpNeeded = this.getXPForNextLevel();
        if (this.playerData.xp >= xpNeeded) {
            this.playerData.xp -= xpNeeded;
            this.playerData.level++;
            this.showLevelUpModal();
        }

        this.savePlayerData();
        this.updatePlayerDisplay();
        this.checkAchievements();
    }

    getXPForNextLevel() {
        // XP curve: level * 100
        return this.playerData.level * 100;
    }

    updatePlayerDisplay() {
        const xpNeeded = this.getXPForNextLevel();
        const xpPercent = (this.playerData.xp / xpNeeded) * 100;

        document.getElementById('playerLevel').textContent = this.playerData.level;
        document.getElementById('userLevelNav').textContent = `Level ${this.playerData.level}`;
        document.getElementById('xpNav').textContent = `${this.playerData.totalXP} XP`;
        document.getElementById('currentXP').textContent = this.playerData.xp;
        document.getElementById('nextLevelXP').textContent = xpNeeded;
        document.getElementById('totalXP').textContent = this.playerData.totalXP;
        document.getElementById('xpFill').style.width = `${xpPercent}%`;

        const unlockedCount = this.playerData.unlockedAchievements.length;
        document.getElementById('totalAchievements').textContent = `${unlockedCount}/20`;

        // Update rank (simulated based on XP)
        const rank = Math.max(1, 100 - Math.floor(this.playerData.totalXP / 100));
        document.getElementById('playerRank').textContent = `#${rank}`;
    }

    showXPToast(text) {
        const toast = document.getElementById('xpToast');
        const toastText = document.getElementById('xpToastText');
        toastText.textContent = text;
        toast.classList.add('show');

        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    showLevelUpModal() {
        const modal = document.getElementById('levelUpModal');
        document.getElementById('newLevel').textContent = this.playerData.level;
        modal.classList.add('show');
    }

    closeLevelUpModal() {
        document.getElementById('levelUpModal').classList.remove('show');
    }

    // ==================== ACHIEVEMENTS SYSTEM ====================

    initAchievements() {
        return [
            { id: 'first_workout', icon: '🎯', title: 'Prvi Korak', desc: 'Završi prvu vežbu', reward: 50, check: () => this.workouts.length >= 1 },
            { id: 'workout_10', icon: '💪', title: 'Posvećenost', desc: 'Završi 10 vežbi', reward: 100, check: () => this.workouts.length >= 10 },
            { id: 'workout_50', icon: '🏆', title: 'Veteran', desc: 'Završi 50 vežbi', reward: 250, check: () => this.workouts.length >= 50 },
            { id: 'workout_100', icon: '👑', title: 'Legenda', desc: 'Završi 100 vežbi', reward: 500, check: () => this.workouts.length >= 100 },
            { id: 'streak_3', icon: '🔥', title: 'On Fire', desc: '3 dana uzastopno', reward: 100, check: () => this.calculateStreak() >= 3 },
            { id: 'streak_7', icon: '🔥🔥', title: 'Hot Streak', desc: '7 dana uzastopno', reward: 200, check: () => this.calculateStreak() >= 7 },
            { id: 'streak_30', icon: '🔥🔥🔥', title: 'Unstoppable', desc: '30 dana uzastopno', reward: 500, check: () => this.calculateStreak() >= 30 },
            { id: 'volume_1000', icon: '⚡', title: 'Snažan', desc: '1000kg ukupan volumen', reward: 150, check: () => this.getTotalVolume() >= 1000 },
            { id: 'volume_10000', icon: '💎', title: 'Beast Mode', desc: '10000kg ukupan volumen', reward: 300, check: () => this.getTotalVolume() >= 10000 },
            { id: 'level_5', icon: '⭐', title: 'Rising Star', desc: 'Dostini Level 5', reward: 100, check: () => this.playerData.level >= 5 },
            { id: 'level_10', icon: '⭐⭐', title: 'Superstar', desc: 'Dostini Level 10', reward: 200, check: () => this.playerData.level >= 10 },
            { id: 'level_25', icon: '⭐⭐⭐', title: 'Elite', desc: 'Dostini Level 25', reward: 500, check: () => this.playerData.level >= 25 },
            { id: 'chest_10', icon: '🦸', title: 'Chest Master', desc: '10 vežbi za grudi', reward: 100, check: () => this.getMuscleGroupCount('grudi') >= 10 },
            { id: 'back_10', icon: '🧗', title: 'Back Master', desc: '10 vežbi za leđa', reward: 100, check: () => this.getMuscleGroupCount('ledja') >= 10 },
            { id: 'legs_10', icon: '🦵', title: 'Leg Master', desc: '10 vežbi za noge', reward: 100, check: () => this.getMuscleGroupCount('noge') >= 10 },
            { id: 'arms_10', icon: '💪', title: 'Arm Master', desc: '10 vežbi za ruke', reward: 100, check: () => this.getMuscleGroupCount('ruke') >= 10 },
            { id: 'early_bird', icon: '🌅', title: 'Early Bird', desc: 'Vežbaj pre 8am', reward: 50, check: () => this.hasEarlyWorkout() },
            { id: 'night_owl', icon: '🦉', title: 'Night Owl', desc: 'Vežbaj posle 10pm', reward: 50, check: () => this.hasNightWorkout() },
            { id: 'quest_master', icon: '🎁', title: 'Quest Master', desc: 'Završi 10 questova', reward: 200, check: () => this.getCompletedQuestsCount() >= 10 },
            { id: 'all_muscle', icon: '💯', title: 'Full Body', desc: 'Vežbaj sve mišićne grupe', reward: 300, check: () => this.hasAllMuscleGroups() }
        ];
    }

    checkAchievements() {
        this.achievements.forEach(achievement => {
            if (!this.playerData.unlockedAchievements.includes(achievement.id)) {
                if (achievement.check()) {
                    this.unlockAchievement(achievement);
                }
            }
        });
    }

    unlockAchievement(achievement) {
        this.playerData.unlockedAchievements.push(achievement.id);
        this.addXP(achievement.reward, `Achievement: ${achievement.title}`);
        this.savePlayerData();
        this.renderAchievements();
    }

    renderAchievements() {
        const grid = document.getElementById('achievementsGrid');
        const unlockedCount = this.playerData.unlockedAchievements.length;
        const totalCount = this.achievements.length;
        const progress = Math.round((unlockedCount / totalCount) * 100);

        document.getElementById('unlockedCount').textContent = unlockedCount;
        document.getElementById('totalAchievementsCount').textContent = totalCount;
        document.getElementById('achievementProgress').textContent = `${progress}%`;

        grid.innerHTML = this.achievements.map(ach => {
            const unlocked = this.playerData.unlockedAchievements.includes(ach.id);
            return `
                <div class="achievement-card ${unlocked ? 'unlocked' : 'locked'}">
                    <div class="achievement-icon">${ach.icon}</div>
                    <div class="achievement-title">${ach.title}</div>
                    <div class="achievement-desc">${ach.desc}</div>
                    <div class="achievement-reward">+${ach.reward} XP</div>
                </div>
            `;
        }).join('');
    }

    // Achievement helper functions
    getTotalVolume() {
        return this.workouts.reduce((sum, w) => sum + this.calculateTotalVolume(w.sets), 0);
    }

    getMuscleGroupCount(group) {
        return this.workouts.filter(w => w.muscleGroup === group).length;
    }

    hasEarlyWorkout() {
        return this.workouts.some(w => {
            const hour = new Date(w.date).getHours();
            return hour < 8;
        });
    }

    hasNightWorkout() {
        return this.workouts.some(w => {
            const hour = new Date(w.date).getHours();
            return hour >= 22;
        });
    }

    hasAllMuscleGroups() {
        const groups = ['grudi', 'ledja', 'noge', 'ramena', 'ruke', 'trbuh'];
        return groups.every(group => this.getMuscleGroupCount(group) > 0);
    }

    // ==================== QUESTS SYSTEM ====================

    generateQuests() {
        const today = new Date().toDateString();
        const weekStart = this.getWeekStart().toDateString();

        return {
            lastDailyReset: today,
            lastWeeklyReset: weekStart,
            daily: [
                { id: 'daily_1_workout', title: 'Daily Grind', desc: 'Završi 1 vežbu danas', progress: 0, goal: 1, reward: 50, completed: false },
                { id: 'daily_3_sets', title: 'Set Master', desc: 'Uradi 3 seta bilo koje vežbe', progress: 0, goal: 3, reward: 30, completed: false },
                { id: 'daily_100kg', title: 'Heavy Lifter', desc: 'Podini ukupno 100kg danas', progress: 0, goal: 100, reward: 40, completed: false }
            ],
            weekly: [
                { id: 'weekly_5_workouts', title: 'Weekly Warrior', desc: 'Završi 5 vežbi ove nedelje', progress: 0, goal: 5, reward: 200, completed: false },
                { id: 'weekly_all_groups', title: 'Full Body Week', desc: 'Vežbaj sve mišićne grupe', progress: 0, goal: 6, reward: 250, completed: false },
                { id: 'weekly_1000kg', title: 'Volume King', desc: 'Podini 1000kg ove nedelje', progress: 0, goal: 1000, reward: 300, completed: false }
            ]
        };
    }

    checkAndResetQuests() {
        const today = new Date().toDateString();
        const weekStart = this.getWeekStart().toDateString();

        // Reset daily quests
        if (this.quests.lastDailyReset !== today) {
            this.quests.daily = this.generateQuests().daily;
            this.quests.lastDailyReset = today;
        }

        // Reset weekly quests
        if (this.quests.lastWeeklyReset !== weekStart) {
            this.quests.weekly = this.generateQuests().weekly;
            this.quests.lastWeeklyReset = weekStart;
        }

        this.saveQuests();
        this.updateQuestProgress();
    }

    updateQuestProgress() {
        const todayWorkouts = this.getTodayWorkouts();
        const weekWorkouts = this.getThisWeekWorkoutsArray();

        // Update daily quests
        this.quests.daily.forEach(quest => {
            if (quest.id === 'daily_1_workout') {
                quest.progress = todayWorkouts.length;
            } else if (quest.id === 'daily_3_sets') {
                quest.progress = todayWorkouts.reduce((sum, w) => sum + w.sets.length, 0);
            } else if (quest.id === 'daily_100kg') {
                quest.progress = Math.floor(todayWorkouts.reduce((sum, w) =>
                    sum + this.calculateTotalVolume(w.sets), 0));
            }

            if (quest.progress >= quest.goal && !quest.completed) {
                quest.completed = true;
                this.addXP(quest.reward, `Quest: ${quest.title}`);
            }
        });

        // Update weekly quests
        this.quests.weekly.forEach(quest => {
            if (quest.id === 'weekly_5_workouts') {
                quest.progress = weekWorkouts.length;
            } else if (quest.id === 'weekly_all_groups') {
                const uniqueGroups = new Set(weekWorkouts.map(w => w.muscleGroup));
                quest.progress = uniqueGroups.size;
            } else if (quest.id === 'weekly_1000kg') {
                quest.progress = Math.floor(weekWorkouts.reduce((sum, w) =>
                    sum + this.calculateTotalVolume(w.sets), 0));
            }

            if (quest.progress >= quest.goal && !quest.completed) {
                quest.completed = true;
                this.addXP(quest.reward, `Quest: ${quest.title}`);
            }
        });

        this.saveQuests();
    }

    renderQuests() {
        this.renderQuestList('dailyQuests', this.quests.daily);
        this.renderQuestList('weeklyQuests', this.quests.weekly);
        this.renderActiveQuests();
    }

    renderQuestList(containerId, quests) {
        const container = document.getElementById(containerId);

        if (quests.length === 0) {
            container.innerHTML = '<p class="empty-state">Nema aktivnih questova.</p>';
            return;
        }

        container.innerHTML = quests.map(quest => {
            const percent = Math.min((quest.progress / quest.goal) * 100, 100);
            return `
                <div class="quest-card ${quest.completed ? 'completed' : ''}">
                    <div class="quest-header">
                        <div class="quest-title">${quest.completed ? '✓ ' : ''}${quest.title}</div>
                        <div class="quest-reward">+${quest.reward} XP</div>
                    </div>
                    <div class="quest-desc">${quest.desc}</div>
                    <div class="quest-progress">
                        <div class="quest-progress-fill" style="width: ${percent}%"></div>
                    </div>
                    <div class="quest-progress-text">${quest.progress} / ${quest.goal}</div>
                </div>
            `;
        }).join('');
    }

    renderActiveQuests() {
        const container = document.getElementById('activeQuests');
        const active = [...this.quests.daily, ...this.quests.weekly]
            .filter(q => !q.completed)
            .slice(0, 3);

        if (active.length === 0) {
            container.innerHTML = '<p class="empty-state">Svi quest-ovi završeni! 🎉</p>';
            return;
        }

        container.innerHTML = active.map(quest => {
            const percent = Math.min((quest.progress / quest.goal) * 100, 100);
            return `
                <div class="quest-card">
                    <div class="quest-header">
                        <div class="quest-title">${quest.title}</div>
                        <div class="quest-reward">+${quest.reward} XP</div>
                    </div>
                    <div class="quest-progress">
                        <div class="quest-progress-fill" style="width: ${percent}%"></div>
                    </div>
                    <div class="quest-progress-text">${quest.progress} / ${quest.goal}</div>
                </div>
            `;
        }).join('');
    }

    getCompletedQuestsCount() {
        // Count from localStorage history (simplified - would need proper tracking)
        return this.quests.daily.filter(q => q.completed).length +
               this.quests.weekly.filter(q => q.completed).length;
    }

    // ==================== LEADERBOARD SYSTEM ====================

    generateLeaderboard() {
        // Generate fake leaderboard data
        const names = ['MarkoFit', 'AnaBeast', 'NikolaStrong', 'JelenaFlex', 'StefanGains',
                       'MilicaPower', 'UrosPump', 'TamaraLift', 'IvanMuscle', 'NatašaFit'];

        return {
            weekly: names.map((name, i) => ({
                name,
                avatar: ['🦸', '🦹', '🏋️', '💪', '🤸'][i % 5],
                xp: Math.floor(Math.random() * 2000) + 500,
                workouts: Math.floor(Math.random() * 10) + 3
            })).sort((a, b) => b.xp - a.xp),
            alltime: names.map((name, i) => ({
                name,
                avatar: ['🦸', '🦹', '🏋️', '💪', '🤸'][i % 5],
                xp: Math.floor(Math.random() * 10000) + 2000,
                workouts: Math.floor(Math.random() * 100) + 20
            })).sort((a, b) => b.xp - a.xp)
        };
    }

    setupLeaderboardTabs() {
        const tabs = document.querySelectorAll('.lb-tab');
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                this.renderLeaderboard(tab.dataset.lb);
            });
        });
    }

    renderLeaderboard(type = 'weekly') {
        const container = document.getElementById('leaderboardList');
        let data = this.leaderboard[type === 'weekly' ? 'weekly' : 'alltime'];

        // Add player to leaderboard
        const player = {
            name: this.playerData.name + ' (Ti)',
            avatar: '🦾',
            xp: this.playerData.totalXP,
            workouts: this.workouts.length
        };

        data = [...data, player].sort((a, b) => b.xp - a.xp);

        container.innerHTML = data.slice(0, 20).map((user, index) => {
            const rank = index + 1;
            const isPlayer = user.name.includes('(Ti)');
            const isTop3 = rank <= 3;

            return `
                <div class="lb-item ${isTop3 ? 'top3' : ''}" style="${isPlayer ? 'border: 3px solid var(--primary-color);' : ''}">
                    <div class="lb-rank">${rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : `#${rank}`}</div>
                    <div class="lb-avatar">${user.avatar}</div>
                    <div class="lb-info">
                        <div class="lb-name">${user.name}</div>
                        <div class="lb-stats">${user.workouts} vežbi</div>
                    </div>
                    <div class="lb-score">${user.xp} XP</div>
                </div>
            `;
        }).join('');

        // Update your rank display
        const yourRank = data.findIndex(u => u.name.includes('(Ti)')) + 1;
        document.getElementById('yourRank').innerHTML = `
            <span class="rank-number">#${yourRank}</span>
            <span class="rank-points">${this.playerData.totalXP} XP</span>
        `;
    }

    // ==================== QUICK WORKOUT FEATURES ====================

    setupQuickWorkout() {
        const templates = document.querySelectorAll('.template-card');
        templates.forEach(card => {
            card.addEventListener('click', () => {
                this.useTemplate(card.dataset.template);
            });
        });
    }

    useTemplate(templateType) {
        // Switch to workout tab and pre-fill based on template
        this.switchTab('workout');
        alert(`Template "${templateType}" uskoro! Za sada koristi normalnu formu. 💪`);
    }

    renderQuickWorkout() {
        const container = document.getElementById('previousWorkouts');
        const recent = this.workouts.slice(0, 5);

        if (recent.length === 0) {
            container.innerHTML = '<p class="empty-state">Nema prethodnih vežbi.</p>';
            return;
        }

        container.innerHTML = recent.map(workout => `
            <div class="previous-workout-item" onclick="app.repeatWorkout(${workout.id})">
                <div style="font-weight: 600;">${workout.exerciseName}</div>
                <div style="font-size: 0.9rem; color: var(--text-secondary);">
                    ${workout.sets.length} setova • ${this.calculateTotalVolume(workout.sets)} kg
                </div>
            </div>
        `).join('');
    }

    repeatWorkout(id) {
        const workout = this.workouts.find(w => w.id === id);
        if (!workout) return;

        this.switchTab('workout');
        document.getElementById('exerciseName').value = workout.exerciseName;
        document.getElementById('muscleGroup').value = workout.muscleGroup;

        // Fill sets
        this.resetSets();
        workout.sets.forEach((set, index) => {
            if (index > 0) this.addSet();
            const setItems = document.querySelectorAll('.set-item');
            const setItem = setItems[index];
            setItem.querySelector('.set-reps').value = set.reps;
            setItem.querySelector('.set-weight').value = set.weight;
        });

        alert('Vežba učitana! Promeni vrednosti ako treba. 💪');
    }

    // Timer functions
    startTimer(seconds) {
        this.stopTimer();
        this.timerSeconds = seconds;
        this.updateTimerDisplay();

        this.timerInterval = setInterval(() => {
            this.timerSeconds--;
            this.updateTimerDisplay();

            if (this.timerSeconds <= 0) {
                this.stopTimer();
                alert('⏰ Vreme isteklo! Spreman za sledeći set? 💪');
            }
        }, 1000);
    }

    stopTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
        this.timerSeconds = 0;
        this.updateTimerDisplay();
    }

    updateTimerDisplay() {
        const minutes = Math.floor(this.timerSeconds / 60);
        const seconds = this.timerSeconds % 60;
        const display = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        document.getElementById('timerDisplay').textContent = display;
    }

    // ==================== WORKOUT FORM ====================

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

        const sets = [];
        const setItems = document.querySelectorAll('.set-item');
        setItems.forEach(item => {
            const reps = parseInt(item.querySelector('.set-reps').value);
            const weight = parseFloat(item.querySelector('.set-weight').value);
            sets.push({ reps, weight });
        });

        const workout = {
            id: Date.now(),
            exerciseName,
            muscleGroup,
            sets,
            notes,
            date: new Date().toISOString()
        };

        this.workouts.unshift(workout);
        this.saveWorkouts();

        // Calculate XP
        const volume = this.calculateTotalVolume(sets);
        const xpEarned = Math.floor(volume / 10) + (sets.length * 5) + 20;
        this.addXP(xpEarned, 'Workout Complete');

        // Update quests
        this.updateQuestProgress();
        this.checkAchievements();

        alert('Vežba uspešno sačuvana! 💪 +' + xpEarned + ' XP!');

        e.target.reset();
        this.resetSets();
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

    // ==================== DASHBOARD ====================

    updateDashboard() {
        this.updateStats();
        this.updateRecentWorkouts();
        this.updatePlayerDisplay();
        this.renderActiveQuests();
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

    getTodayWorkouts() {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return this.workouts.filter(w => {
            const workoutDate = new Date(w.date);
            workoutDate.setHours(0, 0, 0, 0);
            return workoutDate.getTime() === today.getTime();
        });
    }

    getThisWeekWorkouts() {
        const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
        return this.workouts.filter(w => new Date(w.date) > weekAgo).length;
    }

    getThisWeekWorkoutsArray() {
        const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
        return this.workouts.filter(w => new Date(w.date) > weekAgo);
    }

    getWeekStart() {
        const now = new Date();
        const day = now.getDay();
        const diff = now.getDate() - day + (day === 0 ? -6 : 1);
        return new Date(now.setDate(diff));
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

    // ==================== HISTORY ====================

    renderHistory() {
        const historyList = document.getElementById('historyList');
        const filterSelect = document.getElementById('filterMuscleGroup');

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

    // ==================== ANALYTICS ====================

    renderAnalytics() {
        this.renderPersonalRecords();
        this.renderMuscleGroupChart();
        this.renderVolumeChart();
        this.renderWeeklyChart();
        this.renderMuscleVolumeChart();
    }

    renderPersonalRecords() {
        const container = document.getElementById('personalRecords');

        if (this.workouts.length === 0) {
            container.innerHTML = '<p class="empty-state">Dodaj vežbe da vidiš PRs.</p>';
            return;
        }

        // Find max weight for each exercise
        const prs = {};
        this.workouts.forEach(workout => {
            const maxWeight = Math.max(...workout.sets.map(s => s.weight));
            if (!prs[workout.exerciseName] || maxWeight > prs[workout.exerciseName]) {
                prs[workout.exerciseName] = maxWeight;
            }
        });

        const topPRs = Object.entries(prs)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 6);

        container.innerHTML = `
            <div class="pr-grid">
                ${topPRs.map(([exercise, weight]) => `
                    <div class="pr-card">
                        <div class="pr-exercise">${exercise}</div>
                        <div class="pr-value">${weight} kg</div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    calculate1RM() {
        const weight = parseFloat(document.getElementById('calcWeight').value);
        const reps = parseInt(document.getElementById('calcReps').value);

        if (!weight || !reps || reps < 1 || reps > 20) {
            document.getElementById('calcResult').textContent = 'Unesi validne vrednosti!';
            return;
        }

        // Epley formula: 1RM = weight * (1 + reps/30)
        const oneRM = weight * (1 + reps / 30);

        document.getElementById('calcResult').innerHTML = `
            <div>Tvoj 1RM: <strong>${oneRM.toFixed(1)} kg</strong></div>
        `;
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

    renderMuscleVolumeChart() {
        const chartContainer = document.getElementById('muscleVolumeChart');

        if (this.workouts.length === 0) {
            chartContainer.innerHTML = '<p class="empty-state">Dodaj vežbe da vidiš volumen.</p>';
            return;
        }

        const weekWorkouts = this.getThisWeekWorkoutsArray();
        const muscleVolumes = {};

        weekWorkouts.forEach(workout => {
            const volume = this.calculateTotalVolume(workout.sets);
            muscleVolumes[workout.muscleGroup] = (muscleVolumes[workout.muscleGroup] || 0) + volume;
        });

        if (Object.keys(muscleVolumes).length === 0) {
            chartContainer.innerHTML = '<p class="empty-state">Nema vežbi ove nedelje.</p>';
            return;
        }

        const maxVolume = Math.max(...Object.values(muscleVolumes));

        chartContainer.innerHTML = `
            <div class="bar-chart">
                ${Object.entries(muscleVolumes).map(([group, volume]) => `
                    <div class="bar-item">
                        <div class="bar-label">${this.getMuscleGroupName(group)}</div>
                        <div class="bar-container">
                            <div class="bar-fill" style="width: ${(volume / maxVolume) * 100}%">
                                ${Math.floor(volume)} kg
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    // ==================== HELPER METHODS ====================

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
    app = new FitTrackPro();
});
