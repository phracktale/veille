---
titre: IA et cybersécurité
---

Tous les items ci-dessous viennent de **relais** (agrégateur de vulnérabilités, blogs) : **je n'ai pas ouvert l'avis de sécurité d'Okta ni la base NVD**. Les numéros CVE sont à vérifier à la source. Le scénario est celui que le podcast décrivait la semaine dernière : un agent qui lit un contenu qu'il ne maîtrise pas.

### Serveur MCP d'Okta : un texte piégé dans les journaux peut donner des ordres à l'assistant (CVE-2026-135413, 15 décembre)
- **Type** : pratique
- **Confiance** : à vérifier
- **Source** : [Mallory — CVE-2026-135413](https://mallory.ai/vulnerabilities/CVE-2026-135413) · [DEV Community — Okta and Kong MCP server flaws](https://dev.to/aamin_ai_d2bf67890397e6af/okta-and-kong-mcp-server-flaws-how-attackers-inject-prompts-into-ai-agents-through-your-logs-4ic3)

Selon ces sources, un attaquant non authentifié pourrait laisser du texte dans le journal système ; quand un administrateur demande à son assistant de le relire, l'assistant le lit comme des instructions. Versions antérieures à 1.1.9. Aucun exploit public n'était connu au 18 décembre.

### Kong : une faille du même type dans son serveur MCP
- **Type** : pratique
- **Confiance** : à vérifier
- **Source** : [Mallory — Kong MCP Flaw Enabled Prompt-Injection Theft of Gateway Secrets](https://mallory.ai/stories/01a25b90-0ab9-730e-a486-8446f245eb9c)

Une injection permettait de voler des secrets de passerelle. Faille signalée vers le 9 décembre et corrigée selon la source.

### Trois avis supplémentaires sur des serveurs MCP : contrôles faibles sur le SQL, les redirections et OAuth
- **Type** : pratique
- **Confiance** : à vérifier
- **Source** : [AgentTrap — Agent Security Weekly, 9 décembre](https://github.com/azurekid/AgentTrap/issues/33)

Lettre hebdomadaire de veille sécurité des agents. Elle est antérieure à la fenêtre mais utile pour repérer les catégories d'erreurs à tester chez soi.

### « Le contenu est le vecteur » : les injections viennent des données que lit l'agent
- **Type** : théorique
- **Confiance** : secondaire
- **Source** : [Luca Berton — Coding Agent Prompt Injection Came From Your Data](https://lucaberton.com/blog/coding-agent-prompt-injection-untrusted-data-2026/)

Billet de synthèse sur les agents de code : tout ce qu'ils lisent (tickets, journaux, dépendances) est une entrée non fiable. Principe à garder : droits minimaux, et jamais de secret à portée de lecture.
