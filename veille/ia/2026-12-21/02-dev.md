---
titre: IA pour développeurs — modèles cloud et locaux
---

Les récapitulatifs de décembre se contredisent sur les dates, les tailles et les licences : **tout ce qui suit est à vérifier sur Hugging Face** avant adoption. Je n'ai pas pu vérifier la prise en charge par Ollama.

### Qwen4-35B-A3B : disponible dès le premier jour dans les outils locaux
- **Type** : pratique
- **Confiance** : secondaire
- **Source** : [Open Source LLM Comparison Table](https://computingforgeeks.com/open-source-llm-comparison/) · [ProjectCOZY — State of Open-Weight Models, décembre 2026](https://projectcozy.me/blog/open-weight-models-december-2026)

Une source rapporte un support immédiat dans transformers, llama.cpp, vLLM, SGLang et MLX, avec des fichiers GGUF. Un essai donne environ 33 Go en Q4_K_M sur une carte de 48 Go. La date de sortie varie (3 ou 4 décembre) selon les pages.

### DeepSeek V4.1 Flash, MiniCPM5 et Tencent Hy4 flash : trois sorties de décembre
- **Type** : pratique
- **Confiance** : à vérifier
- **Source** : [ProjectCOZY](https://projectcozy.me/blog/open-weight-models-december-2026) · [Jacar — Open models of December 2026](https://jacar.es/en/open-models-november-december-2026/) · [GeoToolbox](https://geotoolbox.ai/blog/best-open-source-llms)

Selon les récapitulatifs : DeepSeek V4.1-Flash-1214 sur Hugging Face le 14 décembre sous licence MIT ; MiniCPM5-15B-A2.5B le 8 décembre sous Apache 2.0, proposé pour une machine de 16 Go ; Tencent Hy4 flash (224 milliards de paramètres, 12 actifs), sous une licence maison et non Apache 2.0. Aucune de ces fiches n'a été ouverte directement.

### Qwen 4 Air : pas de poids publics
- **Type** : pratique
- **Confiance** : secondaire
- **Source** : [The AI Cowboys — Qwen 4 Air: No Public Weights](https://www.theaicowboys.com/blog/qwen4-open-weight-multimodal-model-on-prem-air-gapped)

Au 11 décembre, ce modèle ne serait déployable que par l'éditeur. Ne pas le confondre avec Qwen4-35B-A3B, ouvert.

### Meta : pas de nouveau modèle à poids ouverts
- **Type** : pratique
- **Confiance** : à vérifier
- **Source** : [Jacar — Open models of December 2026](https://jacar.es/en/open-models-november-december-2026/)

Une source indique qu'aucun « Llama 4.5 » ni « Llama 5 » n'est apparu chez Meta sur Hugging Face. Absence d'information, pas confirmation : à vérifier sur la page de l'organisation.
