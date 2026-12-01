# Backup and Git Backup

## Archives from the [Backup & Restore] menu

<figure class="foto stretta" markdown>
![Backup & Restore menu](../img/script/menu-backup.png)
<figcaption>[Backup & Restore] menu</figcaption>
</figure>

| Option | What it does |
|---|---|
| 1 | Creates `backup_config.tar.gz` with the Klipper configuration |
| 2 | Restores the configuration from the archive |
| 3 | Creates `backup_database.tar.gz` with the Moonraker database |
| 4 | Restores the database from the archive |

The archives are in `/usr/data/printer_data/config/`, so you can also download them from Fluidd. A new archive replaces the old one.

!!! warning "Warning"
    Restoring **replaces** the current folder with the one in the archive: it does not merge the settings. It is not a full copy of the firmware.

## Git Backup (option 14)

Git Backup keeps an eye on the configuration and sends every change to your own repository on **GitHub**. This way you have the history of all changes and can go back.

You need **Entware** and **Klipper Gcode Shell Command**. During installation the script asks for:

- GitHub username and email;
- repository name and branch;
- a GitHub **access token** with permission to write to the repository.

### Commands

| Command | What it does |
|---|---|
| `GIT_BACKUP_PAUSE` | Pauses until a restart or until you resume |
| `GIT_BACKUP_RESUME` | Resumes |
| `GIT_BACKUP_STOP` | Stops; it only resumes by hand |
