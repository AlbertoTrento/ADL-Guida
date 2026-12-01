# Common problems

??? question "The print starts without the purge line"
    Almost always `ADAPT_PURGE_MOD` is missing from OrcaSlicer's **start G-code**, or it ended up in the change filament G-code. Set the start G-code back as shown in [OrcaSlicer](orca.md#g-code-iniziale) and slice the file again: files already exported stay without a purge.

    Adaptive or classic purge (`KAMP_PURGE_LINE_SETTINGS`) only changes the type of line: it does not turn the purge on or off.

??? question "Two purge rounds at every color change"
    Orca's flushing volume goes over about 240 mm³. Turn off the automatic calculation and put 235 in every box: see [Flushing volumes](orca.md#volumi-di-spurgo-tra-un-colore-e-laltro).

??? question "The CFS panel or the ADL logo has disappeared from Fluidd"
    This happens after a Fluidd update, which replaces its whole folder. The printer puts them back by itself at the next power-on; otherwise open the script once (`helper`) or reinstall the panel from **[Customize & PowerScreen] › 7**. Then reload the browser page.

??? question "Fluidd logo or themes do not show (error 403)"
    The web server could not read some copied files. Newer versions of the script fix this by themselves: update the script and open it once, then clear the browser cache.

??? question "The new filament does not show on the screen"
    After you add a filament with CFS Custom Filaments, the printer restarts by itself after 15 seconds: wait for the restart. If it was printing at that moment, the restart does not happen: restart it yourself when the print is done.

??? question "The CFS disconnects"
    Install [CFS Diagnostics](script/diagnostica.md): it logs every disconnection and can restart the USB adapter while the printer is idle. With `CFS_DIAG_SUMMARY` you see the latest events and the likely causes.

??? question "Error `key835` or `key849` when loading"
    The filament has trouble getting through, often because the path is long. The Power Macros push 200 mm on the first load for exactly this reason, but it is not a guaranteed fix: also check tubes and fittings.

??? question "The script says the CFS firmware is missing"
    The script is made for the CFS firmware (2.x). On a printer without a CFS many options are not needed, and some may change files they should not. You can continue, but at your own risk.

??? question "SSL errors during install or update"
    Check the printer's date and time: with the wrong clock, HTTPS connections do not work.

??? question "After a print with the external spool the CFS does not load"
    At the end of the print the Power Macros turn the CFS back on, but always check the mode before the next print.

??? question "I want to go back to the Creality screen"
    Remove ADL Screen from the ADL Script menu, **[Customize & PowerScreen] › 2**, or with `sh /usr/data/powerscreen/reinstall-creality.sh`. Then restart the printer.
