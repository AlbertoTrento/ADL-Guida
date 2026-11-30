# Aggiornare e rimuovere

## Aggiornare

<div class="foto-schermo" markdown>
<figure markdown>
![Aggiornamenti](../img/screen/31-aggiornamenti.png)
<figcaption>Impostazioni › Aggiornamenti</figcaption>
</figure>
</div>

Dallo schermo: **Impostazioni › Aggiornamenti**, poi installa la versione nuova.

In alternativa da Fluidd: **Impostazioni › Aggiornamenti software**.

Durante una stampa l'aggiornamento non si apre.

!!! tip "Consiglio"
    ADL Screen usa le macro di ADL Script: quando aggiorni uno, aggiorna anche l'altro.

## Rimuovere ADL Screen

Dal menu di ADL Script: **[Customize & PowerScreen] › 2 — Remove PowerScreen**.

Oppure via SSH:

```sh
sh /usr/data/powerscreen/reinstall-creality.sh
```

La procedura rimette lo schermo e i servizi Creality. Poi conviene riavviare la stampante.
