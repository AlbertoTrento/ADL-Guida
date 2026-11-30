# Servizi di base

Sono i primi moduli da installare: senza di loro le altre voci non funzionano.

## Moonraker e Nginx (voce 1)

**Moonraker** fa da ponte tra Klipper e le interfacce web, OrcaSlicer, ADL Screen e le app del telefono. **Nginx** è il server web che mostra Fluidd e Mainsail. Si installano insieme.

## Fluidd (voce 2) e Mainsail (voce 3)

Sono le interfacce web per controllare la stampante dal browser:

| Interfaccia | Indirizzo |
|---|---|
| Fluidd | `http://IP_DELLA_STAMPANTE:4408` |
| Mainsail | `http://IP_DELLA_STAMPANTE:4409` |

Si possono installare tutte e due. Il **pannello CFS** e la finestra della **diagnostica CFS** ci sono solo in **Fluidd**.

!!! tip "Aggiornare Fluidd"
    Un aggiornamento di Fluidd sostituisce tutta la sua cartella e porta via pannello CFS e logo ADL. Se erano installati, la stampante li rimette da sola a ogni accensione e lo script a ogni apertura: non serve fare niente.

## Entware (voce 4)

È il gestore dei pacchetti che alcuni moduli usano per scaricare programmi: Git Backup, Moonraker Timelapse, camera USB e accesso remoto.

## Klipper Gcode Shell Command (voce 5)

Permette alle macro di Klipper di lanciare piccoli programmi sulla stampante. Serve a: Power Macros, Buzzer Support, Camera Support, Git Backup, CFS Diagnostics e CFS Custom Filaments. Conviene installarlo subito.

## Accesso remoto (voci 17, 18, 19)

| Voce | Servizio |
|---|---|
| 17 | **OctoEverywhere**: accesso alla stampante da fuori casa |
| 18 | **Moonraker Obico**: accesso remoto e controllo degli errori di stampa |
| 19 | **Mobileraker Companion**: notifiche per l'app Mobileraker sul telefono |

Richiedono Moonraker, Fluidd o Mainsail ed Entware. Dopo l'installazione si seguono le richieste del servizio scelto, che ha le sue condizioni.
