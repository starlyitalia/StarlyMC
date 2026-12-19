/* GUIDE DEL SURVIVAL (testo semplice).
   Per aggiungere una guida: copia un blocco "GUIDA N" (con TITOLO e DESCRIZIONE BREVE) prima di COMANDI RAPIDI.
   Nel testo: "## " = titolo di sezione, "- " = elenco, "1. " = elenco numerato. */
const GUIDE_TESTO = `======================================================================
GUIDA 1
TITOLO: Benvenuto nel Survival di StarlyMC: i primi passi
DESCRIZIONE BREVE: Cos'è il Survival di StarlyMC e cosa fare appena entri.
======================================================================

StarlyMC è un Survival in cui ogni giocatore ha un POTERE che cresce giocando e può unirsi ad altri in una COSTELLAZIONE: un gruppo con un territorio, una cassa comune e bonus condivisi.

## Le due idee del server
- Poteri: scegli uno tra Fuoco, Natura e Vento. Ogni potere ha 3 abilità e 10 livelli: più giochi, più diventa forte.
- Costellazioni: i gruppi di giocatori. Chi è dentro una Costellazione si chiama Astro, chi gioca da solo si chiama Vagabondo.

## Cosa fare appena entri
1. Al tuo primo ingresso arrivi sull'isola del Risveglio: guarda i tre poster e scegli il tuo potere (guida "Il Risveglio").
2. Dopo la scelta vieni portato alla lobby e ricevi l'item del tuo potere nella barra rapida.
3. Gioca normalmente: combatti, esplora, commercia. Ogni cosa che fai con il potere gli fa guadagnare punti e livelli (guida "Come crescono i poteri").
4. Quando ti senti pronto, entra in una Costellazione (fatti invitare) oppure fondane una tua con /cos crea [nome].

## Il Vagabondo
Finché non sei in una Costellazione sei un Vagabondo: il tuo potere funziona e cresce come quello di tutti, ma non hai territorio condiviso, Tesoreria né bonus di gruppo, e non guadagni nuovi punti Ricerca. I punti Ricerca che hai già restano tuoi e potrai donarli alla Costellazione che sceglierai.

## Dove funzionano i poteri
Nel mondo principale, nel Nether e nell'End. Nella lobby e nelle zone di spawn sono spenti.

## I comandi da ricordare
- /potere: apre il menu del tuo potere
- /cos: apre il menu delle Costellazioni
- /cc [messaggio]: scrive solo ai membri della tua Costellazione

======================================================================
GUIDA 2
TITOLO: Il Risveglio: scegli il tuo potere
DESCRIZIONE BREVE: Come funziona la scelta del potere e come cambiarlo.
======================================================================

Il Risveglio è il momento in cui scegli il tuo potere. Succede una volta sola, al tuo primo ingresso.

## Come funziona
1. Entri e vieni portato su un'isola. Lì sei al sicuro: non subisci danni, non hai fame e non puoi rompere né piazzare blocchi.
2. Sull'isola ci sono tre poster, uno per potere: Fuoco, Natura e Vento. Guardandone uno parte un'anteprima con titolo, suoni ed effetti.
3. Fai clic destro sul poster del potere che vuoi: ti viene chiesta una conferma. Se annulli puoi guardare gli altri.
4. Dopo la conferma sei un giocatore a tutti gli effetti: vieni portato alla lobby e trovi l'item del potere nella barra rapida.

Sull'isola puoi usare solo pochi comandi (per esempio /potere, /msg, /r e /help). Se cadi nel vuoto, torni al centro dell'isola.

## Come si usa l'item del potere
L'item parte dal quinto slot della barra rapida. Con l'item in mano:
- clic destro = prima abilità
- Shift + clic destro = seconda abilità (si sblocca al livello 5)
- Shift + F = ultimate (si sblocca al livello 10)
Quando un'abilità è di nuovo pronta, lo vedi nella barra delle azioni.

## Cambiare potere
Puoi cambiare scegliendo "Cambia potere" nel menu di /potere (o con /potere cambia).
- Il primo cambio è GRATIS se lo fai entro 24 ore dalla scelta.
- Dopo, ogni cambio costa 500 Starcoins e tra un cambio a pagamento e il successivo devi aspettare 72 ore.
- I progressi di ogni potere restano salvati: se torni a un potere che avevi già, ritrovi il tuo livello.

## Ho perso l'item
Usa /potere recupera: ti restituisce l'item (puoi riusarlo ogni 30 secondi). L'item del potere è unico e legato a te: non si può copiare.

## Dove NON si usa l'item
L'item del potere non si può usare su scaffali e vasi decorati. Inoltre uno scaffale alimentato da redstone scambia la tua barra rapida con il suo contenuto: se l'item del potere è nella barra, il clic viene bloccato.

======================================================================
GUIDA 3
TITOLO: Come crescono i poteri: livelli e punti
DESCRIZIONE BREVE: Punti, livelli, combattimento e cooldown spiegati bene.
======================================================================

Il tuo potere ha 10 livelli. Ogni livello rende le abilità più forti, più rapide o più utili.

## Le tre abilità
- Abilità 1: clic destro con l'item. È disponibile dal livello 1.
- Abilità 2: Shift + clic destro. Si sblocca al livello 5.
- Ultimate: Shift + F. Si sblocca al livello 10.
Dopo ogni uso l'abilità va in ricarica (cooldown): il tempo diminuisce salendo di livello.

## Quanti punti servono
- Livello 2: 600 punti totali (circa 1 ore di gioco attivo)
- Livello 3: 1.800 punti totali (circa 3 ore di gioco attivo)
- Livello 4: 3.600 punti totali (circa 6 ore di gioco attivo)
- Livello 5: 6.000 punti totali (circa 10 ore di gioco attivo)
- Livello 6: 10.800 punti totali (circa 18 ore di gioco attivo)
- Livello 7: 18.000 punti totali (circa 30 ore di gioco attivo)
- Livello 8: 27.000 punti totali (circa 45 ore di gioco attivo)
- Livello 9: 42.000 punti totali (circa 70 ore di gioco attivo)
- Livello 10: 60.000 punti totali (circa 100 ore di gioco attivo)
Le ore sono solo indicative: contano i punti che fai davvero. Puoi guadagnare al massimo 400 punti potere al minuto, e i mostri nati da spawner non danno punti.

## Come si guadagnano i punti
- Fuoco: infliggendo danno con le abilità e uccidendo.
- Natura: usando le abilità, curando e aiutando gli alleati.
- Vento: usando le abilità e colpendo i bersagli con Scatto e Vortice.
I bonus della Ricerca della tua Costellazione possono aumentare i punti potere che guadagni (guida "La Ricerca").

## Combattimento tra giocatori
- Le abilità fanno il 50% del loro danno contro altri giocatori.
- Respinte e debuff contro i giocatori valgono il 70%.
- L'armatura conta per metà contro i danni delle abilità.
- Le abilità non colpiscono i membri della tua stessa Costellazione quando sei in guerra.

## Consigli
- Usa /potere guida per rileggere cosa sblocca ogni livello del tuo potere.
- Usa /potere classifica per vedere i migliori del tuo potere.

======================================================================
GUIDA 4
TITOLO: Potere del Fuoco: tutte le abilità
DESCRIZIONE BREVE: Dardo di Fuoco, Onda di Calore e Inferno, livello per livello.
======================================================================

Il Fuoco è il potere della distruzione: danni a distanza, fiamme e un'ultimate devastante.

## Le abilità
- Dardo di Fuoco (clic destro, dal livello 1): un colpo nella direzione in cui guardi, con danno e fiamme.
- Onda di Calore (Shift + clic destro, dal livello 5): un'onda attorno a te che brucia e respinge chi ti sta vicino.
- Inferno (Shift + F, dal livello 10): una pioggia di meteore nell'area che guardi.

## Cosa ottieni a ogni livello
- Livello 1: Dardo di Fuoco (clic destro): colpisci nella direzione in cui guardi (3 danni + fuoco 2s, gittata 10 blocchi). Ricarica 5s.
- Livello 2: Il Dardo fa 5 danni, brucia per 4s e arriva a 15 blocchi. Ricarica 4s.
- Livello 3: Il Dardo fa 6.5 danni e arriva a 20 blocchi. Ricarica 4s.
- Livello 4: Il Dardo fa 8 danni, brucia per 5s e arriva a 25 blocchi. Ricarica 2s. I mob in fiamme subiscono +10% da tutte le tue fonti di danno.
- Livello 5: Onda di Calore (Shift + clic destro): brucia e respinge chi ti sta intorno (12 danni, raggio 4, fuoco 3s). Ricarica 14s.
- Livello 6: L'Onda fa 14 danni, brucia per 4s e respinge più forte. Ricarica 12s.
- Livello 7: L'Onda fa 16 danni, brucia per 5s e ricarica in 10s. Piro-Cura: uccidere un mob in fiamme ti cura di 1 cuore.
- Livello 8: Nessun nuovo bonus: Dardo (8 danni, ricarica 2s) e Onda (16 danni, ricarica 10s) restano ai valori del livello 7.
- Livello 9: Dardo: 10 danni, fuoco 6s, gittata 30 blocchi, ricarica 1.5s. Onda: 20 danni, fuoco 6s, ricarica 5s. Resistenza al Fuoco permanente.
- Livello 10: Inferno (Shift + F): una pioggia di 20 meteore (30 danni ciascuna) nell'area che guardi (raggio 6, fino a 30 blocchi), fuoco 7s e Debolezza II per 4s a chi sopravvive. Ricarica 30s.

## Consigli
- Il Dardo è ottimo da lontano e a ricarica breve: usalo spesso.
- L'Onda di Calore serve a togliersi di dosso chi ti circonda.
- Dopo l'Inferno chi sopravvive è indebolito: è il momento di colpire.

======================================================================
GUIDA 5
TITOLO: Potere della Natura: tutte le abilità
DESCRIZIONE BREVE: Tocco Curativo, Aura di Giada e Rifugio della Terra, livello per livello.
======================================================================

La Natura è il potere della vita: cura, protegge e sostiene i compagni.

## Le abilità
- Tocco Curativo (clic destro, dal livello 1): ti rigenera.
- Aura di Giada (Shift + clic destro, dal livello 5): un'aura che rafforza te e gli alleati vicini.
- Rifugio della Terra (Shift + F, dal livello 10): un rifugio che ti protegge e indebolisce i mostri vicini.

## Cosa ottieni a ogni livello
- Livello 1: Tocco Curativo (clic destro): Rigenerazione III per 6s su di te. Ricarica 15s.
- Livello 2: La Rigenerazione dura 9s e il Tocco Curativo ricarica in 13s.
- Livello 3: Il Tocco Curativo dà Rigenerazione IV per 5s e ricarica in 11s.
- Livello 4: Il Tocco Curativo rimuove anche gli effetti negativi. Ricarica 9s.
- Livello 5: Aura di Giada (Shift + clic destro): per 6s te e i tuoi alleati vicini (raggio 5) avete Rigenerazione III e Resistenza I. Ricarica 25s.
- Livello 6: L'Aura dà Resistenza II e ricarica in 22s.
- Livello 7: L'Aura dura 8s, dà Rigenerazione IV e ricarica in 20s.
- Livello 8: L'Aura dura 10s, dà Resistenza III e rallenta del 20% i mob ostili dentro il raggio. Ricarica 15s.
- Livello 9: Tocco Curativo: Rigenerazione V per 5s, ricarica 7s. Aura: 12s, Resistenza IV, mob rallentati del 50%, ricarica 10s. I cibi saziano il doppio.
- Livello 10: Rifugio della Terra (Shift + F): Rigenerazione V per 10s, immunità ai debuff per 20s, Nausea e Lentezza III ai mob ostili nel raggio di 6 blocchi per 5s. Ricarica 60s.

## Consigli
- L'Aura funziona meglio con gli alleati dentro il raggio: restate vicini.
- Il Tocco Curativo, dal livello 4, toglie anche gli effetti negativi.

======================================================================
GUIDA 6
TITOLO: Potere del Vento: tutte le abilità
DESCRIZIONE BREVE: Doppio Salto, Scatto di Vento e Vortice Temporale, livello per livello.
======================================================================

Il Vento è il potere della libertà: mobilità, velocità e un'ultimate che respinge tutti.

## Le abilità
- Doppio Salto (clic destro, dal livello 1): ti lancia in alto anche a mezz'aria.
- Scatto di Vento (Shift + clic destro, dal livello 5): uno scatto nella direzione in cui guardi.
- Vortice Temporale (Shift + F, dal livello 10): un'esplosione d'aria attorno a te.

## Cosa ottieni a ogni livello
- Livello 1: Doppio Salto (clic destro): ti lancia in alto di 3.5 blocchi, anche a mezz'aria. La caduta che segue fa il 50% di danno in meno. Ricarica 8s.
- Livello 2: Il salto sale di 4.5 blocchi e ricarica in 6s.
- Livello 3: Il salto sale di 5.5 blocchi, ricarica in 5s e la caduta che segue fa il 70% di danno in meno.
- Livello 4: Il salto sale di 6.5 blocchi e ricarica in 3s; la caduta dopo il salto non fa più nessun danno. Passo Leggero: Velocità I sempre attiva quando sei a terra.
- Livello 5: Scatto di Vento (Shift + clic destro): scatti di 8 blocchi nella direzione in cui guardi. Ricarica 10s. Il salto sale di 7.5 blocchi.
- Livello 6: Lo Scatto copre 10 blocchi e ricarica in 8s. Il salto sale di 8.5 blocchi.
- Livello 7: Lo Scatto copre 12 blocchi, attraversa i mob e ricarica in 7s. Cintura d'Aria: le cadute sotto i 10 blocchi non ti fanno più nessun danno, anche senza saltare. Il salto sale di 9.5 blocchi.
- Livello 8: Lo Scatto copre 14 blocchi e ricarica in 6s. Il salto sale di 10.5 blocchi.
- Livello 9: Passo Leggero diventa Velocità II. Doppio Salto: 12.5 blocchi e ricarica 1s. Scatto: 16 blocchi e ricarica 5s.
- Livello 10: Vortice Temporale (Shift + F): un'esplosione d'aria a 360° (raggio 6) respinge tutti e fa 5 danni; Caduta Lenta per 5s e per 10s hai 3 Doppi Salti senza ricarica. Ricarica 30s.

## Consigli
- Dal livello 4, dopo un Doppio Salto la caduta non fa più danni.
- Dal livello 7 le cadute sotto i 10 blocchi non fanno più danni anche senza saltare.
- Scatto e Doppio Salto insieme sono il modo migliore per attraversare il terreno e scappare.

======================================================================
GUIDA 7
TITOLO: Costellazioni: fondarle, entrare e ruoli
DESCRIZIONE BREVE: Come nasce una Costellazione, chi può fare cosa e come funzionano gli inviti.
======================================================================

Una Costellazione è un gruppo di giocatori con un territorio, una Tesoreria comune e bonus condivisi.

## Fondare una Costellazione
- Comando: /cos crea [nome]. Costa 2.500$, pagati dal Fondatore.
- Il nome va da 2 a 16 caratteri (lettere, numeri e trattino basso). Non sono ammessi nomi volgari o che imitano lo staff.
- Il primo chunk di territorio è incluso: è quello dove stai quando fondi. Il server annuncia la nascita della Costellazione.
- Puoi aggiungere una descrizione (fino a 100 caratteri) con /cos descrizione.
- Rinominarla costa 10.000$, pagati dalla Tesoreria.

## Entrare in una Costellazione
- Fatti invitare: gli inviti arrivano in chat e li trovi in /cos inviti. Un invito vale 48 ore e puoi averne al massimo 10 in attesa.
- Non vuoi inviti? Con /cos inviti blocca non te ne arriveranno più.
- Ogni Costellazione può avere al massimo 35 Astri.
- Per uscire: /cos abbandona. Diventi Vagabondo e il tuo potere resta.

## I ruoli
- Fondatore (uno solo): comanda tutto.
- Custode: gestisce gli Astri e la Tesoreria.
- Saggio: invita, gestisce il territorio e i plot.
- Astro: membro. Può depositare in Tesoreria e usare il territorio.

## Chi può fare cosa
- Invitare: dal ruolo Saggio in su.
- Espellere, promuovere e prelevare dalla Tesoreria: dal ruolo Custode in su.
- Solo il Fondatore: eliminare o cedere la Costellazione, rinominarla, cambiare la descrizione, impostare tassa e tetto di prelievo, decidere chi vede la Tesoreria, far salire di livello e impostare il punto di teletrasporto.
- Il Custode può promuovere un Astro a Saggio; solo il Fondatore può nominare i Custodi.

## Se un Fondatore sparisce
- Dopo 30 giorni senza accesso, il ruolo di Fondatore passa al Custode più anziano (poi al Saggio, poi all'Astro).
- Se per 60 giorni non entra nessun Astro, la Costellazione viene sciolta.

## Chat e teletrasporto
- /cc [messaggio]: scrive solo ai membri della Costellazione. /cos chat attiva o spegne la chat privata.
- /cos teletrasporto ti porta al punto della Costellazione, dal livello 2: resta fermo 3 secondi senza subire danni.
- Il punto si imposta con /cos teletrasporto imposta (solo il Fondatore).

## Per vedere tutto
- /cos info: scheda della tua Costellazione. /cos astri: i membri. /cos lista: tutte le Costellazioni. /cos classifica: le migliori.

======================================================================
GUIDA 8
TITOLO: Tesoreria, tasse e livelli della Costellazione
DESCRIZIONE BREVE: Dove vanno i soldi del gruppo e come far crescere la Costellazione.
======================================================================

La Tesoreria è la cassa comune. Serve per far salire di livello la Costellazione, comprare chunk e pagare le spese del gruppo.

## Depositare e prelevare
- /cos deposita [importo]: mette soldi in Tesoreria. Possono farlo tutti gli Astri (minimo 1$).
- /cos preleva [importo]: dal ruolo Custode in su.
- /cos tesoreria e /cos storico: saldo e ultimi movimenti. Di base li vedono Custode e Fondatore; il Fondatore può cambiare chi li vede con /cos visibilita.
- Il Fondatore può fissare un tetto di prelievo giornaliero per tutta la Costellazione con /cos tetto.

## La tassa
- Il Fondatore può imporre una tassa settimanale per ogni Astro, fino a 5.000$ a settimana (/cos tassa).
- Viene prelevata ogni 7 giorni. Il Fondatore non la paga.
- Se non hai abbastanza soldi, la tassa diventa debito: puoi vederlo con /cos debiti e pagarlo con /cos paga.
- Dopo 3 settimane di debito si perde il bonus di gruppo finché non si paga (i bonus di gruppo arriveranno con le Sinergie).

## I livelli
Il Fondatore fa salire la Costellazione con /cos potenzia: il costo è pagato dalla Tesoreria.
- Livello 1: costo 0$ - 16 chunk - Tesoreria fino a 50.000$ - sconto chunk 0% - bonus punti Ricerca +0%
- Livello 2: costo 15.000$ - 32 chunk - Tesoreria fino a 150.000$ - sconto chunk 5% - bonus punti Ricerca +0%
- Livello 3: costo 40.000$ - 56 chunk - Tesoreria fino a 400.000$ - sconto chunk 10% - bonus punti Ricerca +5%
- Livello 4: costo 100.000$ - 90 chunk - Tesoreria fino a 1.000.000$ - sconto chunk 20% - bonus punti Ricerca +10%
- Livello 5: costo 250.000$ - 140 chunk - Tesoreria fino a 2.500.000$ - sconto chunk 30% - bonus punti Ricerca +15%

## Cosa danno i livelli
- Più chunk di territorio da reclamare.
- Una Tesoreria più capiente.
- Sconto sul prezzo dei chunk.
- Più punti Ricerca ottenuti da ogni azione.
- Il teletrasporto della Costellazione si sblocca dal livello 2.

======================================================================
GUIDA 9
TITOLO: Territorio: chunk e plot
DESCRIZIONE BREVE: Come reclamare terreno, proteggerlo e darlo ai membri.
======================================================================

Ogni Costellazione ha un territorio fatto di chunk (aree di 16x16 blocchi) protetto dagli altri giocatori.

## Reclamare un chunk
- Il primo chunk è incluso nella creazione.
- Per un nuovo chunk vai dove vuoi e usa /cos claim acquista (dal ruolo Saggio in su). Il prezzo è pagato dalla Tesoreria: 3.000$ a chunk, con lo sconto del livello (livello 1: 3.000$, livello 2: 2.850$, livello 3: 2.700$, livello 4: 2.400$, livello 5: 2.100$).
- Ogni nuovo chunk deve toccare di lato un chunk già vostro.
- Tra due Costellazioni deve restare almeno 1 chunk libero.
- Non si può reclamare a meno di 10 chunk dallo spawn.
- Liberare un chunk si fa con /cos claim libera (dal ruolo Saggio in su); non c'è rimborso.
- Il numero massimo di chunk dipende dal livello: da 16 a 140.

## Vedere il territorio
- /cos mappa: la mappa dei chunk in chat.
- /cos claim bordi: mostra i bordi con particelle per 15 secondi.
- /cos claim apre il menu del territorio.
- Quando entri o esci da un territorio vedi un avviso nella barra delle azioni.

## Cosa è protetto
Dentro il territorio gli estranei non possono rompere né costruire. Sono protetti anche da esplosioni, fuoco, lava e acqua che arrivano da fuori, pistoni che spostano blocchi e mob che cambiano blocchi (enderman, wither...). Dentro un claim non si può colpire chi sta dall'altra parte (Astro contro esterno).

## Impostazioni dei chunk (flag)
Si cambiano con /cos claim flag [nome] [attivo|spento]:
- porte-pubbliche: tutti possono usare porte, botole, pulsanti e leve (di base spento)
- contenitori-pubblici: tutti possono aprire casse e forni (di base spento)
- pvp-interno: tra Astri della stessa Costellazione ci si può colpire dentro il claim (di base acceso)
Gli ospiti e le flag dei chunk comuni li decide il Fondatore.

## Plot personali
Un plot è un chunk assegnato a un solo Astro: lì decide lui chi entra e quali flag usare.
- /cos plot richiedi: chiedi il plot del chunk dove stai.
- Dal ruolo Saggio in su si possono assegnare, approvare, rifiutare e revocare i plot.
- Se lasci la Costellazione (o vieni espulso) hai 24 ore per ritirare le tue cose dai plot; poi tornano comuni.

======================================================================
GUIDA 10
TITOLO: La Ricerca: potenzia i poteri di tutto il gruppo
DESCRIZIONE BREVE: Punti personali, i tre percorsi e come sbloccare i bonus.
======================================================================

La Ricerca è l'albero di sviluppo della Costellazione. Ogni giocatore guadagna punti giocando e li dona ai nodi: quando un nodo si riempie, il suo bonus vale per TUTTI gli Astri.

## I tre percorsi
- Via della Guerra: bonus di danno alle abilità, durata degli effetti, cooldown, raggio e punti potere.
- Via dell'Esplorazione: gittata, scatto, doppio salto, cura, nutrimento e cooldown.
- Via del Commercio: punti potere, cooldown, cura, raggio e durata degli effetti.
Ogni percorso ha 10 nodi: molti richiedono di aver sbloccato prima altri nodi, fino a un nodo finale che si apre al livello 5 della Costellazione.
Il bonus massimo di ogni effetto è 25%, anche sommando più nodi.

## Come si guadagnano i punti
Guerra:
- mostro ostile ucciso nel territorio della tua Costellazione: 3 punti (altrove: 1)
- giocatore ucciso (mai della tua Costellazione): 10 punti, ma per colpire di nuovo la stessa vittima devi aspettare 60 minuti
Esplorazione:
- ogni chunk mai visitato: 2 punti
- boss: Drago dell'End 500, Wither 300, Warden 250, Guardiano Anziano 100
- alcuni avanzamenti di Minecraft (Nether, End, fortezze, bastioni, città dell'End, Esploratore...)
Commercio:
- 1 punto ogni 100$ spesi dalla Tesoreria per chunk e livelli
- 1 punto ogni 100$ incassati vendendo allo shop
I mostri nati da spawner, uova o allevamento non danno punti. Ogni fonte ha un tetto giornaliero che si azzera a mezzanotte. Il livello della Costellazione aumenta i punti guadagnati (fino a +15%).

## Come si usa
- /cos ricerca apre l'albero.
- /cos ricerca dona [percorso] [quantità|tutti] dona i tuoi punti a un percorso.
- Dal ruolo Saggio in su si può "consigliare" un nodo, per indicare a tutti dove donare.
- Ogni nodo richiede un livello minimo della Costellazione e, spesso, altri nodi sbloccati prima.
- Se sei Vagabondo non guadagni punti nuovi: quelli che hai restano tuoi.

======================================================================
GUIDA 11
TITOLO: Guerre tra Costellazioni: regole e premi
DESCRIZIONE BREVE: Come sfidare un'altra Costellazione, come si combatte e cosa si vince.
======================================================================

Una guerra è uno scontro a squadre tra due Costellazioni in un'arena. Tutti combattono con lo stesso kit, ma il potere resta con i suoi livelli e i potenziamenti della Costellazione.

## Dichiarare e accettare
- Dal ruolo Custode in su: /cos guerra dichiara [Costellazione] [formato] [orario].
- Formati possibili (giocatori per squadra): 1, 3, 5, 10, 20, 35. Per un formato da N servono almeno N Astri in entrambe le Costellazioni.
- L'altra Costellazione ha 24 ore per accettare (/cos guerra accetta) o rifiutare (/cos guerra rifiuta).
- Orario: se non lo scrivi, la guerra parte 1 minuto dopo l'accettazione. Se lo scegli, deve essere tra almeno 15 minuti e al massimo 72 ore da adesso (es. 21:00 oppure 20/11_21:00).
- Una guerra accettata si può annullare fino a 10 minuti prima dell'inizio.
- Ogni Costellazione può fare al massimo 3 guerre al giorno, avere 3 richieste inviate e 5 ricevute in attesa.
- Se l'arena è occupata, la guerra aspetta fino a 10 minuti.

## Iscriversi
- /cos guerra partecipa ti iscrive alla squadra, /cos guerra ritirati ti toglie (solo prima dell'inizio).
- /cos guerra squadra mostra gli iscritti, /cos guerra richieste le richieste, /cos guerra storico le guerre concluse.
- Ricevi un avviso 10 e 1 minuti prima dell'inizio.
- Almeno il 60% dei giocatori del formato deve presentarsi: sotto questa soglia la squadra perde a tavolino.

## Come si combatte
- Entri nell'arena e hai 30 secondi di preparazione in cui nessuno può farsi male.
- Poi "VIA!": vince la squadra che elimina tutti gli avversari. La guerra dura al massimo 15 minuti: allo scadere vince chi ha più superstiti, poi più uccisioni, altrimenti è pareggio.
- Chi muore è eliminato e guarda il resto come spettatore. I totem dell'immortalità funzionano.
- I cooldown dei poteri partono azzerati. Non c'è fuoco amico: le abilità non colpiscono i compagni.
- Nell'arena si possono piazzare blocchi e rompere solo quelli piazzati dai giocatori in quella guerra. A fine guerra l'arena torna com'era (blocchi, acqua, lava e fuoco).
- Puoi lasciare a terra e raccogliere oggetti. L'item del potere no, mai.
- Teletrasporti e comandi come /spawn, /home e /tpa sono bloccati. Il tuo inventario viene messo da parte e ti viene restituito a fine guerra.
- Se esci dall'arena torni al punto di partenza.

## Punti e premi
- La Costellazione vincitrice guadagna 100 punti guerra. Per ogni guerra recente contro la STESSA Costellazione i punti calano del 25% (si contano gli ultimi 7 giorni, minimo 10 punti).
- Il pareggio non dà punti.
- La Tesoreria della vincitrice riceve 5.000$ (nei limiti della capienza).
- Punti Ricerca della Via della Guerra per ogni partecipante: 40 per partecipare, 60 in più se vinci, 15 per ogni avversario eliminato.
- Il risultato viene annunciato a tutto il server.

======================================================================
GUIDA 12
TITOLO: Guadagnare soldi: farm e shop
DESCRIZIONE BREVE: Come arrivano i soldi e a cosa servono. (In sviluppo)
======================================================================

Questa guida è in sviluppo: l'economia del server può ancora cambiare e la guida verrà aggiornata.

I soldi di gioco ($) servono per fondare e far crescere una Costellazione, comprare chunk e muoversi nell'economia del server.

## Farm e shop
Il modo principale per fare soldi è costruire delle farm e rivendere allo shop quello che producono.
1. Costruisci una farm (raccolti, legna, animali o altro).
2. Raccogli i prodotti.
3. Vendili allo shop con /shop, /sellall o /sellgui (guida "Shop").
Ogni vendita allo shop dà anche punti Ricerca del percorso Commercio (1 punto ogni 100$ incassati).

## Altri modi
- Casa delle Aste: vendi i tuoi oggetti agli altri giocatori (guida dedicata).
- Scambi: commercia direttamente con un altro giocatore (guida dedicata).
- Bauli e Premio Giornaliero: alcuni premi sono soldi.

## A cosa servono
- Fondare una Costellazione: 2.500$.
- Depositare in Tesoreria per far salire di livello e comprare chunk.
- Pagare la tassa della Costellazione.

======================================================================
GUIDA 13
TITOLO: Classifiche: scopri chi domina StarlyMC
DESCRIZIONE BREVE: Le tabelle dei migliori giocatori e Costellazioni, in lobby.
======================================================================

Nella lobby trovi le classifiche aggiornate in tempo reale: sono ologrammi con i primi 10 di ogni categoria. Se vuoi vederle da vicino usa /warp classifiche.

## Le classifiche dei giocatori
- Soldi: i giocatori più ricchi del server.
- Playtime: chi ha giocato più ore in totale.
- Livello potere: chi ha il potere più alto.

## Le classifiche delle Costellazioni
- Tesoreria: le Costellazioni con la cassa comune più piena.
- Astri: le Costellazioni con più membri.
- Claim: le Costellazioni con più territorio.

## Come entrare in classifica
- Soldi: guadagna con le farm vendendo allo shop, con le aste e con gli scambi (guide dedicate) e non sprecarli.
- Playtime: semplicemente gioca, conta il tempo che passi sul server.
- Livello potere: usa le abilità del tuo potere, le guide dei poteri spiegano come salire di livello.
- Tesoreria, Astri e Claim: fai crescere la tua Costellazione (guide su Costellazioni, Tesoreria e Territorio).

Il tuo nome appare in classifica da solo: non devi iscriverti a niente.

======================================================================
GUIDA 14
TITOLO: Casa delle Aste: vendi e compra tra giocatori
DESCRIZIONE BREVE: Metti in vendita i tuoi oggetti e fai affari con tutto il server.
======================================================================

La Casa delle Aste è il mercato dei giocatori: tutto quello che vendi lo paga un altro giocatore con i soldi di gioco. Apri il menu con /ah.

## Come comprare
1. Scrivi /ah per aprire la Casa delle Aste.
2. Naviga tra gli oggetti. Puoi ordinarli per prezzo (più alto o più basso), per scadenza vicina o in ordine alfabetico, e filtrare tra Compralo Subito e Aste.
3. Per cercare un oggetto preciso scrivi /ah search [oggetto].
4. Clicca l'oggetto che vuoi e conferma l'acquisto.

## Come vendere
Tieni in mano l'oggetto che vuoi vendere, poi scegli una delle due formule:
- Compralo Subito: /ah sell [prezzo] [quantità]. L'oggetto resta in vendita per 7 giorni a prezzo fisso.
- Asta: /ah bid [prezzo]. Il prezzo che scrivi è quello di partenza. L'asta dura 2 ore. Ogni offerta deve superare la precedente di almeno l'1%. Se qualcuno offre negli ultimi 60 secondi, l'asta si allunga così nessuno viene battuto all'ultimo istante.

## Regole da ricordare
- Puoi avere al massimo 20 oggetti in vendita contemporaneamente.
- Sul ricavato c'è una piccola tassa dell'1%.
- Gli item dei poteri non si possono vendere.
- Il prezzo minimo è 1 e non c'è un massimo.
- Con /ah announce attivi o disattivi gli annunci delle nuove aste in chat.

## Ritirare quello che ti spetta
Il guadagno e gli oggetti non venduti non ti arrivano in automatico. Apri /ah, entra in "Le Mie Aste" e usa "Ritira Oggetto Venduto" per prendere i soldi e "Ritira Oggetto Scaduto" per riavere gli oggetti che nessuno ha comprato.

## Consigli
- Controlla i prezzi già presenti per non vendere troppo basso e non restare invenduto.
- Per oggetti rari o richiesti l'asta spesso rende di più del prezzo fisso.
- Ricorda di passare a ritirare i soldi, se no restano lì ad aspettarti.

======================================================================
GUIDA 15
TITOLO: Scambi sicuri tra giocatori
DESCRIZIONE BREVE: Passa oggetti, soldi ed esperienza a un amico senza rischi.
======================================================================

Con gli scambi puoi dare e ricevere oggetti, soldi ed esperienza da un altro giocatore, con una finestra dove entrambi vedete cosa viene messo sul piatto.

## Come iniziare uno scambio
- /trade [giocatore]: invia la richiesta.
- In alternativa fai clic tenendo premuto Shift sul giocatore.
- Il giocatore riceve un messaggio e ha 60 secondi per rispondere con /trade accept [giocatore] oppure /trade deny [giocatore].
- Non vuoi richieste da nessuno? /trade toggle le attiva o le disattiva.

## Come funziona lo scambio
1. Si apre una finestra con la tua metà e quella dell'altro.
2. Metti gli oggetti, i soldi o l'esperienza che vuoi dare.
3. Quando entrambi siete d'accordo, confermate. Parte un conto alla rovescia di 5 secondi per evitare brutte sorprese.
4. Alla fine vedi un riepilogo di quello che hai scambiato.

## Regole e sicurezza
- Non c'è limite di distanza: puoi scambiare anche da lontano.
- Se ti muovi, interagisci con qualcosa o scrivi un comando durante lo scambio, questo viene annullato.
- Chi riceve deve avere spazio libero nell'inventario.
- Non si scambiano Starcoins: servono per i negozi del server.
- Gli item dei poteri non si possono scambiare.

## Consigli
- Scambia solo con persone di cui ti fidi e controlla sempre bene la finestra prima di confermare.
- Per cose di valore, per esempio oggetti rari, usa la Casa delle Aste: è più sicura.

======================================================================
GUIDA 16
TITOLO: RTP: teletrasportati in una zona casuale dell'Overworld
DESCRIZIONE BREVE: Come trovare un posto libero dove costruire o esplorare.
======================================================================

L'RTP ti manda in un punto casuale e sicuro dell'Overworld, il mondo principale di StarlyMC. È perfetto per iniziare: trovi terreno libero per costruire senza dover camminare per ore.

## Come si usa
- Scrivi /rtp oppure usa /warp rtp.
- In alternativa clicca "RTP" nel menu principale (il libro della barra rapida) oppure usa l'area RTP Overworld in lobby.
- Aspetta 5 secondi senza muoverti. Se ti muovi, il teletrasporto si annulla.

## Cosa devi sapere
- È gratuito.
- Dopo un RTP devi aspettare 10 minuti prima di rifarlo.
- Ti porta tra 100 e 3000 blocchi dal centro del mondo, in un punto dove non finisci nella lava o in acqua.

## Consigli
- Appena arrivi, guarda in giro e controlla che nessun altro abbia già costruito lì.
- Prima di allontanarti, usa /sethome per segnare la tua base (guida Homes).
- Se sei in una Costellazione, valuta di reclamare il territorio vicino con /cos claim.
- Il Nether e l'End al momento sono chiusi: leggi la guida apposita.

======================================================================
GUIDA 17
TITOLO: Nether e End: ancora chiusi, in arrivo
DESCRIZIONE BREVE: Le dimensioni del Nether e dell'End aprono più avanti.
======================================================================

Al momento il Nether e l'End sono chiusi. Anche l'RTP funziona solo nell'Overworld: gli spazi RTP Nether e RTP End che vedi in lobby mostrano la scritta "In Arrivo".

## Cosa significa
- Non puoi entrare nel Nether con un portale.
- Non puoi raggiungere l'End.
- Il resto del server è aperto: Overworld, poteri, Costellazioni, guerre e tutto il resto.

## Cosa ti aspetta
Gli ologrammi in lobby anticipano cosa ti aspetta: fortezze di lava e boss infernali nel Nether, isole sospese nel vuoto e guardiani antichi nell'End. Saranno zone pericolose.

## Come restare aggiornato
- Guarda gli annunci sul Discord ufficiale di StarlyMC.
- Controlla l'ologramma "In Arrivo" in lobby.
- Nel frattempo prepara armi, armature e provviste: ti serviranno!

======================================================================
GUIDA 18
TITOLO: Shop: compra e vendi con i soldi di gioco (non soldi veri)
DESCRIZIONE BREVE: Lo shop usa la moneta del server, non euro reali.
======================================================================

Lo shop di StarlyMC si paga solo con i soldi che guadagni giocando. Non servono soldi veri.

## Come si apre
- Scrivi /shop oppure parla con il commerciante in lobby.

## Come si compra e si vende
- Clic sinistro su un oggetto: lo compri.
- Clic destro su un oggetto: lo vendi.
- Shift + clic destro: vendi tutti quelli che hai nell'inventario.

## Comandi rapidi per vendere
- /sellall inventory: vende tutto il vendibile nell'inventario.
- /sellall hand: vende l'oggetto che hai in mano.
- /sellgui: apre una finestra dove butti gli oggetti da vendere.

## Le sezioni
Costruzione (legno, pietre, natura, decorazioni, minerali), Farming, Equipaggiamento da combattimento, Mob, Redstone e altro. Alcuni oggetti si possono solo vendere e non comprare.

## Consigli
- Il modo più semplice per fare soldi è costruire delle farm e rivendere i prodotti qui.
- I prezzi di vendita sono più bassi di quelli di acquisto: per gli oggetti rari conviene di più la Casa delle Aste.
- Per VIP, chiavi e cosmetici si usano invece gli Starcoins (guida dedicata).

======================================================================
GUIDA 19
TITOLO: Homes: i tuoi punti di teletrasporto
DESCRIZIONE BREVE: Segna le tue basi e torna dove vuoi con un comando.
======================================================================

Una home è un punto che salvi per tornarci quando vuoi. Più sali di rank VIP, più homes puoi avere.

## Comandi
- /sethome [nome]: salva una home dove sei.
- /home [nome]: ti teletrasporta alla home.
- /homes: elenca le tue homes.
- /delhome [nome]: cancella una home.
- /renamehome [vecchio] [nuovo]: rinomina una home.

## Quante homes puoi avere
- Membro: 5
- Nexus: 7
- Aura: 9
- Stellar: 12
- Galaxy: 16

## Altri teletrasporti
- /spawn: torni allo spawn. /hub o /lobby: torni alla lobby.
- /warps: l'elenco dei punti del server.
- /warp [nome]: vai a un punto del server (lobby, classifiche, crates, cosmetici, rtp, vip, novità e altri).
- /tpa [giocatore]: chiedi di raggiungere un altro giocatore. Lui accetta con /tpaccept o rifiuta con /tpadeny.
- Le richieste scadono dopo 2 minuti.

## Come funziona
- Dopo il comando aspetta 3 secondi fermo: se ti muovi, annulli.
- Dopo il teletrasporto sei invulnerabile per 1 secondo.
- Non c'è un'attesa obbligatoria tra un teletrasporto e l'altro.

## Consigli
- Salva una home nella tua base, una vicino alle miniere e una per ogni zona importante.
- Se perdi tutto, un home piazzato nella tua base ti salva dal dover camminare.
- Vuoi altre homes? Guarda la guida VIP.

======================================================================
GUIDA 20
TITOLO: VIP: Nexus, Aura, Stellar e Galaxy
DESCRIZIONE BREVE: Tutti i vantaggi dei rank VIP e come ottenerli.
======================================================================

I rank VIP si comprano con gli Starcoins e danno vantaggi per sempre: più homes, kit settimanali, soldi, chiavi dei bauli e comandi extra. Tutti i VIP si vedono nel menu principale, alla voce VIP, con l'anteprima del kit.

## I rank e i prezzi
- Nexus: 1050 Starcoins
- Aura: 5100 Starcoins
- Stellar: 11600 Starcoins
- Galaxy: 20850 Starcoins

## Cosa ottieni
Nexus
- 7 homes
- Kit ogni 7 giorni con equipaggiamento di diamante
- 50.000 soldi, 5 Chiavi Comuni, 3 Chiavi Void
- Comandi /craft, /ec e /trash

Aura
- 9 homes
- Kit settimanale più ricco
- 200.000 soldi, 10 Chiavi Comuni, 5 Chiavi Void
- In più: /afk e /anvil

Stellar
- 12 homes
- Kit settimanale con equipaggiamento di netherite
- 450.000 soldi, 10 Chiavi Comuni, 10 Chiavi Void, 2 Chiavi BigBang
- In più: /repair

Galaxy
- 16 homes
- Kit settimanale completo, con Elytra
- 750.000 soldi, 10 Chiavi Comuni, 15 Chiavi Void, 5 Chiavi BigBang
- In più: /back e /heal

## Come comprarli
1. Procurati gli Starcoins (guida Starcoins).
2. Apri il menu principale e vai su VIP.
3. Scegli il rank, guarda l'anteprima del kit e conferma.
4. Ricevi subito rank, soldi e chiavi.

## Il kit
Con /kits apri i kit a cui hai diritto. Il kit VIP si può ritirare una volta ogni 7 giorni.

## Consigli
- Guarda l'anteprima del kit prima di scegliere.
- Per tutti i giocatori c'è anche il Kit base ogni 24 ore (strumenti di pietra, armatura di cuoio e bistecche).

======================================================================
GUIDA 21
TITOLO: Varie e altro: comandi utili, regole e kit
DESCRIZIONE BREVE: Tutto quello che serve sapere per muoversi sul server.
======================================================================

## Il menu principale
Nella barra rapida hai un libro, "Menu Principale", che ti apre un menu con Profilo, VIP, Cosmetici, Crates, Eventi, RTP, Armature Custom, Store e Vota. Non si può gettare e non si perde quando muori. Fai clic destro per aprirlo.

## Soldi
- /balance: vedi il tuo saldo.
- /pay [giocatore] [importo] (o /paga): mandi soldi.
- /paytoggle: attivi o disattivi la possibilità di ricevere soldi.
- /payconfirmtoggle: attivi o disattivi la conferma prima di pagare.
- /topsoldi: classifica dei più ricchi.

## Chat e amici
- /msg [giocatore] [messaggio]: messaggio privato. /r risponde all'ultimo.
- /friend: la tua lista amici.

## Utilità
- /menu: apre il menu principale.
- /hub o /lobby: torni alla lobby.
- /starcoins: vedi i tuoi Starcoins.
- /ping: la tua connessione.
- /playtime: quanto hai giocato.
- /rules: le regole del server.
- /kits: kit disponibili.
- /help: l'aiuto del server.

## Regole principali
- Rispetta tutti i giocatori e lo staff.
- Vietato usare hack, client modificati o sfruttare bug e duplicazioni.
- Vietato il grief, il furto e uccidere senza consenso nelle zone protette.
- Niente macchine che causano lag.
- Per qualsiasi problema contatta lo staff sul Discord ufficiale. Chi non rispetta le regole rischia mute, kick o ban.

## Votaci!
Il menu principale ha la voce Vota: ogni voto ti dà la Chiave Voto, che apre un baule con premi (guida Crates).

======================================================================
GUIDA 22
TITOLO: Lobby: guida a tutte le zone
DESCRIZIONE BREVE: Cosa trovi in lobby e dove andare.
======================================================================

La lobby è il cuore di StarlyMC: da qui raggiungi tutto. Ci arrivi con /warp lobby.

## Cosa trovi
- Survival: l'ologramma "Survival" è il punto da cui entri nel mondo di gioco.
- Costellazioni: un ologramma ti ricorda di fondare la tua Costellazione con /cos crea [nome].
- Risveglio: le istruzioni per scegliere il tuo potere (guarda i poster e fai clic destro).
- Premio giornaliero: un ologramma ti ricorda di ritirare ogni giorno il tuo regalo con /premio (guida dedicata).
- Shop: un ologramma ti ricorda di usare /shop.
- Crates (i bauli): la zona dei bauli, con Comune, Void, BigBang, Voto e Natale (guida dedicata).
- VIP: la zona con i rank e la Guida VIP.
- Cosmetici e Pets: l'area per vedere e provare gli oggetti estetici.
- Classifiche: le tabelle dei migliori (guida dedicata).
- RTP: i portali per il Teletrasporto Casuale (solo Overworld per ora).
- Eventi: Boss, Boom Days e Mercato Nero. Alcuni sono "In Arrivo", controlla il Discord.

## Come muoverti
Scrivi /warp per vedere l'elenco dei luoghi. Quelli principali:
- /warp lobby
- /warp classifiche
- /warp crates
- /warp cosmetici
- /warp vip
- /warp rtp
- /warp spawn
- /warp novit_ (le novità del server)

## Eventi in arrivo
- Boss e Boom Days: in arrivo, controlla il Discord ufficiale.
- Mercato Nero: l'ologramma in lobby indica la data di apertura.
- Cosmetici dei Poteri e dei server: in arrivo.

## Consigli
- Fai un giro appena entri: gli ologrammi ti dicono sempre cosa fare.
- Ti perdi? /warp lobby ti riporta qui.

======================================================================
GUIDA 23
TITOLO: Cosmetici: cappelli, zaini, palloncini e nomi colorati
DESCRIZIONE BREVE: Personalizza il tuo look. Non danno vantaggi, solo stile.
======================================================================

I cosmetici sono solo estetici: non cambiano le statistiche e non danno vantaggi in combattimento. Servono a farti riconoscere.

## Dove si trovano
Menu principale (il libro in barra rapida), voce Cosmetici, oppure /warp cosmetici per andare nell'area dedicata in lobby.

## Le categorie
- Cappelli: circa 70 modelli tra eleganti, fantasy, natalizi e buffi.
- Zaini: da portare sulle spalle, anche con ali.
- Palloncini: che ti seguono sopra la testa.
- Pets: i compagni (guida dedicata).
- Nome e chat colorati: il tuo nome e i tuoi messaggi diventano sfumati.

## Rarità e prezzi
Ogni cosmetico ha una rarità e si compra con gli Starcoins:
- Comune: da 150 a 1100 Starcoins
- Raro: da 400 a 2300 Starcoins
- Epico: da 800 a 3200 Starcoins
- Leggendario: da 1100 a 4000 Starcoins

## Come comprare
1. Apri il menu Cosmetici e scegli una categoria.
2. Clicca il cosmetico che ti piace.
3. Si apre la conferma con il prezzo: clicca Conferma acquisto.
4. Se hai Starcoins a sufficienza ricevi il cosmetico. Altrimenti vedi "Starcoins insufficienti".

## Come indossare
- Torna al menu della categoria e clicca il cosmetico: lo indossi. Clicca di nuovo per toglierlo.
- Con /cosmetic menu apri il menu dei cosmetici da qualsiasi punto del server.
- Hai un solo cosmetico per slot: un cappello, uno zaino e un palloncino insieme.

## Altri modi per ottenerli
- Dai bauli (Void, BigBang e Natale contengono cosmetici esclusivi).
- Dal Premio Giornaliero (alcuni giorni regalano un cosmetico).

## Nome colorato
Scegli tra tante palette: arcobaleno, fiamma, oceanico, diamanti, dorato, sakura, retrowave, galattico, natalizio e altre. Costano da 150 a 1100 Starcoins. Dopo l'acquisto puoi cambiare colore quando vuoi dal menu Nick & Chat colorati, senza ripagare.

======================================================================
GUIDA 24
TITOLO: Pets: i compagni che ti seguono ovunque
DESCRIZIONE BREVE: Evoca un cucciolo che ti fa compagnia in ogni avventura.
======================================================================

I pets sono compagni cosmetici che ti seguono. Non combattono e non danno bonus: sono solo per divertimento e stile.

## Dove si trovano
Menu principale → Cosmetici → Pets. Qui vedi tutti i pets, il loro nome, la rarità e il prezzo.

## I pets
Ci sono più di 30 pets: volpi, pinguini, un capibara, un riccio, una coccinella, un cavallo, una ciambella, un orsetto gommoso, lupi di luna e di ghiaccio, un Nyan Cat e tanti altri.

## Rarità e prezzi (in Starcoins)
- Comune: 1100
- Raro: 2300
- Epico: 3200
- Leggendario: 4000

## Come comprare ed evocare
1. Apri il menu Pets.
2. Clicca un pet che non possiedi: si apre la conferma con il prezzo.
3. Conferma e il pet è tuo per sempre.
4. Dopo l'acquisto, clicca il pet per evocarlo.
5. Per rimandarlo via usa il menu del tuo pet.

## Cosa puoi fare con il tuo pet
- Dargli un soprannome (massimo 16 caratteri).
- Portarlo con te in ogni avventura, dalla lobby alle tue esplorazioni.
- Sfoggiarlo in tutto il server e farti riconoscere da tutti.
- Completare la tua collezione: più pets hai, più puoi cambiare compagno a seconda dello stile.

## Consigli
- Ogni giocatore ha un pet attivo alla volta.
- Se ti riconnetti, il tuo pet torna con te.
- Il pet non può essere evocato in zone dove il server blocca gli spawn dei mob.

======================================================================
GUIDA 25
TITOLO: Crates: i bauli dei premi
DESCRIZIONE BREVE: Apri i bauli con le chiavi e scopri cosa c'è dentro.
======================================================================

I bauli sono casse speciali nella zona Crates della lobby (/warp crates). Ogni baule si apre con la sua chiave e dà un premio a caso.

## Come si apre un baule
1. Procurati la chiave giusta (vedi sotto).
2. Vai in lobby, davanti al baule corrispondente.
3. Tieni in mano la chiave e interagisci con il baule.
4. Ottieni un premio a sorte e un annuncio può comparire in chat.

## I bauli

Comune
- Chiave Comune: si ottiene giocando (premio giornaliero, altri bauli e vantaggi VIP).
- Premi tipici: soldi (da 2.500 a 10.000), blocchi di minerali, mele d'oro, bottiglie di XP, un piccone di diamante con Efficienza V, un libro Sharpness V, teste decorative, Chiavi Void, Frammenti Dragoniaci, altre Chiavi Comuni.

Voto
- Chiave Voto: la ottieni votando il server (voce Vota nel menu).
- Premi tipici: soldi (da 10.000 fino a 1.000.000), libro Unbreaking III, Chiave Void, Chiavi Comuni, Star Banner, mele d'oro, lingotti, smeraldi, diamanti.

Void
- Chiave Void: Starcoins o premi.
- Premi tipici: soldi (da 10.000 a 50.000), mela d'oro incantata, totem, piccone di diamante con Mending, libro Mending, corazza di diamante Protezione IV, Frammenti Lunari, cosmetici (Comune e Raro), Chiavi Bigbang.

BigBang
- Chiave BigBang: Starcoins o premi.
- Premi tipici: soldi (da 50.000 a 250.000), libri Mending, Protezione IV e Sharpness V, piccone di netherite al massimo, set di diamante al massimo, Frammenti Celestiali, cosmetici epici e leggendari, teste leggendarie, totem, lingotti di netherite.

Natale
- Chiave Natale: Starcoins.
- Premi tipici: soldi (da 75.000 a 350.000), attrezzi e armi natalizie, armatura degli Elfi e cosmetici natalizi (Comuni, Rari, Epici e Leggendari).

## Come ottenere le chiavi
- Chiave Comune: gioca, vota e fai il premio giornaliero.
- Chiave Voto: vota il server ogni giorno.
- Chiave Void, BigBang e Natale: dal Menu Principale → Crates, pagando in Starcoins.
- I rank VIP regalano chiavi.

## Prezzi dal menu Crates (Starcoins)
- Void: 1 chiave 300, 3 chiavi 900, 5 chiavi 1500
- BigBang: 1 chiave 500, 3 chiavi 1500, 5 chiavi 2500
- Natale: 1 chiave 600, 3 chiavi 1800, 5 chiavi 2400
Controlla sempre il prezzo nel menu: possono esserci offerte.

## Consigli
- I frammenti Dragoniaci, Lunari e Celestiali servono per creare le Armature Custom (guida dedicata).

======================================================================
GUIDA 26
TITOLO: Starcoins: la moneta speciale di StarlyMC
DESCRIZIONE BREVE: A cosa servono e come ottenerli.
======================================================================

Gli Starcoins sono la moneta speciale del server. Sono diversi dai soldi di gioco: servono per le cose più esclusive.

## Come vedere i tuoi Starcoins
Apri il menu principale: nella pagina Profilo trovi il saldo dei tuoi soldi e dei tuoi Starcoins.

## A cosa servono
- VIP: Nexus 1050, Aura 5100, Stellar 11600, Galaxy 20850.
- Chiavi dei bauli: Void, BigBang e Natale.
- Cosmetici: cappelli, zaini, palloncini, pets e nomi colorati (da 150 a 4000).
- Cambio potere: 500 Starcoins se vuoi cambiare potere dopo le prime 24 ore.

## Come ottenerli
- Dallo Store ufficiale: starlymc-store.tebex.store.
- Dal Premio Giornaliero: in alcuni giorni del percorso di 90 giorni regala Starcoins.

## Come usarli
Non devi fare comandi: i menu del server scalano da soli il prezzo quando confermi un acquisto.

## Cosa non si può fare
- Gli Starcoins non si scambiano con gli altri giocatori.
- Non si vendono nelle aste.
- Non si convertono in soldi di gioco.

## Consigli
- Controlla il saldo prima di confermare.
- Compra con calma: ogni acquisto scala subito gli Starcoins.
- Per i soldi di gioco guarda le guide Shop e Aste.

======================================================================
GUIDA 27
TITOLO: Premio Giornaliero: accedi ogni giorno e vinci
DESCRIZIONE BREVE: Ritira il tuo regalo quotidiano e sblocca i bonus.
======================================================================

Ogni giorno puoi ritirare un premio gratuito. Più giorni ritiri, più ricchi diventano i premi.

## Come si ritira
- Usa /premio.
- Nel menu clicca il premio del giorno.
- Il giorno cambia a mezzanotte. Se hai già ritirato, torna il giorno dopo.

## La strada dei 90 giorni
Ogni volta che ritiri avanzi di un giorno nella strada. Se salti dei giorni non perdi la strada: riparti da dove eri. Finiti i 90 giorni si ricomincia dal giorno 1.

## Cosa si vince
- Soldi (oltre un milione in totale sulla strada).
- Oggetti come bistecche, lingotti, mele d'oro e blocchi.
- Chiavi dei bauli: Comune, Void e BigBang.
- Frammenti per le Armature Custom.
- Cosmetici (nei giorni 12, 30, 40 e 90).
- Starcoins in alcuni giorni.

## Bonus di serie
- Se ritiri tutti i giorni di fila, ogni 7 giorni ottieni un premio settimanale e ogni 30 giorni un premio mensile.
- Se salti anche un solo giorno la serie riparte da zero, ma la strada no.
- I premi già sbloccati restano disponibili da riscuotere.

## Consigli
- Accedi ogni giorno anche solo per un minuto: è il modo più semplice per avere chiavi e Starcoins gratis.

======================================================================
GUIDA 28
TITOLO: Armature Custom: set unici da creare
DESCRIZIONE BREVE: Tre set di armature, armi e attrezzi con ricette speciali.
======================================================================

Oltre alle armature normali, StarlyMC ha tre set speciali: Dragoniaca, Lunare e Celestiale. Si creano nel banco da lavoro con le ricette.

## Dove vedere le ricette
Menu principale → pagina 2 → Armature Custom. Scegli un set, clicca un oggetto e vedi la ricetta.

## I set
Ogni set ha 4 pezzi di armatura, 3 armi, 5 attrezzi e 2 materiali.

Dragoniaca
- Armatura +20, robustezza +16, resistenza al contraccolpo +40%.

Lunare
- Armatura +24, robustezza +12, resistenza al contraccolpo +40%.

Celestiale
- Armatura +24, robustezza +16, resistenza al contraccolpo +40%.

## Cosa include ogni set
- Armatura: elmo, corazza, gambali e stivali.
- Armi: spada, scudo e un'arma speciale (falce o spadone).
- Attrezzi: piccone, ascia, pala, zappa e canna da pesca.
- Materiali: Lingotto e Frammento (9 frammenti = 1 lingotto).

## Come ottenere i materiali
- I frammenti si trovano nei bauli e nel Premio Giornaliero.
- Dragoniaci dal baule Comune, Lunari dal baule Void, Celestiali dal baule BigBang.
- Metti 9 frammenti nel banco da lavoro per fare un lingotto, poi usa i lingotti per la ricetta del pezzo.

## Consigli
- Pianifica quali pezzi servono per primi.

======================================================================
COMANDI RAPIDI (riquadro laterale)
======================================================================

Poteri
- /potere: menu del tuo potere
- /potere guida: cosa sblocca ogni livello
- /potere cambia: cambia potere
- /potere classifica: i migliori
- /potere recupera: riottieni l'item

Costellazioni
- /cos: menu della Costellazione
- /cos crea [nome]: fonda una Costellazione
- /cos info, /cos astri, /cos lista, /cos classifica
- /cos invita [giocatore], /cos inviti
- /cos abbandona
- /cc [messaggio]: chat della Costellazione

Tesoreria
- /cos deposita [importo], /cos preleva [importo]
- /cos tesoreria, /cos storico, /cos debiti, /cos paga
- /cos tassa, /cos tetto (Fondatore)
- /cos potenzia (Fondatore)

Territorio
- /cos mappa, /cos claim, /cos claim acquista, /cos claim libera, /cos claim bordi
- /cos plot richiedi
- /cos teletrasporto

Ricerca e guerre
- /cos ricerca, /cos ricerca dona [percorso] tutti
- /cos guerra dichiara, accetta, rifiuta, partecipa, ritirati, squadra, storico

Economia e mercato
- /balance, /pay [giocatore] [importo], /topsoldi
- /shop, /sellall inventory, /sellgui
- /ah, /ah sell [prezzo], /ah bid [prezzo], /ah search [oggetto]
- /trade [giocatore], /trade accept, /trade deny

Spostamenti
- /rtp, /spawn, /hub, /warp [nome], /tpa [giocatore], /tpaccept, /tpadeny
- /sethome [nome], /home [nome], /delhome [nome]

Extra
- /kits, /premio, /rules, /menu
- /cosmetic menu
`;
