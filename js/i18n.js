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
    "Sign in to join": "Zum Freischalten anmelden",
    "Sign in to do this": "Bitte zuerst anmelden",
    "Post": "Veröffentlichen",
    "Cancel reply": "Antwort abbrechen",
    "Try again": "Nochmals versuchen",
    "Reply": "Antworten",
    "Translate": "Übersetzen",
    "Translating…": "Wird übersetzt …",
    "Machine translation": "Maschinell übersetzt",
    "Translation failed.": "Die Übersetzung hat nicht geklappt.",
    "Show original": "Original anzeigen",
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
    "Published on your relays, not on this site.": "Auf deinen Relays veröffentlicht, nicht auf dieser Website.",
    "Not sent: no relay accepted it.": "Nicht gesendet: Kein Relay hat den Beitrag angenommen.",
    "Not accepted by this site.": "Von dieser Website nicht angenommen.",
    "Not accepted by this site": "Von dieser Website nicht angenommen",
    "Waiting for moderation": "Wartet auf Freigabe",
    "Not on this site": "Nicht auf dieser Website",
    "Not sent": "Nicht gesendet",
    "Sending…": "Wird gesendet …",
    "Computing proof of work…": "Wird vorbereitet …",
    "Your request to join is waiting for a moderator.": "Deine Anfrage wartet auf die Moderation.",
    "This community does not take requests to join.": "Zurzeit werden keine Anfragen angenommen.",
    "A few words for the moderators (optional)": "Ein paar Worte an die Moderation (freiwillig)",
    "Message to the moderators": "Nachricht an die Moderation",
    "Ask to join": "Freischaltung anfragen",
    "Add relay": "Relay hinzufügen",
    "Relay address": "Relay-Adresse",
    "Not a relay address": "Keine Relay-Adresse",
    "Browser extension": "Browser-Erweiterung",
    "Sign in with the extension": "Mit der Erweiterung anmelden",
    "No Nostr extension (NIP-07) was found in this browser.": "In diesem Browser wurde keine Nostr-Erweiterung (NIP-07) gefunden.",
    "Signer app": "Signier-App",
    "Your key stays in an app such as Amber. Choose a relay both can reach.": "Dein Schlüssel bleibt in einer App wie Amber. Wähle ein Relay, das beide erreichen.",
    "Relay for the signer app": "Relay für die Signier-App",
    "Connect a signer app": "Signier-App verbinden",
    "Enter a relay that both this page and the signer app can reach.": "Gib ein Relay ein, das diese Seite und die Signier-App erreichen.",
    "QR code of the connection link": "QR-Code des Verbindungslinks",
    "Open the signer app": "Signier-App öffnen",
    "Waiting for the signer app…": "Warte auf die Signier-App …",
    "Or paste a bunker address:": "Oder füge eine Bunker-Adresse ein:",
    "Bunker address": "Bunker-Adresse",
    "Connect": "Verbinden",
    "Connecting…": "Verbinde …",
    "Key kept in this browser": "Schlüssel in diesem Browser",
    "A key kept in this browser can be read by every script on this site. Use an extension or a signer app if you can.": "Ein Schlüssel in diesem Browser ist für alle Skripte dieser Website lesbar. Nutze wenn möglich eine Erweiterung oder eine Signier-App.",
    "Secret key": "Geheimer Schlüssel",
    "Sign in with this key": "Mit diesem Schlüssel anmelden",
    "Create a new key": "Neuen Schlüssel erstellen",
    "Save this secret key now. It is shown only once:": "Speichere diesen geheimen Schlüssel jetzt. Er wird nur einmal angezeigt:",
    "Your new secret key": "Dein neuer geheimer Schlüssel",
    "Done": "Fertig",
    "Read only": "Nur lesen",
    "Public key": "Öffentlicher Schlüssel",
    "Browse as this key": "Als dieser Schlüssel lesen",
    "Close": "Schliessen",
    "Node unreachable": "Server nicht erreichbar",
    "Nothing yet": "Noch nichts",
    "bunker://… or name@domain": "bunker://… oder name@domain",
    "Sign in / Sign up": "Anmelden/Registrieren",
    "Your picture (optional)": "Dein Bild (freiwillig)",
    "About you (optional)": "Über dich (freiwillig)",
    "Your website (optional)": "Deine Website (freiwillig)",
    "Not a picture.": "Das ist kein Bild.",
    "The picture is too large.": "Das Bild ist zu gross.",
    "This browser cannot resize pictures.": "Dieser Browser kann Bilder nicht verkleinern.",
    "Write a message first.": "Schreib zuerst eine Nachricht.",
    "Sent. Only the recipients can read it.": "Gesendet. Nur der Vorstand kann die Nachricht lesen.",
    "Sign in to send this as a private message.": "Um dein Gesuch zu senden, melde dich an oder registriere dich.",
    "Encrypting and sending…": "Wird verschlüsselt und gesendet…",
    "The form is empty.": "Das Formular ist leer.",
    "Your Nostr extension cannot encrypt messages (NIP-44)": "Deine Nostr-Erweiterung kann keine Nachrichten verschlüsseln (NIP-44)",
    "Already using Nostr?": "Du verwendest bereits Nostr?",
    "Sign in with Nostr": "Mit Nostr anmelden",
    "What this means, and other ways": "Was das bedeutet und welche Alternativen es gibt",
    "It is lost if you clear this browser's data, and the site's scripts can read it. Prefer a Nostr extension or a signer app? Choose \"Sign in with Nostr\" above.": "Er geht verloren, wenn du die Daten des Browsers löschst, und die Skripte dieser Website können ihn lesen. Lieber eine Nostr-Erweiterung oder eine Signier-App? Wähle oben «Mit Nostr anmelden».",
    "Sign up": "Registrieren",
    "You are signed in, but the moderators have not received your request. Try again, or close this and ask later on the community page.": "Du bist angemeldet, aber deine Anfrage ist nicht bei der Moderation angekommen. Versuche es nochmals, oder schliesse dieses Fenster und frage später unter «Mitreden» an.",
    "The site did not answer.": "Die Website hat nicht geantwortet.",
    "Continue as ": "Weiter als ",
    "Your key is kept in this browser.": "Dein Schlüssel ist in diesem Browser gespeichert.",
    "Continue": "Weiter",
    "Other ways to sign in": "Andere Arten, dich anzumelden",
    "Forget this key": "Diesen Schlüssel vergessen",
    "The key will be deleted from this browser. Unless you saved it elsewhere, this identity is lost: nobody can sign in with it again, not even the site's moderators.": "Der Schlüssel wird aus diesem Browser gelöscht. Wenn du ihn nicht anderswo gespeichert hast, ist diese Identität verloren: Niemand kann sich mehr damit anmelden, auch die Moderation nicht.",
    "Delete the key": "Schlüssel löschen",
    "Keep it": "Behalten",
    "A new key replaces the one kept in this browser.": "Ein neuer Schlüssel ersetzt den, der in diesem Browser gespeichert ist.",
    "No key is kept in this browser": "In diesem Browser ist kein Schlüssel gespeichert",
    "Your name (optional)": "Dein Name (freiwillig)",
    "A key is created for you and kept in this browser: you stay signed in on this device until you sign out.": "Dein Browser erhält einen Schlüssel und speichert ihn: Du bleibst auf diesem Gerät angemeldet, bis du dich abmeldest.",
    "The message is longer than 500 characters.": "Die Nachricht ist länger als 500 Zeichen.",
  },
  fr: {
    "Sign in": "Se connecter",
    "Sign out": "Se déconnecter",
    "Sign in to post": "Se connecter pour écrire",
    "Sign in to join": "Se connecter pour demander l’accès",
    "Sign in to do this": "Connecte-toi d’abord",
    "Post": "Publier",
    "Cancel reply": "Annuler la réponse",
    "Try again": "Réessayer",
    "Reply": "Répondre",
    "Translate": "Traduire",
    "Translating…": "Traduction en cours…",
    "Machine translation": "Traduction automatique",
    "Translation failed.": "La traduction n’a pas fonctionné.",
    "Show original": "Afficher l’original",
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
    "Published on your relays, not on this site.": "Publié sur tes relais, pas sur ce site.",
    "Not sent: no relay accepted it.": "Non envoyé : aucun relais ne l’a accepté.",
    "Not accepted by this site.": "Refusé par ce site.",
    "Not accepted by this site": "Refusé par ce site",
    "Waiting for moderation": "En attente de modération",
    "Not on this site": "Pas sur ce site",
    "Not sent": "Non envoyé",
    "Sending…": "Envoi …",
    "Computing proof of work…": "Préparation …",
    "Your request to join is waiting for a moderator.": "Ta demande attend la modération.",
    "This community does not take requests to join.": "Aucune demande n’est acceptée pour le moment.",
    "A few words for the moderators (optional)": "Quelques mots pour la modération (facultatif)",
    "Message to the moderators": "Message à la modération",
    "Ask to join": "Demander l’accès",
    "Add relay": "Ajouter un relais",
    "Relay address": "Adresse du relais",
    "Not a relay address": "Ce n’est pas une adresse de relais",
    "Browser extension": "Extension du navigateur",
    "Sign in with the extension": "Se connecter avec l’extension",
    "No Nostr extension (NIP-07) was found in this browser.": "Aucune extension Nostr (NIP-07) n’a été trouvée dans ce navigateur.",
    "Signer app": "Application de signature",
    "Your key stays in an app such as Amber. Choose a relay both can reach.": "Ta clé reste dans une application comme Amber. Choisis un relais accessible aux deux.",
    "Relay for the signer app": "Relais pour l’application de signature",
    "Connect a signer app": "Connecter une application de signature",
    "Enter a relay that both this page and the signer app can reach.": "Indique un relais accessible à cette page et à l’application de signature.",
    "QR code of the connection link": "Code QR du lien de connexion",
    "Open the signer app": "Ouvrir l’application de signature",
    "Waiting for the signer app…": "En attente de l’application de signature …",
    "Or paste a bunker address:": "Ou colle une adresse bunker :",
    "Bunker address": "Adresse bunker",
    "Connect": "Connecter",
    "Connecting…": "Connexion …",
    "Key kept in this browser": "Clé conservée dans ce navigateur",
    "A key kept in this browser can be read by every script on this site. Use an extension or a signer app if you can.": "Une clé conservée dans ce navigateur est lisible par tous les scripts de ce site. Utilise si possible une extension ou une application de signature.",
    "Secret key": "Clé secrète",
    "Sign in with this key": "Se connecter avec cette clé",
    "Create a new key": "Créer une nouvelle clé",
    "Save this secret key now. It is shown only once:": "Enregistre cette clé secrète maintenant. Elle n’est affichée qu’une seule fois :",
    "Your new secret key": "Ta nouvelle clé secrète",
    "Done": "Terminé",
    "Read only": "Lecture seule",
    "Public key": "Clé publique",
    "Browse as this key": "Lire avec cette clé",
    "Close": "Fermer",
    "Node unreachable": "Serveur inaccessible",
    "Nothing yet": "Rien pour l’instant",
    "bunker://… or name@domain": "bunker://… ou nom@domaine",
    "Sign in / Sign up": "Connexion/Inscription",
    "Your picture (optional)": "Ton image (facultatif)",
    "About you (optional)": "À propos de toi (facultatif)",
    "Your website (optional)": "Ton site web (facultatif)",
    "Not a picture.": "Ce n’est pas une image.",
    "The picture is too large.": "L’image est trop grande.",
    "This browser cannot resize pictures.": "Ce navigateur ne peut pas réduire les images.",
    "Write a message first.": "Écris d’abord un message.",
    "Sent. Only the recipients can read it.": "Envoyé. Seul le comité peut lire le message.",
    "Sign in to send this as a private message.": "Pour envoyer ta demande, connecte-toi ou inscris-toi.",
    "Encrypting and sending…": "Chiffrement et envoi…",
    "The form is empty.": "Le formulaire est vide.",
    "Your Nostr extension cannot encrypt messages (NIP-44)": "Ton extension Nostr ne peut pas chiffrer de messages (NIP-44)",
    "Already using Nostr?": "Tu utilises déjà Nostr ?",
    "Sign in with Nostr": "Se connecter avec Nostr",
    "What this means, and other ways": "Ce que cela signifie et quelles sont les alternatives",
    "It is lost if you clear this browser's data, and the site's scripts can read it. Prefer a Nostr extension or a signer app? Choose \"Sign in with Nostr\" above.": "Elle est perdue si tu effaces les données du navigateur, et les scripts de ce site peuvent la lire. Tu préfères une extension Nostr ou une application de signature ? Choisis « Se connecter avec Nostr » ci-dessus.",
    "Sign up": "M’inscrire",
    "You are signed in, but the moderators have not received your request. Try again, or close this and ask later on the community page.": "Tu es connecté·e, mais ta demande n’est pas parvenue à la modération. Réessaie, ou ferme cette fenêtre et fais ta demande plus tard sous « S’échanger ».",
    "The site did not answer.": "Le site n’a pas répondu.",
    "Continue as ": "Continuer en tant que ",
    "?": " ?",
    "Your key is kept in this browser.": "Ta clé est enregistrée dans ce navigateur.",
    "Continue": "Continuer",
    "Other ways to sign in": "Autres façons de te connecter",
    "Forget this key": "Oublier cette clé",
    "The key will be deleted from this browser. Unless you saved it elsewhere, this identity is lost: nobody can sign in with it again, not even the site's moderators.": "La clé sera effacée de ce navigateur. Si tu ne l’as pas enregistrée ailleurs, cette identité est perdue : personne ne pourra plus se connecter avec elle, pas même la modération.",
    "Delete the key": "Effacer la clé",
    "Keep it": "La garder",
    "A new key replaces the one kept in this browser.": "Une nouvelle clé remplace celle enregistrée dans ce navigateur.",
    "No key is kept in this browser": "Aucune clé n’est enregistrée dans ce navigateur",
    "Your name (optional)": "Ton nom (facultatif)",
    "A key is created for you and kept in this browser: you stay signed in on this device until you sign out.": "Ton navigateur reçoit une clé et l’enregistre : ta connexion reste active sur cet appareil jusqu’à ce que tu te déconnectes.",
    "The message is longer than 500 characters.": "Le message dépasse 500 caractères.",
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
  const scoped = root.closest?.("[data-ss-state], .ss-dialog, ss-login, ss-compose, ss-comments, ss-join, ss-message, ss-relays, ss-moderation, ss-members, ss-feed");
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
