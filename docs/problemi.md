# Problemi comuni

??? question "La stampa parte senza la linea di spurgo"
    Quasi sempre manca `ADAPT_PURGE_MOD` nel **G-code iniziale** di OrcaSlicer, oppure è finita nel G-code di cambio filamento. Rimetti il G-code iniziale come in [OrcaSlicer](orca.md#g-code-iniziale) e prepara di nuovo il file: quelli già esportati restano senza spurgo.

    Spurgo adattivo o classico (`KAMP_PURGE_LINE_SETTINGS`) cambia solo il tipo di linea: non accende né spegne lo spurgo.

??? question "Due giri di spurgo a ogni cambio colore"
    Il volume di spurgo di Orca supera circa 240 mm³. Disattiva il calcolo automatico e metti 235 in ogni casella: vedi [Volumi di spurgo](orca.md#volumi-di-spurgo-tra-un-colore-e-laltro).

??? question "In Fluidd sono spariti il pannello CFS o il logo ADL"
    Succede dopo un aggiornamento di Fluidd, che sostituisce tutta la sua cartella. La stampante li rimette da sola alla prossima accensione; in alternativa apri lo script una volta (`helper`) oppure reinstalla il pannello da **[Customize & PowerScreen] › 7**. Poi ricarica la pagina del browser.

??? question "Logo o temi di Fluidd non si vedono (errore 403)"
    Il server web non riusciva a leggere alcuni file copiati. Le versioni nuove dello script lo correggono da sole: aggiorna lo script e aprilo una volta, poi svuota la cache del browser.

??? question "Il filamento nuovo non compare sullo schermo"
    Dopo aver aggiunto un filamento con CFS Custom Filaments la stampante si riavvia da sola dopo 15 secondi: aspetta il riavvio. Se in quel momento stava stampando, il riavvio non parte: riavviala tu a fine stampa.

??? question "Il CFS si scollega"
    Installa [CFS Diagnostics](script/diagnostica.md): registra ogni disconnessione e può riavviare l'adattatore USB a stampante ferma. Con `CFS_DIAG_SUMMARY` vedi gli ultimi eventi e le cause probabili.

??? question "Errore `key835` o `key849` al caricamento"
    Il filamento fa fatica ad arrivare, spesso perché il percorso è lungo. Le Power Macros spingono 200 mm al primo caricamento proprio per questo, ma non è una soluzione garantita: controlla anche tubi e raccordi.

??? question "Lo script dice che manca il firmware del CFS"
    Lo script è fatto per il firmware del CFS (2.x). Su una stampante senza CFS molte voci non servono e alcune possono cambiare file che non dovrebbero. Puoi continuare, ma a tuo rischio.

??? question "Errori SSL durante l'installazione o l'aggiornamento"
    Controlla data e ora della stampante: con l'orologio sbagliato i collegamenti HTTPS non funzionano.

??? question "Dopo una stampa con la bobina esterna il CFS non carica"
    A fine stampa le Power Macros riattivano il CFS, ma controlla sempre la modalità prima della stampa successiva.

??? question "Voglio tornare allo schermo Creality"
    Togli ADL Screen dal menu di ADL Script, **[Customize & PowerScreen] › 2**, oppure con `sh /usr/data/powerscreen/reinstall-creality.sh`. Poi riavvia la stampante.
