# Protocole de la veille COVID long / EM-SFC (chaque lundi)

Veille scientifique sur le COVID long (post-COVID, PASC) et l'EM/SFC (encéphalomyélite myalgique / syndrome de fatigue chronique). **Rien de ce qui est écrit n'est un avis médical.**

Objectif : produire un numéro daté dans `veille/covid/AAAA-MM-JJ/`, le construire, le pousser, puis envoyer le courriel (voir `README.md`, « Le rituel du lundi »).

## 1. Fenêtre

Les 8 derniers jours jusqu'à aujourd'hui (bornes AAAA-MM-JJ).

## 2. Articles revus par les pairs (source principale)

Interroger **Europe PMC** (REST, sans clé), en remplaçant DEBUT et FIN :

```
https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=(%22long%20COVID%22%20OR%20%22post-acute%20sequelae%22%20OR%20%22post-COVID%22%20OR%20%22myalgic%20encephalomyelitis%22%20OR%20%22chronic%20fatigue%20syndrome%22)%20AND%20(FIRST_PDATE:%5BDEBUT%20TO%20FIN%5D)%20AND%20SRC:MED&format=json&pageSize=100&resultType=lite&sort=P_PDATE_D%20desc
```

- Priorité aux revues reconnues à comité de lecture (Nature, Nature Communications, Nature Medicine, Science, Cell, Lancet, Lancet Infectious Diseases, NEJM, JAMA, PNAS, Brain, Journal of Infectious Diseases, Clinical Infectious Diseases, EBioMedicine…) et aux revues d'infectiologie, microbiologie, immunologie et virologie.
- Écarter les lettres sans données, les revues narratives, les éditeurs prédateurs, et les notices où « post-COVID » désigne seulement l'après-pandémie.
- **Lire le résumé** de chaque article retenu (`resultType=core`) ; ne jamais se fier au seul titre.

## 3. Prépublications

Seulement les plus marquantes (medRxiv, bioRxiv, Research Square), dans un fichier à part, avec la confiance `prépublication`.

## 4. Médias (secondaire, avec prudence)

Une recherche web rapide des médias sérieux annonçant « une avancée ». N'inclure un item que si l'étude source est retrouvée ; juger sur l'étude, et dire en une ligne si le média va plus loin qu'elle.

## 5. Fichiers du numéro

```
veille/covid/AAAA-MM-JJ/
  episode.md             numero (précédent + 1), date, titre, resume (la fenêtre et l'essentiel en 2 ou 3 phrases)
  01-articles.md         titre: Articles revus par les pairs
  02-prepublications.md  titre: Prépublications marquantes   (facultatif)
  03-medias.md           titre: Dans les médias               (facultatif)
```

Chaque fichier commence par une courte introduction (combien de notices vues, combien écartées et pourquoi), puis un item par article, **du plus solide au moins solide** :

```
### Titre de l'article, traduit en français
- **Confiance** : primaire | prépublication | secondaire
- **Source** : [Revue, date (PMID 12345678)](https://doi.org/10.xxxx/xxxxx)

Ce qui est trouvé, en une ou deux phrases, avec l'effectif.

**Réserve** : une limite ou une réserve.
```

- `primaire` = article revu par les pairs ; `prépublication` = non relu ; `secondaire` = média (lien vers l'étude source).
- Au plus une douzaine d'items. Semaine calme : le dire franchement, ne pas gonfler.
- Lien : le DOI (`https://doi.org/…`) ; à défaut `https://pubmed.ncbi.nlm.nih.gov/<PMID>/`. Ne jamais inventer un identifiant.
- Français correct, phrases courtes, aucun avis médical.

## 6. Build

`yarn build` doit passer et `dist/covid/<date>/index.html` exister. Commiter `veille/covid/<date>/` seulement.
