# Tools

<figure class="foto stretta" markdown>
![Tools menu](../img/script/menu-tools.png)
<figcaption>[Tools] menu</figcaption>
</figure>

| Options | What they do |
|---|---|
| 1 – 2 | Block or allow updating the Klipper configuration files when the service restarts |
| 3 | Lets you print G-code files from subfolders |
| 4 – 5 | Turn the camera settings in Moonraker on or off |
| 6 – 8 | Restart Nginx, Moonraker and Klipper |
| 9 | Updates the Entware packages |
| 10 – 11 | Clear cache and logs |
| 12 | Restores a previous firmware |
| 13 | Factory reset |

Do all these operations **while the printer is idle**.

## Restoring a previous firmware (option 12)

1. Copy **a single** `.img` firmware file to the root folder of a USB stick. It must be a firmware suitable for your printer.
2. Insert the USB stick into the printer.
3. Choose option 12 and follow the instructions.

## Factory reset (option 13)

It erases your customizations. After the reset you need to reinstall the script and the modules.
