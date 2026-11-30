# Strumenti

<figure class="foto stretta" markdown>
![Menu Tools](../img/script/menu-tools.png)
<figcaption>Menu [Tools]</figcaption>
</figure>

| Voci | Cosa fanno |
|---|---|
| 1 – 2 | Bloccano o permettono l'aggiornamento dei file di configurazione di Klipper al riavvio del servizio |
| 3 | Permette di stampare i G-code dalle sottocartelle |
| 4 – 5 | Accendono o spengono le impostazioni della camera in Moonraker |
| 6 – 8 | Riavviano Nginx, Moonraker e Klipper |
| 9 | Aggiorna i pacchetti di Entware |
| 10 – 11 | Puliscono cache e log |
| 12 | Rimette un firmware precedente |
| 13 | Reset di fabbrica |

Tutte queste operazioni vanno fatte **a stampante ferma**.

## Rimettere un firmware precedente (voce 12)

1. Copia **un solo** file firmware `.img` nella cartella principale di una chiavetta USB. Deve essere un firmware adatto alla tua stampante.
2. Infila la chiavetta nella stampante.
3. Scegli la voce 12 e segui le istruzioni.

## Reset di fabbrica (voce 13)

Cancella le personalizzazioni. Dopo il reset bisogna reinstallare lo script e i moduli.
