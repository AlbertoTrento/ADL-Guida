# ADL Script and ADL Screen Guide

This guide explains step by step how to install and use **ADL Script** and **ADL Screen** on the **Creality K1C with CFS**.

<div class="grid cards" markdown>

-   :material-console: **ADL Script**

    ---

    The SSH menu that installs and manages Moonraker, Fluidd, the macros, KAMP, the CFS panel in Fluidd, custom filaments, CFS diagnostics and much more.

    [:octicons-arrow-right-24: Go to ADL Script](script/index.md)

-   :material-gesture-tap: **ADL Screen**

    ---

    The new interface for the printer's touch screen: printing, CFS, external spool, adjustments and calibrations from the display.

    [:octicons-arrow-right-24: Go to ADL Screen](screen/index.md)

</div>

## Where to start

1. Read **[Before you start](prima-di-iniziare.md)**: what you need and how to enable root access.
2. Install **[ADL Script](script/installazione.md)** and, from its menu, the basic services.
3. Install **[ADL Screen](screen/installazione.md)**, if you want the new touch screen.
4. Set up **[OrcaSlicer](orca.md)**: without the right start G-code, the purge does not run.

!!! tip "The guide as a PDF"
    The whole guide is also available as a single PDF file to download and print: **[Download the PDF](ADL-Guide.pdf)**.

## How they work together

ADL Script and ADL Screen work together. The screen uses the macros installed by the script, for example to load the external spool or for the adaptive purge. So it is best to install both and keep them updated together.

| | ADL Script | ADL Screen |
|---|---|---|
| What it is | SSH menu with the modules for the printer | Interface for the touch screen |
| Used from | Computer, via SSH, and from Fluidd | Printer display |
| Updated from | Opening the script or Fluidd | Settings › Update or Fluidd |
| Code | [AlbertoTrento/ADL-Script](https://github.com/AlbertoTrento/ADL-Script) | [AlbertoTrento/ADL-Screen](https://github.com/AlbertoTrento/ADL-Screen) |
