# Guide pour générer le PDF de la présentation

## Méthode 1 : Utilisation du navigateur avec reveal.js (Recommandé)

1. **Ouvrir la présentation dans votre navigateur**
   - Double-cliquez sur `presentation.html` ou
   - Ouvrez-le dans Chrome/Edge/Firefox

2. **Activer le mode impression**
   - Ajoutez `?print-pdf` à la fin de l'URL dans la barre d'adresse
   - Exemple : `file:///C:/laragon/www/React_NodeJS/qcm/presentation.html?print-pdf`

3. **Exporter en PDF**
   - Appuyez sur `Ctrl+P` (Windows) ou `Cmd+P` (Mac)
   - Ou allez dans le menu : `Fichier > Imprimer`
   - Choisissez "Enregistrer en PDF" comme destination
   - **IMPORTANT** : Assurez-vous que "Graphiques en arrière-plan" est activé
   - Cliquez sur "Enregistrer"

## Méthode 2 : Utilisation simple du navigateur (Alternative)

1. **Ouvrir la présentation**
   - Double-cliquez sur `presentation.html`

2. **Exporter en PDF directement**
   - Appuyez sur `Ctrl+P` (Windows) ou `Cmd+P` (Mac)
   - Choisissez "Enregistrer en PDF"
   - Activez "Graphiques en arrière-plan"
   - Cliquez sur "Enregistrer"

## Méthode 3 : Utilisation de Puppeteer (Automatique)

1. **Installer Puppeteer**
   ```bash
   npm install puppeteer
   ```

2. **Exécuter le script**
   ```bash
   node generate-pdf.js
   ```

   Le fichier `presentation.pdf` sera généré dans le répertoire racine du projet.

## Méthode 4 : Utilisation de reveal.js CLI (Avancé)

Si vous avez reveal.js installé globalement :

1. **Installer reveal.js CLI**
   ```bash
   npm install -g reveal-md
   ```

2. **Convertir en PDF**
   ```bash
   reveal-md presentation.html --print presentation.pdf
   ```

## Note

La méthode 1 (navigateur) est la plus simple et ne nécessite aucune installation supplémentaire. Elle fonctionne avec tous les navigateurs modernes.

