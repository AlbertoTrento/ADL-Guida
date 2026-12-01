# ADL Screen

ADL Screen is the new interface for the **original touch screen** of the K1C with CFS. It replaces the Creality screen and puts on the display what you usually need Fluidd or the console for: choosing the filament, starting files, temperatures, motion, adjustments and calibrations.

<figure class="foto" markdown>
![ADL Screen Home](../img/screen/01-home-grafico.png)
<figcaption>The Home with the temperature graph</figcaption>
</figure>

## What you can do from the screen

| Feature | Where |
|---|---|
| Start a print choosing mesh, purge and CFS or external spool | [Home and printing](stampa.md) |
| Follow the print, pause it, exclude an object | [Home and printing](stampa.md) |
| Move the axes, load and remove filament, adjust the fans | [Motion, filament and fans](controlli.md) |
| Files on the printer and on USB, print history | [Files and history](file.md) |
| CFS slots and external spool | [CFS](cfs.md) |
| Mesh, Input Shaper, belts, PID, TMC drivers, console | [Calibrations and tools](calibrazioni.md) |
| Language, Wi-Fi, screen, updates | [Settings](impostazioni.md) |

## What you need

- K1C with CFS firmware, root access and the original screen.
- Klipper and Moonraker installed: with [ADL Script](../script/installazione.md) they are options 1 and 2 of the Install menu.
- The ADL Script macros: **Power Macros** (option 6) and **KAMP** (option 8). Without them the screen opens, but external spool loading and adaptive purge are not complete.

ADL Screen exists only for the K1C with CFS: there are no versions for other printers, Android or Raspberry Pi.

## Where it comes from

ADL Screen is a modified version of **PowerScreen** by Boris Fernández, which in turn derives from **GuppyScreen** by ballaswag.
