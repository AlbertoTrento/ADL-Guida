# Camera e timelapse

## Accendere e spegnere la camera

Con le **Power Macros** ci sono tre comandi:

| Comando | Cosa fa |
|---|---|
| `CAMERA_OFF` | Spegne la camera |
| `CAMERA_ON` | La riaccende |
| `RELOAD_CAMERA` | La riavvia |

A camera spenta il timelapse non registra fotogrammi.

## Camera Support (voce 16)

Aggiunge le regolazioni dell'immagine e propone il supporto per una camera USB (che richiede anche **Entware**). Serve prima **Klipper Gcode Shell Command**.

`CAM_SETTINGS` mostra le impostazioni attuali. Ogni regolazione è un comando `CAM_` con il suo valore, per esempio:

```gcode
CAM_BRIGHTNESS BRIGHTNESS=0
CAM_CONTRAST CONTRAST=32
```

| Regolazione | Valori |
|---|---|
| `BRIGHTNESS` | da -64 a 64 |
| `CONTRAST` | da 0 a 64 |
| `SATURATION` | da 0 a 128 |
| `HUE` | da -40 a 40 |
| `WHITE_BALANCE_TEMPERATURE_AUTO` | 0 spento, 1 acceso |
| `WHITE_BALANCE_TEMPERATURE` | da 2800 a 6500 |
| `GAMMA` | da 72 a 500 |
| `GAIN` | da 0 a 100 |
| `SHARPNESS` | da 0 a 6 |
| `BACKLIGHT_COMPENSATION` | da 0 a 2 |
| `POWER_LINE_FREQUENCY` | da 0 a 2 |
| `EXPOSURE_AUTO` | 1 manuale, 3 automatica |
| `EXPOSURE_AUTO_PRIORITY` | 0 spento, 1 acceso |

I valori sono quelli della camera originale; un'altra camera può avere regolazioni diverse.

## Timelapse (voce 15)

**Moonraker Timelapse** registra un fotogramma per strato e alla fine crea il video. Serve **Entware** e una camera che funziona.

| Comando | Cosa fa |
|---|---|
| `GET_TIMELAPSE_SETUP` | Mostra le impostazioni |
| `TIMELAPSE_TAKE_FRAME` | Scatta un fotogramma |
| `TIMELAPSE_RENDER` | Crea il video |

Perché scatti a ogni strato, lo slicer deve mandare `TIMELAPSE_TAKE_FRAME` al cambio strato: vedi [OrcaSlicer](../orca.md#timelapse). I video si guardano e si scaricano da Fluidd.
