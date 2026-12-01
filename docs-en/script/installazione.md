# Installing ADL Script

## 1. Connect to the printer

On your computer, open a terminal and connect via SSH (see [Before you start](../prima-di-iniziare.md)):

```sh
ssh root@PRINTER_IP
```

## 2. Download and start the script

Copy these two lines, one at a time:

```sh
git clone --depth 1 https://github.com/AlbertoTrento/ADL-Script.git /usr/data/helper-script
sh /usr/data/helper-script/helper.sh
```

The folder must be exactly `/usr/data/helper-script`: the macros look for it there.

!!! info "First start"
    At startup the script checks the firmware, sets up links and permissions, installs the ADL boot animation and logo, and applies the fixes that come with new versions. That is why you should open it **while the printer is idle**.

## 3. Opening it later

After the first start, just type:

```sh
helper
```

## 4. Install the basic services

From the main menu choose `1` for the **[Install]** menu and install, in this order:

1. **1 — Moonraker and Nginx**
2. **2 — Fluidd** (recommended: the CFS panel and the diagnostics are only available there) or **3 — Mainsail**
3. **5 — Klipper Gcode Shell Command**: needed by Power Macros, Buzzer, Camera Support, Git Backup, CFS Diagnostics and CFS Custom Filaments
4. **4 — Entware**: needed by Git Backup, Timelapse, USB camera and remote access

Then open Fluidd in your browser:

```text
http://PRINTER_IP:4408
```

Mainsail, if you chose it, is on port `4409`.

## 5. Recommended modules for the K1C with CFS

| Option | Module | Why |
|---|---|---|
| 6 | Power Macros | Macros for the CFS, filament and end of print |
| 7 | Bed Coordinates Fix | Correct bed coordinates for the K1C with CFS |
| 8 | Klipper Adaptive Meshing & Purging | Adaptive mesh and purge |
| 13 | M600 Support | Manual filament change |
| 20 | CFS Diagnostics | Log of CFS disconnections |
| 21 | CFS Custom Filaments | Your own filaments in the CFS |

Then, from the **[Customize & PowerScreen]** menu: **7 — CFS Panel for Fluidd** and, if you want the new screen, **1 — Install PowerScreen**, which installs ADL Screen (see [Installing ADL Screen](../screen/installazione.md)).

## If you get an SSL error

If `git clone` or the updates give certificate errors, first check the printer's **date and time**: with a wrong clock, HTTPS connections do not work.

## If you already had another script

If Moonraker, Fluidd or Mainsail were installed by another script, remove them first using that script's procedure. It is better to start from a clean configuration.
