# Étude de Cas : Benchmark de Performances des Web Services REST

> **Cours :** Architecture Microservices : Conception, Déploiement et Orchestration  
> **Auteur :** Moad Moussaoui

## Objectifs
Comparer les 3 implémentations REST Java/Spring vues dans les TP 7, TP 8 et TP 11 :
1. **JAX-RS / Jersey** (`Tp7-cours2`)
2. **Spring `@RestController`** (`Tp8-cours2`)
3. **Spring Data REST** (`Tp11-cours2`)

## Architecture & Scénarios de Test
- **Opérations testées :** `GET /comptes`, `GET /comptes/{id}`, `POST /comptes`, `PUT /comptes/{id}`, `DELETE /comptes/{id}`.
- **Outils :** Script Node/k6/JMeter + Actuator/Prometheus + Grafana.
- **Métriques :** Latence moyenne (ms), Débit (req/s), CPU (%), Mémoire (MB), Simplicité d'implémentation.

## Lancer le benchmark local (`benchmark.js`)
```powershell
node benchmark.js http://localhost:8082/api/comptes 100
```

## Tableau comparatif synthétique

| Critère | JAX-RS / Jersey | Spring `@RestController` | Spring Data REST |
| :--- | :--- | :--- | :--- |
| **Simplicité / Code** | Moyen (Config Jersey) | Bon (Contrôle total) | Excellent (Zéro contrôleur) |
| **Latence / Débit** | Très bon | Très bon | Bon (surcoût HATEOAS/HAL) |
| **Personnalisation** | Élevée | Très élevée | Limitée (Projections / Events) |
| **Usage recommandé** | Standards Jakarta EE | APIs métier sur mesure | CRUD rapide + HATEOAS |
