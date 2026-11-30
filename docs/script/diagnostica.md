# Diagnostica CFS

**CFS Diagnostics** (voce 20) tiene d'occhio il CFS: registra quando si scollega, indica le cause probabili e può provare a ripristinare da solo il collegamento USB. È una funzione **beta**.

Serve prima **Klipper Gcode Shell Command** (voce 5). L'installazione avvia subito il servizio e accende il recupero USB.

## Da Fluidd

<figure class="foto stretta" markdown>
![Diagnostica CFS](../img/script/fluidd-diagnostica.png)
<figcaption>La finestra Diagnostica CFS in Fluidd</figcaption>
</figure>

Nel [pannello CFS](pannello-cfs.md) il pulsante **DIAGNOSTICA CFS** (*CFS DIAGNOSTICS* con Fluidd in inglese) apre una finestra dove puoi:

- vedere se il servizio è attivo, se registra e se il recupero è acceso;
- avviare o fermare servizio, registro e recupero;
- scaricare il log attuale e quello precedente;
- cancellare i log.

## Dalla console

| Comando | Cosa fa |
|---|---|
| `CFS_DIAG_STATUS` | Stato del servizio e del CFS |
| `CFS_DIAG_SUMMARY` | Eventi recenti e cause probabili |
| `CFS_DIAG_SNAPSHOT` | Fotografia della situazione in quel momento |
| `CFS_DIAG_ENABLE` / `CFS_DIAG_DISABLE` | Accende o spegne il servizio (anche all'avvio) |
| `CFS_DIAG_LOG_ON` / `CFS_DIAG_LOG_OFF` | Accende o sospende il registro |
| `CFS_DIAG_AUTORECOVER_ON` / `CFS_DIAG_AUTORECOVER_OFF` | Accende o spegne il recupero USB |
| `CFS_DIAG_CLEAN` | Cancella log e riepilogo |

Sospendere il registro non ferma né il controllo né il recupero.

## Il recupero USB

Se il CFS resta scollegato per almeno **20 secondi** e l'adattatore USB è ancora presente, il servizio prova a riavviarlo. Lo fa solo a stampante **sicuramente ferma**: in attesa, stampa finita, annullata o in errore. Mai durante una stampa o una pausa.

| Limite | Valore |
|---|---|
| Tentativi per evento | 3 |
| Pausa tra un tentativo e l'altro | almeno 60 secondi |
| Tentativi all'ora | 6 |

Il recupero aiuta, ma non garantisce che il CFS torni o che la stampa si salvi. Le cause indicate nel registro sono **probabili**, non una diagnosi certa di un guasto.

## Il registro

Il file principale è:

```text
/usr/data/printer_data/logs/cfs_diag.log
```

Si scarica anche da Fluidd. Togliendo il modulo il servizio si ferma ma il log resta.

!!! note "Camera e CFS"
    Camera e adattatore del CFS usano lo stesso hub USB. Se hai disconnessioni frequenti, puoi provare a spegnere la camera (`CAMERA_OFF`) e vedere se cambia qualcosa. Il ruolo della camera non è dimostrato.
