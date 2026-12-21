# veille

Veilles hebdomadaires de phracktale.com, publiées chaque lundi sur <https://phracktale.com/veille/>, un dossier par sujet :

| Sujet | Dossier | En ligne | Forme |
|---|---|---|---|
| Veille IA | `veille/ia/` | <https://phracktale.com/veille/ia/> | épisode de podcast (host : Thierry Cazalet, invité : un modèle d'IA ou un acteur de l'actualité), treize thèmes |
| Veille COVID long | `veille/covid/` | <https://phracktale.com/veille/covid/> | revue des publications scientifiques sur le COVID long et l'EM/SFC |

Les deux veilles suivent le même principe : **un numéro en Markdown chaque lundi, un courriel de résumé, une page sur le site.**

## Structure

```
veille/<sujet>/
  sujet.md               titre, ordre, description, avertissement (facultatif) ; le corps décrit ce qui est suivi
  PROTOCOLE.md           le mode d'emploi de ce sujet (lu par la tâche du lundi)
  AAAA-MM-JJ/            un dossier par numéro
    episode.md           numero, date, titre, resume (+ invite… pour un podcast)
    01-xxx.md, 02-xxx.md les rubriques, chaque item avec sa source et un niveau de confiance
    script.md            facultatif : dialogue host / invité (podcast)
    cover.* guest.* episode.mp3   facultatifs
src/lib/veille.ts        lecture des Markdown (sujets, numéros, rubriques, items, script)
src/pages/               accueil /veille/, puis /veille/<sujet>/ : liste, numéro, images/audio, RSS ; sitemap
src/layouts/ src/styles/ src/scripts/   gabarit, CSS (design phracktale.com), lecteur
static/                  photo du host (host.jpg)
scripts/publier.sh       publication manuelle sur Heimdall (scp + cp -a)
scripts/heimdall-pull.sh publication automatique : à installer sur Heimdall
.github/workflows/       construit le site à chaque fusion sur main
```

Un numéro sans `invite` dans `episode.md` s'affiche comme un article (pas de bloc podcast ni de transcription) : c'est le cas de la veille COVID.

## Ajouter un sujet

1. Créer `veille/<sujet>/sujet.md` (s'inspirer de `veille/covid/sujet.md`) et `veille/<sujet>/PROTOCOLE.md`. Le nom du dossier devient l'adresse : `/veille/<sujet>/`, en minuscules, sans accent.
2. `yarn build` : l'accueil, la page du sujet, son flux RSS et le sitemap apparaissent seuls (« Premier numéro à venir » tant qu'il n'y a pas de numéro).
3. Créer la tâche planifiée du lundi sur le modèle des deux existantes (voir « Le rituel du lundi »).

## Utilisation

```bash
yarn install
yarn dev            # http://localhost:4321/veille/
yarn build          # génère dist/
```

Le site est configuré avec `base: '/veille'` (voir `astro.config.mjs`) : le contenu de `dist/` se dépose tel quel dans `/var/www/phracktale/veille/` (racine du vhost `phracktale.com`), sans changement nginx. Les anciennes adresses `/veille/ia/…` restent valables. Seuls les Markdown de `veille/` sont versionnés ; `dist/` se régénère.

## Le rituel du lundi

Chaque sujet a sa tâche planifiée, qui reprend toujours une **session fixe** : une session neuve n'aurait ni le dépôt en écriture ni Gmail.

1. Repartir de `main` à jour (`git fetch origin main` puis `git checkout -B <branche de la session> origin/main`).
2. Suivre `veille/<sujet>/PROTOCOLE.md`.
3. `yarn build`, commiter `veille/<sujet>/<date>/` seulement, pousser la branche.
4. **Courriel** (Gmail) à Thierry : objet « <titre du sujet> n° N — <date> », corps en texte simple avec le résumé, les points forts et l'adresse de la future page `https://phracktale.com/veille/<sujet>/<date>/`.
5. **Publication** : Thierry fusionne la branche sur `main` ; GitHub Actions construit le site et Heimdall le récupère dans les 15 minutes.

## Publication sur Heimdall

Heimdall n'a pas `rsync` : on suit la méthode du dépôt homelab (`scp -O` puis `sudo cp -a`).

**Automatique (recommandé)**

```
fusion sur main → GitHub Actions construit → branche « deploy » (dist/ seul) → Heimdall la récupère
```

GitHub ne peut pas joindre Heimdall (derrière la box) : c'est Heimdall qui vient chercher le site, avec `git` seulement. Installation une fois sur Heimdall :

```bash
sudo install -m 755 scripts/heimdall-pull.sh /usr/local/bin/veille-pull
sudo mkdir -p /var/lib/veille
# toutes les 15 minutes, avec l'utilisateur qui peut écrire dans /var/www/phracktale/veille
echo '*/15 * * * * root /usr/local/bin/veille-pull >> /var/log/veille-pull.log 2>&1' | sudo tee /etc/cron.d/veille
sudo /usr/local/bin/veille-pull        # premier passage manuel
```

Si l'ancienne installation `veille-ia` existe, la retirer : `sudo rm /etc/cron.d/veille-ia /usr/local/bin/veille-ia-pull && sudo rm -r /var/lib/veille-ia`.

Le script est silencieux quand rien n'a changé. Le dossier git est dans `/var/lib/veille`, hors de la racine web : `.git` n'est jamais exposé. Le dépôt étant public, aucune clé n'est nécessaire.

**Manuel** : `./scripts/publier.sh`, ou depuis le dépôt homelab `python -m scripts.deploy veille` (entrée du manifest à renommer).

## Veille IA : photo du host et voix

- **Portrait** : déposer `static/host.jpg` (ou `.png`, `.webp`) ; sinon un portrait illustré est généré.
- **Voix** : sans `episode.mp3`, la page propose une lecture par les voix de synthèse du navigateur. Pour l'audio final, déposer `veille/ia/<date>/episode.mp3` : le lecteur et le flux RSS le prennent en compte au prochain build.
- Les voix de synthèse sont **génériques** : ni clonage de personnes réelles, ni imitation.
- Ajouter un thème : créer `veille/ia/<date>/14-mon-theme.md` (en-tête `titre:`, puis des items `###`), et mettre à jour la liste de `veille/ia/sujet.md` et le tableau de `veille/ia/PROTOCOLE.md`.
