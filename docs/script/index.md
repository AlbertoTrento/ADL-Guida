# ADL Script

ADL Script è un **menu SSH** che installa, configura e rimuove i componenti della K1C con CFS: interfacce web, macro Klipper e strumenti per il CFS. Ogni voce chiede conferma e, dove serve, conserva gli originali per poterli rimettere.

<figure class="foto stretta" markdown>
![Il menu principale di ADL Script](../img/script/menu-principale.png)
<figcaption>Il menu principale di ADL Script</figcaption>
</figure>

## Cosa aggiunge

| Cosa | A cosa serve |
|---|---|
| **Moonraker, Fluidd, Mainsail** | Controllare la stampante dal browser |
| **Power Macros** | Macro di stampa, filamento, camera e calibrazione pensate per il CFS |
| **Bed Coordinates Fix** | Coordinate del piatto, pulizia sulla spazzola e area della mesh giuste per la K1C con CFS |
| **KAMP** | Mesh e linea di spurgo adattate ai pezzi, con lo spurgo dopo il caricamento del CFS |
| **Pannello CFS in Fluidd** | I quattro slot con bobina, colore, materiale, umidità e temperatura |
| **CFS Custom Filaments** | Marche e materiali tuoi nel database del CFS, per le bobine senza RFID |
| **CFS Diagnostics** | Registro delle disconnessioni del CFS e recupero USB automatico |
| **M600 e bobina esterna** | Cambio filamento manuale e stampa con il CFS escluso |
| **Camera e timelapse** | Regolazioni della camera e video della stampa |
| **Backup** | Archivi della configurazione e copia su GitHub |
| **ADL Screen** | Installazione del nuovo schermo touch |

## Da dove viene

ADL Script nasce dal **CFS Power Script** di Boris (borferkic), che a sua volta deriva dal **Creality Helper Script** di Guilouz e dagli adattamenti per il CFS di Nik-oli. Gli strumenti di base sono gli stessi; ADL Script aggiunge le parti per il CFS e la gestione insieme ad ADL Screen.

!!! warning "Non insieme all'Helper Script"
    ADL Script si installa nella stessa cartella del Creality Helper Script (`/usr/data/helper-script`). I due **non possono stare insieme**: ADL Script prende il posto dell'Helper Script.
