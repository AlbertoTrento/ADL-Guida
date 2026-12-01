# ADL Script

ADL Script is an **SSH menu** that installs, configures and removes the components of the K1C with CFS: web interfaces, Klipper macros and tools for the CFS. Every option asks for confirmation and, where needed, keeps the original files so you can put them back.

<figure class="foto stretta" markdown>
![The ADL Script main menu](../img/script/menu-principale.png)
<figcaption>The ADL Script main menu</figcaption>
</figure>

## What it adds

| What | What it is for |
|---|---|
| **Moonraker, Fluidd, Mainsail** | Control the printer from the browser |
| **Power Macros** | Print, filament, camera and calibration macros designed for the CFS |
| **Bed Coordinates Fix** | Correct bed coordinates, brush cleaning and mesh area for the K1C with CFS |
| **KAMP** | Mesh and purge line adapted to your parts, with the purge after the CFS has loaded |
| **CFS panel in Fluidd** | The four slots with spool, color, material, humidity and temperature |
| **CFS Custom Filaments** | Your own brands and materials in the CFS database, for spools without RFID |
| **CFS Diagnostics** | Log of CFS disconnections and automatic USB recovery |
| **M600 and external spool** | Manual filament change and printing with the CFS disabled |
| **Camera and timelapse** | Camera adjustments and print videos |
| **Backup** | Configuration archives and a copy on GitHub |
| **ADL Screen** | Installation of the new touch screen |

## Where it comes from

ADL Script comes from Boris's (borferkic) **CFS Power Script**, which in turn derives from Guilouz's **Creality Helper Script** and from Nik-oli's CFS adaptations. The basic tools are the same; ADL Script adds the CFS parts and works together with ADL Screen.

!!! warning "Not together with the Helper Script"
    ADL Script installs into the same folder as the Creality Helper Script (`/usr/data/helper-script`). The two **cannot live side by side**: ADL Script replaces the Helper Script.
