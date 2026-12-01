# Sécurité — L’Accord

Règles de départ, avant la conception de la base. À compléter quand le schéma existera.

- **Preuve** : chaque version de document est gardée avec son empreinte (SHA-256). Une signature ou une réponse pointe vers la version exacte présentée. Le PDF final porte les signatures et une page de journal.
- **Journal en ajout seulement** : qui, quoi, quand, quelle version, par quel lien (courriel ou texto). Aucune mise à jour ni suppression, même par l’expéditeur; seule la durée de conservation légale peut y mettre fin.
- **Liens des destinataires** : un jeton par destinataire, long et aléatoire, conservé haché dans la base. Il donne accès à sa demande seulement, expire, et peut être retiré. Jamais de donnée personnelle dans l’adresse.
- **Intention de signer** : le destinataire confirme explicitement avant de signer; on garde ce consentement dans le journal.
- **Isolation** : RLS sur chaque table; l’expéditeur voit ses demandes, le destinataire passe par des fonctions qui vérifient son jeton. Les apps d’origine (Le Coup de main) ne voient que le statut et le PDF de leurs propres demandes.
- **Données personnelles (Loi 25)** : nom, courriel ou cellulaire du destinataire et ce qu’il faut pour la preuve, rien de plus. Fichiers hébergés au Canada si possible.
- **Pas de paiement** dans L’Accord.
