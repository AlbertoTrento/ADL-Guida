# Guida ADL Script e ADL Screen

Questa guida spiega passo per passo come installare e usare **ADL Script** e **ADL Screen** sulla **Creality K1C con CFS**.

<div class="grid cards" markdown>

-   :material-console: **ADL Script**

    ---

    Il menu SSH che installa e gestisce Moonraker, Fluidd, le macro, KAMP, il pannello CFS in Fluidd, i filamenti personalizzati, la diagnostica del CFS e molto altro.

    [:octicons-arrow-right-24: Vai ad ADL Script](script/index.md)

-   :material-gesture-tap: **ADL Screen**

    ---

    L'interfaccia nuova per lo schermo touch della stampante: stampa, CFS, bobina esterna, regolazioni e calibrazioni dal display.

    [:octicons-arrow-right-24: Vai ad ADL Screen](screen/index.md)

</div>

## Da dove cominciare

1. Leggi **[Prima di iniziare](prima-di-iniziare.md)**: cosa serve e come attivare l'accesso root.
2. Installa **[ADL Script](script/installazione.md)** e, dal suo menu, i servizi di base.
3. Installa **[ADL Screen](screen/installazione.md)**, se vuoi il nuovo schermo touch.
4. Sistema **[OrcaSlicer](orca.md)**: senza il G-code iniziale giusto lo spurgo non parte.

!!! tip "La guida in PDF"
    Tutta la guida è anche in un unico file PDF da scaricare e stampare: **[Scarica il PDF](ADL-Guida.pdf)**.

## Come sono collegati

ADL Script e ADL Screen lavorano insieme. Lo schermo usa le macro installate dallo script, per esempio per caricare la bobina esterna o per lo spurgo adattivo. Conviene quindi installarli tutti e due e tenerli aggiornati insieme.

| | ADL Script | ADL Screen |
|---|---|---|
| Cos'è | Menu SSH con i moduli per la stampante | Interfaccia per lo schermo touch |
| Si usa da | Computer, via SSH, e da Fluidd | Display della stampante |
| Si aggiorna da | Apertura dello script o Fluidd | Impostazioni › Aggiornamenti o Fluidd |
| Codice | [AlbertoTrento/ADL-Script](https://github.com/AlbertoTrento/ADL-Script) | [AlbertoTrento/ADL-Screen](https://github.com/AlbertoTrento/ADL-Screen) |
