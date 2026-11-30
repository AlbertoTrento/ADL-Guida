# OrcaSlicer

Queste impostazioni servono perché spurgo, mesh adattiva, esclusione degli oggetti, anteprima e timelapse funzionino con ADL Script e ADL Screen. Si parte dal profilo **Creality K1C** con CFS di OrcaSlicer e si cambiano le voci qui sotto.

Le impostazioni della stampante si aprono con l'icona di modifica accanto al nome della stampante.

## G-code iniziale

**Impostazioni stampante › G-code macchina › G-code iniziale**. Deve essere esattamente così:

```gcode
START_PRINT EXTRUDER_TEMP=[nozzle_temperature_initial_layer] BED_TEMP=[bed_temperature_initial_layer_single]
T[initial_no_support_extruder]
M204 S2000
ADAPT_PURGE_MOD
```

| Riga | A cosa serve |
|---|---|
| `START_PRINT ...` | Passa alla stampante le temperature del profilo: home, pulizia ugello, mesh |
| `T[initial_no_support_extruder]` | Fa caricare al CFS il primo filamento |
| `M204 S2000` | Accelerazione per l'inizio |
| `ADAPT_PURGE_MOD` | Riporta l'ugello alla temperatura di stampa e fa la **linea di spurgo** |

!!! danger "Senza `ADAPT_PURGE_MOD` lo spurgo non si fa"
    Se manca questa riga la stampa parte senza nessuna linea di spurgo, né adattiva né classica, qualunque cosa sia scelta in Fluidd o sullo schermo. Deve stare **dopo** la riga `T[...]`, nel G-code iniziale: non nel G-code di cambio filamento, che Orca all'inizio esegue solo quando c'è la torre di spurgo.

## G-code di cambio filamento

**Impostazioni stampante › G-code macchina › G-code cambio filamento**:

```gcode
G2 Z{z_after_toolchange + 0.4} I0.86 J0.86 P1 F10000 ; spiral lift a little from second lift
G1 Z{z_after_toolchange} F600
```

Il cambio vero e proprio (`T1`, `T2`...) lo scrive Orca da solo.

## Etichettatura degli oggetti

Serve alla **mesh adattiva**, allo **spurgo vicino al pezzo** e all'**esclusione di un oggetto** dallo schermo.

Nelle impostazioni del **processo**, scheda **Altro**, sezione **Uscita G-code**, attiva tutte e due:

- **Etichetta oggetti** (*Label objects*)
- **Escludi oggetti** (*Exclude objects*)

## Volumi di spurgo tra un colore e l'altro

Il CFS spurga a giri interi: se il volume chiesto da Orca supera circa **240 mm³**, fa **due** giri di spurgo invece di uno.

<figure class="foto stretta" markdown>
![Volumi di spurgo in OrcaSlicer](img/script/orca-volumi-spurgo.png)
<figcaption>Volumi di spurgo: 235 in ogni casella</figcaption>
</figure>

1. In **Preferenze** di Orca disattiva il **calcolo automatico** dei volumi di spurgo.
2. Apri **Volumi di spurgo** (accanto ai filamenti) e scrivi **235** in ogni casella.

È il valore che usiamo noi per tenere un solo giro. Con colori molto diversi (per esempio dal nero al bianco) può servire di più.

## Anteprima del pezzo

Per un'anteprima nitida su ADL Screen, anche a tutto schermo:

**Impostazioni stampante › Base › Miniature G-code** (*G-code thumbnails*):

```text
96x96/PNG, 400x400/PNG
```

Vale per i file preparati da quel momento; quelli già fatti tengono l'anteprima che avevano.

## Timelapse

Perché il timelapse scatti una foto a ogni strato:

**Impostazioni stampante › G-code macchina › G-code cambio strato**:

```gcode
;AFTER_LAYER_CHANGE
;[layer_z]
TIMELAPSE_TAKE_FRAME
```

## Collegamento alla stampante

Per mandare i file direttamente alla stampante, in **Impostazioni stampante › Base › Collegamento**:

| Campo | Valore |
|---|---|
| Tipo di host | **Octo/Klipper** |
| Indirizzo | `IP_DELLA_STAMPANTE:4408` |

## Tempo rimanente

Orca scrive di serie nel G-code la percentuale a tempo (`M73`). ADL Screen la usa per avanzamento e tempo rimanente: lasciala attiva.
