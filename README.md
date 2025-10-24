# 💪 FitTrack - Tvoj Fitness Partner

Moderna web aplikacija za praćenje treninga i napretka u fitnesu.

## 🚀 Funkcionalnosti (MVP)

### Dashboard
- Pregled ukupnog broja vežbi
- Statistika za tekuću nedelju
- Prikaz dnevnog niza (streak)
- Ukupan broj setova
- Poslednje vežbe

### Dodavanje Vežbi
- Unos naziva vežbe
- Izbor mišićne grupe (Grudi, Leđa, Noge, Ramena, Ruke, Trbuh)
- Dodavanje više setova sa ponavljanjima i težinom
- Opciono polje za napomene

### Istorija
- Pregled svih vežbi sa detaljima
- Filtriranje po mišićnim grupama
- Prikaz ukupnog volumena (kg) po vežbi
- Mogućnost brisanja vežbi

### Napredak (Analytics)
- Grafik vežbi po mišićnim grupama
- Top 10 vežbi po ukupnom volumenu
- Nedeljni grafik aktivnosti (poslednjih 7 dana)

## 🎯 Kako Pokrenuti

1. **Jednostavno otvori `index.html` u browser-u**
   - Duplim klikom na fajl ili
   - Desni klik → Open with → Tvoj browser

2. **Ili pokreni sa local serverom** (preporučeno)
   ```bash
   # Python 3
   python -m http.server 8000

   # ili ako imaš Node.js sa npx
   npx serve
   ```
   Zatim otvori: `http://localhost:8000`

## 📱 Kako Koristiti

1. **Dodaj prvu vežbu**: Klikni na "Nova Vežba" u navigaciji
2. **Unesi detalje**:
   - Naziv vežbe (npr. "Bench Press")
   - Izaberi mišićnu grupu
   - Unesi setove - ponavljanja i težinu
   - Dodaj više setova ako treba (dugme "+ Dodaj Set")
3. **Sačuvaj**: Klikni "Sačuvaj Vežbu"
4. **Prati napredak**: Vrati se na Dashboard ili proveri Analytics

## 💾 Čuvanje Podataka

Aplikacija koristi **Local Storage** browsera za čuvanje svih podataka.
- Podaci ostaju sačuvani čak i kada zatvoriš browser
- Svi podaci su lokalni na tvom računaru
- Nema potrebe za internet konekcijom

## 🎨 Tehnologije

- **HTML5** - Struktura
- **CSS3** - Moderan dizajn sa animacijama
- **Vanilla JavaScript** - Sva funkcionalnost
- **Local Storage API** - Perzistencija podataka

## 📈 Sledeći Koraci (Budući Features)

### Verzija 2.0
- [ ] Workout plans i template-i treninga
- [ ] Praćenje ishrane i kalorija
- [ ] Progress photos (pre/posle slike)
- [ ] Export podataka (PDF, CSV)

### Verzija 3.0
- [ ] Backend i baza podataka (Node.js/Express + MongoDB)
- [ ] Korisnički nalozi i autentifikacija
- [ ] Social features i deljenje postignuća
- [ ] Push notifikacije za podsetnik

### Verzija 4.0 (Premium Features)
- [ ] AI personalizovane preporuke
- [ ] Video instrukcije za vežbe
- [ ] Virtual trener sa chat funkcijom
- [ ] Integracija sa fitness trackerima (Fitbit, Apple Watch)

## 💰 Poslovni Model

### Freemium
- **Free**: Do 10 vežbi mesečno
- **Basic ($5/mes)**: Unlimited vežbe + istorija
- **Pro ($15/mes)**: Sve + AI preporuke + workout planovi
- **Elite ($25/mes)**: Sve + pristup treneru + prioritet support

## 🎯 Target Grupa

- Početnici u fitnesu koji žele jednostavno praćenje
- Intermediate lifters koji traže detaljniji tracking
- Bilo ko ko želi da prati svoj napredak sistematski

## 📝 Napomene

- Aplikacija je responzivna i radi na mobilnim uređajima
- Dizajn je moderan i intuitivan
- Sve je na srpskom jeziku
- Nema potrebe za instalacijom

## 🐛 Pronađen Bug ili Imaš Ideju?

Za sada je ovo MVP - minmalna verzija sa osnovnim funkcionalnostima.
Ako imaš predloge ili primećuješ bugove, slobodno napravi listu!

---

**Made with 💪 and ☕**
