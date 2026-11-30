# ADL Screen

ADL Screen è la nuova interfaccia per lo **schermo touch originale** della K1C con CFS. Prende il posto dello schermo Creality e mette sul display quello che di solito serve Fluidd o la console: scelta del filamento, avvio dei file, temperature, movimento, regolazioni e calibrazioni.

<figure class="foto" markdown>
![Home di ADL Screen](../img/screen/01-home-grafico.png)
<figcaption>La Home con il grafico delle temperature</figcaption>
</figure>

## Cosa puoi fare dallo schermo

| Funzione | Dove |
|---|---|
| Avviare una stampa scegliendo mesh, spurgo e CFS o bobina esterna | [Home e stampa](stampa.md) |
| Seguire la stampa, mettere in pausa, escludere un oggetto | [Home e stampa](stampa.md) |
| Muovere gli assi, caricare e togliere il filamento, regolare le ventole | [Movimento, filamento e ventole](controlli.md) |
| File sulla stampante e su USB, storico delle stampe | [File e storico](file.md) |
| Slot del CFS e bobina esterna | [CFS](cfs.md) |
| Mesh, Input Shaper, cinghie, PID, driver TMC, console | [Calibrazioni e strumenti](calibrazioni.md) |
| Lingua, Wi-Fi, schermo, aggiornamenti | [Impostazioni](impostazioni.md) |

## Cosa serve

- K1C con firmware del CFS, accesso root e schermo originale.
- Klipper e Moonraker installati: con [ADL Script](../script/installazione.md) sono le voci 1 e 2 del menu Install.
- Le macro di ADL Script: **Power Macros** (voce 6) e **KAMP** (voce 8). Senza, lo schermo si apre ma il caricamento della bobina esterna e lo spurgo adattivo non sono completi.

ADL Screen esiste solo per la K1C con CFS: non ci sono versioni per altre stampanti, Android o Raspberry Pi.

## Da dove viene

ADL Screen è una versione modificata di **PowerScreen** di Boris Fernández, che a sua volta deriva da **GuppyScreen** di ballaswag.
