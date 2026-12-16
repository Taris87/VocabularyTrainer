# Vocabulary Trainer

A web app for learning German and English vocabulary with a learn mode, flashcards and a multiple-choice quiz. No account is needed: your words and progress are saved per browser in Firebase Firestore.

**Live demo:** [taris87.github.io/VocabularyTrainer](https://taris87.github.io/VocabularyTrainer/)

## Features

- **Built-in word list** with 60 German/English words in three levels (beginner, intermediate, advanced), grouped by category
- **Personal vocabulary:** add, edit, categorize and delete your own words
- **Learn mode:** go through the words one by one; the app remembers where you stopped
- **Flashcards:** flip cards by level
- **Quiz:** multiple choice with instant feedback and a result at the end
- **Profile:** learned words, daily learning streak and longest streak
- **No sign-in:** on the first visit each browser gets a random device id (stored in `localStorage`); personal words, learned words and progress are stored in Firestore under that id. Another browser or device starts with its own, empty data.
- Responsive layout for desktop and mobile

## Tech stack

- React 18, TypeScript, Vite
- Tailwind CSS, Lucide icons
- React Router, Zustand
- Firebase Firestore

## Getting started

```bash
git clone https://github.com/Taris87/VocabularyTrainer.git
cd VocabularyTrainer
npm install
npm run dev
```

Then open [http://localhost:5173/VocabularyTrainer/](http://localhost:5173/VocabularyTrainer/).

## Environment variables

Copy [`.env.example`](.env.example) to `.env.local` in the project root and fill in the values of your Firebase web app:

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_MEASUREMENT_ID=
```

These values end up in the browser bundle, so do not put secrets in them.

## Firestore setup

The app reads the shared word list from the Firestore collection `vocabulary`. If it is empty or unreachable, the built-in list in `src/db/vocabulary.ts` is used.

Because there is no login, the Firestore security rules must allow access without authentication. The matching rules are in [`firestore.rules`](firestore.rules). Paste them in the Firebase Console under **Firestore → Rules** and publish them. With the old rules the app shows "Missing or insufficient permissions".

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build the site into `docs/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Deployment

The site is served by GitHub Pages from the `docs/` folder on `main` (base path `/VocabularyTrainer/`, see `vite.config.ts`). Run `npm run build` and commit the updated `docs/` folder.

---

Made by [Steven](https://github.com/Taris87) for German and English learners
