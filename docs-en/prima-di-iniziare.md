# Before you start

## What you need

- A **Creality K1C with CFS** and the CFS firmware (version 2.x). ADL Script and ADL Screen are developed and tested on version **2.3.5.34**.
- **Root access** enabled on the printer (see below).
- A computer on the same network as the printer, with an **SSH client**.
- The printer's **IP address**.
- The printer connected to the **Internet**, with the correct date and time: they are needed to download scripts, components and updates.

!!! warning "Other printers"
    The script recognizes the whole K1 family, but the CFS parts (bed coordinates, macros, panel, diagnostics) are made for the **K1C with CFS**. When it opens, the script checks the firmware: if it does not find the CFS firmware, it warns you and asks whether to continue.

## Enabling root access

On the original Creality screen:

1. Open **Settings** and look for the **root account** option (*Root account information*).
2. Read the warning and confirm.
3. Wait for the countdown to end: root access is now enabled.

The credentials are the ones shown on the screen. On the K1 they are usually user `root` and password `creality_2023`.

!!! note "Note"
    Root access is enabled **from the Creality screen**. If ADL Screen is already installed, the Creality screen is gone, but root access stays enabled.

## Finding the IP address

The address is in the screen's network settings (Wi-Fi or wired network). It looks something like `192.168.1.50`.

!!! tip "Tip"
    It is a good idea to give the printer a **fixed address** from your router (DHCP reservation). That way the address does not change, and Fluidd, OrcaSlicer and SSH always find it in the same place.

## Connecting via SSH

On Windows 10 and 11 the SSH client is already there. Open **PowerShell** or **Terminal** and type, using your printer's address:

```sh
ssh root@PRINTER_IP
```

The first time, the computer asks whether to trust the printer: type `yes`. Then type the password. Nothing appears while you type it: this is normal.

On macOS and Linux the command is the same, from the Terminal. You can also use programs like PuTTY or MobaXterm.

## A rule that always applies

Installs, removals, updates and restarts are done **while the printer is idle**: no prints, heating, homing or calibrations in progress.
