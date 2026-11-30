# Backup e Git Backup

## Archivi dal menu [Backup & Restore]

<figure class="foto stretta" markdown>
![Menu Backup & Restore](../img/script/menu-backup.png)
<figcaption>Menu [Backup & Restore]</figcaption>
</figure>

| Voce | Cosa fa |
|---|---|
| 1 | Crea `backup_config.tar.gz` con la configurazione di Klipper |
| 2 | Rimette la configurazione dall'archivio |
| 3 | Crea `backup_database.tar.gz` con il database di Moonraker |
| 4 | Rimette il database dall'archivio |

Gli archivi sono in `/usr/data/printer_data/config/`, quindi si scaricano anche da Fluidd. Un nuovo archivio prende il posto di quello vecchio.

!!! warning "Attenzione"
    Il ripristino **sostituisce** la cartella attuale con quella dell'archivio: non mescola le impostazioni. Non è una copia completa del firmware.

## Git Backup (voce 14)

Git Backup tiene d'occhio la configurazione e manda ogni modifica a un tuo repository su **GitHub**. Così hai lo storico di tutte le modifiche e puoi tornare indietro.

Servono **Entware** e **Klipper Gcode Shell Command**. Durante l'installazione lo script chiede:

- nome utente GitHub ed email;
- nome del repository e ramo;
- un **token di accesso** GitHub con il permesso di scrivere sul repository.

### Comandi

| Comando | Cosa fa |
|---|---|
| `GIT_BACKUP_PAUSE` | Mette in pausa fino al riavvio o alla ripresa |
| `GIT_BACKUP_RESUME` | Riprende |
| `GIT_BACKUP_STOP` | Ferma; si riprende solo a mano |
