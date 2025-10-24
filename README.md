# 💪 FitTrack PRO V2.0 - Level Up Your Fitness

🔥 **VERZIJA 2.0 RELEASED!** 🔥

Moderna web aplikacija za praćenje treninga sa **Gamification**, **Leaderboard**, **50 Achievements**, **Daily Quests**, **Quick Tracking**, **Advanced Analytics**, **Nutrition Tracking**, **Workout Plans**, **Progress Photos**, **Boss Fights**, i **Data Export**!

## 🚀 Šta Je Novo? (PRO Features)

### 🎮 1. Gamification Sistem
- **XP & Levels** - Dobijaj XP za svaku vežbu i napreduj kroz levele
- **Level Up Notifications** - Spektakularni pop-up kada dostigneš novi level
- **XP Toast Notifications** - Real-time notifikacije za zaradjeni XP
- **Player Profile Card** - Tvoj karakter sa XP bar-om i statistikama

### 🏆 2. Leaderboard & Challenges
- **Weekly Leaderboard** - Takmičenje sa drugim korisnicima ove nedelje
- **All-Time Leaderboard** - Sve-vremenska lista najboljih
- **Your Rank Display** - Vidi svoju poziciju među ostalima
- **Weekly Challenges** - Volume Challenge i drugi nedeljni izazovi
- **Competitive Atmosphere** - Motivacija kroz takmičenje

### 🎖️ 3. Achievements System (50 Achievements! ⬆️ V2.0)
- Prvi Korak 🎯 - Završi prvu vežbu
- Posvećenost 💪 - 10 vežbi
- Veteran 🏆 - 50 vežbi
- Legenda 👑 - 100 vežbi
- Streak Achievements 🔥 - 3, 7, 30 dana uzastopno
- Volume Achievements ⚡💎 - 1000kg, 10000kg ukupno
- Level Achievements ⭐ - Level 5, 10, 25
- Muscle Group Masters 🦸🧗🦵💪 - 10 vežbi po grupi
- Special Achievements 🌅🦉 - Early Bird, Night Owl
- Ultimate Achievement 💯 - Full Body (sve mišićne grupe)

### 🎯 4. Daily & Weekly Quests
**Daily Quests** (Resetuju se svaki dan):
- Daily Grind - Završi 1 vežbu danas (+50 XP)
- Set Master - Uradi 3 seta (+30 XP)
- Heavy Lifter - Podini 100kg danas (+40 XP)

**Weekly Quests** (Resetuju se svake nedelje):
- Weekly Warrior - 5 vežbi ove nedelje (+200 XP)
- Full Body Week - Sve mišićne grupe (+250 XP)
- Volume King - 1000kg ove nedelje (+300 XP)

### ⚡ 5. Quick Workout Features
- **Workout Templates** - Push Day, Pull Day, Leg Day, Upper Body
- **Rest Timer** - Setuj tajmer za odmor između setova (1min, 1.5min, 2min, 3min)
- **Repeat Previous Workouts** - One-click učitavanje prethodnih vežbi
- **Quick Access** - Brz pristup za vežbače u gymu

### 📊 6. Advanced Analytics
- **Personal Records (PRs)** - Top 6 vežbi sa najvećom težinom
- **1RM Calculator** - Izračunaj maksimum za 1 ponavljanje (Epley formula)
- **Volume per Muscle Group** - Nedeljni volumen po mišićnim grupama
- **Progress Tracking** - Detaljno praćenje napretka
- **Strength Standards** - Uporedi se sa svetskim prosekom (coming soon)

---

## 📋 Core Funkcionalnosti (MVP)

### Dashboard
- Pregled XP, levela i ranka
- Aktivni quest-ovi
- Ukupno vežbi, nedeljne statistike, dnevni niz
- Ukupan broj setova
- Prikaz poslednjih 5 vežbi

### Dodavanje Vežbi
- Unos naziva vežbe
- Izbor mišićne grupe (Grudi, Leđa, Noge, Ramena, Ruke, Trbuh)
- Dodavanje više setova sa ponavljanjima i težinom
- Opciono polje za napomene
- **Automatic XP Calculation** - Dobij XP na osnovu volumena

### Istorija
- Pregled svih vežbi sa detaljima
- Filtriranje po mišićnim grupama
- Prikaz ukupnog volumena (kg) po vežbi
- Mogućnost brisanja vežbi

### Napredak (Analytics)
- Personal Records (PRs)
- 1RM Kalkulator
- Grafik vežbi po mišićnim grupama
- Top 10 vežbi po ukupnom volumenu
- Nedeljni grafik aktivnosti (poslednjih 7 dana)
- Volumen po mišićnim grupama (7 dana)

---

## 🎮 Kako Funkcioni Gamification?

### XP Sistem
Dobijaj XP za svaku vežbu:
- Base XP: 20 XP
- Volume Bonus: 1 XP za svakih 10kg volumena
- Set Bonus: 5 XP po setu

**Primer**: Bench Press 3x8 sa 80kg
- Volume: 3 × 8 × 80 = 1920kg
- XP: 20 (base) + 192 (volume) + 15 (sets) = **227 XP!** 🔥

### Level Progression
- Level 1 → Level 2: 100 XP
- Level 2 → Level 3: 200 XP
- Level 3 → Level 4: 300 XP
- Formula: Level × 100 XP za sledeći level

### Achievements
- **Unlock-uj achievements** ispunjavanjem uslova
- Svaki achievement donosi **bonus XP**
- 20 različitih achievements za otključavanje!

### Quests
- **Daily Quests** - Svaki dan novi izazovi
- **Weekly Quests** - Nedeljni ciljevi
- Završi quest-ove za **extra XP**!

---

## 🏆 Leaderboard

Takmičenje sa drugim korisnicima:
- **Weekly** - Ko najviše podigne ove nedelje?
- **All-Time** - Ko je najjači ikada?
- **Tvoja pozicija** - Vidi gde si rangiran
- **Top 3** - Zlatna, srebrna i bronzana pozicija

---

## 🚀 Kako Pokrenuti

### Opcija 1: Jednostavno otvori u browser-u
Duplim klikom na `index.html` ili desni klik → Open with → Tvoj browser

### Opcija 2: Local Server (Preporučeno)
```bash
# Python 3
python -m http.server 8000

# ili Node.js sa npx
npx serve
```
Zatim otvori: `http://localhost:8000`

---

## 💾 Čuvanje Podataka

Aplikacija koristi **Local Storage** browsera:
- Svi podaci ostaju lokalni na tvom računaru
- Podaci se čuvaju čak i kada zatvoriš browser
- Nema potrebe za serverom ili bazom
- **4 localStorage ključa:**
  - `fittrack-workouts` - Sve tvoje vežbe
  - `fittrack-player` - Level, XP, achievements
  - `fittrack-quests` - Daily/Weekly quest progress
  - `fittrack-leaderboard` - Leaderboard data (simulated)

---

## 🎯 Zašto Je FitTrack PRO Drugačiji?

### 1. Gamification ✅
Za razliku od MyFitnessPal ili Strong App, **FitTrack PRO** ima:
- RPG-like level sistem
- Achievements koji te motivišu
- Daily/Weekly quests
- XP za svaku vežbu

### 2. Leaderboard & Community ✅
- Takmičenje sa drugima
- Weekly challenges
- Rank sistem
- Social motivation

### 3. Quick Tracking ✅
- Rest timer za gym
- One-click repeat workouts
- Workout templates
- Najbrži unos vežbi!

### 4. Advanced Analytics ✅
- Personal Records tracking
- 1RM calculator
- Volume per muscle group
- Detailed progress charts

### 5. Jednostavan UX ✅
- Intuitivni dizajn
- Brza navigacija
- Responzivan (mobile-friendly)
- Moderne animacije

---

## 🎨 Tehnologije

- **HTML5** - Struktura
- **CSS3** - Moderan dizajn, gradients, animacije
- **Vanilla JavaScript (ES6+)** - Kompletna funkcionalnost
- **Local Storage API** - Perzistencija podataka
- **CSS Variables** - Konzistentan dizajn sistem
- **Responsive Design** - Radi na svim uređajima

---

## 📈 Statistika Koda (V2.0!)

- **~1500 linija JavaScript** - Kompletan gamification + V2.0 features
- **~1800 linija CSS** - Dizajn za SVE komponente
- **~610 linija HTML** - 11 kompletnih tab-ova
- **50 Achievements** - Duplo više!
- **5 Boss Fights** - Epic challenges!
- **0 dependencies** - Pure vanilla JS!

---

## 🎮 Gameplay Loop

1. **Dodaj vežbu** → Dobij XP 🎯
2. **Level up** → Unlock achievements 🏆
3. **Complete quests** → Bonus XP 🎁
4. **Climb leaderboard** → Takmičenje 📈
5. **Track PRs** → Beat them next time 💪
6. **Repeat** → Become a legend! 👑

---

## ✅ VERZIJA 2.0 - RELEASED!

### ✨ V2.0 NEW FEATURES:
- [x] **Custom workout plans** & templates ✅
- [x] **Nutrition tracking** (kalorije, makronutrienti) ✅
- [x] **Progress photos** (pre/posle) ✅
- [x] **Export data** (PDF, CSV) ✅
- [x] **50 Achievements** (bilo 20!) ✅
- [x] **Boss Fights** (5 epic boss-ova) ✅

### 🥗 Nutrition Tracking (NEW!)
- Praćenje kalorija i 3 makronutrienta (protein, carbs, fats)
- Dnevni ciljevi i progress bars
- Dodavanje obroka sa detaljima
- Prilagodljivi nutritivni ciljevi
- Dashboard integracija

### 📋 Workout Plans (NEW!)
- Kreiranje custom workout planova
- Template sistem
- Praćenje treninga po planovima
- Plan management (create, delete)

### 📸 Progress Photos (NEW!)
- Upload progress fotografija
- Before/After tracking
- Date stamps
- Visual transformation tracking

### 📥 Data Export (NEW!)
- Export workouts u CSV format
- PDF Analytics Report
- Kompletna istorija podataka

### ⚔️ Boss Fights (NEW!)
5 Epic Boss-ova sa različitim težinama:
1. **Iron Golem** (Easy) - 200 XP
2. **Steel Titan** (Medium) - 500 XP
3. **Thunder Beast** (Hard) - 1000 XP
4. **Demon King** (Very Hard) - 2500 XP
5. **Ultimate Dragon** (LEGENDARY) - 10000 XP

Svaki boss ima specifične zahteve i nagrade!

## 📝 Future Features (Roadmap)

### Verzija 3.0 (Backend)
- [ ] Node.js + Express backend
- [ ] MongoDB database
- [ ] User authentication (signup/login)
- [ ] Real multiplayer leaderboards
- [ ] Friends system
- [ ] Social feed (deli postignuća)
- [ ] Real-time challenges

### Verzija 4.0 (Premium)
- [ ] AI trener sa preporukama
- [ ] Video instrukcije za vežbe
- [ ] Virtual trainer chat bot
- [ ] Integration sa fitness trackerima
- [ ] Advanced strength standards comparison
- [ ] Custom avatar creation
- [ ] Achievement badges & trophies

---

## 💰 Poslovni Model

### Freemium
- **Free Tier**: Do 10 vežbi mesečno
- **Basic ($5/mes)**: Unlimited vežbe + istorija
- **Pro ($15/mes)**: Sve + AI preporuke + custom planovi
- **Elite ($25/mes)**: Sve + pristup treneru + prioritet support

### One-Time Purchases
- Custom workout plan: $10
- Specific achievement packs: $3
- Premium avatar skins: $2

### Affiliate
- Gym equipment preporuke
- Supplement affiliate linkovi
- Fitness gear

---

## 🎯 Target Grupa

- **Početnici** - Jednostavno praćenje, gamification motivacija
- **Intermediate lifters** - Detaljni tracking, PRs, analytics
- **Competitive users** - Leaderboards, challenges, achievements
- **Solo trainers** - Quest sistem za structure
- **Gym enthusiasts** - Quick tracking, rest timer

---

## 🔥 Competitive Advantages

1. **Gamification** - Niko drugi nema ovako kompletan RPG sistem
2. **Quick Tracking** - Najbrži unos vežbi u gym-u
3. **Leaderboards** - Social motivation boost
4. **0 Dependencies** - Ultra-fast loading
5. **Offline-first** - Radi bez interneta
6. **Privacy** - Svi podaci lokalni
7. **Free to start** - Nema credit card za početak

---

## 🐛 Bug Report

Ako pronađeš bug, javi ga! Za sada su svi podaci local, ali kada dodamo backend, imaćemo proper bug tracking.

---

## 📄 License

MIT License - Free to use, modify, and distribute!

---

## 👨‍💻 Developed By

**Made with 💪, ☕, and 🔥**

FitTrack PRO - Level Up Your Fitness! 🚀

---

**Start your fitness journey NOW and become a LEGEND! 👑**
