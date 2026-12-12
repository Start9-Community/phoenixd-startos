import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.9.3:0',
  releaseNotes: {
    en_US: `Updated phoenixd to 0.9.3.

- New: the webhook secret can be read from a file
- Security: phoenixd now keeps its data files readable only by itself, and fixes the permissions of existing files when it starts

[Full release notes](https://github.com/ACINQ/phoenixd/releases/tag/v0.9.3)`,
    es_ES: `phoenixd actualizado a 0.9.3.

- Nuevo: el secreto del webhook puede leerse desde un archivo
- Seguridad: phoenixd ahora mantiene sus archivos de datos legibles solo por sí mismo y corrige los permisos de los archivos existentes al iniciarse

[Notas completas de la versión](https://github.com/ACINQ/phoenixd/releases/tag/v0.9.3)`,
    de_DE: `phoenixd auf 0.9.3 aktualisiert.

- Neu: Das Webhook-Geheimnis kann aus einer Datei gelesen werden
- Sicherheit: phoenixd hält seine Datendateien jetzt nur für sich selbst lesbar und korrigiert beim Start die Berechtigungen vorhandener Dateien

[Vollständige Versionshinweise](https://github.com/ACINQ/phoenixd/releases/tag/v0.9.3)`,
    pl_PL: `Zaktualizowano phoenixd do 0.9.3.

- Nowość: sekret webhooka można odczytać z pliku
- Bezpieczeństwo: phoenixd udostępnia teraz swoje pliki danych do odczytu tylko sobie i przy uruchomieniu poprawia uprawnienia istniejących plików

[Pełne informacje o wydaniu](https://github.com/ACINQ/phoenixd/releases/tag/v0.9.3)`,
    fr_FR: `phoenixd mis à jour vers 0.9.3.

- Nouveau : le secret du webhook peut être lu depuis un fichier
- Sécurité : phoenixd rend désormais ses fichiers de données lisibles par lui seul et corrige les permissions des fichiers existants au démarrage

[Notes de version complètes](https://github.com/ACINQ/phoenixd/releases/tag/v0.9.3)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
