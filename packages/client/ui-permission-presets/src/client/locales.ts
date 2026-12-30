/** `settings.permission` and `permission.access` namespace dictionaries. */

/** Locale namespace shared by current-session permission pickers and the confirmation host. */
export const PERMISSION_ACCESS_NS = 'permission.access'

/** Simplified Chinese dictionary (the key-set source of truth). */
export const zh = {
  'title': '会话默认权限',
  'description': '选择新会话的默认权限模式',
  'loading': '加载中',
  'unavailable': '不可用',
  'preset.readOnly': '仅可查看',
  'preset.workspaceWrite': '工作区内修改',
  'preset.fullAccess': '完全权限',
  'confirm.title': '确认启用完全权限？',
  'confirm.description': '设为默认后，新会话中模型发出的所有命令都会直接执行，包括危险操作，不会向你请求确认。请谨慎开启，确保你清楚可能带来的后果。',
  'confirm.acknowledge': '我已了解风险，并愿意继续',
  'confirm.cancel': '取消',
  'confirm.enable': '启用完全权限',
} satisfies Record<string, string>

/** The settings.permission namespace key union. */
export type PermissionSettingsKey = keyof typeof zh

/** English dictionary, checked complete against the zh key set. */
export const en = {
  'title': 'Default session permission',
  'description': 'Choose the default permission mode for new sessions',
  'loading': 'Loading',
  'unavailable': 'Unavailable',
  'preset.readOnly': 'Read Only',
  'preset.workspaceWrite': 'Workspace Write',
  'preset.fullAccess': 'Full access',
  'confirm.title': 'Enable Full access?',
  'confirm.description': 'When set as the default, all commands from the model in new sessions run directly without asking for your confirmation, including dangerous ones. Enable with caution and make sure you understand the potential consequences.',
  'confirm.acknowledge': 'I understand the risks and want to continue',
  'confirm.cancel': 'Cancel',
  'confirm.enable': 'Enable Full access',
} satisfies Record<PermissionSettingsKey, string>

/** Simplified Chinese dictionary for the current-session picker and shared confirmation chrome. */
export const accessZh = {
  'mode': '访问模式，当前：{name}',
  'close': '关闭',
  'preset.readOnly': '仅可查看',
  'preset.workspaceWrite': '工作区内修改',
  'preset.fullAccess': '完全权限',
  'confirm.title': '确认启用完全权限？',
  'confirm.description': '开启完全权限后，模型发出的所有命令都会直接执行，包括危险操作，不会向你请求确认。请谨慎开启，确保你清楚可能带来的后果。',
  'confirm.acknowledge': '我已了解风险，并愿意继续',
  'confirm.dontRemind': '下次不再提醒',
  'confirm.cancel': '取消',
  'confirm.enable': '启用完全权限',
  'directories.menu': '可写目录（{count}）',
  'directories.title': '额外可写目录',
  'directories.scope': '仅对本次对话生效。读取本来就不受限制；这里的授权只在“工作区内修改”模式下增加写入权限。',
  'directories.empty': '还没有额外授权目录',
  'directories.input': '目录的绝对路径',
  'directories.add': '添加',
  'directories.browse': '选择目录…',
  'directories.remove': '移除目录',
  'directories.pickUnavailable': '这里无法打开目录选择器，请直接输入绝对路径。',
  'directories.confirm.title': '允许写入这个目录？',
  'directories.confirm.scope': '授权后，智能体可以在本次对话中修改这个目录下的文件。已经运行的终端和后台命令不会获得新权限。',
  'directories.confirm.risky': '这个目录范围很大（例如家目录或磁盘根目录），授权后智能体可能修改许多不在当前项目内的文件。',
  'directories.confirm.acknowledge': '我已了解风险，仍要授权',
  'directories.confirm.add': '允许写入',
} satisfies Record<string, string>

/** Current-session picker and confirmation chrome key union. */
export type PermissionAccessKey = keyof typeof accessZh

/** English dictionary for the current-session picker and shared confirmation chrome. */
export const accessEn = {
  'mode': 'Access mode, current: {name}',
  'close': 'Close',
  'preset.readOnly': 'Read Only',
  'preset.workspaceWrite': 'Workspace Write',
  'preset.fullAccess': 'Full access',
  'confirm.title': 'Enable Full access?',
  'confirm.description': 'With Full access enabled, all commands from the model run directly without asking for your confirmation, including dangerous ones. Enable with caution and make sure you understand the potential consequences.',
  'confirm.acknowledge': 'I understand the risks and want to continue',
  'confirm.dontRemind': 'Don’t remind me next time',
  'confirm.cancel': 'Cancel',
  'confirm.enable': 'Enable Full access',
  'directories.menu': 'Writable directories ({count})',
  'directories.title': 'Additional writable directories',
  'directories.scope': 'Applies only to this conversation. Reads are unrestricted; these grants add write access only in Workspace Write mode.',
  'directories.empty': 'No additional directories.',
  'directories.input': 'Absolute directory path',
  'directories.add': 'Add',
  'directories.browse': 'Choose directory…',
  'directories.remove': 'Remove directory',
  'directories.pickUnavailable': 'Directory picking is unavailable here; enter an absolute path instead.',
  'directories.confirm.title': 'Allow writes in this directory?',
  'directories.confirm.scope': 'The agent may modify files in this directory for this conversation. Terminals and background commands that are already running keep their previous access.',
  'directories.confirm.risky': 'This directory is very broad (for example a home directory or a disk root). The agent could modify many files outside your current project.',
  'directories.confirm.acknowledge': 'I understand the risk and want to allow it',
  'directories.confirm.add': 'Allow writes',
} satisfies Record<PermissionAccessKey, string>

/** Japanese copy, checked against the English keys. */
export const ja = {
  'title': 'セッションのデフォルト権限',
  'description': '新しいセッションのデフォルトの権限モードを選択',
  'loading': '読み込み中',
  'unavailable': '利用不可',
  'preset.readOnly': '読み取り専用',
  'preset.workspaceWrite': 'ワークスペース書き込み',
  'preset.fullAccess': 'フルアクセス',
  'confirm.title': 'フルアクセスを有効にしますか？',
  'confirm.description': 'デフォルトに設定すると、新しいセッションでは危険な操作を含めモデルが発行するすべてのコマンドが直接実行され、確認は求められません。起こり得る結果を理解したうえで慎重に有効にしてください。',
  'confirm.acknowledge': 'リスクを理解し、続行します',
  'confirm.cancel': 'キャンセル',
  'confirm.enable': 'フルアクセスを有効にする',
} satisfies Record<keyof typeof en, string>

/** Spanish dictionary, checked against the English keys. */
export const es = {
  'title': 'Permiso predeterminado de sesión',
  'description': 'Elija el modo de permiso predeterminado para nuevas sesiones',
  'loading': 'Cargando',
  'unavailable': 'No disponible',
  'preset.readOnly': 'Sólo lectura',
  'preset.workspaceWrite': 'Escritura en el espacio de trabajo',
  'preset.fullAccess': 'Acceso completo',
  'confirm.title': '¿Habilitar acceso completo?',
  'confirm.description': 'Cuando se establece como predeterminado, todos los comandos del modelo en nuevas sesiones se ejecutan directamente sin pedirle confirmación, incluidos los peligrosos. Actívelo con precaución y asegúrese de comprender las posibles consecuencias.',
  'confirm.acknowledge': 'Entiendo los riesgos y quiero continuar.',
  'confirm.cancel': 'Cancelar',
  'confirm.enable': 'Habilitar acceso completo',
} satisfies Record<keyof typeof en, string>

/** French dictionary, checked against the English keys. */
export const fr = {
  'title': 'Autorisation par défaut des sessions',
  'description': "Choisissez le mode d'autorisation par défaut pour les nouvelles sessions",
  'loading': 'Chargement',
  'unavailable': 'Indisponible',
  'preset.readOnly': 'Lecture seule',
  'preset.workspaceWrite': "Écriture dans l'espace de travail",
  'preset.fullAccess': 'Accès complet',
  'confirm.title': "Activer l'accès complet ?",
  'confirm.description': "Défini par défaut, toutes les commandes du modèle dans les nouvelles sessions s'exécutent directement sans vous demander confirmation, y compris les plus dangereuses. Activez-le avec prudence et assurez-vous d'en comprendre les conséquences possibles.",
  'confirm.acknowledge': 'Je comprends les risques et je veux continuer',
  'confirm.cancel': 'Annuler',
  'confirm.enable': "Activer l'accès complet",
} satisfies Record<keyof typeof en, string>

/** German dictionary, checked against the English keys. */
export const de = {
  'title': 'Standardberechtigung für Sitzungen',
  'description': 'Wählen Sie den Standardberechtigungsmodus für neue Sitzungen',
  'loading': 'Laden',
  'unavailable': 'Nicht verfügbar',
  'preset.readOnly': 'Nur lesen',
  'preset.workspaceWrite': 'Arbeitsbereich schreiben',
  'preset.fullAccess': 'Voller Zugriff',
  'confirm.title': 'Vollzugriff aktivieren?',
  'confirm.description': 'Wird Vollzugriff als Standard festgelegt, werden alle Befehle des Modells in neuen Sitzungen direkt und ohne Ihre Bestätigung ausgeführt, einschließlich gefährlicher Befehle. Aktivieren Sie ihn mit Vorsicht und vergewissern Sie sich, dass Sie die möglichen Folgen verstehen.',
  'confirm.acknowledge': 'Ich verstehe die Risiken und möchte weitermachen',
  'confirm.cancel': 'Abbrechen',
  'confirm.enable': 'Aktivieren Sie Vollzugriff',
} satisfies Record<keyof typeof en, string>

/** Russian dictionary, checked against the English keys. */
export const ru = {
  'title': 'Разрешения сессии по умолчанию',
  'description': 'Выберите режим разрешений по умолчанию для новых сессий',
  'loading': 'Загрузка',
  'unavailable': 'Недоступно',
  'preset.readOnly': 'Только чтение',
  'preset.workspaceWrite': 'Запись в рабочем пространстве',
  'preset.fullAccess': 'Полный доступ',
  'confirm.title': 'Включить полный доступ?',
  'confirm.description': 'Если полный доступ выбран по умолчанию, все команды модели в новых сессиях будут выполняться напрямую без запроса подтверждения, включая опасные. Включайте этот режим с осторожностью и убедитесь, что понимаете возможные последствия.',
  'confirm.acknowledge': 'Я понимаю риски и хочу продолжить',
  'confirm.cancel': 'Отмена',
  'confirm.enable': 'Включить полный доступ',
} satisfies Record<keyof typeof en, string>

/** Portuguese dictionary, checked against the English keys. */
export const pt = {
  'title': 'Permissão padrão da sessão',
  'description': 'Escolha o modo de permissão padrão para novas sessões',
  'loading': 'Carregando',
  'unavailable': 'Indisponível',
  'preset.readOnly': 'Somente leitura',
  'preset.workspaceWrite': 'Gravação no espaço de trabalho',
  'preset.fullAccess': 'Acesso total',
  'confirm.title': 'Ativar acesso total?',
  'confirm.description': 'Definido como padrão, todos os comandos do modelo em novas sessões são executados diretamente sem pedir sua confirmação, incluindo comandos perigosos. Ative com cautela e certifique-se de compreender as possíveis consequências.',
  'confirm.acknowledge': 'Entendo os riscos e quero continuar',
  'confirm.cancel': 'Cancelar',
  'confirm.enable': 'Ativar acesso total',
} satisfies Record<keyof typeof en, string>

/** Japanese copy, checked against the English keys. */
export const accessJa = {
  'mode': 'アクセスモード、現在: {name}',
  'close': '閉じる',
  'preset.readOnly': '読み取り専用',
  'preset.workspaceWrite': 'ワークスペース書き込み',
  'preset.fullAccess': 'フルアクセス',
  'confirm.title': 'フルアクセスを有効にしますか？',
  'confirm.description': 'フルアクセスを有効にすると、危険な操作を含めモデルが発行するすべてのコマンドが直接実行され、確認は求められません。起こり得る結果を理解したうえで慎重に有効にしてください。',
  'confirm.acknowledge': 'リスクを理解し、続行します',
  'confirm.dontRemind': '次回から表示しない',
  'confirm.cancel': 'キャンセル',
  'confirm.enable': 'フルアクセスを有効にする',
  'directories.menu': '書き込み可能ディレクトリ ({count})',
  'directories.title': '追加の書き込み可能ディレクトリ',
  'directories.scope': 'この会話にのみ適用されます。読み取りは常に制限されません。この許可は「ワークスペース書き込み」モードでのみ書き込み権限を追加します。',
  'directories.empty': '追加のディレクトリはありません。',
  'directories.input': 'ディレクトリの絶対パス',
  'directories.add': '追加',
  'directories.browse': 'ディレクトリを選択…',
  'directories.remove': 'ディレクトリを削除',
  'directories.pickUnavailable': 'ここではディレクトリ選択を開けません。絶対パスを入力してください。',
  'directories.confirm.title': 'このディレクトリへの書き込みを許可しますか？',
  'directories.confirm.scope': 'この会話では、エージェントがこのディレクトリ内のファイルを変更できるようになります。すでに実行中のターミナルやバックグラウンドコマンドには新しい権限は適用されません。',
  'directories.confirm.risky': 'このディレクトリは非常に広範です（ホームディレクトリやディスクのルートなど）。現在のプロジェクト外の多くのファイルが変更される可能性があります。',
  'directories.confirm.acknowledge': 'リスクを理解し、許可します',
  'directories.confirm.add': '書き込みを許可',
} satisfies Record<keyof typeof accessEn, string>

/** Spanish dictionary, checked against the English keys. */
export const accessEs = {
  'mode': 'Modo de acceso, actual: {name}',
  'close': 'Cerrar',
  'preset.readOnly': 'Sólo lectura',
  'preset.workspaceWrite': 'Escritura en el espacio de trabajo',
  'preset.fullAccess': 'Acceso completo',
  'confirm.title': '¿Habilitar acceso completo?',
  'confirm.description': 'Con el acceso completo activado, todos los comandos del modelo se ejecutan directamente sin pedirle confirmación, incluidos los peligrosos. Actívelo con precaución y asegúrese de comprender las posibles consecuencias.',
  'confirm.acknowledge': 'Entiendo los riesgos y quiero continuar.',
  'confirm.dontRemind': 'No volver a recordármelo',
  'confirm.cancel': 'Cancelar',
  'confirm.enable': 'Habilitar acceso completo',
  'directories.menu': 'Directorios escribibles ({count})',
  'directories.title': 'Directorios escribibles adicionales',
  'directories.scope': 'Solo se aplica a esta conversación. La lectura nunca está restringida; estas concesiones añaden permisos de escritura solo en el modo Escribir en el espacio de trabajo.',
  'directories.empty': 'No hay directorios adicionales.',
  'directories.input': 'Ruta absoluta del directorio',
  'directories.add': 'Añadir',
  'directories.browse': 'Elegir directorio…',
  'directories.remove': 'Quitar directorio',
  'directories.pickUnavailable': 'El selector de directorios no está disponible aquí; escriba una ruta absoluta.',
  'directories.confirm.title': '¿Permitir escrituras en este directorio?',
  'directories.confirm.scope': 'El agente podrá modificar archivos dentro de este directorio durante esta conversación. Las terminales y comandos en segundo plano ya en ejecución conservan sus permisos anteriores.',
  'directories.confirm.risky': 'Este directorio es muy amplio (por ejemplo, un directorio de usuario o la raíz del disco). El agente podría modificar muchos archivos fuera de su proyecto actual.',
  'directories.confirm.acknowledge': 'Entiendo el riesgo y quiero permitirlo',
  'directories.confirm.add': 'Permitir escrituras',
} satisfies typeof accessEn

/** French dictionary, checked against the English keys. */
export const accessFr = {
  'mode': "Mode d'accès, actuel : {name}",
  'close': 'Fermer',
  'preset.readOnly': 'Lecture seule',
  'preset.workspaceWrite': "Écriture dans l'espace de travail",
  'preset.fullAccess': 'Accès complet',
  'confirm.title': "Activer l'accès complet ?",
  'confirm.description': "Une fois l'accès complet activé, toutes les commandes du modèle s'exécutent directement sans vous demander confirmation, y compris les plus dangereuses. Activez-le avec prudence et assurez-vous d'en comprendre les conséquences possibles.",
  'confirm.acknowledge': 'Je comprends les risques et je veux continuer',
  'confirm.dontRemind': 'Ne plus me le rappeler',
  'confirm.cancel': 'Annuler',
  'confirm.enable': "Activer l'accès complet",
  'directories.menu': 'Dossiers inscriptibles ({count})',
  'directories.title': 'Dossiers inscriptibles supplémentaires',
  'directories.scope': "S'applique uniquement à cette conversation. La lecture n'est jamais restreinte ; ces autorisations ajoutent l'écriture uniquement en mode Écriture dans l'espace de travail.",
  'directories.empty': 'Aucun dossier supplémentaire.',
  'directories.input': 'Chemin absolu du dossier',
  'directories.add': 'Ajouter',
  'directories.browse': 'Choisir un dossier…',
  'directories.remove': 'Retirer le dossier',
  'directories.pickUnavailable': "Le sélecteur de dossier n'est pas disponible ici ; saisissez un chemin absolu.",
  'directories.confirm.title': "Autoriser l'écriture dans ce dossier ?",
  'directories.confirm.scope': "L'agent pourra modifier les fichiers de ce dossier pendant cette conversation. Les terminaux et commandes en arrière-plan déjà en cours conservent leurs droits précédents.",
  'directories.confirm.risky': "Ce dossier est très large (par exemple un dossier personnel ou la racine du disque). L'agent pourrait modifier de nombreux fichiers hors de votre projet actuel.",
  'directories.confirm.acknowledge': "Je comprends le risque et je veux l'autoriser",
  'directories.confirm.add': "Autoriser l'écriture",
} satisfies typeof accessEn

/** German dictionary, checked against the English keys. */
export const accessDe = {
  'mode': 'Zugriffsmodus, aktuell: {name}',
  'close': 'Schließen',
  'preset.readOnly': 'Nur lesen',
  'preset.workspaceWrite': 'Arbeitsbereich schreiben',
  'preset.fullAccess': 'Voller Zugriff',
  'confirm.title': 'Vollzugriff aktivieren?',
  'confirm.description': 'Bei aktiviertem Vollzugriff werden alle Befehle des Modells direkt und ohne Ihre Bestätigung ausgeführt, einschließlich gefährlicher Befehle. Aktivieren Sie ihn mit Vorsicht und vergewissern Sie sich, dass Sie die möglichen Folgen verstehen.',
  'confirm.acknowledge': 'Ich verstehe die Risiken und möchte weitermachen',
  'confirm.dontRemind': 'Nicht mehr erinnern',
  'confirm.cancel': 'Abbrechen',
  'confirm.enable': 'Aktivieren Sie Vollzugriff',
  'directories.menu': 'Beschreibbare Verzeichnisse ({count})',
  'directories.title': 'Zusätzliche beschreibbare Verzeichnisse',
  'directories.scope': 'Gilt nur für diese Unterhaltung. Lesen ist nie eingeschränkt; diese Freigaben ergänzen Schreibzugriff nur im Modus „In den Arbeitsbereich schreiben“.',
  'directories.empty': 'Keine zusätzlichen Verzeichnisse.',
  'directories.input': 'Absoluter Verzeichnispfad',
  'directories.add': 'Hinzufügen',
  'directories.browse': 'Verzeichnis auswählen…',
  'directories.remove': 'Verzeichnis entfernen',
  'directories.pickUnavailable': 'Die Verzeichnisauswahl ist hier nicht verfügbar; geben Sie einen absoluten Pfad ein.',
  'directories.confirm.title': 'Schreibzugriff auf dieses Verzeichnis erlauben?',
  'directories.confirm.scope': 'Der Agent darf während dieser Unterhaltung Dateien in diesem Verzeichnis ändern. Bereits laufende Terminals und Hintergrundbefehle behalten ihre bisherigen Rechte.',
  'directories.confirm.risky': 'Dieses Verzeichnis ist sehr weit gefasst (z. B. ein Benutzerverzeichnis oder das Laufwerksstammverzeichnis). Der Agent könnte viele Dateien außerhalb Ihres aktuellen Projekts ändern.',
  'directories.confirm.acknowledge': 'Ich verstehe das Risiko und möchte es trotzdem erlauben',
  'directories.confirm.add': 'Schreibzugriff erlauben',
} satisfies typeof accessEn

/** Russian dictionary, checked against the English keys. */
export const accessRu = {
  'mode': 'Режим доступа, текущий: {name}',
  'close': 'Закрыть',
  'preset.readOnly': 'Только чтение',
  'preset.workspaceWrite': 'Запись в рабочем пространстве',
  'preset.fullAccess': 'Полный доступ',
  'confirm.title': 'Включить полный доступ?',
  'confirm.description': 'При включённом полном доступе все команды модели выполняются напрямую без запроса подтверждения, включая опасные. Включайте этот режим с осторожностью и убедитесь, что понимаете возможные последствия.',
  'confirm.acknowledge': 'Я понимаю риски и хочу продолжить',
  'confirm.dontRemind': 'Больше не напоминать',
  'confirm.cancel': 'Отмена',
  'confirm.enable': 'Включить полный доступ',
  'directories.menu': 'Доступные для записи каталоги ({count})',
  'directories.title': 'Дополнительные каталоги для записи',
  'directories.scope': 'Действует только для этого диалога. Чтение не ограничивается; эти разрешения добавляют запись только в режиме «Запись в рабочей области».',
  'directories.empty': 'Дополнительных каталогов нет.',
  'directories.input': 'Абсолютный путь к каталогу',
  'directories.add': 'Добавить',
  'directories.browse': 'Выбрать каталог…',
  'directories.remove': 'Удалить каталог',
  'directories.pickUnavailable': 'Выбор каталога здесь недоступен; введите абсолютный путь.',
  'directories.confirm.title': 'Разрешить запись в этот каталог?',
  'directories.confirm.scope': 'Агент сможет изменять файлы в этом каталоге в рамках этого диалога. Уже запущенные терминалы и фоновые команды сохранят прежние права.',
  'directories.confirm.risky': 'Этот каталог очень широкий (например, домашний каталог или корень диска). Агент сможет изменить множество файлов вне текущего проекта.',
  'directories.confirm.acknowledge': 'Я понимаю риск и хочу разрешить',
  'directories.confirm.add': 'Разрешить запись',
} satisfies typeof accessEn

/** Portuguese dictionary, checked against the English keys. */
export const accessPt = {
  'mode': 'Modo de acesso, atual: {name}',
  'close': 'Fechar',
  'preset.readOnly': 'Somente leitura',
  'preset.workspaceWrite': 'Gravação no espaço de trabalho',
  'preset.fullAccess': 'Acesso total',
  'confirm.title': 'Ativar acesso total?',
  'confirm.description': 'Com o acesso total ativado, todos os comandos do modelo são executados diretamente sem pedir sua confirmação, incluindo comandos perigosos. Ative com cautela e certifique-se de compreender as possíveis consequências.',
  'confirm.acknowledge': 'Entendo os riscos e quero continuar',
  'confirm.dontRemind': 'Não lembrar novamente',
  'confirm.cancel': 'Cancelar',
  'confirm.enable': 'Ativar acesso total',
  'directories.menu': 'Diretórios graváveis ({count})',
  'directories.title': 'Diretórios graváveis adicionais',
  'directories.scope': 'Aplica-se apenas a esta conversa. A leitura nunca é restrita; estas concessões adicionam gravação apenas no modo Gravação no espaço de trabalho.',
  'directories.empty': 'Nenhum diretório adicional.',
  'directories.input': 'Caminho absoluto do diretório',
  'directories.add': 'Adicionar',
  'directories.browse': 'Escolher diretório…',
  'directories.remove': 'Remover diretório',
  'directories.pickUnavailable': 'A seleção de diretórios não está disponível aqui; informe um caminho absoluto.',
  'directories.confirm.title': 'Permitir gravações neste diretório?',
  'directories.confirm.scope': 'O agente poderá modificar arquivos neste diretório durante esta conversa. Terminais e comandos em segundo plano já em execução mantêm as permissões anteriores.',
  'directories.confirm.risky': 'Este diretório é muito amplo (por exemplo, um diretório pessoal ou a raiz do disco). O agente pode modificar muitos arquivos fora do projeto atual.',
  'directories.confirm.acknowledge': 'Entendo o risco e quero permitir',
  'directories.confirm.add': 'Permitir gravações',
} satisfies typeof accessEn
