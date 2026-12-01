# Installing ADL Screen

## Before installing

- [ADL Script](../script/installazione.md) installed, with **Moonraker and Nginx** (option 1).
- From the ADL Script **[Install]** menu, at least:
    - **6 — Power Macros**
    - **8 — Klipper Adaptive Meshing & Purging**
- The printer connected to the Internet and **idle**: no prints, heating, homing or calibrations.

!!! warning "What changes on the printer"
    The installation turns off the Creality screen and disables **Creality Cloud**, the **Creality Print** LAN connection and **OTA firmware updates**. Before going ahead it shows a warning and asks you to confirm. You can always go back: see [Update and remove](aggiornare.md).

## Method 1: from the ADL Script menu (recommended)

1. Open the script with `helper`.
2. Choose **[Customize & PowerScreen]**, then **1 — Install PowerScreen**.
3. Read the warning and confirm.
4. Choose the **nightly** channel: it is the one with the published versions.
5. Wait for it to finish: the screen restarts with ADL Screen.

## Method 2: direct installer

Connect to the printer via SSH and type:

```sh
wget --no-check-certificate -O /tmp/powerscreen-installer.sh https://raw.githubusercontent.com/AlbertoTrento/ADL-Screen/main/installer.sh
sh /tmp/powerscreen-installer.sh nightly
```

## What the installer does

- Downloads the package from the [ADL Screen releases](https://github.com/AlbertoTrento/ADL-Screen/releases).
- Installs to `/usr/data/powerscreen`.
- Saves the Creality originals to `/usr/data/powerscreen-backup`.
- Sets up the service, modules and macros.
- Registers ADL Screen in the Moonraker updates, so it can also be updated from Fluidd.
- Restarts Klipper and the screen.

The internal `powerscreen` names have stayed as they were, so existing installations do not break.
