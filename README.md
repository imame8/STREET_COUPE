# Street Coupe — site vitrine

Site statique en français présentant un salon de coiffure à Saint-Omer : accueil, catalogue de 60 inspirations avec deux vues, galerie, coordonnées et liens vers Google Maps.

**[Voir la démonstration](https://imame8.github.io/STREET_COUPE/)**

## Utilisation

Ouvrir `index.html`, ou lancer un serveur local depuis ce dossier :

```sh
python -m http.server 8080
```

Puis ouvrir `http://localhost:8080`. Aucun serveur applicatif, compte ou abonnement nécessaire. Le site peut être publié avec GitHub Pages depuis `main`, dossier `/ (root)`.

## Fonctionnalités et limites

- Navigation entre les trois pages et sections de l'accueil.
- Catalogue défilant au clavier ou au toucher, bouton pour changer de vue.
- Affichage adapté aux écrans mobiles et préférence de mouvement réduit respectée.
- Téléphone et itinéraire ouvrent les applications correspondantes. **Il n'y a pas de formulaire ni de réservation en ligne et aucun message n'est envoyé par ce site.**
- Prix non renseignés : se renseigner auprès du salon. Horaires, coordonnées et avis sont des informations statiques héritées du projet ; vérifier les informations actuelles sur Maps ou par téléphone. Les dates relatives des avis ne sont pas actualisées automatiquement.
- Les polices Google Fonts nécessitent une connexion ; des polices de secours sont prévues. Aucun outil d'analyse ou de paiement n'est ajouté.

## Vérification

Node.js 18 ou ultérieur, sans dépendance supplémentaire :

```sh
node --test tests/site.test.cjs
node --check script.js
```

Les tests vérifient les liens et ancres, les fichiers avec leur casse exacte (GitHub Pages est sensible à la casse), les 120 vues du catalogue et l'absence de fausse confirmation de réservation.

## Réorganisation du 9 décembre 2026

Cette version est conservée à la place de `street-Coupe`, dont les chemins `images/coupes/…` pointaient vers un dossier absent. Les images du catalogue sont disponibles ici à la racine. Le visuel de Burst fade sur l'accueil a été aligné sur celui du catalogue, les liens natifs et le focus clavier ont été améliorés. Révision du code et documentation réalisées avec assistance IA.

Les photos, le logo et les textes proviennent du dépôt existant ; aucune nouvelle licence sur ces éléments ni affiliation officielle n'est revendiquée.
