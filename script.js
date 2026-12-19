/* ====== MODIFICA QUI I TUOI DATI ====== */
const IP = "play.starlymc.it";
const VERSION = "1.21.11 – 26.3";
const OPENING = new Date("2026-11-28T00:00:00+01:00");
const DISCORD = "https://discord.gg/PVDfrhpdsn";
const TICKET_URL = "https://discord.gg/x9NjqRfFSt";   // ticket per le candidature
const APPLY_URL = TICKET_URL;
const STORE_URL = "https://starlymc-store.tebex.store/";   // il pulsante Store porta qui

const MODES = [              // [nome, frase, [punti], colore, emoji, prossimamente?, link, sfondo, etichetta]
  ["Survival", "La Survival di StarlyMC", ["Poteri", "Costellazioni", "Economia", "Pets e Cosmetici", "Ranks", "Eventi"], "#5b2fc0", "🌌", false, "survival.html", "img/bg-survival.jpg", "Season I"],
  ["Eventi", "Sfide e tornei per tutta la community.", ["Tornei e competizioni", "Premi per chi partecipa", "Annunci su Discord"], "#a77c05", "🎉", false, "eventi.html", "img/bg-eventi.jpg", ""],
  ["In arrivo…", "Un nuovo campo di battaglia sta per arrivare. Tieni d'occhio il Discord.", [], "#6b2a8a", "🛏️", true, ""],
  ["In arrivo…", "Allena la tua lama: qualcosa di grosso si avvicina.", [], "#3a3a8a", "🗡️", true, ""],
  ["In arrivo…", "Un mistero si sta svegliando tra le stelle.", [], "#2d2250", "❓", true, ""]   // cambia l'emoji col mob giusto
];
const STORE_SECTIONS = [     // vetrina stile Fortnite. [nome, sottotitolo, prezzo in Starcoins o null, etichetta, vecchio prezzo]
  {id: "evidenza", title: "In evidenza", wide: true, items: [["Bundle di lancio", "Il pacchetto più completo (segnaposto)", null, "In evidenza"]]},
  {id: "bundle", title: "Bundle", items: [["Bundle Stellare", "Contenuti in arrivo", null, "Bundle"], ["Bundle Aurora", "Contenuti in arrivo", null, "Bundle"], ["Bundle Cometa", "Contenuti in arrivo", null, "Bundle"]]},
  {id: "offerte", title: "Offerte", items: [["Offerta 1", "Prossimamente", null, "Offerta"], ["Offerta 2", "Prossimamente", null, "Offerta"], ["Offerta 3", "Prossimamente", null, "Offerta"], ["Offerta 4", "Prossimamente", null, "Offerta"]]}
];
const SLUG = {Discord: "discord", TikTok: "tiktok", YouTube: "youtube", Instagram: "instagram", Facebook: "facebook"};

const RULES_DOC = [          // [categoria, avviso, [[sezione, [[regola, testo]]]]]. Sezioni vuote = "In sviluppo".
  ["Regolamento Generale", "Questo regolamento vale per il server Minecraft di StarlyMC: hub, Survival e tutte le modalità. Entrando accetti queste regole: non conoscerle non è una giustificazione. Lo staff può intervenire anche in casi non scritti qui, se un comportamento danneggia il server o la community.", [["Rispetto e comportamento", [["Rispetto", "Tratta tutti con rispetto: giocatori, staff e creator."], ["Insulti e discriminazioni", "Vietati insulti pesanti, minacce, molestie, discriminazioni (razza, religione, orientamento, genere, disabilità, provenienza) e bestemmie."], ["Provocazioni", "Vietato provocare di proposito litigi o “flammare” in chat."], ["Impersonare", "Vietato fingersi membri dello staff, creator o altri giocatori."], ["Dati personali", "Vietato condividere dati personali altrui (nome reale, foto, indirizzo, numero, ecc.) e minacciare di farlo (doxxing)."], ["Contenuti inappropriati", "Vietati contenuti sessuali, violenti o scioccanti in chat, nei nomi, nelle skin, nei cartelli, nei libri e nelle costruzioni."]]], ["Chat", [["Spam", "Niente spam, flood, messaggi ripetuti o tutto in MAIUSCOLO."], ["Pubblicità", "Vietata la pubblicità di altri server, Discord, siti o social, anche in privato."], ["Begging", "Vietato chiedere ripetutamente oggetti, soldi, rank o ruoli allo staff."], ["Filtro chat", "Vietato aggirare il filtro della chat scrivendo parole vietate in modo diverso."], ["Lingua", "Lingua principale: italiano, ma puoi scrivere anche in altre lingue."], ["Sanzioni in chat", "Le discussioni con lo staff su una sanzione non si fanno in chat pubblica: apri un ticket su Discord."]]], ["Gioco leale", [["Hack e mod", "Vietati hack client e mod che danno vantaggi: killaura, fly, speed, reach, X-ray (anche resource pack X-ray), autoclicker, macro, freecam, baritone e simili."], ["Mod consentite", "Quelle solo grafiche o di prestazioni (es. OptiFine, Sodium, Iris, minimappe senza radar di giocatori o mob). Nel dubbio, chiedi allo staff prima di usarle."], ["Bug e dupe", "Vietato sfruttare bug, glitch o duplicazioni (dupe). Se ne trovi uno, segnalalo in ticket: le segnalazioni utili possono essere premiate."], ["Multiaccount", "Vietato usare più account (alt) per ottenere vantaggi: voti, ricompense giornaliere, eventi, tornei, economia."], ["Lag machine", "Vietate le lag machine e qualsiasi costruzione fatta per rallentare il server."], ["Ban evasion", "Vietato evitare una sanzione rientrando con un altro account: porta al ban di tutti gli account."]]], ["Controlli (SS)", [["Controllo schermo", "Lo staff può chiamarti per un controllo schermo (SS) se sospetta l'uso di hack."], ["Durante il controllo", "Non puoi uscire dal server, ignorare lo staff o rifiutarti: equivale ad ammettere l'uso di hack e porta allo stesso ban."], ["Ammissione", "Ammettere da solo, prima del controllo, porta a una pena ridotta."]]], ["Starcoins, acquisti e account", [["Starcoins", "Si comprano solo dallo store ufficiale e sono legati al tuo account."], ["Soldi reali", "Vietato vendere, comprare o scambiare account, oggetti, soldi del gioco o starcoins in cambio di soldi reali o di cose fuori da StarlyMC."], ["Chargeback", "Uno storno del pagamento senza aver prima contattato lo staff porta al ban permanente."], ["Account", "Il tuo account è tua responsabilità: se qualcuno lo usa per infrangere le regole, la sanzione resta sull'account."]]], ["Staff e segnalazioni", [["Staff", "Lo staff ha l'ultima parola: segui le sue indicazioni. Se pensi che abbia sbagliato, apri un ticket con calma invece di discutere in chat."], ["Segnalazioni", "Per segnalare un giocatore apri un ticket con nome, data, ora, cosa è successo e prove (screenshot o video)."], ["Segnalazioni false", "Le segnalazioni false fatte apposta per far punire qualcuno sono sanzionate."], ["Password", "Lo staff non chiederà mai la tua password."]]], ["Sanzioni", [["Sanzioni", "Le sanzioni crescono se l'infrazione si ripete. Lo staff valuta la gravità caso per caso."]]], ["Ricorsi", [["Come fare ricorso", "Se pensi di aver ricevuto una sanzione ingiusta, apri un ticket di ricorso su Discord indicando nome, sanzione ricevuta e perché pensi sia sbagliata."], ["Regole del ricorso", "Un ricorso alla volta, scritto con rispetto. I ricorsi offensivi o ripetuti vengono chiusi."], ["Ban permanenti", "Possono essere rivalutati dopo almeno 30 giorni, tranne quelli per doxxing, chargeback e vendita a soldi reali."]]], ["Modifiche", [["Aggiornamenti", "Il regolamento può essere aggiornato in qualsiasi momento. Le modifiche vengono annunciate su Discord e valgono da quando sono pubblicate."]]]]],
  ["Regolamento Discord", "Benvenuto/a su StarlyMC! Entrare nel server comprende l’accettazione totale delle regole riportate qua sotto.", [["Regole del server Discord", [["Rispetto", "Rispetta lo staff e la community, è vietata ogni forma di insulto, bullismo, minaccia, molestia o discriminazione basata su etnia, religione, orientamento sessuale, genere o opinione politica."], ["Contenuti inappropriati", "È vietata la pubblicazione di materiale inappropriato, violento, esplicito, NSFW e la provocazione all’odio, alla discriminazione, all'autolesionismo e al suicidio."], ["Spoiler", "È vietato divulgare spoiler e novità non annunciate ufficialmente da Starly."], ["Spam e pubblicità", "Vietato lo spam, messaggi ripetitivi, flood e qualsiasi forma di pubblicità o promozione di altri server, prodotti, servizi, aziende o associazioni senza l’autorizzazione dello staff, in qualsiasi canale o messaggio diretto ai membri del server."], ["Dati personali", "Non condividere dati personali altrui senza consenso esplicito della persona coinvolta."], ["Canali", "Ciascun canale ha una funzione precisa, rispettare questo principio è dovere di ogni utente. È vietato inoltre disturbare, spammare soundboard o utilizzare modificatori vocali nei canali vocali."], ["Decisioni dello staff", "È vietato raggirare una decisione dello staff, l’uso di altri account per oltrepassare una sanzione comporta l’allontanamento dalla community. Tentare di corrompere lo staff aggraverà la situazione e può portare al ban."], ["Segnalazioni", "Se qualcuno si comporta in modo scorretto, irrispettoso o crea disagio, segnala la situazione allo staff."], ["Molestie", "Molestie, avances esplicite, provocazioni o insistenza dopo un “no” verranno punite con richiamo; se il comportamento continua, si procede direttamente al ban."]]]]],
  ["Regolamento Survival", "", [["Poteri e Costellazioni", [["Zone protette", "Vietato il grief, il furto e uccidere senza consenso nelle zone protette (territori delle Costellazioni e plot personali), anche aggirando le protezioni con bug o permessi dati per errore."], ["Punti", "Vietato sfruttare bug per ottenere punti potere, punti Ricerca o punti guerra (es. farm con mob da spawner, uova o allevamento fatte passare per mob normali)."], ["Kill farming", "Vietato farsi uccidere apposta da amici o alt per far guadagnare punti potere o punti Ricerca."], ["Guerre", "Vietato truccare le guerre tra Costellazioni, accordarsi per perdere, usare alt o Costellazioni “di comodo” per farmare punti guerra."], ["Item dei poteri e dimensioni", "Vietato provare a vendere o scambiare gli item dei poteri con bug, o a entrare nel Nether o nell'End finché sono chiusi."], ["Nomi", "Nomi di Costellazioni, plot, shop e cartelli devono rispettare il Regolamento Generale."], ["Commerci", "Truffe nei commerci (/ah, /trade, /pay) vietate se fatte con bug o mentendo sugli oggetti. Gli scambi diretti sono a tuo rischio: per oggetti di valore usa la Casa delle Aste."], ["Plot", "Chi lascia o viene espulso da una Costellazione ha 24 ore per ritirare le sue cose dai plot: dopo tornano comuni e lo staff non le restituisce."], ["Farm", "Le farm sono ammesse se non creano lag: lo staff può limitarle o rimuoverle se pesano sul server."], ["Oggetti persi", "Lo staff non restituisce oggetti persi per morte, lag o disconnessioni, salvo bug verificati del server."]]]]],
  ["Regolamento Eventi", "", [["Tornei ed eventi", [["Regole dell'evento", "Rispetta gli orari e le regole dello specifico torneo o evento, pubblicate su Discord."], ["Partite truccate", "Vietato truccare le partite, accordarsi con l'avversario o giocare con l'account di un altro."], ["Decisioni", "Le decisioni degli organizzatori durante un evento sono definitive."]]]]]
];
const PAST = [["Torneo BuildBattle 1v1", "Concluso", "La sfida 1v1 a tema costruzioni prima dell'apertura."]];
const VOTE_STEPS = [["Clicca sul sito", "Premi il pulsante qui sotto per aprire la pagina di voto."], ["Inserisci il nick", "Scrivi il tuo nome Minecraft e conferma il voto."], ["Vota ogni giorno", "Più voti ci aiutano a farci conoscere."], ["Ricevi la ricompensa", "Votando ottieni una chiave voto."]];
const VOTE = [               // [sito, descrizione, link]  (se ce n'è uno solo viene mostrato grande al centro)
  ["Minecraft Italia", "La nostra lista principale per il voto.", "https://minecraft-italia.net/lista/"]
];


const STARCOINS = [          // [starcoins, prezzo €, sconto %]
  [500, "2,49", ""],
  [1200, "4,99", "16,5"],
  [2600, "9,99", "22,8"],
  [5600, "19,99", "28,3"],
  [12400, "39,99", "35,2"],
  [22000, "69,99", "36,1"],
  [34000, "99,99", "40,9"]
];

const EVENTS = [];           // Formato: ["Titolo", "Data", "Descrizione"]. Vuoto = "nessun evento".


const LINKS = [
  ["Discord", DISCORD],
  ["Vota il server", "https://minecraft-italia.net/lista/"],
  ["TikTok", "https://www.tiktok.com/@starly.italia"],
  ["YouTube", "https://www.youtube.com/@Starly.Italia"],
  ["Instagram", "https://www.instagram.com/starly.italia/"],
  ["Facebook", "https://www.facebook.com/profile.php?id=61593056062979"]
];
const WIKI = [
  ["Come si gioca", "Guide e tutorial ufficiali per iniziare.", "guida.html"],
  ["I Poteri", "Come si Risvegliano e crescono.", "guida-survival.html"],
  ["Le Costellazioni", "Claim, membri e ruoli.", "guida-survival.html"]
];
const TOOLS = [["Spada", 1], ["Ascia", 1], ["Piccone", 0], ["Lancia", 1], ["Arco", 0], ["Pala", 1], ["Zappa", 1]];
const POWERS = [             // [emoji, nome, colore, [suffisso femm., maschile], altri cosmetici]
  ["🔥", "Potere del Fuoco", "#ff7a1a", ["infuocata", "infuocato"], ["Fuoco Grigio", "Fuoco Nero/fumetto"]],
  ["🌱", "Potere della Natura", "#4ee06a", ["vegetata", "vegetato"], ["Natura Rossa con crepe nere"]],
  ["🌪️", "Potere del Vento", "#7cc7ff", ["ventosa/nuvolosa", "ventoso/nuvoloso"], ["Vento verde"]]
];
const CATALOG = [            // [id, titolo, descrizione, [[nome, sottotitolo]]]
  ["gamepass", "Game Pass", "Il pass con ricompense che crescono giocando.", []],
  ["tags", "Tag sopra la testa", "Un titolo speciale sopra il tuo nome.", []],
  ["nomi", "Nomi colorati in chat", "Fai risaltare il tuo nome nella chat.", []],
  ["zaini", "Zaini", "Backpack per portare con stile i tuoi oggetti.", []],
  ["pet", "Pet", "Compagni che ti seguono ovunque.", []],
  ["cappelli", "Cappelli", "Hat cosmetici per la tua testa.", []],
  ["mantelli", "Mantelli", "Capes per distinguerti dalla folla.", []],
  ["scie", "Scie ai piedi", "Lascia una scia di particelle dietro di te.", []],
  ["aure", "Particelle aura", "Un'aura di particelle attorno al tuo personaggio.", []],
  ["poteri", "Cosmetici dei Poteri", "Tools custom e altri cosmetici per ogni Potere.", []],
  ["vip", "Rank VIP", "I rank VIP di StarlyMC.", []]
];
const EVENTS_DONE = [        // [data, nome, formato, vincitori, iscritti, premio]  ("—" = non noto)
  ["24 ottobre 2026", "Torneo BuildBattle 1v1", "BuildBattle · 1v1", "Beanos_Itaa", "16", "—"]
];
const NO_SKIN = [];   // nomi senza nick Minecraft: niente testa skin
const ROLES = [              // [ruolo, colore, ha la descrizione personale?]
  ["Owner", "#f5b800", 1], ["Developer", "#5b7cff", 1], ["Admin", "#ff4d4d", 1], ["Manager", "#b57be0", 1],
  ["Admin SS", "#e0457b", 0], ["Staffer", "#ff8a4c", 0], ["Head Builder", "#a066ff", 0], ["Builder", "#b8e82a", 0],
  ["Event Manager", "#3ee6d6", 0], ["Social Manager", "#ff6ec7", 1], ["Helper", "#5df07a", 0]
];
const PEOPLE = [             // [nick in gioco, [ruoli]]  (compare sotto tutti i ruoli che ha)
  ["Ryz3Xs", ["Owner", "Developer"]],
  ["Pinklessss", ["Owner", "Developer", "Head Builder"]],
  ["wolf_cata", ["Admin", "Builder"]],
  ["Qkrx", ["Social Manager", "Developer"]],
  ["Aledj1736", ["Social Manager", "Builder", "Helper"]],
  ["buffololo", ["Developer"]],
  ["Mark_oxo", ["Admin SS"]],
  ["Elciac", ["Staffer", "Builder"]],
  ["Slay_7274", ["Staffer"]],
  ["Spectre_francy", ["Builder"]],
  ["Beanos_itaa", ["Builder"]],
  ["labromary", ["Helper"]],
  ["NoHaxJustMammt", ["Helper"]],
  ["Piersi", ["Developer"]]
];
const BIO = {};              // descrizione personale (solo ruoli alti), es. {"Ryz3Xs": "Chi sono, cosa faccio…"}
const CANDIDATURE = [        // [ruolo, descrizione, "cerco" | "aperta" | "chiusa"]
  ["Developer", "Sviluppa funzionalità, plugin e sistemi del server.", "cerco"],
  ["Admin SS", "Si occupa dei controlli screenshare e dei casi di cheating.", "cerco"],
  ["Event Manager", "Organizza e gestisce gli eventi e i tornei.", "cerco"],
  ["Social Manager", "Cura i social e i contenuti del server.", "cerco"],
  ["Admin", "Gestisce il server e coordina lo staff.", "aperta"],
  ["Manager", "Coordina team e attività della community.", "cerco"],
  ["Staffer", "Fa rispettare le regole e supporta i giocatori in gioco.", "aperta"],
  ["Builder", "Crea mappe e ambientazioni per le modalità di StarlyMC.", "aperta"],
  ["Helper", "Aiuta i giocatori e mantiene l'ordine in gioco.", "aperta"],
  ["Head Builder", "Guida il Building Team e supervisiona le costruzioni.", "chiusa"]
];
/* ====== FINE DATI ====== */

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const on = (id, fn) => { const e = $(id); if (e) fn(e); };

/* Guide: lette da guide-testo.js */
const slug = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
function guideHTML(body) {
  const out = []; let list = null;
  const close = () => { if (list) { out.push(`</${list}>`); list = null; } };
  const inline = s => { const m = s.match(/^(.{2,70}?):\s(.+)$/);
    return m ? (m[1].startsWith("/") ? `<code>${esc(m[1])}</code> ${esc(m[2])}` : `<b>${esc(m[1])}:</b> ${esc(m[2])}`) : esc(s); };
  body.split(/\r?\n/).forEach(raw => { const l = raw.trim();
    if (!l) close();
    else if (l.startsWith("## ")) { close(); out.push(`<h3>${esc(l.slice(3))}</h3>`); }
    else if (l.startsWith("- ")) { if (list !== "ul") { close(); out.push("<ul>"); list = "ul"; } out.push(`<li>${inline(l.slice(2))}</li>`); }
    else if (/^\d+\.\s/.test(l)) { if (list !== "ol") { close(); out.push("<ol>"); list = "ol"; } out.push(`<li>${esc(l.replace(/^\d+\.\s/, ""))}</li>`); }
    else { close(); out.push(`<p>${esc(l)}</p>`); } });
  close(); return out.join("");
}
function parseGuide(raw) {
  const parts = String(raw).split(/^={10,}[ \t]*\r?$/m).map(x => x.trim());
  const guides = [], commands = [];
  for (let i = 1; i < parts.length - 1; i += 2) {
    const head = parts[i], body = parts[i + 1];
    if (/^COMANDI RAPIDI/i.test(head)) {
      let grp = null;
      body.split(/\r?\n/).forEach(l => { l = l.trim(); if (!l) return;
        if (l.startsWith("- ")) { if (grp) grp.items.push(l.slice(2)); } else { grp = {name: l, items: []}; commands.push(grp); } });
    } else {
      const t = (head.match(/^TITOLO:\s*(.+)$/m) || [])[1], d = (head.match(/^DESCRIZIONE BREVE:\s*(.+)$/m) || [])[1] || "";
      if (t) guides.push({title: t.trim(), desc: d.trim(), slug: slug(t), html: guideHTML(body), text: (t + " " + d + " " + body).toLowerCase()});
    }
  }
  return {guides, commands};
}

/* Menu e piè di pagina */
const NAV = [["Home","index.html"],["Regolamento","regolamento.html"],["Modalità","modalita.html"],["Guida","guida.html"],["Staff","staff.html"],["Vota","vota.html"]];
const here = location.pathname.split("/").pop() || "index.html";
on("site-header", h => {
  h.innerHTML = `<a class="brand" href="index.html"><img src="img/logo.png" alt="StarlyMC"></a>
    <button class="burger" id="burger" aria-label="Apri menu" aria-expanded="false">☰</button>
    <nav id="menu">${NAV.map(([t,u]) => `<a href="${u}"${u === here ? ' class="on"' : ""}>${t}</a>`).join("")}<a href="${STORE_URL}" target="_blank" rel="noopener" class="only-m">Store</a></nav>
    <a class="btn btn-gold" href="${STORE_URL}" target="_blank" rel="noopener">Store</a>`;
  const b = $("burger"), m = $("menu");
  b.addEventListener("click", () => b.setAttribute("aria-expanded", m.classList.toggle("open")));
  m.addEventListener("click", () => { m.classList.remove("open"); b.setAttribute("aria-expanded", false); });
});
const FOOT = [...NAV, ["Eventi","eventi.html"], ["Candidature","candidature.html"], ["Store", STORE_URL, 1]];
on("site-footer", f => f.innerHTML = `<div class="foot"><div class="foot-cols">
  <div><h3>Esplora</h3>${FOOT.map(([t,u,x]) => `<a href="${u}"${x ? ' target="_blank" rel="noopener"' : ""}>${t}</a>`).join("")}</div>
  <div><h3>Community</h3>${LINKS.map(([t,u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${SLUG[t] ? `<img src="https://cdn.simpleicons.org/${SLUG[t]}/ffffff" alt="" onerror="this.remove()">` : '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/></svg>'}${esc(t)}</a>`).join("")}</div></div>
  <p class="legal">StarlyMC © 2026. Non affiliato a Mojang o Microsoft. Minecraft è un marchio di Mojang Synergies AB.</p></div>`);

document.querySelectorAll("#ip,.ipcopy").forEach(e => e.textContent = IP);
on("ver", e => e.textContent = VERSION);
on("apply", e => e.href = APPLY_URL);
on("discord-hero", e => e.href = DISCORD);
on("ticket-btn", e => e.href = TICKET_URL);

on("pillars", e => e.innerHTML = [["Community italiana","Un posto accogliente dove trovare amici e compagni di avventura."],["Survival con i Poteri","Ogni giocatore Risveglia un Potere che cresce giocando."],["Eventi","Sfide e tornei con premi, annunciati su Discord."]]
  .map(([t,d]) => `<div class="card pillar"><h3>${t}</h3><p>${d}</p></div>`).join(""));

/* Modalità: slider */
document.querySelectorAll(".modes").forEach(m => {
  m.innerHTML = `<div class="slider"><div class="track">${MODES.map(([n,t,b,c,em,soon,link,bg,lab]) => bg
    ? `<article class="slide img" style="--c:${esc(c)};--bg:url('${esc(bg)}')"><div class="sl-in"><span class="sl-ver">${VERSION}</span>${lab ? `<span class="tag">${esc(lab)}</span>` : ""}<h3>${esc(n)}</h3><p>${esc(t)}</p><ul class="bars">${b.map(x => `<li>${esc(x)}</li>`).join("")}</ul>${link ? `<a class="btn btn-gold" href="${esc(link)}">Scopri di più</a>` : ""}</div></article>`
    : `<article class="slide" style="--c:${esc(c)}"><div class="em" aria-hidden="true">${em}</div><div>${soon ? '<span class="tag">Prossimamente</span>' : ""}<h3>${esc(n)}</h3><p>${esc(t)}</p>${b.length ? `<ul>${b.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}${link ? `<a class="btn btn-gold" href="${esc(link)}">Scopri di più</a>` : ""}</div></article>`).join("")}</div>
    <button class="arr prev" aria-label="Precedente">‹</button><button class="arr next" aria-label="Successivo">›</button></div>
    <div class="dots">${MODES.map(() => "<i></i>").join("")}</div>`;
  const tr = m.querySelector(".track"), ds = [...m.querySelectorAll(".dots i")];
  const step = () => tr.firstElementChild.offsetWidth + 19;
  const upd = () => ds.forEach((d, j) => d.classList.toggle("on", j === Math.round(tr.scrollLeft / step())));
  m.querySelector(".prev").onclick = () => tr.scrollBy({left: -step(), behavior: "smooth"});
  m.querySelector(".next").onclick = () => tr.scrollBy({left: step(), behavior: "smooth"});
  ds.forEach((d, j) => d.onclick = () => tr.scrollTo({left: j * step(), behavior: "smooth"}));
  tr.addEventListener("scroll", upd); upd();
});

/* Eventi, guida, vota, regolamento */
on("events", e => e.innerHTML = EVENTS.length
  ? EVENTS.map(([t, d, x]) => `<div class="card"><span class="tag">${esc(d)}</span><h3>${esc(t)}</h3><p>${esc(x)}</p></div>`).join("")
  : `<div class="card"><h3>Nessun evento in programma</h3><p>I prossimi eventi saranno annunciati su Discord.</p><a class="btn btn-violet" href="${esc(DISCORD)}" target="_blank" rel="noopener">Vai al Discord</a></div>`);
on("past", e => e.innerHTML = PAST.map(([t, d, x]) => `<div class="card past"><span class="tag">${esc(d)}</span><h3>${esc(t)}</h3><p>${esc(x)}</p></div>`).join(""));
on("wiki-list", e => e.innerHTML = WIKI.map(([t, d, u]) => { const k = u === "#" ? "div" : "a";
  return `<${k} class="card" href="${esc(u)}" style="text-decoration:none"><h3>${esc(t)}</h3><p>${esc(d)}</p></${k}>`; }).join(""));
on("vote-steps", e => e.innerHTML = VOTE_STEPS.map(([t, d], i) => `<div class="card vstep"><span class="n">${i + 1}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join(""));
on("vote-sites", e => { if (VOTE.length === 1) e.className = "grid vote-one"; });
on("vote-sites", e => e.innerHTML = VOTE.map(([t, d, u], i) => `<div class="card site">${i === 0 && VOTE.length > 1 ? '<span class="tag">Principale</span>' : ""}<h3>${esc(t)}</h3><p>${esc(d)}</p><a class="btn btn-gold" href="${esc(u)}" target="_blank" rel="noopener">Vota su ${esc(t)}</a></div>`).join(""));
on("rules-doc", e => {
  e.innerHTML = `<aside class="card cats"><h3>Categorie</h3>${RULES_DOC.map(([t], i) => `<button data-i="${i}"><b>${i + 1}</b>${esc(t)}</button>`).join("")}</aside><div class="card doc" id="doc"></div>`;
  const show = i => { const [t, note, secs] = RULES_DOC[i];
    $("doc").innerHTML = `<h2>${esc(t)}</h2>${note ? `<div class="alert">${esc(note)}</div>` : ""}` + (secs.length
      ? secs.map(([st, rs], si) => `<h3>${si + 1}. ${esc(st)}</h3>${rs.map(([rt, rd], ri) => `<p><span class="n">${ri + 1}</span><b>${esc(rt)}:</b> ${esc(rd)}</p>`).join("")}`).join("")
      : `<p>In sviluppo: questa sezione sarà pubblicata prima dell'apertura.</p>`);
    e.querySelectorAll("button").forEach((b, j) => b.classList.toggle("on", j === i)); };
  e.querySelectorAll("button").forEach(b => b.onclick = () => show(+b.dataset.i)); show(0);
});

/* Store */
const PAL = [["#7c4dff","#1a0b4a"],["#ffb703","#4a2b00"],["#9b5de5","#2a0b3f"],["#5b2fc0","#0a0612"]];
on("store-sections", e => {
  e.innerHTML = STORE_SECTIONS.map(s => `<section id="${s.id}"><div class="sec-h"><h2>${esc(s.title)}</h2></div><div class="shop-grid">${s.items.map(([n, sub, p, tag, old], i) => {
    const [a, b] = PAL[(i + (s.wide ? 1 : 0)) % PAL.length];
    return `<div class="sc${s.wide ? " wide" : ""}" style="--a:${a};--b:${b}"><span class="rib">${esc(tag)}</span><h3>${esc(n)}</h3><p>${esc(sub)}</p>
      <div class="pr">${p ? `<i class="coin"></i>${p.toLocaleString("it-IT")}${old ? ` <s>${old.toLocaleString("it-IT")}</s>` : ""}` : `<span class="soon-t">Presto disponibile</span>`}</div></div>`; }).join("")}</div></section>`).join("");
});
on("store-list", e => e.innerHTML = STARCOINS.map(([c, p, off], i) => `
  <div class="card pack${i === STARCOINS.length - 1 ? " best" : ""}">
    ${off ? `<span class="off">-${esc(off)}%</span>` : ""}
    <div class="coins">${c.toLocaleString("it-IT")}</div><div>Starcoins</div>
    <div class="price">${esc(p)} €</div>
    ${STORE_URL ? `<a class="btn btn-gold" href="${esc(STORE_URL)}">Acquista</a>` : `<span class="btn btn-gold dis" aria-disabled="true">Presto disponibile</span>`}
  </div>`).join(""));

/* Staff */
const av = (n, z) => NO_SKIN.includes(n) ? "" : `<img src="https://mc-heads.net/avatar/${encodeURIComponent(n)}/${z}" alt="" loading="lazy">`;
on("staff-list", e => e.innerHTML = ROLES.map(([r, c, hi]) => {
  const m = PEOPLE.filter(([, rs]) => rs.includes(r)).map(([n]) => n);
  const open = CANDIDATURE.some(([cr, , st]) => cr === r && st !== "chiusa");
  if (!m.length && !open) return "";
  const body = !m.length ? `<span class="vac">Posizione libera${open ? ` · <a href="candidature.html">Candidati</a>` : ""}</span>`
    : hi ? `<div class="members">${m.map(n => `<div class="mem">${av(n, 44)}<div><b>${esc(n)}</b><p>${esc(BIO[n] || "Presentazione in arrivo.")}</p></div></div>`).join("")}</div>`
    : `<div class="chips">${m.map(n => `<span>${av(n, 24)}${esc(n)}</span>`).join("")}</div>`;
  return `<div class="card role" style="--c:${esc(c)}"><h3>${esc(r)}</h3>${body}</div>`; }).join(""));
const GR = [["cerco", "Cerchiamo attivamente"], ["aperta", "Candidature aperte"], ["chiusa", "Posizioni chiuse"]];
on("cand-list", e => e.innerHTML = GR.map(([k, h]) => { const L = CANDIDATURE.filter(c => c[2] === k);
  return L.length ? `<h2 class="sub-h">${h}</h2><div class="grid three">${L.map(([t, d]) => `<div class="card orole${k === "chiusa" ? " full" : ""}"><span class="st${k === "chiusa" ? "" : " ok"}">${k === "chiusa" ? "CHIUSA" : "APERTA"}</span>${k === "cerco" ? '<span class="tag">Cerchiamo</span>' : ""}<h3>${esc(t)}</h3><p>${esc(d)}</p>${k === "chiusa" ? '<span class="more dim">Al momento chiusa</span>' : `<a class="more" href="${esc(APPLY_URL)}" target="_blank" rel="noopener">Apri un ticket →</a>`}</div>`).join("")}</div>` : ""; }).join(""));

/* Eventi */
on("ev-feature", e => { const d = EVENTS_DONE[0]; if (!d) return;
  const [date, n, meta, win, iscr, prize] = d;
  const bits = [date, meta, win !== "—" && "Vincitore: " + win, prize !== "—" && prize + " in palio", iscr !== "—" && iscr + " iscritti"].filter(x => x && x !== "—");
  e.innerHTML = `<div class="feature"><div><span class="badge">CONCLUSO</span><span class="kick">ULTIMO EVENTO</span><h2>${esc(n)}</h2><p>${bits.map(esc).join(" · ") || "Maggiori dettagli su Discord"}</p></div><a class="btn btn-ghost" href="${esc(DISCORD)}" target="_blank" rel="noopener">Apri su Discord ↗</a></div>`; });
on("done-n", e => e.textContent = EVENTS_DONE.length);
on("ev-table", e => e.innerHTML = `<div class="trow thead"><span>Data</span><span>Evento</span><span>Vincitori</span><span>Iscritti</span><span>Premio</span></div>` +
  EVENTS_DONE.map(([d, n, m, w, i, p]) => `<div class="trow"><span>${esc(d)}</span><span><b>${esc(n)}</b><small>${esc(m)}</small></span><span>${w !== "—" ? `<img class="wav" src="https://mc-heads.net/avatar/${encodeURIComponent(w)}/24" alt="">` : ""}${esc(w)}</span><span>${esc(i)}</span><span class="gold">${esc(p)}</span></div>`).join(""));

/* Guida */
const GUIDE_DB = typeof GUIDE_TESTO === "string" ? parseGuide(GUIDE_TESTO) : {guides: [], commands: []};
const GUIDES = GUIDE_DB.guides;
const gLink = g => `guida-leggi.html?g=${g.slug}`;
const cmdRows = items => items.map(it => { const m = it.match(/^(\/[^:]+?):\s(.+)$/);
  return m ? `<div class="cmd"><code>${esc(m[1])}</code><button data-c="${esc(m[1])}" aria-label="Copia ${esc(m[1])}">⧉</button><span>${esc(m[2])}</span></div>`
    : `<div class="cmd">${it.split(/,\s*/).map(c => `<code>${esc(c)}</code>`).join("")}</div>`; }).join("");
const cmdsGroups = () => GUIDE_DB.commands.length ? GUIDE_DB.commands.map(g => `<div class="cgrp"><h4>${esc(g.name)}</h4>${cmdRows(g.items)}</div>`).join("") : `<p class="empty">I comandi saranno pubblicati a breve.</p>`;
const cmdsTop = () => { const r = GUIDE_DB.commands.flatMap(g => g.items).filter(i => /^\/[^:]+:\s/.test(i)).slice(0, 8); return r.length ? cmdRows(r) : `<p class="empty">I comandi saranno pubblicati a breve.</p>`; };
on("gcount", e => e.textContent = GUIDES.length);
on("g-count", e => e.textContent = GUIDES.length);
on("g-modes", e => e.innerHTML = `<a class="mcard searchable" href="guida-survival.html" style="--c:#5b2fc0"><span class="em">🌌</span><h3>Survival</h3><p>${GUIDES.length} guide</p></a>`);
on("g-start", e => e.innerHTML = GUIDES.slice(0, 4).map((g, i) => `<a class="card lift searchable" href="${gLink(g)}"><span class="num">0${i + 1}</span><h3>${esc(g.title)}</h3></a>`).join(""));
on("g-list", e => e.innerHTML = GUIDES.map((g, i) => `<a class="card gcard lift" href="${gLink(g)}"><span class="gn">${i + 1}</span><span class="st ok">LEGGI</span><h3>${esc(g.title)}</h3><p>${esc(g.desc)}</p></a>`).join(""));
on("g-cmds", e => e.innerHTML = cmdsTop());
on("g-cmds-side", e => e.innerHTML = cmdsGroups());
on("guide-article", e => {
  const cur = Math.max(0, GUIDES.findIndex(g => g.slug === new URLSearchParams(location.search).get("g")));
  const g = GUIDES[cur]; if (!g) { e.innerHTML = "<p>Guida non trovata.</p>"; return; }
  document.title = `${g.title} | StarlyMC`;
  const nav = (x, lab) => x ? `<a class="btn btn-ghost" href="${gLink(x)}">${lab}</a>` : "<span></span>";
  e.innerHTML = `<p class="kicker">GUIDA ${cur + 1} DI ${GUIDES.length}</p><h1>${esc(g.title)}</h1><p class="lead">${esc(g.desc)}</p><div class="gbody">${g.html}</div><div class="pn">${nav(GUIDES[cur - 1], "← Precedente")}${nav(GUIDES[cur + 1], "Successiva →")}</div>`;
  on("guide-list", l => l.innerHTML = GUIDES.map((x, i) => `<a href="${gLink(x)}"${i === cur ? ' class="on"' : ""}><b>${i + 1}</b>${esc(x.title)}</a>`).join(""));
});
on("q", q => q.addEventListener("input", () => { const v = q.value.trim().toLowerCase();
  document.querySelectorAll(".searchable,.cmd").forEach(x => x.hidden = !!v && !x.textContent.toLowerCase().includes(v));
  on("g-results", r => { const m = v.length > 1 ? GUIDES.filter(g => g.text.includes(v)) : []; r.hidden = !m.length;
    r.innerHTML = m.map(g => `<a class="card lift" href="${gLink(g)}"><h3>${esc(g.title)}</h3><p>${esc(g.desc)}</p></a>`).join(""); }); }));
document.addEventListener("click", async ev => { const b = ev.target.closest("[data-c]"); if (!b) return;
  try { await navigator.clipboard.writeText(b.dataset.c); b.textContent = "✓"; } catch { b.textContent = "!"; }
  setTimeout(() => b.textContent = "⧉", 1500); });

/* Store: barra, catalogo */
on("storebar", e => e.innerHTML = `<div class="tabs">${[["Vetrina","store.html"],["Catalogo","catalogo.html"],["Starcoins","starcoins.html"]].map(([t, u]) => `<a href="${u}"${u === here ? ' class="on"' : ""}>${t}</a>`).join("")}</div><a class="btn btn-gold" href="starcoins.html"><i class="coin"></i>Acquista Starcoins</a>`);
const powersHTML = () => POWERS.map(([em, n, c, sfx, others]) =>
  `<div class="card power" style="--c:${c}"><h3>${em} ${esc(n)}</h3><h4>Tools custom</h4><div class="chips">${TOOLS.map(([t, f]) => `<span>${esc(t)} ${esc(f ? sfx[0] : sfx[1])}</span>`).join("")}</div><h4>Altri cosmetici</h4><div class="chips">${others.map(o => `<span>${esc(o)}</span>`).join("")}</div></div>`).join("");
on("catalog", e => {
  e.innerHTML = `<aside class="cat-nav"><div class="ind"></div>${CATALOG.map(([id, t]) => `<a href="#${id}">${esc(t)}</a>`).join("")}</aside>
    <div class="cat-main">${CATALOG.map(([id, t, d, items], k) => `<section id="${id}"><h2>${esc(t)}</h2><p class="lead">${esc(d)}</p>${id === "poteri" ? powersHTML()
      : `<div class="shop-grid">${(items.length ? items : [[t, "In arrivo"]]).map(([n, s]) => { const [a, b] = PAL[k % PAL.length];
        return `<div class="sc" style="--a:${a};--b:${b}"><span class="rib">Prossimamente</span><h3>${esc(n)}</h3><p>${esc(s)}</p><div class="pr"><span class="soon-t">Presto disponibile</span></div></div>`; }).join("")}</div>`}</section>`).join("")}</div>`;
  const links = [...e.querySelectorAll(".cat-nav a")], ind = e.querySelector(".ind");
  const set = a => { if (!a) return; links.forEach(l => l.classList.toggle("on", l === a)); ind.style.transform = `translateY(${a.offsetTop}px)`; ind.style.height = a.offsetHeight + "px"; };
  const io = new IntersectionObserver(es => es.forEach(x => x.isIntersecting && set(links.find(l => l.hash === "#" + x.target.id))), {rootMargin: "-30% 0px -60% 0px"});
  e.querySelectorAll(".cat-main section").forEach(s => io.observe(s)); set(links[0]);
});

/* Copia IP e stato server */
document.querySelectorAll("[data-copy]").forEach(b => b.addEventListener("click", async () => {
  const old = b.textContent;
  try { await navigator.clipboard.writeText(IP); b.textContent = b.textContent.length > 2 ? "IP copiato!" : "✓"; } catch { b.textContent = "Copia a mano"; }
  setTimeout(() => b.textContent = old, 2000);
}));
on("status", st => {
  const offline = () => st.textContent = new Date() < OPENING ? "🟣 Apertura il 28 novembre 2026" : "🔴 Server offline al momento";
  fetch(`https://api.mcsrvstat.us/3/${IP}`).then(r => r.json())
    .then(d => st.textContent = d.online ? `🟢 ${d.players.online} ${d.players.online === 1 ? "giocatore online" : "giocatori online"} su ${d.players.max}` : offline())
    .catch(offline);
});

/* Stelle animate (solo home) */
on("stars", cv => {
  const ctx = cv.getContext("2d"), still = matchMedia("(prefers-reduced-motion:reduce)").matches;
  let w, h, stars = [];
  const cols = ["#ffffff", "#ffd23f", "#b693ff"];
  function size() {
    w = cv.width = cv.offsetWidth; h = cv.height = cv.offsetHeight;
    stars = Array.from({length: Math.round(w * h / 9000)}, () => ({
      x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.4 + .4,
      s: Math.random() * .25 + .05, p: Math.random() * 6.28, c: cols[Math.floor(Math.random() * 3)]
    }));
  }
  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      if (!still) { s.y += s.s; if (s.y > h) { s.y = 0; s.x = Math.random() * w; } }
      ctx.globalAlpha = .4 + .6 * Math.sin(t / 700 + s.p) ** 2;
      ctx.fillStyle = s.c; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.3); ctx.fill();
    }
    if (!still) requestAnimationFrame(draw);
  }
  size(); addEventListener("resize", size); requestAnimationFrame(draw);
});
