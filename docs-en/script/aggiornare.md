# Updating and removing

## Updating the script

There are two ways.

**When you open the script.** If there is a new version, the script tells you and asks whether to update. Answer `y`, then open the script again.

**From Fluidd or Mainsail.** In **Settings › Software Updates** the entry is called **ADL-Script**. After the update, open the script once: some fixes are only applied when it opens.

The version is shown at the bottom right of the menu, for example `v1.4.1` or `v1.4.1-2` (the number after the dash counts the changes since the last version).

!!! warning "Warning"
    The update erases any changes you made by hand to the script files in the `/usr/data/helper-script` folder. Your Klipper configurations are not touched.

### Configurations already installed

Updating the script does not always copy the already installed files again. Power Macros, Bed Coordinates Fix, logos, theme and CFS panel can be **reapplied** from their menu option. The [changelog](https://github.com/AlbertoTrento/ADL-Script/blob/main/CHANGELOG.md) tells you when this is needed.

## Removing a module

From the **[Remove]** menu, choose the module and confirm. Only that module is removed, together with the files and values it had changed. The diagnostics logs and the custom filaments stay.

## Removing the whole script

First remove the modules from the **[Remove]** menu, then delete the script folder:

```sh
rm -rf /usr/data/helper-script
```
