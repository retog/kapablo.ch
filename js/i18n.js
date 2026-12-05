// Translates the English UI text of the Scuttlesaurus element library
// (/scuttlesaurus.js) into the page's language (de or fr, from <html lang>).
// The library renders plain markup into the page; this script rewrites known
// strings in text nodes and in placeholder, aria-label, title and alt
// attributes, also when the library re-renders. Unknown strings stay English.

const T = {
  de: {
    "Sign in": "Anmelden",
    "Sign out": "Abmelden",
    "Sign in to post": "Zum Schreiben anmelden",
    "Sign in to join": "Zum Beitreten anmelden",
    "Sign in to do this": "Bitte zuerst anmelden",
    "Post": "Veröffentlichen",
    "Cancel reply": "Antwort abbrechen",
    "Try again": "Nochmals versuchen",
    "Reply": "Antworten",
    "Dismiss": "Ausblenden",
    "Remove": "Entfernen",
    "Admit": "Freigeben",
    "Reject": "Ablehnen",
    "Restore": "Wiederherstellen",
    "Older comments": "Ältere Beiträge",
    "Replying to ": "Antwort an ",
    "On ": "Zu ",
    "Published.": "Veröffentlicht.",
    "Sent. It is waiting for a moderator.": "Gesendet. Der Beitrag wartet auf die Freigabe.",
    "Published on your relays, not on this site.": "Auf Ihren Relays veröffentlicht, nicht auf dieser Website.",
    "Not sent: no relay accepted it.": "Nicht gesendet: Kein Relay hat den Beitrag angenommen.",
    "Not accepted by this site.": "Von dieser Website nicht angenommen.",
    "Not accepted by this site": "Von dieser Website nicht angenommen",
    "Waiting for moderation": "Wartet auf Freigabe",
    "Not on this site": "Nicht auf dieser Website",
    "Not sent": "Nicht gesendet",
    "Sending…": "Wird gesendet …",
    "Computing proof of work…": "Wird vorbereitet …",
    "Your request to join is waiting for a moderator.": "Ihre Beitrittsanfrage wartet auf die Moderation.",
    "This community does not take requests to join.": "Die Gemeinschaft nimmt zurzeit keine Beitrittsanfragen an.",
    "A few words for the moderators (optional)": "Ein paar Worte an die Moderation (freiwillig)",
    "Message to the moderators": "Nachricht an die Moderation",
    "Ask to join": "Beitritt anfragen",
    "Add relay": "Relay hinzufügen",
    "Relay address": "Relay-Adresse",
    "Not a relay address": "Keine Relay-Adresse",
    "Browser extension": "Browser-Erweiterung",
    "Sign in with the extension": "Mit der Erweiterung anmelden",
    "No Nostr extension (NIP-07) was found in this browser.": "In diesem Browser wurde keine Nostr-Erweiterung (NIP-07) gefunden.",
    "Signer app": "Signier-App",
    "Your key stays in an app such as Amber. Choose a relay both can reach.": "Ihr Schlüssel bleibt in einer App wie Amber. Wählen Sie ein Relay, das beide erreichen.",
    "Relay for the signer app": "Relay für die Signier-App",
    "Connect a signer app": "Signier-App verbinden",
    "Enter a relay that both this page and the signer app can reach.": "Geben Sie ein Relay ein, das diese Seite und die Signier-App erreichen.",
    "QR code of the connection link": "QR-Code des Verbindungslinks",
    "Open the signer app": "Signier-App öffnen",
    "Waiting for the signer app…": "Warte auf die Signier-App …",
    "Or paste a bunker address:": "Oder fügen Sie eine Bunker-Adresse ein:",
    "Bunker address": "Bunker-Adresse",
    "Connect": "Verbinden",
    "Connecting…": "Verbinde …",
    "Key kept in this browser": "Schlüssel in diesem Browser",
    "A key kept in this browser can be read by every script on this site. Use an extension or a signer app if you can.": "Ein Schlüssel in diesem Browser ist für alle Skripte dieser Website lesbar. Nutzen Sie wenn möglich eine Erweiterung oder eine Signier-App.",
    "Secret key": "Geheimer Schlüssel",
    "Sign in with this key": "Mit diesem Schlüssel anmelden",
    "Create a new key": "Neuen Schlüssel erstellen",
    "Save this secret key now. It is shown only once:": "Speichern Sie diesen geheimen Schlüssel jetzt. Er wird nur einmal angezeigt:",
    "Your new secret key": "Ihr neuer geheimer Schlüssel",
    "Done": "Fertig",
    "Read only": "Nur lesen",
    "Public key": "Öffentlicher Schlüssel",
    "Browse as this key": "Als dieser Schlüssel lesen",
    "Close": "Schliessen",
    "Node unreachable": "Server nicht erreichbar",
    "Nothing yet": "Noch nichts",
    "bunker://… or name@domain": "bunker://… oder name@domain",
  },
  fr: {
    "Sign in": "Se connecter",
    "Sign out": "Se déconnecter",
    "Sign in to post": "Se connecter pour écrire",
    "Sign in to join": "Se connecter pour adhérer",
    "Sign in to do this": "Veuillez d’abord vous connecter",
    "Post": "Publier",
    "Cancel reply": "Annuler la réponse",
    "Try again": "Réessayer",
    "Reply": "Répondre",
    "Dismiss": "Masquer",
    "Remove": "Retirer",
    "Admit": "Approuver",
    "Reject": "Refuser",
    "Restore": "Rétablir",
    "Older comments": "Messages plus anciens",
    "Replying to ": "Réponse à ",
    "On ": "Sur ",
    "Published.": "Publié.",
    "Sent. It is waiting for a moderator.": "Envoyé. Le message attend la modération.",
    "Published on your relays, not on this site.": "Publié sur vos relais, pas sur ce site.",
    "Not sent: no relay accepted it.": "Non envoyé : aucun relais ne l’a accepté.",
    "Not accepted by this site.": "Refusé par ce site.",
    "Not accepted by this site": "Refusé par ce site",
    "Waiting for moderation": "En attente de modération",
    "Not on this site": "Pas sur ce site",
    "Not sent": "Non envoyé",
    "Sending…": "Envoi …",
    "Computing proof of work…": "Préparation …",
    "Your request to join is waiting for a moderator.": "Votre demande d’adhésion attend la modération.",
    "This community does not take requests to join.": "La communauté n’accepte pas de demandes d’adhésion pour le moment.",
    "A few words for the moderators (optional)": "Quelques mots pour la modération (facultatif)",
    "Message to the moderators": "Message à la modération",
    "Ask to join": "Demander à rejoindre",
    "Add relay": "Ajouter un relais",
    "Relay address": "Adresse du relais",
    "Not a relay address": "Ce n’est pas une adresse de relais",
    "Browser extension": "Extension du navigateur",
    "Sign in with the extension": "Se connecter avec l’extension",
    "No Nostr extension (NIP-07) was found in this browser.": "Aucune extension Nostr (NIP-07) n’a été trouvée dans ce navigateur.",
    "Signer app": "Application de signature",
    "Your key stays in an app such as Amber. Choose a relay both can reach.": "Votre clé reste dans une application comme Amber. Choisissez un relais accessible aux deux.",
    "Relay for the signer app": "Relais pour l’application de signature",
    "Connect a signer app": "Connecter une application de signature",
    "Enter a relay that both this page and the signer app can reach.": "Indiquez un relais accessible à cette page et à l’application de signature.",
    "QR code of the connection link": "Code QR du lien de connexion",
    "Open the signer app": "Ouvrir l’application de signature",
    "Waiting for the signer app…": "En attente de l’application de signature …",
    "Or paste a bunker address:": "Ou collez une adresse bunker :",
    "Bunker address": "Adresse bunker",
    "Connect": "Connecter",
    "Connecting…": "Connexion …",
    "Key kept in this browser": "Clé conservée dans ce navigateur",
    "A key kept in this browser can be read by every script on this site. Use an extension or a signer app if you can.": "Une clé conservée dans ce navigateur est lisible par tous les scripts de ce site. Utilisez si possible une extension ou une application de signature.",
    "Secret key": "Clé secrète",
    "Sign in with this key": "Se connecter avec cette clé",
    "Create a new key": "Créer une nouvelle clé",
    "Save this secret key now. It is shown only once:": "Enregistrez cette clé secrète maintenant. Elle n’est affichée qu’une seule fois :",
    "Your new secret key": "Votre nouvelle clé secrète",
    "Done": "Terminé",
    "Read only": "Lecture seule",
    "Public key": "Clé publique",
    "Browse as this key": "Lire avec cette clé",
    "Close": "Fermer",
    "Node unreachable": "Serveur inaccessible",
    "Nothing yet": "Rien pour l’instant",
    "bunker://… or name@domain": "bunker://… ou nom@domaine",
  },
};

const lang = (document.documentElement.lang || "").slice(0, 2).toLowerCase();
const dict = T[lang];
const ATTRS = ["placeholder", "aria-label", "title", "alt"];

function translateText(node) {
  const raw = node.nodeValue;
  if (!raw) return;
  const key = raw.trim() === raw ? raw : raw.trim();
  const hit = dict[raw] ?? dict[key];
  if (hit !== undefined && hit !== raw) node.nodeValue = raw.replace(key, hit);
}

function translateElement(el) {
  for (const a of ATTRS) {
    const v = el.getAttribute(a);
    if (v && dict[v]) el.setAttribute(a, dict[v]);
  }
}

function walk(root) {
  if (root.nodeType === Node.TEXT_NODE) return translateText(root);
  if (root.nodeType !== Node.ELEMENT_NODE) return;
  // Only what the library renders: its elements and its dialog.
  const scoped = root.closest?.("[data-ss-state], .ss-dialog, ss-login, ss-compose, ss-comments, ss-join, ss-relays, ss-moderation, ss-members, ss-feed");
  if (!scoped && !root.querySelector?.("[data-ss-state], .ss-dialog")) return;
  translateElement(root);
  const it = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
  for (let n = it.nextNode(); n; n = it.nextNode()) {
    if (n.nodeType === Node.TEXT_NODE) translateText(n);
    else translateElement(n);
  }
}

if (dict) {
  new MutationObserver((records) => {
    for (const r of records) {
      if (r.type === "characterData") translateText(r.target);
      else if (r.type === "attributes") translateElement(r.target);
      else for (const n of r.addedNodes) walk(n);
    }
  }).observe(document.documentElement, {
    subtree: true, childList: true, characterData: true,
    attributes: true, attributeFilter: ATTRS,
  });
  walk(document.body);
}
