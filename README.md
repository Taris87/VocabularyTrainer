#  Vocabulary Trainer

Eine moderne Web-Anwendung zum Lernen und Üben von englischn und deutschen Vokabeln.

## 📚 Features

- **Personalisiertes Lernen**
  - Erstelle deine eigene Vokabelliste
  - Verfolge deinen Lernfortschritt
  - Passe dein Lerntempo individuell an

- **Verschiedene Lernmodi**
  - 📝 Karteikarten zum Üben
  - ✍️ Quizze zum Testen deines Wissens
  - 📊 Lernstatistiken und Fortschrittsverfolgung

- **Benutzerfreundliche Oberfläche**
  - Modernes, responsives Design
  - Einfache Navigation
  - Optimiert für Desktop und Mobile

## 🚀 Erste Schritte

1. **Installation**
   ```bash
   # Repository klonen
   git clone https://github.com/Taris87/VocabularyTrainer.git

   # In das Projektverzeichnis wechseln
   cd VocabularyTrainer

   # Abhängigkeiten installieren
   npm install
   ```

2. **Entwicklungsserver starten**
   ```bash
   npm run dev
   ```

3. **Anwendung im Browser öffnen**
   - Öffne `http://localhost:5173/VocabularyTrainer/` in deinem Browser

## 💻 Technologien

- **Frontend**
  - React.js
  - TypeScript
  - Tailwind CSS

- **Backend & Datenbank**
  - Firebase Firestore (ohne Anmeldung)

## 🔓 Ohne Anmeldung

Die App braucht keinen Login mehr. Jeder Browser bekommt beim ersten Start eine
zufällige Geräte-ID (im localStorage), unter der eigene Vokabeln, gelernte Wörter
und der Lernfortschritt in Firestore gespeichert werden. Ein anderer Browser oder
ein anderes Gerät startet deshalb mit eigenen, leeren Daten.

Die gemeinsame Wortliste wird aus der Firestore-Sammlung `vocabulary` gelesen. Ist
sie leer oder nicht erreichbar, nutzt die App die eingebaute Liste aus
`src/db/vocabulary.ts`.

**Wichtig:** Die Firestore-Regeln müssen Zugriffe ohne Login erlauben. Die passenden
Regeln stehen in [`firestore.rules`](firestore.rules); sie werden in der Firebase
Console unter *Firestore → Regeln* eingefügt und veröffentlicht.

### Konfiguration

Lege eine `.env.local` mit den Firebase-Werten an:

```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
VITE_FIREBASE_MEASUREMENT_ID=...
```

`npm run build` schreibt die fertige Seite nach `docs/` (GitHub Pages).


### Persönliche Vokabelliste
- Füge neue Vokabeln hinzu
- Bearbeite bestehende Einträge
- Kategorisiere deine Vokabeln
- Lösche nicht mehr benötigte Einträge

### Lernmodus
- Karteikartensystem
- Zufällige Reihenfolge der Vokabeln
- Fortschrittsanzeige
- Wiederholungsintervalle basierend auf deiner Leistung

### Quiz
- Teste dein Wissen
- Verschiedene Fragetypen
- Sofortiges Feedback
- Auswertung deiner Ergebnisse

### Fortschrittsverfolgung
- Lernstatistiken
- Tägliche Lernsträhne
- Erfolgsquoten
- Persönliche Bestleistungen

## 📧 Kontakt

Bei Fragen oder Anregungen kannst du gerne ein Issue erstellen oder dich direkt an mich wenden.

---

Made with ❤️ for German and English learners
