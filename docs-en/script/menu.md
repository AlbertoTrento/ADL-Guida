# The menus

Type the number of the option and press **Enter**. Every operation asks for confirmation. In the submenus, `b` goes back to the main menu and `q` quits. The script version is shown at the bottom right.

<figure class="foto stretta" markdown>
![Main menu](../img/script/menu-principale.png)
<figcaption>Main menu</figcaption>
</figure>

| Menu | What it is for |
|---|---|
| **[Install]** | Installs the 21 modules; some options let you reapply the configuration |
| **[Remove]** | Removes the modules and, where applicable, puts back the original files |
| **[Customize & PowerScreen]** | ADL Screen, Creality web interface, logos, ADL theme and Fluidd CFS panel |
| **[Backup & Restore]** | Archives of the Klipper configuration and the Moonraker database |
| **[Tools]** | Maintenance: services, camera, cache, logs, firmware and reset |
| **[Information]** | Status of the installed components |

## Install

<figure class="foto stretta" markdown>
![Install menu](../img/script/menu-install.png)
<figcaption>[Install] menu</figcaption>
</figure>

| No. | Module | What it is for | Needs first |
|---|---|---|---|
| 1 | Moonraker and Nginx | Services for the web interfaces | — |
| 2 | Fluidd | Web interface on port 4408, with CFS panel | 1 |
| 3 | Mainsail | Web interface on port 4409 | 1 |
| 4 | Entware | Package manager for the other modules | — |
| 5 | Klipper Gcode Shell Command | Lets macros run scripts | — |
| 6 | Power Macros | Print, filament, camera and calibration macros | 5 |
| 7 | Bed Coordinates Fix | Y coordinates, brush and mesh area for the K1C with CFS | — |
| 8 | Klipper Adaptive Meshing & Purging | Adaptive mesh and purge | — |
| 9 | Buzzer Support | Sound with the `BEEP` command | 5 |
| 10 | Nozzle Cleaning Fan Control | Fans during nozzle cleaning | — |
| 11 | Save Z-Offset Macros | The Z offset is kept after restarts | — |
| 12 | Screws Tilt Adjust Support | Guidance for adjusting the bed screws | — |
| 13 | M600 Support | Manual filament change | — |
| 14 | Git Backup | Copy of the configuration on GitHub | 4, 5 |
| 15 | Moonraker Timelapse | Print videos | 4 |
| 16 | Camera Support | Camera adjustments and USB camera | 5 (and 4 for USB) |
| 17 | OctoEverywhere | Remote access | 1, 2 or 3, 4 |
| 18 | Moonraker Obico | Remote access and failure detection | 1, 2 or 3, 4 |
| 19 | Mobileraker Companion | Phone notifications with Mobileraker | 1, 2 or 3, 4 |
| 20 | CFS Diagnostics | Disconnection log and USB recovery | 5 |
| 21 | CFS Custom Filaments | Your own filaments in the CFS database | 5 |

The menu warns you if something it needs first is missing.

## Remove

<figure class="foto stretta" markdown>
![Remove menu](../img/script/menu-remove.png)
<figcaption>[Remove] menu</figcaption>
</figure>

It has the same options as the Install menu. Each removal only affects that module and puts back the files or values the module had changed; it does not return the whole printer to how it was. Some modules cannot be removed while others use them: for example, Gcode Shell Command is needed by the diagnostics and the custom filaments.

## Customize & PowerScreen

<figure class="foto stretta" markdown>
![Customize menu](../img/script/menu-customize.png)
<figcaption>[Customize & PowerScreen] menu</figcaption>
</figure>

| No. | Option | What it does |
|---|---|---|
| 1 | Install PowerScreen | Installs **ADL Screen** (the menu still uses the old name) |
| 2 | Remove PowerScreen | Removes ADL Screen and puts back the Creality screen |
| 3 | Remove Creality Web Interface | Removes the Creality web interface (needs Fluidd or Mainsail) |
| 4 | Restore Creality Web Interface | Puts back the Creality web interface |
| 5 | Install Creality Dynamic Logos for Fluidd | Creality logos in Fluidd |
| 6 | Install ADL Theme for Fluidd | ADL theme: ADL logo and red color |
| 7 | Install CFS Panel for Fluidd | [CFS panel](pannello-cfs.md) in Fluidd |
| 8 | Remove CFS Panel for Fluidd | Removes the CFS panel |

## Backup & Restore

<figure class="foto stretta" markdown>
![Backup menu](../img/script/menu-backup.png)
<figcaption>[Backup & Restore] menu</figcaption>
</figure>

See [Backup and Git Backup](backup.md).

## Tools

<figure class="foto stretta" markdown>
![Tools menu](../img/script/menu-tools.png)
<figcaption>[Tools] menu</figcaption>
</figure>

See [Tools](strumenti.md).
