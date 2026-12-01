# Basic services

These are the first modules to install: without them the other options do not work.

## Moonraker and Nginx (option 1)

**Moonraker** is the bridge between Klipper and the web interfaces, OrcaSlicer, ADL Screen and the phone apps. **Nginx** is the web server that serves Fluidd and Mainsail. They are installed together.

## Fluidd (option 2) and Mainsail (option 3)

These are the web interfaces for controlling the printer from the browser:

| Interface | Address |
|---|---|
| Fluidd | `http://PRINTER_IP:4408` |
| Mainsail | `http://PRINTER_IP:4409` |

You can install both. The **CFS panel** and the **CFS diagnostics** window are only available in **Fluidd**.

!!! tip "Updating Fluidd"
    A Fluidd update replaces its whole folder and removes the CFS panel and the ADL logo. If they were installed, the printer puts them back by itself at every power-on, and the script does so every time it opens: you do not need to do anything.

## Entware (option 4)

It is the package manager that some modules use to download programs: Git Backup, Moonraker Timelapse, USB camera and remote access.

## Klipper Gcode Shell Command (option 5)

It lets Klipper macros run small programs on the printer. It is needed by: Power Macros, Buzzer Support, Camera Support, Git Backup, CFS Diagnostics and CFS Custom Filaments. It is a good idea to install it right away.

## Remote access (options 17, 18, 19)

| Option | Service |
|---|---|
| 17 | **OctoEverywhere**: access to the printer from outside your home |
| 18 | **Moonraker Obico**: remote access and print failure detection |
| 19 | **Mobileraker Companion**: notifications for the Mobileraker app on your phone |

They require Moonraker, Fluidd or Mainsail, and Entware. After installing, follow the prompts of the service you chose, which has its own terms.
