# Pannello CFS in Fluidd

<figure class="foto" markdown>
![Fluidd con il tema ADL](../img/script/fluidd-dashboard.png)
<figcaption>Fluidd con il tema ADL</figcaption>
</figure>

Il pannello mostra il CFS dentro Fluidd: i quattro slot con la bobina disegnata nel colore del filamento, il materiale, lo slot caricato, il filamento rimasto e l'umidità e la temperatura del box.

## Installare il pannello

1. Apri lo script e scegli **[Customize & PowerScreen]**.
2. Scegli **7 — Install CFS Panel for Fluidd** e conferma.
3. Ricarica la pagina di Fluidd nel browser.

La stessa voce serve anche a reinstallarlo; la voce **8** lo toglie.

## Cosa si vede

<figure class="foto" markdown>
![Il pannello CFS in Fluidd](../img/script/fluidd-pannello-cfs.png)
<figcaption>Il pannello CFS in Fluidd</figcaption>
</figure>

- **Quattro slot** con la bobina disegnata come su ADL Screen, nel colore del filamento. Gli slot vuoti mostrano la bobina senza filamento e si distinguono dalle bobine senza RFID.
- **Materiale e marca** di ogni bobina, e lo **slot caricato** in quel momento.
- **Filamento rimasto**, quando il CFS lo comunica.
- **Umidità e temperatura** del box.

Il pannello parla con Moonraker e non ha bisogno del server web Creality. Segue la lingua scelta in Fluidd: italiano o inglese.

## Modificare una bobina

<figure class="foto stretta" markdown>
![Modifica di una bobina](../img/script/fluidd-modifica-bobina.png)
<figcaption>La finestra di modifica di una bobina</figcaption>
</figure>

1. Clicca sulla bobina.
2. Scegli **marca**, **materiale** e **filamento**, poi il **colore**: uno dei colori pronti o un codice tuo.
3. Premi **Salva**: il pannello manda il comando al CFS e controlla che l'abbia preso.

L'elenco dei materiali comprende **tutti i filamenti della stampante**, non solo Creality e Generic. Con [CFS Custom Filaments](filamenti.md) ci sono anche quelli che aggiungi tu, e la stampante aggiorna l'elenco a ogni accensione e dopo ogni filamento aggiunto o tolto.

Durante una stampa o una pausa la modifica è bloccata.

## Aggiorna slot

Il pulsante **AGGIORNA SLOT** (*REFRESH SLOTS* con Fluidd in inglese) chiede al CFS di rileggere gli slot (`BOX_INFO_REFRESH`). Il CFS muove un poco il filamento di ogni slot per vedere se c'è la bobina e leggere il tag RFID. Serve quando togli o metti una bobina e il pannello non se n'è accorto.

Non si può usare durante una stampa o una pausa e non compare quando il CFS è scollegato.

## Spostare il pannello

Il pannello si può staccare, trascinare in una finestra mobile e riagganciare. Posizione e stato restano salvati nel browser.

## Dopo un aggiornamento di Fluidd

Un aggiornamento di Fluidd porta via pannello e logo ADL. La stampante li rimette da sola a ogni accensione, e lo script a ogni apertura. Se il pannello non c'è, apri lo script una volta oppure usa di nuovo la voce **7**.
