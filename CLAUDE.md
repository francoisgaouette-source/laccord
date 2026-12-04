# L’Accord — consignes pour Claude Code

L’Accord : signer ou faire signer un document, demander une approbation rapide (accepter, refuser, demander une modification) et garder une copie de la réponse. Le destinataire répond depuis son téléphone, sans créer de compte. Les autres apps de L’Établi y envoient leurs demandes (Le Coup de main en premier). Personnage : **Martin**, l’entrepreneur fiable qui fait signer et approuver sans chicane, et garde une copie pour chacun. Franc, calme et rassurant ; il tutoie. (portrait dans `app/img/martin.webp` et `app/img/martin-640.webp`; original dans `docs/martin-original.webp`; à copier dans `site/img/` avec le site). Le brief est dans `docs/brief-produit.md`.

Lis le README avant tout changement important.

## Particularités de ce dépôt

- **État : projet tout juste créé (1er décembre 2026).** Domaine `laccord.ai` acheté dans Cloudflare (site à `laccord.ai`, app à `app.laccord.ai`). Projet Supabase « L’Accord » créé (`lbrfsyhcypjguvmsiuzy`, Canada, vide). Relié au compte commun (client OAuth « L’Accord » `ec478648-…`, Custom OIDC). Pas encore de site. Voir « Mise en ligne » et « À faire » dans le README.
- **L’app** est dans `app/` (app web pour le téléphone, sans compilation). Essai sur l’ordinateur : `npx http-server app -p 5182 -c-1`.
- **Le site** (laccord.ai) ira dans `site/` (gabarit commun des sites de L’Établi). **L’app** se publiera à `app.laccord.ai` : `npx wrangler deploy -c wrangler.app.jsonc` (seulement avec l’accord de Francois).
- **Base de données** : projet Supabase « L’Accord » (`lbrfsyhcypjguvmsiuzy`, Canada, organisation Vortex). Réglages publics dans `app/config.js`. Structure à venir dans `supabase/schema.sql`; garde ce fichier à jour quand tu changes la base.
- **Pages légales** : à fabriquer avec l’outil commun (`C:\Users\franc\code\epicerie\holdingai\outils\pages-legales.js`) à partir de `pages-legales.json`, comme les autres apps.
- **Règles lues par les compétences « L’Établi »** : `docs/etabli/`. Les tenir à jour quand une décision change.

## Règles propres à L’Accord

- **Preuve avant tout.** Une signature ou une réponse est toujours rattachée à la version exacte présentée (empreinte du fichier). Le journal de signature (qui, quand, quelle version, par quel lien) s’ajoute seulement : on ne le modifie ni ne l’efface jamais.
- **Destinataire sans compte** : chaque destinataire a son propre lien, long et impossible à deviner, qui ne donne accès qu’à sa demande. Un lien peut expirer ou être retiré par l’expéditeur.
- **Pas de paiement.** « Accepter l’extra de 185 $ » est une approbation, pas un paiement : L’Accord ne prend jamais d’argent entre les parties.
- **Pas de conseil juridique.** L’app ne dit jamais qu’un document est « légalement valide »; la valeur légale des signatures est à faire confirmer par un juriste avant le lancement (Loi concernant le cadre juridique des technologies de l’information).
- **Données minimales** : le nom, le courriel ou le cellulaire du destinataire, et ce qu’il faut pour le journal. Les documents ne sont visibles que des parties de la demande.

## Avec qui tu travailles

- Francois, le propriétaire. Il n’est pas développeur : réponds-lui en français, en mots simples, avec le résultat d’abord et sans jargon inutile.
- Les décisions d’affaires sont les siennes : prix, textes légaux, dépenses.
- Avant toute action difficile à défaire (base de données en production, tables du compte, DNS, suppression), explique ce que tu vas faire et attends son accord.

## Famille d’apps : L’Établi

Cette app fait partie de **L’Établi**, la maison qui regroupe les apps de Francois. L’ancien nom HoldingAI reste dans le code (`holdingai.js`, `HOLDINGAI`, projet Supabase « HoldingAI Compte ») : ces noms techniques ne changent pas, les gens ne les voient jamais.

- Noms officiels des apps : L’Échange, Le Gousset, Le Pourquoi, Le Commis, Le Fanion, Le Seuil, Le Plumeau, Le Vestibule, Le Tiroir, La Voûte, La Donne, La Nostalgie, L’Escale, Le Débours, Le Coup de main, La Remise, L’Accord, L’album, Le Chef. Scotland Cup est un projet à part.
- Structure commune des adresses : `<domaine>` sert le site, `app.<domaine>` sert l’app, `www.<domaine>` renvoie vers `<domaine>`. Le compte commun est à `compte.letabli.ai`.
- Les domaines sont achetés et gérés dans Cloudflare. Un nouveau domaine doit être relié à l’app dans Cloudflare avant qu’on change une adresse dans le code ou dans le compte.
- Compte commun : projet Supabase « HoldingAI Compte » (`wwakxuzuhmdmweluafiz`), dépôt `holdingai-compte`. Le projet Supabase de chaque app accepte ses jetons (Third-Party Auth > Custom OIDC). Ne touche pas aux tables de ce projet sans l’accord de Francois.
- Vocabulaire dans les apps : on dit « votre compte », jamais « compte L’Établi ». Le bouton dit « Continuer ». L’Établi n’apparaît qu’en petit : « Un seul compte pour toutes les apps de L’Établi ».
- `holdingai.js` doit rester **identique** dans toutes les apps. Ne le modifie pas dans une seule app : un changement doit être reporté partout.

## Règles communes

- Le code, les noms de variables et les commentaires sont en français, comme dans le reste du dépôt.
- Textes en français du Québec, typographie soignée (’ « » espaces), pas d’émojis. Données à compléter entre crochets : `[À COMPLÉTER]`.
- Ne commite jamais de secret. La clé publique Supabase peut être dans le code ; les clés secrètes (Anthropic, Stripe, Twilio, service_role) vivent seulement dans les secrets Supabase, Cloudflare ou GitHub.
- Tiens le README à jour quand tu changes l’architecture, la mise en ligne ou la liste « À faire ».
- Hors OneDrive : le projet reste dans `C:\Users\franc\code\laccord`.
