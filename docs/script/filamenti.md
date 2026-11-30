# Filamenti personalizzati

Il CFS riconosce solo i filamenti del suo database. **CFS Custom Filaments** (voce 21) ti permette di aggiungere marche e materiali tuoi, così anche le bobine senza RFID hanno il nome giusto, sul pannello di Fluidd e su ADL Screen.

Serve prima **Klipper Gcode Shell Command** (voce 5).

## Aggiungere un filamento dal pannello

<figure class="foto stretta" markdown>
![Nuovo filamento](../img/script/fluidd-nuovo-filamento.png)
<figcaption>La finestra Nuovo filamento</figcaption>
</figure>

1. Nel [pannello CFS](pannello-cfs.md) di Fluidd clicca su una bobina e premi **Nuovo filamento** (*New filament* con Fluidd in inglese).
2. In **Basato su** scegli il filamento a cui assomiglia, per esempio un PLA o un PETG già presente: quello nuovo parte come una sua copia.
3. Scrivi **marca** e **nome**, controlla il **materiale**, le **temperature** e scegli il **colore**.
4. Premi **Aggiungi**.

## Aggiungere un filamento dalla console

```gcode
CFS_ADD_MATERIAL BASE=00001 BRAND=eSun NAME=PLA+~Pro TYPE=PLA NOZZLE=215 MIN=195 MAX=245 COLOR=3B82F6
```

| Parametro | Cosa scrivere |
|---|---|
| `BASE` | Il codice di un materiale che esiste già |
| `BRAND` | La marca |
| `NAME` | Il nome; gli spazi si scrivono con `~` |
| `TYPE` | Il tipo (PLA, PETG, ABS...) |
| `NOZZLE`, `MIN`, `MAX` | Temperature intere tra 150 e 350, con `MIN` ≤ `NOZZLE` ≤ `MAX` |
| `COLOR` | Colore in sei cifre, senza `#` (es. `3B82F6`) |

L'esempio è solo un esempio: usa i dati del tuo filamento.

Altri comandi:

```gcode
CFS_LIST_MATERIALS
CFS_REMOVE_MATERIAL ID=90001
```

## Cosa succede dopo

- Ogni filamento nuovo riceve un numero da **90001** a **99999**.
- Un filamento che la stampante ha già **non viene aggiunto una seconda volta**, anche se scritto un po' diverso (maiuscole, ™, parentesi, la marca ripetuta nel nome, la parola «OrcaGen»). Il messaggio dice quale c'è già.
- Dopo ogni filamento aggiunto o tolto la stampante **si riavvia da sola dopo 15 secondi**, così lo schermo mostra subito i filamenti nuovi. Se ne aggiungi più di uno di fila, il riavvio è uno solo.
- Prima di riavviarsi la stampante ricontrolla di essere ferma: se nel frattempo è partita una stampa, non si riavvia.

Durante una stampa o una pausa i comandi non partono.

## Dove stanno i dati

| Cosa | Dove |
|---|---|
| Elenco dei tuoi filamenti | `/usr/data/printer_data/config/Helper-Script/cfs-custom-materials.json` |
| Copia degli originali del database | `/usr/data/backup-cfs-materials` |

Se il firmware rimette il database originale, all'apertura lo script può riapplicare i tuoi filamenti. Togliendo il modulo i tuoi filamenti **restano**.
