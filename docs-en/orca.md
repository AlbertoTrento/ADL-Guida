# OrcaSlicer

These settings are needed so that purge, adaptive mesh, object exclusion, preview and timelapse work with ADL Script and ADL Screen. Start from OrcaSlicer's **Creality K1C** profile with CFS and change the options below.

The printer settings open with the edit icon next to the printer name.

## Start G-code { #g-code-iniziale }

**Printer settings › Machine G-code › Machine start G-code**. It must be exactly like this:

```gcode
START_PRINT EXTRUDER_TEMP=[nozzle_temperature_initial_layer] BED_TEMP=[bed_temperature_initial_layer_single]
T[initial_no_support_extruder]
M204 S2000
ADAPT_PURGE_MOD
```

| Line | What it does |
|---|---|
| `START_PRINT ...` | Passes the profile temperatures to the printer: homing, nozzle cleaning, mesh |
| `T[initial_no_support_extruder]` | Makes the CFS load the first filament |
| `M204 S2000` | Acceleration for the start |
| `ADAPT_PURGE_MOD` | Brings the nozzle back to printing temperature and draws the **purge line** |

!!! danger "Without `ADAPT_PURGE_MOD` there is no purge"
    If this line is missing, the print starts without any purge line, neither adaptive nor classic, whatever is selected in Fluidd or on the screen. It must go **after** the `T[...]` line, in the start G-code: not in the change filament G-code, which Orca runs at the start only when there is a prime tower.

## Change filament G-code

**Printer settings › Machine G-code › Change filament G-code**:

```gcode
G2 Z{z_after_toolchange + 0.4} I0.86 J0.86 P1 F10000 ; spiral lift a little from second lift
G1 Z{z_after_toolchange} F600
```

Orca writes the actual change (`T1`, `T2`...) by itself.

## Object labeling

It is needed for the **adaptive mesh**, the **purge next to the part** and **excluding an object** from the screen.

In the **process** settings, **Others** tab, **G-code output** section, turn on both:

- **Label objects**
- **Exclude objects**

## Flushing volumes between colors { #volumi-di-spurgo-tra-un-colore-e-laltro }

The CFS purges in full rounds: if the volume requested by Orca goes over about **240 mm³**, it does **two** purge rounds instead of one.

<figure class="foto stretta" markdown>
![Flushing volumes in OrcaSlicer](img/script/orca-volumi-spurgo.png)
<figcaption>Flushing volumes: 235 in every box</figcaption>
</figure>

1. In Orca's **Preferences**, turn off the **automatic calculation** of flushing volumes.
2. Open **Flushing volumes** (next to the filaments) and type **235** in every box.

This is the value we use to keep a single round. With very different colors (for example from black to white) you may need more.

## Part preview { #anteprima-del-pezzo }

For a sharp preview on ADL Screen, even full screen:

**Printer settings › Basic information › G-code thumbnails**:

```text
96x96/PNG, 400x400/PNG
```

This applies to files sliced from then on; files already made keep the preview they had.

## Timelapse { #timelapse }

To make the timelapse take a photo at every layer:

**Printer settings › Machine G-code › Layer change G-code**:

```gcode
;AFTER_LAYER_CHANGE
;[layer_z]
TIMELAPSE_TAKE_FRAME
```

## Connecting to the printer

To send files straight to the printer, in **Printer settings › Basic information › Connection**:

| Field | Value |
|---|---|
| Host type | **Octo/Klipper** |
| Address | `PRINTER_IP:4408` |

## Remaining time

By default, Orca writes the time-based percentage (`M73`) into the G-code. ADL Screen uses it for progress and remaining time: leave it on.
