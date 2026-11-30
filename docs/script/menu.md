# I menu

Si scrive il numero della voce e si preme **Invio**. Ogni operazione chiede conferma. Nei sottomenu `b` torna al menu principale e `q` esce. In basso a destra c'è la versione dello script.

<figure class="foto stretta" markdown>
![Menu principale](../img/script/menu-principale.png)
<figcaption>Menu principale</figcaption>
</figure>

| Menu | A cosa serve |
|---|---|
| **[Install]** | Installa i 21 moduli; alcune voci permettono di riapplicare la configurazione |
| **[Remove]** | Toglie i moduli e, dove previsto, rimette i file originali |
| **[Customize & PowerScreen]** | ADL Screen, interfaccia web Creality, loghi, tema ADL e pannello CFS di Fluidd |
| **[Backup & Restore]** | Archivi della configurazione Klipper e del database Moonraker |
| **[Tools]** | Manutenzione: servizi, camera, cache, log, firmware e reset |
| **[Information]** | Stato dei componenti installati |

## Install

<figure class="foto stretta" markdown>
![Menu Install](../img/script/menu-install.png)
<figcaption>Menu [Install]</figcaption>
</figure>

| N. | Modulo | A cosa serve | Serve prima |
|---|---|---|---|
| 1 | Moonraker and Nginx | Servizi per le interfacce web | — |
| 2 | Fluidd | Interfaccia web sulla porta 4408, con pannello CFS | 1 |
| 3 | Mainsail | Interfaccia web sulla porta 4409 | 1 |
| 4 | Entware | Gestore dei pacchetti per gli altri moduli | — |
| 5 | Klipper Gcode Shell Command | Permette alle macro di lanciare script | — |
| 6 | Power Macros | Macro di stampa, filamento, camera e calibrazione | 5 |
| 7 | Bed Coordinates Fix | Coordinate Y, spazzola e area mesh per la K1C con CFS | — |
| 8 | Klipper Adaptive Meshing & Purging | Mesh e spurgo adattivi | — |
| 9 | Buzzer Support | Suono con il comando `BEEP` | 5 |
| 10 | Nozzle Cleaning Fan Control | Ventole durante la pulizia dell'ugello | — |
| 11 | Save Z-Offset Macros | L'offset Z resta dopo i riavvii | — |
| 12 | Screws Tilt Adjust Support | Indicazioni per regolare le viti del piatto | — |
| 13 | M600 Support | Cambio filamento manuale | — |
| 14 | Git Backup | Copia della configurazione su GitHub | 4, 5 |
| 15 | Moonraker Timelapse | Video della stampa | 4 |
| 16 | Camera Support | Regolazioni camera e camera USB | 5 (e 4 per USB) |
| 17 | OctoEverywhere | Accesso remoto | 1, 2 o 3, 4 |
| 18 | Moonraker Obico | Accesso remoto e controllo errori | 1, 2 o 3, 4 |
| 19 | Mobileraker Companion | Notifiche sul telefono con Mobileraker | 1, 2 o 3, 4 |
| 20 | CFS Diagnostics | Registro delle disconnessioni e recupero USB | 5 |
| 21 | CFS Custom Filaments | Filamenti tuoi nel database del CFS | 5 |

Il menu avvisa se manca qualcosa che serve prima.

## Remove

<figure class="foto stretta" markdown>
![Menu Remove](../img/script/menu-remove.png)
<figcaption>Menu [Remove]</figcaption>
</figure>

Ha le stesse voci del menu Install. Ogni rimozione riguarda solo quel modulo e rimette i file o i valori che il modulo aveva cambiato; non riporta tutta la stampante com'era. Alcuni moduli non si possono togliere finché altri li usano: per esempio Gcode Shell Command serve alla diagnostica e ai filamenti personalizzati.

## Customize & PowerScreen

<figure class="foto stretta" markdown>
![Menu Customize](../img/script/menu-customize.png)
<figcaption>Menu [Customize & PowerScreen]</figcaption>
</figure>

| N. | Voce | Cosa fa |
|---|---|---|
| 1 | Install PowerScreen | Installa **ADL Screen** (il nome nel menu è rimasto quello vecchio) |
| 2 | Remove PowerScreen | Toglie ADL Screen e rimette lo schermo Creality |
| 3 | Remove Creality Web Interface | Toglie l'interfaccia web Creality (serve Fluidd o Mainsail) |
| 4 | Restore Creality Web Interface | Rimette l'interfaccia web Creality |
| 5 | Install Creality Dynamic Logos for Fluidd | Loghi Creality in Fluidd |
| 6 | Install ADL Theme for Fluidd | Tema ADL: logo ADL e colore rosso |
| 7 | Install CFS Panel for Fluidd | [Pannello CFS](pannello-cfs.md) in Fluidd |
| 8 | Remove CFS Panel for Fluidd | Toglie il pannello CFS |

## Backup & Restore

<figure class="foto stretta" markdown>
![Menu Backup](../img/script/menu-backup.png)
<figcaption>Menu [Backup & Restore]</figcaption>
</figure>

Vedi [Backup e Git Backup](backup.md).

## Tools

<figure class="foto stretta" markdown>
![Menu Tools](../img/script/menu-tools.png)
<figcaption>Menu [Tools]</figcaption>
</figure>

Vedi [Strumenti](strumenti.md).
