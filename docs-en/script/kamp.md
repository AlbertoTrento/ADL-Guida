# Mesh and purge (KAMP)

**Klipper Adaptive Meshing & Purging** (option 8) probes the bed only where the parts are and draws the purge line close to the part. On the K1C with CFS the purge starts **after** the CFS has loaded the filament.

## What happens when the print starts

1. `START_PRINT` receives the temperatures from the slicer (`EXTRUDER_TEMP`, `BED_TEMP`).
2. Homing, nozzle cleaning at the print temperatures, bed mesh.
3. The slicer asks for the filament (`T0`, `T1`...): the CFS loads it.
4. `ADAPT_PURGE_MOD` brings the nozzle back to the print temperature, waits for it to get there and draws the purge line.

## What to set in the slicer

Without these settings **the purge does not start**:

- **Object labeling** turned on (in OrcaSlicer: *Exclude objects* / *Label objects*).
- The printer's **start G-code** must call `ADAPT_PURGE_MOD` **after** the filament change.

For OrcaSlicer, the correct start G-code is:

```gcode
START_PRINT EXTRUDER_TEMP=[nozzle_temperature_initial_layer] BED_TEMP=[bed_temperature_initial_layer_single]
T[initial_no_support_extruder]
M204 S2000
ADAPT_PURGE_MOD
```

All the details are on the [OrcaSlicer](../orca.md) page.

!!! danger "Do not put `ADAPT_PURGE_MOD` before the filament change"
    At the start, the filament may not have reached the nozzle yet: the purge must happen after the CFS has loaded it.

## Choosing mesh and purge

From the Fluidd console, or from the macro list:

| Command | Choices |
|---|---|
| `KAMP_BED_MESH_SETTINGS` | **Adaptive** mesh (only the area of the parts), **full** mesh, or **no** new mesh |
| `KAMP_PURGE_LINE_SETTINGS` | **Adaptive** purge (close to the part) or **classic** purge (the Creality line) |

A window with buttons opens. Your choice stays saved even after a restart (`Helper-Script/variables.cfg`).

!!! note "Note"
    Adaptive or classic purge chooses **how** the purge is done, not **whether** it is done: in both cases `ADAPT_PURGE_MOD` does it. If the slicer does not call it, neither one starts.

With the non-adaptive mesh the `default` profile is used; if no mesh is saved, the printer makes a full one.

## Temperatures during cleaning

The nozzle cleaning at the start uses the print temperature. The bed is brought to at least 50 °C, but if it is already hotter it stays as it is, so it does not wait for it to cool down; never above the print temperature.

## PrusaSlicer

During installation the script also offers the macros PrusaSlicer needs.
