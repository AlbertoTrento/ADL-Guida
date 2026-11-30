# Power Macros e piatto

## Power Macros (voce 6)

Le Power Macros sostituiscono tre file della configurazione di Klipper con versioni pensate per il CFS:

- `gcode_macro.cfg`
- `printer_params.cfg`
- `box.cfg`

I primi originali restano salvati in `/usr/data/helper-script-backup/power-config/`. Se riapplichi il modulo, i tre file vengono sostituiti di nuovo; gli originali salvati restano quelli della prima volta.

!!! info "Caricamento e spurgo del CFS"
    In `box.cfg` il primo caricamento di una stampa spinge **200 mm** di filamento (`Tn_extrude`), utile quando il percorso del filamento è lungo. Le lunghezze di pulizia (`box_first_clean_length`, `box_need_clean_length`, `box_need_clean_length_max`) sono **100 mm**. Caricamento e spurgo sono due cose diverse.

### Le macro in più

| Comando | Cosa fa |
|---|---|
| `CAMERA_OFF` | Spegne la camera |
| `CAMERA_ON` | Riaccende la camera |
| `RELOAD_CAMERA` | Riavvia la camera |
| `PID_HOTEND HOTEND_TEMP=250` | Calibrazione PID dell'ugello alla temperatura indicata |
| `STRESS_TEST` | Sequenza di movimenti; accetta `LOOPS`, `X_ACCEL_MAX`, `Y_ACCEL_MAX` |
| `PS_NOCFS_LOAD_FILAMENT` | Caricamento, spurgo e pulizia a mano, senza CFS |
| `PS_NOCFS_UNLOAD_FILAMENT` | Taglio e ritiro del filamento a mano |
| `PS_NOCFS_CLEAN_BRUSH` | Pulizia dell'ugello sulla spazzola |

A camera spenta il timelapse non registra fotogrammi.

### Descrizioni in italiano

Le macro installate dallo script hanno la descrizione in italiano: è il testo che Fluidd mostra accanto al nome. Nei file già installati cambiano solo le descrizioni originali; quelle scritte a mano restano. Si vedono dal primo riavvio di Klipper dopo l'apertura dello script.

<figure class="foto stretta" markdown>
![Le macro in Fluidd, divise in categorie](../img/script/fluidd-macro.png)
<figcaption>Le macro in Fluidd, divise in categorie</figcaption>
</figure>

In Fluidd le macro si possono dividere in **categorie** (Stampa, CFS, Calibrazione, Camera...) e si possono nascondere quelle che non usi: **Impostazioni › Macro**, oppure l'ingranaggio accanto a ogni categoria nella scheda Macro.

## Bed Coordinates Fix (voce 7)

Corregge in `printer.cfg` i valori del piatto per la K1C con CFS:

| Parte | Valori |
|---|---|
| Asse Y (`[stepper_y]`) | `position_endstop: -0.5`, `position_min: -0.5`, `position_max: 227.5`, `gcode_position_max: 220` |
| Pulizia sulla spazzola | X da 59 a 84, Y 223, lunghezza 25 mm, velocità 70 mm/s |
| Mesh | minimo `1,1`, massimo `220,215` |

Cambia solo quei valori: il resto di `printer.cfg` resta com'è. Alla rimozione rimette i valori originali.

Se lo script trova queste correzioni da rifare all'apertura e la stampante sta stampando, aspetta: le applica alla volta dopo, a stampante ferma, e riavvia Klipper solo se `printer.cfg` è cambiato davvero.

## Altre regolazioni

| Voce | Modulo | Cosa fa |
|---|---|---|
| 9 | Buzzer Support | Aggiunge il comando `BEEP` |
| 10 | Nozzle Cleaning Fan Control | Accende le ventole durante la pulizia dell'ugello (velocità massima 50%) |
| 11 | Save Z-Offset Macros | Salva l'offset Z (`SET_GCODE_OFFSET Z=...` e `Z_ADJUST`) e lo rimette a ogni avvio |
| 12 | Screws Tilt Adjust Support | Con `SCREWS_TILT_CALCULATE` dice quanto girare le viti del piatto; chiede il profilo `k1` o `k1max` |
