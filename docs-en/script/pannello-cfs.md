# CFS panel in Fluidd

<figure class="foto" markdown>
![Fluidd with the ADL theme](../img/script/fluidd-dashboard.png)
<figcaption>Fluidd with the ADL theme</figcaption>
</figure>

The panel shows the CFS inside Fluidd: the four slots with the spool drawn in the filament color, the material, the loaded slot, the remaining filament, and the humidity and temperature of the box.

## Installing the panel

1. Open the script and choose **[Customize & PowerScreen]**.
2. Choose **7 — Install CFS Panel for Fluidd** and confirm.
3. Reload the Fluidd page in your browser.

The same option also reinstalls it; option **8** removes it.

## What you see

<figure class="foto" markdown>
![The CFS panel in Fluidd](../img/script/fluidd-pannello-cfs.png)
<figcaption>The CFS panel in Fluidd</figcaption>
</figure>

- **Four slots** with the spool drawn as on ADL Screen, in the filament color. Empty slots show the spool without filament, so you can tell them apart from spools without RFID.
- **Material and brand** of each spool, and the **slot loaded** at that moment.
- **Remaining filament**, when the CFS reports it.
- **Humidity and temperature** of the box.

The panel talks to Moonraker and does not need the Creality web server. It follows the language chosen in Fluidd: Italian or English.

## Editing a spool

<figure class="foto stretta" markdown>
![Editing a spool](../img/script/fluidd-modifica-bobina.png)
<figcaption>The spool editing window</figcaption>
</figure>

1. Click the spool.
2. Choose **brand**, **material** and **filament**, then the **color**: one of the ready-made colors or your own code.
3. Press **Save**: the panel sends the command to the CFS and checks that it took it.

The material list includes **all the printer's filaments**, not just Creality and Generic. With [CFS Custom Filaments](filamenti.md) it also includes the ones you add yourself, and the printer updates the list at every power-on and after every filament added or removed.

Editing is blocked during a print or a pause.

## Refresh slots

The **REFRESH SLOTS** button (*AGGIORNA SLOT* when Fluidd is in Italian) asks the CFS to re-read the slots (`BOX_INFO_REFRESH`). The CFS moves the filament in each slot a little to check whether there is a spool and to read the RFID tag. Use it when you remove or insert a spool and the panel has not noticed.

It cannot be used during a print or a pause, and it does not appear when the CFS is disconnected.

## Moving the panel

You can detach the panel, drag it into a floating window and dock it again. Position and state stay saved in the browser.

## After a Fluidd update

A Fluidd update removes the panel and the ADL logo. The printer puts them back by itself at every power-on, and the script does so every time it opens. If the panel is missing, open the script once or use option **7** again.
