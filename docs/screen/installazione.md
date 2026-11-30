# Installare ADL Screen

## Prima di installare

- [ADL Script](../script/installazione.md) installato, con **Moonraker and Nginx** (voce 1).
- Dal menu **[Install]** di ADL Script, almeno:
    - **6 — Power Macros**
    - **8 — Klipper Adaptive Meshing & Purging**
- La stampante collegata a Internet e **ferma**: niente stampe, riscaldamenti, home o calibrazioni.

!!! warning "Cosa cambia sulla stampante"
    L'installazione spegne lo schermo Creality e disattiva **Creality Cloud**, il collegamento LAN di **Creality Print** e gli **aggiornamenti firmware OTA**. Prima di procedere mostra un avviso e chiede conferma. Si può sempre tornare indietro: vedi [Aggiornare e rimuovere](aggiornare.md).

## Metodo 1: dal menu di ADL Script (consigliato)

1. Apri lo script con `helper`.
2. Scegli **[Customize & PowerScreen]**, poi **1 — Install PowerScreen**.
3. Leggi l'avviso e conferma.
4. Scegli il canale **nightly**: è quello delle versioni pubblicate.
5. Aspetta la fine: lo schermo si riavvia con ADL Screen.

## Metodo 2: installatore diretto

Collegati via SSH alla stampante e scrivi:

```sh
wget --no-check-certificate -O /tmp/powerscreen-installer.sh https://raw.githubusercontent.com/AlbertoTrento/ADL-Screen/main/installer.sh
sh /tmp/powerscreen-installer.sh nightly
```

## Cosa fa l'installatore

- Scarica il pacchetto dalle [release di ADL Screen](https://github.com/AlbertoTrento/ADL-Screen/releases).
- Installa in `/usr/data/powerscreen`.
- Salva gli originali Creality in `/usr/data/powerscreen-backup`.
- Configura servizio, moduli e macro.
- Registra ADL Screen negli aggiornamenti di Moonraker, così si aggiorna anche da Fluidd.
- Riavvia Klipper e lo schermo.

I nomi interni `powerscreen` sono rimasti quelli di prima, per non rompere le installazioni esistenti.
