// Réglages publics de L'Accord (app.laccord.ai).
// Projet Supabase « L'Accord ». La clé publique peut être dans le code : la sécurité vient des règles de la base.
const ESSAI_LOCAL = location.hostname === "localhost" && location.port === "5182";
window.APP_CONFIG = {
  supabaseUrl: "https://lbrfsyhcypjguvmsiuzy.supabase.co",
  supabaseKey: "sb_publishable_6XmCYB82ZRFpg4jkc9wCeQ_JEfsaOG8",
  // Compte commun (compte.letabli.ai) : client OAuth « L'Accord » dans le projet « HoldingAI Compte ».
  // Adresses de retour permises : https://app.laccord.ai/ et http://localhost:5182/ (essai sur l'ordinateur).
  HOLDINGAI: {
    clientId: "ec478648-fea1-4275-8ea7-9d710cc3f7e9",
    app: "laccord",
    retour: ESSAI_LOCAL ? "http://localhost:5182/" : "https://app.laccord.ai/"
  }
};
