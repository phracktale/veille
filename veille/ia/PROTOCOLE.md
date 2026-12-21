# Protocole de la veille IA hebdomadaire (chaque lundi)

Treize thèmes, environ 5 items chacun (moins si la semaine est calme : dire alors qu'il n'y a rien de nouveau plutôt que remplir).

Objectif : produire un épisode daté dans `veille/ia/AAAA-MM-JJ/`, le construire, le pousser, puis envoyer le courriel (voir `README.md`, « Le rituel du lundi »).

## 1. Recherche (une recherche étendue par thème)

| Fichier | Thème | À chercher |
|---|---|---|
| `01-science.md` | Veille scientifique | avancées **théoriques** et **pratiques** de la semaine (arXiv, Nature, revues) |
| `02-dev.md` | IA pour développeurs | modèles cloud et **modèles à poids ouverts / locaux** (licences, tailles, quantification) |
| `03-entreprise.md` | Automatisation en entreprise | administration, marketing, ventes, process internes, gouvernance |
| `04-robotique.md` | Robotique, électronique, DIY | humanoïdes, ESP32, Raspberry Pi, IA embarquée |
| `05-seo-geo.md` | SEO et GEO | Google (AI Overviews, AI Mode, core updates), visibilité dans les moteurs de réponse |
| `06-niche.md` | Sujets de niche | un sujet différent chaque semaine (musique, jeux, santé, énergie…) |
| `07-education.md` | IA et éducation | école, enseignement supérieur, formation professionnelle, outils et recherches |
| `08-accessibilite.md` | IA et accessibilité | WCAG, EN 301 549, RGAA, Acte européen sur l'accessibilité, assistants IA accessibles |
| `09-droit.md` | IA et droit | AI Act et calendrier, droit d'auteur, décisions de justice, RGPD |
| `10-cybersecurite.md` | IA et cybersécurité | injections de prompt, failles des agents et frameworks, incidents, CVE |
| `11-jeux.md` | IA, jeux et escape games | PNJ génératifs, jeux conversationnels, outils pour game designers |
| `12-sante.md` | IA et santé (covid long) | diagnostic, sous-diagnostic, sous-types ; chercher aussi HAS, Santé publique France, Inserm. Jamais d'avis médical |
| `13-frugale.md` | IA frugale | consommation énergétique, petits modèles, distillation, mesures réelles |

Période : les 7 derniers jours. Repartir de la liste « À creuser » de l'épisode précédent.

## 1 bis. Vérifier à la source (retour d'expérience du 21 décembre)

La recherche web renvoie surtout des blogs et des agrégateurs. Avant d'écrire « primaire », ouvrir la source :

- **Santé** : interroger **Europe PMC** (REST, sans clé), comme la tâche « Veille COVID long » :
  `https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=(%22long%20COVID%22%20OR%20%22post-COVID%22)%20AND%20(%22machine%20learning%22%20OR%20%22artificial%20intelligence%22)%20AND%20(FIRST_PDATE:%5BDEBUT%20TO%20FIN%5D)%20AND%20SRC:MED&format=json&resultType=lite&sort=P_PDATE_D%20desc`
  puis lire le résumé (`resultType=core`) avant de citer. Ajouter HAS, Santé publique France, Inserm, ANRS MIE.
- **SEO** : le tableau d'état de Google, `https://status.search.google.com/summary`, fait foi pour les dates des mises à jour.
- **AI Act** : la page de la Commission, `digital-strategy.ec.europa.eu` (code de pratique sur la transparence).
- **Suites** : reprendre les items « à vérifier » de l'épisode précédent et dire ce qui a changé (corriger franchement une erreur).
- **Liens** : avant de publier, tester tous les liens (`grep -o 'https\?://[^) ]*'` puis `curl -s -o /dev/null -w "%{http_code}"`). Les 403 sont souvent un blocage anti-robot ; un 404 est un lien à retirer. Les liens avec parenthèses sont gérés par le lecteur Markdown.
- Un hôte injoignable depuis l'environnement (cas d'anrs.fr) se signale dans l'item.

## 2. Règles de rédaction

- **Chaque item** : titre `###`, trois lignes de métadonnées, un résumé de 2 à 4 phrases.
  ```
  ### Titre factuel
  - **Type** : théorique | pratique | mixte
  - **Confiance** : primaire | secondaire | à vérifier
  - **Source** : [Nom](https://url) · [Autre nom](https://url)

  Résumé.
  ```
- **Aucune information sans lien source.** Ne jamais inventer d'URL : n'utiliser que des liens réellement rencontrés.
- **Confiance** : `primaire` = annonce de l'éditeur, article ou page officielle ouverte ; `secondaire` = presse, blog, agrégateur ; `à vérifier` = affirmation spectaculaire, chiffre auto-déclaré ou non recoupé.
- Ne pas présenter une annonce d'entreprise comme un résultat établi. Écrire « affirme », « d'après ».
- Français correct, accents compris. Pas de superlatifs de communication.
- Environ 5 items par thème.

## 3. Épisode

- `episode.md` : `numero` (précédent + 1), `date`, `titre`, `invite`, `invite_type`, `invite_detail`, `resume`.
- **Invité** : un **modèle d'IA** ou une **organisation / produit** au cœur de l'actualité de la semaine. Jamais le portrait ni la voix d'une personne réelle. Le guest est un personnage : ses répliques sont fictives et ne citent que la veille.
- `script.md` : dialogue de 8 à 10 minutes. Lignes `HOST:` et `GUEST:`, indications de scène entre crochets `[Thème 1 — Science]`. Le host est Thierry (tutoiement avec l'invité).
- Facultatif, à déposer dans le dossier du jour : `cover.(jpg|png|webp|svg)`, `guest.(…)`, `episode.mp3`. Sans eux, le build génère une illustration (SVG) et un portrait.
- Terminer `script.md` par les sujets « à creuser » de la semaine suivante.

## 4. Build et publication

```bash
yarn install        # une fois
yarn build          # génère dist/ (Astro)
```

Valider : le build doit passer sans erreur et `dist/ia/<date>/index.html` doit exister ; vérifier que chaque item a une source. Puis commiter `veille/ia/<date>/` seulement (`dist/` n'est pas versionné) et pousser. La mise en ligne et le courriel sont décrits dans le README (« Le rituel du lundi »).
