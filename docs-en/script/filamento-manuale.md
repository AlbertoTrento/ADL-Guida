# Filament change and external spool

## Printing with the external spool

With the CFS disabled you can print from a spool hung outside. You need **Power Macros** (option 6) and **KAMP** (option 8).

1. Disable the CFS: on ADL Screen choose **External spool** when starting the print, or use the print mode without the CFS.
2. Feed the filament by hand **up to the extruder**.
3. Start the print: at the start, `ADAPT_PURGE_MOD` brings the filament to the nozzle with the CFS firmware commands (`_CARICA_BOBINA_ESTERNA`) and then purges.
4. At the end of the print, the Power Macros skip the CFS cut and retraction (`BOX_END`) and **re-enable the CFS**.

!!! warning "Warning"
    After a print with the external spool the CFS is active again: check the mode before the next print.

`_CARICA_BOBINA_ESTERNA` accepts `TEMP`; if you run it by hand without a temperature it uses 220 °C, during a print it uses the slicer temperature.

## Manual filament change (M600)

**M600 Support** (option 13) adds the `M600` command: you can put it in the slicer at a given layer, or send it by hand.

When `M600` arrives:

1. the print pauses;
2. if **ADL Screen** is installed, its filament change panel opens;
3. otherwise Fluidd or Mainsail show a window with buttons.

| Button | Command | What it does |
|---|---|---|
| UNLOAD FILAMENT | `_UNLOAD_FILAMENT` | Removes the filament |
| LOAD FILAMENT | `_LOAD_FILAMENT` | Loads the new filament |
| PURGE MORE FILAMENT | `_PURGE_MORE` | Extra purge |
| RESUME | `FILAMENT_CHANGE_RESUME` | Resumes the print |
| CANCEL PRINT | `FILAMENT_CHANGE_CANCEL` | Cancels the print |

After changing the spool: **LOAD FILAMENT**, then **RESUME**.

While waiting, the maximum idle time goes up to 900 seconds; after that the nozzle heating may turn off.

!!! danger "Do not use a plain `RESUME` with the nozzle in the purge tray"
    After manual loading the nozzle may stay in the purge tray. The factory `RESUME` may move back diagonally and hit the brush. Use the panel's resume button, `FILAMENT_CHANGE_RESUME` or, on ADL Screen, `PS_RESUME_PRINT`.
