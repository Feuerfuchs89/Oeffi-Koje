# Öffikoje

CI-Werkzeug für Vereine und Verbände (reine HTML/JS-App, kein Build nötig).

Es sind keine Profile im Code. Beim ersten Start legst du im Reiter **CI** dein Profil an, mit **+** oben kommen weitere dazu. Bestehende Profile lädst du dort per „CI aus Datei laden“ aus deiner privaten Sicherungsdatei.

Veröffentlichen: Settings -> Pages -> Branch main, Ordner / (root).

## Vorlagen (Datenschutz)

Im Programm stecken keine Vorlagen und keine Vereinsinhalte. Die Vorlagen liegen in einer
privaten Datei `oeffikoje-vorlagen.js`, die **nicht** ins Repository gehört (steht in `.gitignore`).

So lädst du sie: Öffikoje öffnen → **Vorlagen** → **Vorlagen-Paket laden** → Datei wählen.
Danach merkt sich die Öffikoje das Paket im Browser (bzw. im Claude-Konto) und lädt es bei jedem
Start selbst. Über „entfernen“ im Vorlagen-Reiter wird es wieder gelöscht – Designs und Projekte bleiben.
