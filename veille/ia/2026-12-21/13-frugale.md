---
titre: IA frugale
---

Pas de nouveauté de décembre trouvée. Les deux références ci-dessous sont les mesures les plus citées de la consommation d'une requête ; elles sont **modélisées, pas mesurées dans un centre de données réel**, et les auteurs le disent.

### Microsoft Research (Joule) : environ 0,31 Wh par requête, soit 4 à 20 fois moins que les estimations courantes
- **Type** : théorique
- **Confiance** : primaire
- **Source** : [Joule — Energy use of AI inference, efficiency pathways, and test-time scaling](https://www.cell.com/joule/fulltext/S2542-4351(26)00114-5) · [Microsoft Research](https://www.microsoft.com/en-us/research/publication/energy-use-of-ai-inference-efficiency-pathways-and-test-time-compute/) · [arXiv](https://arxiv.org/abs/2509.20241)

Les auteurs estiment que l'inférence à l'échelle d'un modèle de pointe consomme environ 0,31 Wh par requête typique. Les chiffres montent à 3,91 Wh pour des requêtes de raisonnement très longues (facteur 13), et 10 % de telles requêtes pourraient plus que doubler la consommation totale. Ils chiffrent des gains de 8 à 20 fois possibles, mais précisent que ces résultats dépendent d'hypothèses et sont indicatifs.

### « How Hungry is AI? » : un autre point de comparaison
- **Type** : théorique
- **Confiance** : primaire
- **Source** : [arXiv — How Hungry is AI? Benchmarking Energy, Water, and Carbon Footprint of LLM Inference](https://arxiv.org/pdf/2505.09598)

L'étude cite une déclaration de juin 2025 selon laquelle le modèle par défaut de ChatGPT consommerait environ 0,34 Wh par requête. C'est une estimation modélisée, non une mesure.

### Un résumé de l'étude Microsoft, par un blog spécialisé
- **Type** : mixte
- **Confiance** : secondaire
- **Source** : [DevSustainability — Energy use of AI inference: estimates and efficiency opportunities](https://www.devsustainability.com/p/energy-use-of-ai-inference-estimates)

Lecture résumée de l'étude précédente, utile pour une première approche. Conclusion de cette veille, non de la source : la longueur des réponses pèse lourd dans le coût d'une requête, d'où l'intérêt de choisir un modèle à la bonne taille et d'éviter les sorties inutiles.
