# Portfolio — ANDRIAMBOLATIANA Rova Tally

Portfolio personnel développé avec **React + Vite**. Design minimaliste, thème clair et mise en page responsive.

## Prérequis

- Node.js (version 18 ou supérieure recommandée)
- npm
- Visual Studio Code (facultatif, mais recommandé)

## Lancer le projet en local

1. Décompresser `portfolio-rova-tally.zip`.
2. Ouvrir le dossier `portfolio-rova-tally` dans VS Code.
3. Ouvrir le terminal intégré (`Terminal > New Terminal`).
4. Installer les dépendances :

   ```bash
   npm install
   ```

5. Démarrer le serveur de développement :

   ```bash
   npm run dev
   ```

6. Ouvrir l'adresse affichée dans le terminal, généralement `http://localhost:5173`.

## Générer la version de production

```bash
npm run build
```

Les fichiers prêts à être déployés seront générés dans le dossier `dist`.

## Personnalisation à faire avant publication

- Remplacer le bloc « PHOTO À AJOUTER » dans `src/App.jsx` par une photo professionnelle.
- Ajouter ton adresse e-mail dans la section Contact.
- Ajouter ton CV PDF dans `public/`, puis remplacer le texte « Ajouter le fichier PDF du CV » par un lien vers ce fichier.
- Ajouter les liens GitHub / LinkedIn uniquement si tu souhaites les rendre publics.
- Ajouter des captures d'écran des projets et, si disponibles, des liens vers leurs dépôts.
- Vérifier les technologies et les détails exacts de chaque projet avant publication.

## Modifier le contenu

La majorité du contenu se trouve dans `src/App.jsx`. Les couleurs, espacements et règles responsive se trouvent dans `src/styles.css`.

## À propos des informations

Le portfolio présente les éléments connus du parcours académique et des compétences déclarées. Il n'invente ni expérience professionnelle, ni certification, ni lien de dépôt, ni adresse e-mail.
