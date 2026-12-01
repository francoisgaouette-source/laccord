# L’Accord (laccord.ai)

Signer ou faire signer un document, demander une approbation rapide et garder une copie de la réponse. Une app de L’Établi ; personnage : **Martin**. Faite pour le téléphone. Le destinataire répond sans créer de compte.

- Brief produit : [`docs/brief-produit.md`](docs/brief-produit.md)
- Analyse des concurrents (1er décembre 2026) : [doc « L’Accord — Analyse concurrentielle »](https://claude.ai/artifact/3yd7VkVoay8obxNdHmtFxk), résumée dans [`docs/etabli/concurrence.md`](docs/etabli/concurrence.md)

## Ce que fera l’app (première version)

- **Signature de PDF** : téléverser un PDF, ajouter les signataires, placer les champs (signature, initiales, date), envoyer un lien à chacun par courriel ou texto, suivre et relancer, envoyer une nouvelle version, remettre la copie finale et le journal de signature.
- **Approbation rapide** : une proposition avec photos, pièces jointes, prix et délai; le destinataire accepte, refuse ou demande une modification. Échéance, relance et retrait d’une demande ouverte.
- **Avenant** : un extra ou un avenant reste rattaché au contrat d’origine sans annuler la signature déjà obtenue.
- **Première intégration** : Le Coup de main (le chantier affiche le statut, la réponse et le PDF signé).

## Comment ce sera bâti

Même modèle que les autres apps de la famille (La Remise, Le Coup de main) :

| Morceau | Où | État |
|---|---|---|
| App | `app/`, Worker Cloudflare « laccord-app » (`wrangler.app.jsonc`), `app.laccord.ai` | page d’attente seulement, pas publiée |
| Site | `site/`, Worker Cloudflare « laccord-site » (`wrangler.site.jsonc`), `laccord.ai` et `www.laccord.ai` | à faire, gabarit commun des sites |
| Base de données | Supabase « L’Accord » (`lbrfsyhcypjguvmsiuzy`, Canada, 10 $ US/mois) | créée, vide; réglages publics dans `app/config.js` |
| Comptes | Supabase « HoldingAI Compte », via `app/holdingai.js` | relié; fichier identique dans toutes les apps |
| Fichiers (PDF, photos) | à décider (Supabase Storage ou Cloudflare R2) | à faire |
| Pages légales | `site/confidentialite.html`, `site/conditions.html` | à fabriquer avec l’outil commun |

## Essayer sur l’ordinateur

```
npx http-server app -p 5182 -c-1
```

## Mise en ligne

1. ~~Acheter le domaine `laccord.ai`~~ : fait par Francois dans Cloudflare (1er décembre 2026).
2. ~~Créer le projet Supabase « L’Accord »~~ : fait (`lbrfsyhcypjguvmsiuzy`, Canada, 10 $ US/mois, 1er décembre 2026).
3. ~~Inscrire l’app dans le compte commun~~ : fait le 1er décembre 2026. Client OAuth « L’Accord » (`ec478648-fea1-4275-8ea7-9d710cc3f7e9`, public, créé par l’écran Authentication > OAuth Apps), retours `https://app.laccord.ai/` et `http://localhost:5182/`; rangée `laccord` dans la table `apps` (**cachée** : `active = false` jusqu’au lancement; rôle et ton de Martin à compléter).
4. ~~Third-Party Auth > Custom OIDC~~ : fait (émetteur `https://wwakxuzuhmdmweluafiz.supabase.co/auth/v1`).
5. Bâtir le site et l’app, puis publier; mettre alors `active = true` dans la table `apps`.

## À faire

- Décisions de Francois : prix, ton de Martin (tutoie ou vouvoie, rôle en une phrase), faire valider la valeur légale des signatures et du journal par un juriste.
- Valider auprès d’entrepreneurs la vedette du lancement : l’approbation rapide d’un extra (voir l’analyse des concurrents).
- Confirmer les noms d’apps du brief : « L’Échange » y sert aux prêts d’objets, alors que les prêts sont dans **La Remise** (L’Échange = soirées de sport de raquette); « On s’arrange » n’est pas dans la liste officielle des apps.
- Concevoir la base : demandes, versions de documents (avec empreinte), destinataires et leurs liens, réponses, journal en ajout seulement.
