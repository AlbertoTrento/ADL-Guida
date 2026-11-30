# Home e stampa

## La Home

<div class="foto-schermo" markdown>
<figure markdown>
![Home con il grafico delle temperature](../img/screen/01-home-grafico.png)
<figcaption>Home con il grafico delle temperature</figcaption>
</figure>
<figure markdown>
![Home con la stampa in corso](../img/screen/02-home-stampa.png)
<figcaption>Home durante una stampa</figcaption>
</figure>
<figure markdown>
![Impostare la temperatura](../img/screen/03-home-temperatura.png)
<figcaption>Impostare una temperatura</figcaption>
</figure>
</div>

Dalla Home vedi temperature di ugello, piatto e camera, con il grafico, e arrivi a tutte le altre pagine. Tocca una temperatura per cambiarla.

Durante la stampa il tasto della **velocità** in Home sceglie al volo **Lenta** (50%), **Normale** (100%) o **Veloce** (125%).

## Avviare una stampa

1. Prepara il G-code con lo slicer e mandalo alla stampante (da OrcaSlicer o caricandolo in Fluidd), oppure mettilo su una chiavetta USB.
2. Apri la pagina dei **file**, scegli **Local** o **USB** e tocca il file.
3. Premi **Stampa**.
4. Scegli, se ci sono:
    - la **mesh**: disattivata, adattiva o completa;
    - lo **spurgo adattivo**;
    - il filamento da **CFS** o da **Bobina esterna**.
5. Premi **Avvia**.

<div class="foto-schermo" markdown>
<figure markdown>
![Avvio della stampa](../img/screen/33-avvia-stampa.png)
<figcaption>Avvio della stampa: mesh, spurgo e filamento</figcaption>
</figure>
</div>

Con la **bobina esterna** infila prima il filamento fino all'estrusore: il caricamento all'ugello e lo spurgo li fanno le macro di ADL Script.

Le scelte di mesh e spurgo compaiono solo se sono installate le macro di KAMP. Lo schermo sceglie la sorgente con `BOX_ENABLE_CFS_PRINT ENABLE=1` (CFS) o `ENABLE=0` (bobina esterna).

## Durante la stampa

<div class="foto-schermo" markdown>
<figure markdown>
![Stato stampa](../img/screen/04-stato-stampa.png)
<figcaption>Stato stampa</figcaption>
</figure>
<figure markdown>
![Stato stampa durante la stampa](../img/screen/34-stato-stampa-in-stampa.png)
<figcaption>Stato stampa con il pezzo in corso</figcaption>
</figure>
</div>

Nella pagina **Stato stampa** trovi avanzamento, tempo rimanente, temperature e dati del file. Puoi:

- **mettere in pausa**, **riprendere** o **interrompere**;
- **escludere un oggetto** che è venuto male, con tasti e scritte grandi (servono gli oggetti etichettati nel G-code);
- toccare l'**anteprima** per vederla a tutto schermo, e toccarla di nuovo per chiuderla;
- regolare velocità, flusso, offset Z e Pressure Advance.

### Tempo rimanente

Percentuale e tempo rimanente seguono quello che OrcaSlicer scrive nel G-code (comando `M73`, attivo di serie). All'inizio vale la stima dello slicer, poi lo schermo la corregge con il ritmo vero della stampa. Con file senza `M73` la stima è meno precisa.

### Anteprima più nitida

Per un'anteprima nitida anche a tutto schermo, vedi [OrcaSlicer › Anteprima](../orca.md#anteprima-del-pezzo).

## Pausa e cambio filamento

Durante una pausa c'è il **cambio filamento manuale**: carica, togli, spurga e riprendi dallo schermo. Vedi anche [Cambio filamento e bobina esterna](../script/filamento-manuale.md).

!!! danger "Riprendi dallo schermo"
    Dopo un caricamento a mano l'ugello può restare nella vaschetta di spurgo. Riprendi con il tasto dello schermo (`PS_RESUME_PRINT`), **non** con un semplice `RESUME` da Fluidd o console: quello può rientrare in diagonale e urtare la spazzola.
