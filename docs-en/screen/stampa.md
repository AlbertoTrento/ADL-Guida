# Home and printing

## The Home

<div class="foto-schermo" markdown>
<figure markdown>
![Home with the temperature graph](../img/screen/01-home-grafico.png)
<figcaption>Home with the temperature graph</figcaption>
</figure>
<figure markdown>
![Home with a print in progress](../img/screen/02-home-stampa.png)
<figcaption>Home during a print</figcaption>
</figure>
<figure markdown>
![Setting the temperature](../img/screen/03-home-temperatura.png)
<figcaption>Setting a temperature</figcaption>
</figure>
</div>

From the Home you see the nozzle, bed and chamber temperatures, with the graph, and you can reach all the other pages. Tap a temperature to change it.

During a print, the **speed** button on the Home switches on the fly between **Slow** (50%), **Standard** (100%) and **Fast** (125%).

## Starting a print

1. Prepare the G-code with the slicer and send it to the printer (from OrcaSlicer or by uploading it in Fluidd), or put it on a USB drive.
2. Open the **files** page, choose **Local** or **USB** and tap the file.
3. Press **Print**.
4. Choose, if available:
    - the **mesh**: off, adaptive or full;
    - the **adaptive purge**;
    - the filament from the **CFS** or from the **External spool**.
5. Press **Start**.

<div class="foto-schermo" markdown>
<figure markdown>
![Starting the print](../img/screen/33-avvia-stampa.png)
<figcaption>Starting the print: mesh, purge and filament</figcaption>
</figure>
</div>

With the **external spool**, first feed the filament up to the extruder: the ADL Script macros take care of loading it to the nozzle and purging.

The mesh and purge choices appear only if the KAMP macros are installed. The screen chooses the source with `BOX_ENABLE_CFS_PRINT ENABLE=1` (CFS) or `ENABLE=0` (external spool).

## During the print

<div class="foto-schermo" markdown>
<figure markdown>
![Print Status](../img/screen/04-stato-stampa.png)
<figcaption>Print Status</figcaption>
</figure>
<figure markdown>
![Print Status during a print](../img/screen/34-stato-stampa-in-stampa.png)
<figcaption>Print Status with the part in progress</figcaption>
</figure>
</div>

On the **Print Status** page you find progress, remaining time, temperatures and file details. You can:

- **pause**, **resume** or **cancel**;
- **exclude an object** that came out badly, with large buttons and text (the objects must be labeled in the G-code);
- tap the **preview** to see it full screen, and tap it again to close it;
- adjust speed, flow, Z offset and Pressure Advance.

### Remaining time

Percentage and remaining time follow what OrcaSlicer writes in the G-code (the `M73` command, on by default). At the start the slicer's estimate is used, then the screen corrects it with the real pace of the print. With files without `M73` the estimate is less accurate.

### Sharper preview

For a sharp preview even full screen, see [OrcaSlicer › Preview](../orca.md#anteprima-del-pezzo).

## Pause and filament change

During a pause there is the **manual filament change**: load, remove, purge and resume from the screen. See also [Filament change and external spool](../script/filamento-manuale.md).

!!! danger "Resume from the screen"
    After a manual load, the nozzle may stay in the purge bucket. Resume with the screen button (`PS_RESUME_PRINT`), **not** with a plain `RESUME` from Fluidd or the console: that one may move back diagonally and hit the brush.
