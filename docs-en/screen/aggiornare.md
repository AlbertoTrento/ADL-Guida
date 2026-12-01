# Update and remove

## Updating

<div class="foto-schermo" markdown>
<figure markdown>
![Update](../img/screen/31-aggiornamenti.png)
<figcaption>Settings › Update</figcaption>
</figure>
</div>

From the screen: **Settings › Update**, then install the new version.

Or from Fluidd: **Settings › Software Updates**.

The update does not open during a print.

!!! tip "Tip"
    ADL Screen uses the ADL Script macros: when you update one, update the other too.

## Removing ADL Screen

From the ADL Script menu: **[Customize & PowerScreen] › 2 — Remove PowerScreen**.

Or via SSH:

```sh
sh /usr/data/powerscreen/reinstall-creality.sh
```

The procedure brings back the Creality screen and services. Then it is a good idea to restart the printer.
