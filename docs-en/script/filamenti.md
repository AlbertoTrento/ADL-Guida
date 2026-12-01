# Custom filaments

The CFS only recognizes the filaments in its database. **CFS Custom Filaments** (option 21) lets you add your own brands and materials, so spools without RFID also get the right name, on the Fluidd panel and on ADL Screen.

You need **Klipper Gcode Shell Command** (option 5) first.

## Adding a filament from the panel

<figure class="foto stretta" markdown>
![New filament](../img/script/fluidd-nuovo-filamento.png)
<figcaption>The New filament window</figcaption>
</figure>

1. In the Fluidd [CFS panel](pannello-cfs.md), click a spool and press **New filament** (*Nuovo filamento* when Fluidd is in Italian).
2. In **Based on**, choose the filament it resembles, for example a PLA or PETG that is already there: the new one starts as a copy of it.
3. Enter **brand** and **name**, check the **material** and the **temperatures**, and choose the **color**.
4. Press **Add**.

## Adding a filament from the console

```gcode
CFS_ADD_MATERIAL BASE=00001 BRAND=eSun NAME=PLA+~Pro TYPE=PLA NOZZLE=215 MIN=195 MAX=245 COLOR=3B82F6
```

| Parameter | What to enter |
|---|---|
| `BASE` | The code of a material that already exists |
| `BRAND` | The brand |
| `NAME` | The name; write spaces as `~` |
| `TYPE` | The type (PLA, PETG, ABS...) |
| `NOZZLE`, `MIN`, `MAX` | Whole-number temperatures between 150 and 350, with `MIN` ≤ `NOZZLE` ≤ `MAX` |
| `COLOR` | Six-digit color, without `#` (e.g. `3B82F6`) |

The example is just an example: use your filament's data.

Other commands:

```gcode
CFS_LIST_MATERIALS
CFS_REMOVE_MATERIAL ID=90001
```

## What happens next

- Each new filament gets a number from **90001** to **99999**.
- A filament the printer already has **is not added a second time**, even if written slightly differently (capital letters, ™, brackets, the brand repeated in the name, the word «OrcaGen»). The message tells you which one is already there.
- After each filament added or removed, the printer **restarts by itself after 15 seconds**, so the screen shows the new filaments right away. If you add more than one in a row, there is only one restart.
- Before restarting, the printer checks again that it is idle: if a print has started in the meantime, it does not restart.

The commands do not run during a print or a pause.

## Where the data is stored

| What | Where |
|---|---|
| List of your filaments | `/usr/data/printer_data/config/Helper-Script/cfs-custom-materials.json` |
| Copy of the original database | `/usr/data/backup-cfs-materials` |

If the firmware puts back the original database, the script can reapply your filaments when it opens. If you remove the module, your filaments **stay**.
