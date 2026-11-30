R=/d/WORKSPACE/Stampante_K1C/ADL_Script
white=$(printf "[m"); blue=$(printf "[36m"); cyan=$(printf "[1;36m"); yellow=$(printf "[1;33m"); green=$(printf "[01;32m"); darkred=$(printf "[31m")
. "$R/scripts/menu/functions.sh"
for f in "$R"/scripts/menu/K1/*.sh "$R/scripts/menu/backup_restore_menu.sh"; do . "$f"; done
eval "$(sed -n '/^function version_line/,/^}/p;/^function script_title/,/^}/p;/^function main_menu_ui/,/^}/p' "$R/scripts/menu/main_menu.sh")"
get_script_version(){ echo "${cyan}v1.4.1${white}"; }
"$1"
