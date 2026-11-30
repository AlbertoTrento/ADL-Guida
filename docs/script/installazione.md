# Installare ADL Script

## 1. Collegarsi alla stampante

Dal computer, apri un terminale e collegati via SSH (vedi [Prima di iniziare](../prima-di-iniziare.md)):

```sh
ssh root@IP_DELLA_STAMPANTE
```

## 2. Scaricare e avviare lo script

Copia queste due righe, una alla volta:

```sh
git clone --depth 1 https://github.com/AlbertoTrento/ADL-Script.git /usr/data/helper-script
sh /usr/data/helper-script/helper.sh
```

La cartella deve essere proprio `/usr/data/helper-script`: le macro la cercano lì.

!!! info "Primo avvio"
    All'avvio lo script controlla il firmware, prepara collegamenti e permessi, mette l'animazione e il logo ADL di avvio e applica le correzioni previste dalle nuove versioni. Per questo va aperto **a stampante ferma**.

## 3. Aprirlo le volte dopo

Dopo il primo avvio basta scrivere:

```sh
helper
```

## 4. Installare i servizi di base

Dal menu principale scegli `1` per il menu **[Install]** e installa, in quest'ordine:

1. **1 — Moonraker and Nginx**
2. **2 — Fluidd** (consigliato: il pannello CFS e la diagnostica ci sono solo lì) oppure **3 — Mainsail**
3. **5 — Klipper Gcode Shell Command**: serve a Power Macros, Buzzer, Camera Support, Git Backup, CFS Diagnostics e CFS Custom Filaments
4. **4 — Entware**: serve a Git Backup, Timelapse, camera USB e accesso remoto

Poi apri Fluidd dal browser:

```text
http://IP_DELLA_STAMPANTE:4408
```

Mainsail, se l'hai scelto, è sulla porta `4409`.

## 5. I moduli consigliati per la K1C con CFS

| Voce | Modulo | Perché |
|---|---|---|
| 6 | Power Macros | Macro per CFS, filamento e fine stampa |
| 7 | Bed Coordinates Fix | Coordinate del piatto giuste per la K1C con CFS |
| 8 | Klipper Adaptive Meshing & Purging | Mesh e spurgo adattivi |
| 13 | M600 Support | Cambio filamento manuale |
| 20 | CFS Diagnostics | Registro delle disconnessioni del CFS |
| 21 | CFS Custom Filaments | Filamenti tuoi nel CFS |

Poi, dal menu **[Customize & PowerScreen]**: **7 — CFS Panel for Fluidd** e, se vuoi il nuovo schermo, **1 — Install PowerScreen**, che installa ADL Screen (vedi [Installare ADL Screen](../screen/installazione.md)).

## Se compare un errore SSL

Se `git clone` o gli aggiornamenti danno errori di certificato, controlla prima **data e ora** della stampante: con l'orologio sbagliato i collegamenti HTTPS non funzionano.

## Se avevi già un altro script

Se Moonraker, Fluidd o Mainsail sono stati installati da un altro script, toglili prima con la procedura di quello script. È meglio partire da una configurazione pulita.
