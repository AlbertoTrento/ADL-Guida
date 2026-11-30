# Prima di iniziare

## Cosa serve

- Una **Creality K1C con CFS** e il firmware del CFS (versione 2.x). ADL Script e ADL Screen sono sviluppati e provati sulla versione **2.3.5.34**.
- L'**accesso root** attivo sulla stampante (vedi sotto).
- Un computer nella stessa rete della stampante, con un **client SSH**.
- L'**indirizzo IP** della stampante.
- La stampante collegata a **Internet**, con data e ora corrette: servono per scaricare script, componenti e aggiornamenti.

!!! warning "Altre stampanti"
    Lo script riconosce tutta la famiglia K1, ma le parti per il CFS (coordinate del piatto, macro, pannello, diagnostica) sono fatte per la **K1C con CFS**. All'apertura lo script controlla il firmware: se non trova il firmware del CFS avvisa e chiede se continuare.

## Attivare l'accesso root

Sullo schermo originale Creality:

1. Apri **Impostazioni** e cerca la voce dell'**account root** (*Root account information*).
2. Leggi l'avviso e conferma.
3. Aspetta la fine del conto alla rovescia: l'accesso root è attivo.

Le credenziali sono quelle indicate sullo schermo. Sulle K1 sono di solito utente `root` e password `creality_2023`.

!!! note "Nota"
    L'accesso root si attiva **dallo schermo Creality**. Se ADL Screen è già installato, lo schermo Creality non c'è più, ma l'accesso root resta attivo.

## Trovare l'indirizzo IP

L'indirizzo è nelle impostazioni di rete dello schermo (Wi-Fi o rete cablata). È qualcosa come `192.168.1.50`.

!!! tip "Consiglio"
    Conviene dare alla stampante un **indirizzo fisso** dal router (prenotazione DHCP). Così l'indirizzo non cambia e Fluidd, OrcaSlicer e SSH lo trovano sempre allo stesso posto.

## Collegarsi via SSH

Su Windows 10 e 11 il client SSH c'è già. Apri **PowerShell** o il **Terminale** e scrivi, mettendo l'indirizzo della tua stampante:

```sh
ssh root@IP_DELLA_STAMPANTE
```

La prima volta il computer chiede se fidarsi della stampante: scrivi `yes`. Poi scrivi la password. Mentre la scrivi non compare niente, è normale.

Su macOS e Linux il comando è lo stesso, dal Terminale. In alternativa si possono usare programmi come PuTTY o MobaXterm.

## Una regola sempre valida

Installazioni, rimozioni, aggiornamenti e riavvii si fanno **a stampante ferma**: niente stampe, riscaldamenti, home o calibrazioni in corso.
