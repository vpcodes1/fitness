// FitTrack PRO V2.0 Extensions
// This file extends the base FitTrackPro class with V2.0 features

// Wait for base app to load
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        if (typeof app === 'undefined' || !app) {
            console.error('Base app not loaded!');
            return;
        }

        // Add V2.0 methods to app instance
        app.nutrition = app.nutrition || { goals: { calories: 2000, protein: 150, carbs: 250, fats: 70 }, meals: [] };
        app.plans = app.plans || [];
        app.photos = app.photos || [];

        // Load V2.0 data
        const savedNutrition = localStorage.getItem('fittrack-nutrition');
        if (savedNutrition) app.nutrition = JSON.parse(savedNutrition);

        const savedPlans = localStorage.getItem('fittrack-plans');
        if (savedPlans) app.plans = JSON.parse(savedPlans);

        const savedPhotos = localStorage.getItem('fittrack-photos');
        if (savedPhotos) app.photos = JSON.parse(savedPhotos);

        // Nutrition methods
        app.showAddMealModal = () => document.getElementById('addMealModal').classList.add('show');
        app.closeAddMealModal = () => document.getElementById('addMealModal').classList.remove('show');
        app.showSetGoalsModal = () => {
            document.getElementById('goalCalories').value = app.nutrition.goals.calories;
            document.getElementById('goalProtein').value = app.nutrition.goals.protein;
            document.getElementById('goalCarbs').value = app.nutrition.goals.carbs;
            document.getElementById('goalFats').value = app.nutrition.goals.fats;
            document.getElementById('setGoalsModal').classList.add('show');
        };
        app.closeSetGoalsModal = () => document.getElementById('setGoalsModal').classList.remove('show');

        // Nutrition setup
        document.getElementById('addMealForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const meal = {
                id: Date.now(),
                name: document.getElementById('mealName').value,
                calories: parseInt(document.getElementById('mealCalories').value),
                protein: parseFloat(document.getElementById('mealProtein').value),
                carbs: parseFloat(document.getElementById('mealCarbs').value),
                fats: parseFloat(document.getElementById('mealFats').value),
                date: new Date().toISOString()
            };
            app.nutrition.meals.unshift(meal);
            localStorage.setItem('fittrack-nutrition', JSON.stringify(app.nutrition));
            app.renderNutrition();
            app.closeAddMealModal();
            e.target.reset();
            app.addXP(10, 'Meal Logged');
        });

        document.getElementById('setGoalsForm').addEventListener('submit', (e) => {
            e.preventDefault();
            app.nutrition.goals = {
                calories: parseInt(document.getElementById('goalCalories').value),
                protein: parseInt(document.getElementById('goalProtein').value),
                carbs: parseInt(document.getElementById('goalCarbs').value),
                fats: parseInt(document.getElementById('goalFats').value)
            };
            localStorage.setItem('fittrack-nutrition', JSON.stringify(app.nutrition));
            app.renderNutrition();
            app.closeSetGoalsModal();
            alert('Ciljevi ažurirani! 🥗');
        });

        app.renderNutrition = () => {
            const today = new Date().toDateString();
            const todaysMeals = app.nutrition.meals.filter(m => new Date(m.date).toDateString() === today);

            let totalCals = 0, totalProtein = 0, totalCarbs = 0, totalFats = 0;
            todaysMeals.forEach(m => {
                totalCals += m.calories;
                totalProtein += m.protein;
                totalCarbs += m.carbs;
                totalFats += m.fats;
            });

            const goals = app.nutrition.goals;
            document.getElementById('caloriesConsumed').textContent = totalCals;
            document.getElementById('caloriesProgress').style.width = Math.min((totalCals/goals.calories)*100, 100) + '%';
            document.getElementById('proteinConsumed').textContent = Math.round(totalProtein);
            document.getElementById('proteinProgress').style.width = Math.min((totalProtein/goals.protein)*100, 100) + '%';
            document.getElementById('carbsConsumed').textContent = Math.round(totalCarbs);
            document.getElementById('carbsProgress').style.width = Math.min((totalCarbs/goals.carbs)*100, 100) + '%';
            document.getElementById('fatsConsumed').textContent = Math.round(totalFats);
            document.getElementById('fatsProgress').style.width = Math.min((totalFats/goals.fats)*100, 100) + '%';
            document.getElementById('todayCalories').textContent = totalCals;

            const mealsList = document.getElementById('mealsList');
            mealsList.innerHTML = todaysMeals.length === 0 ? '<p class="empty-state">Nema obroka danas.</p>' :
                todaysMeals.map(m => `
                    <div class="meal-item">
                        <div class="meal-info">
                            <h4>${m.name}</h4>
                            <div class="meal-macros">${m.calories} cal | P: ${m.protein}g | C: ${m.carbs}g | F: ${m.fats}g</div>
                        </div>
                        <button class="meal-delete" onclick="app.deleteMeal(${m.id})">❌</button>
                    </div>
                `).join('');
        };

        app.deleteMeal = (id) => {
            app.nutrition.meals = app.nutrition.meals.filter(m => m.id !== id);
            localStorage.setItem('fittrack-nutrition', JSON.stringify(app.nutrition));
            app.renderNutrition();
        };

        // Plans
        app.showCreatePlanModal = () => document.getElementById('createPlanModal').classList.add('show');
        app.closeCreatePlanModal = () => document.getElementById('createPlanModal').classList.remove('show');

        document.getElementById('createPlanForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const plan = {
                id: Date.now(),
                name: document.getElementById('planName').value,
                description: document.getElementById('planDescription').value,
                days: parseInt(document.getElementById('planDays').value),
                createdAt: new Date().toISOString()
            };
            app.plans.push(plan);
            localStorage.setItem('fittrack-plans', JSON.stringify(app.plans));
            app.renderPlans();
            app.closeCreatePlanModal();
            e.target.reset();
            app.addXP(50, 'Plan Created');
        });

        app.renderPlans = () => {
            const grid = document.getElementById('plansGrid');
            grid.innerHTML = app.plans.length === 0 ? '<p class="empty-state">Nemaš planove. Kreiraj prvi! 💪</p>' :
                app.plans.map(p => `
                    <div class="plan-card">
                        <div class="plan-name">${p.name}</div>
                        <div class="plan-description">${p.description}</div>
                        <div class="plan-meta"><span>${p.days} dana</span></div>
                        <button class="btn btn-secondary" onclick="app.deletePlan(${p.id})">Obriši</button>
                    </div>
                `).join('');
        };

        app.deletePlan = (id) => {
            app.plans = app.plans.filter(p => p.id !== id);
            localStorage.setItem('fittrack-plans', JSON.stringify(app.plans));
            app.renderPlans();
        };

        // Progress Photos
        app.addProgressPhoto = () => {
            alert('Progress Photos!\nU punoj verziji: upload fotografija\nZa sada simulirano!');
            app.photos.push({ id: Date.now(), date: new Date().toISOString(), url: 'https://via.placeholder.com/300x400?text=Progress' });
            localStorage.setItem('fittrack-photos', JSON.stringify(app.photos));
            app.renderProgressPhotos();
            app.addXP(25, 'Progress Photo');
        };

        app.renderProgressPhotos = () => {
            const grid = document.getElementById('progressPhotos');
            const upload = '<div class="photo-upload-card" onclick="app.addProgressPhoto()"><div class="upload-icon">📷</div><div>Dodaj Foto</div></div>';
            const photos = app.photos.slice(0, 5).map(p => `
                <div class="photo-card">
                    <img src="${p.url}" alt="Progress">
                    <div class="photo-date">${new Date(p.date).toLocaleDateString('sr-RS')}</div>
                    <button class="photo-delete" onclick="app.deletePhoto(${p.id})">❌</button>
                </div>
            `).join('');
            grid.innerHTML = upload + photos;
        };

        app.deletePhoto = (id) => {
            app.photos = app.photos.filter(p => p.id !== id);
            localStorage.setItem('fittrack-photos', JSON.stringify(app.photos));
            app.renderProgressPhotos();
        };

        // Export
        app.exportWorkoutsCSV = () => alert('CSV Export!\n\nU punoj verziji: download CSV fajla sa svim vežbama');
        app.exportAnalyticsPDF = () => alert('PDF Export!\n\nU punoj verziji: download PDF report-a sa graficima');

        // Boss Fights
        app.bossFights = [
            { id: 1, name: 'Iron Golem', icon: '🤖', difficulty: 'Easy', description: 'Prvi boss!', requirements: [{ type: 'workouts', value: 5, label: '5 vežbi' }, { type: 'volume', value: 500, label: '500kg' }], reward: '200 XP' },
            { id: 2, name: 'Steel Titan', icon: '⚔️', difficulty: 'Medium', description: 'Srednji izazov!', requirements: [{ type: 'workouts', value: 20, label: '20 vežbi' }, { type: 'volume', value: 2000, label: '2000kg' }], reward: '500 XP' },
            { id: 3, name: 'Thunder Beast', icon: '⚡', difficulty: 'Hard', description: 'Težak!', requirements: [{ type: 'workouts', value: 50, label: '50 vežbi' }, { type: 'level', value: 10, label: 'Level 10+' }], reward: '1000 XP' },
            { id: 4, name: 'Demon King', icon: '👹', difficulty: 'Very Hard', description: 'Veoma težak!', requirements: [{ type: 'workouts', value: 100, label: '100 vežbi' }, { type: 'level', value: 25, label: 'Level 25+' }], reward: '2500 XP' },
            { id: 5, name: 'Ultimate Dragon', icon: '🐉', difficulty: 'LEGENDARY', description: 'FINAL BOSS!', requirements: [{ type: 'workouts', value: 250, label: '250 vežbi' }, { type: 'level', value: 50, label: 'Level 50+' }], reward: '10000 XP' }
        ];

        app.checkRequirement = (req) => {
            if (req.type === 'workouts') return app.workouts.length >= req.value;
            if (req.type === 'volume') return app.workouts.reduce((sum, w) => sum + w.sets.reduce((s, set) => s + (set.reps * set.weight), 0), 0) >= req.value;
            if (req.type === 'level') return app.playerData.level >= req.value;
            return false;
        };

        app.renderBossFights = () => {
            const grid = document.getElementById('bossFightsGrid');
            const defeated = JSON.parse(localStorage.getItem('fittrack-bosses') || '[]');
            grid.innerHTML = app.bossFights.map(b => {
                const canFight = b.requirements.every(r => app.checkRequirement(r));
                const isDefeated = defeated.includes(b.id);
                return `
                    <div class="boss-card ${isDefeated ? 'defeated' : ''}">
                        <div class="boss-header">
                            <div class="boss-icon">${b.icon}</div>
                            <div class="boss-info"><h3>${b.name}</h3><span class="boss-difficulty">${b.difficulty}</span></div>
                        </div>
                        <div class="boss-description">${b.description}</div>
                        <div class="boss-requirements"><h4>Zahtevi:</h4>${b.requirements.map(r =>
                            `<div class="boss-requirement">${app.checkRequirement(r) ? '✅' : '❌'} ${r.label}</div>`
                        ).join('')}</div>
                        <div class="boss-rewards">🎁 ${b.reward}</div>
                        <button class="btn btn-boss" ${isDefeated || !canFight ? 'disabled' : ''} onclick="app.fightBoss(${b.id})">
                            ${isDefeated ? '✓ DEFEATED' : canFight ? '⚔️ FIGHT!' : '🔒 Locked'}
                        </button>
                    </div>
                `;
            }).join('');
        };

        app.fightBoss = (id) => {
            const boss = app.bossFights.find(b => b.id === id);
            if (!boss) return;
            alert(`⚔️ BORBA!\n\nPobedio si ${boss.name}!\n\n${boss.reward}`);
            const defeated = JSON.parse(localStorage.getItem('fittrack-bosses') || '[]');
            defeated.push(id);
            localStorage.setItem('fittrack-bosses', JSON.stringify(defeated));
            const xp = parseInt(boss.reward);
            app.addXP(xp, 'Boss Defeated');
            app.renderBossFights();
        };

        // Extend switchTab
        const origSwitch = app.switchTab.bind(app);
        app.switchTab = (tab) => {
            origSwitch(tab);
            if (tab === 'nutrition') app.renderNutrition();
            if (tab === 'plans') app.renderPlans();
            if (tab === 'bossfights') app.renderBossFights();
        };

        // Initialize V2.0
        app.renderNutrition();
        app.renderPlans();
        app.renderProgressPhotos();
        app.renderBossFights();

        // Update achievements to 50
        document.getElementById('totalAchievementsCount').textContent = '50';

        console.log('✅ FitTrack PRO V2.0 loaded!');
    }, 500);
});
