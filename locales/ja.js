const ja = {
  __COMMAND_BOT_ACTIVATE_LABEL: '自動応答をオンにする',
  __COMMAND_BOT_ACTIVATE_TEXT: '自動応答をオンにする',
  __COMMAND_BOT_ACTIVATE_ALIASES: [],
  __COMMAND_BOT_ACTIVATE_REPLY: 'オンにしました',
  __COMMAND_BOT_DEACTIVATE_LABEL: '自動応答をオフにする',
  __COMMAND_BOT_DEACTIVATE_TEXT: '自動応答をオフにする',
  __COMMAND_BOT_DEACTIVATE_ALIASES: [],
  __COMMAND_BOT_DEACTIVATE_REPLY: 'オフにしました',
  __COMMAND_BOT_DRAW_LABEL: '描いて',
  __COMMAND_BOT_DRAW_TEXT: '描いて',
  __COMMAND_BOT_DRAW_ALIASES: [],
  __COMMAND_BOT_DRAW_DEMO_LABEL: '描いて',
  __COMMAND_BOT_DRAW_DEMO_TEXT: '猫を描いて',
  __COMMAND_BOT_SEARCH_LABEL: '查詢', // TODO
  __COMMAND_BOT_SEARCH_TEXT: '查詢', // TODO
  __COMMAND_BOT_SEARCH_ALIASES: [],
  __COMMAND_BOT_SEARCH_DEMO_LABEL: '查詢', // TODO
  __COMMAND_BOT_SEARCH_DEMO_TEXT: '查詢日期', // TODO
  __COMMAND_BOT_SUMMON_DEMO_LABEL: 'サモン',
  __COMMAND_BOT_SUMMON_DEMO_TEXT: '元気？',
  __COMMAND_BOT_TALK_LABEL: '話して',
  __COMMAND_BOT_TALK_TEXT: '話して',
  __COMMAND_BOT_TALK_ALIASES: [],
  __COMMAND_BOT_TALK_DEMO_LABEL: '話して',
  __COMMAND_BOT_TALK_DEMO_TEXT: '自分のことを話して',
  __COMMAND_SYS_COMMAND_LABEL: 'コマンド',
  __COMMAND_SYS_COMMAND_TEXT: 'コマンド',
  __COMMAND_SYS_DOC_LABEL: 'ドキュメンテーション',
  __COMMAND_SYS_DOC_TEXT: 'ドキュメンテーション',
  __COMMAND_SYS_DEPLOY_LABEL: '再起動',
  __COMMAND_SYS_DEPLOY_TEXT: '再起動',
  __COMMAND_SYS_DEPLOY_REPLY: '再起動しています',
  __COMMAND_SYS_REPORT_LABEL: 'バグレポート',
  __COMMAND_SYS_REPORT_TEXT: 'バグレポート',
  __COMMAND_SYS_VERSION_LABEL: 'バージョン',
  __COMMAND_SYS_VERSION_TEXT: 'バージョン',
  __COMMAND_SYS_VERSION_REPLY: (version, isLatest) => `Your version is ${isLatest ? 'up-to-date' : version}.`,
  __COMPLETION_DEFAULT_SYSTEM_PROMPT: '', // TODO
  __COMPLETION_DEFAULT_HUMAN_PROMPT: (name) => (name ? `私は${name}です` : 'こんにちは'),
  __COMPLETION_DEFAULT_AI_PROMPT: (name) => (name ? `私は${name}です` : 'こんにちは'),
  __COMPLETION_DEFAULT_AI_TONE: (tone) => (tone ? `以${tone}的語氣回應我：` : ''), // TODO
  __COMPLETION_SEARCH: (a, q) => `根據「${a}」查詢結果，回答「${q}」問題`, // TODO
  __COMPLETION_SEARCH_NOT_FOUND: '查無資料', // TODO
  __COMPLETION_QUOTATION_MARK_OPENING: '「',
  __COMPLETION_QUOTATION_MARK_CLOSING: '」',
  __ERROR_ECONNABORTED: '接続がタイムアウトしました。',
  __ERROR_UNKNOWN: '技術的な問題が発生しています。',
  __ERROR_MAX_GROUPS_REACHED: '最大ユーザー数に達しています。',
  __ERROR_MAX_USERS_REACHED: '最大グループ数に達しています。',
  __ERROR_MISSING_ENV: (v) => `「${v}」環境変数が見つかりません。`,
  __MESSAGE_NEW_VERSION_AVAILABLE: (version) => `A new version ${version} is now available!`,
  __SOURCE_NAME_SOME_GROUP: 'あるグループ',
  __SOURCE_NAME_SOMEONE: 'あるユーザー',
};

export default ja;
