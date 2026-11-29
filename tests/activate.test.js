import {
  afterEach, beforeEach, expect, test,
} from '@jest/globals';
import { handleEvents } from '../app/index.js';
import { COMMAND_BOT_ACTIVATE, COMMAND_BOT_DEACTIVATE } from '../app/commands/index.js';
import { t } from '../locales/index.js';
import {
  createEvents, MOCK_TEXT_OK, MOCK_USER_01, TIMEOUT,
} from './utils.js';

beforeEach(async () => {
  const events = [
    ...createEvents([COMMAND_BOT_DEACTIVATE.text]),
  ];
  await handleEvents(events);
});

afterEach(() => {
});

test('COMMAND_BOT_ACTIVATE', async () => {
  const events = [
    ...createEvents(['嗨！']), // should be ignored
    ...createEvents([COMMAND_BOT_ACTIVATE.text]),
    ...createEvents(['嗨！']),
  ];
  let results;
  try {
    results = await handleEvents(events);
  } catch (err) {
    console.error(err);
  }
  const replies = results.map(({ messages }) => messages.map(({ text }) => text));
  expect(replies).toEqual(
    [
      [
        t('__ERROR_MISSING_ENV')('VERCEL_ACCESS_TOKEN'),
        COMMAND_BOT_ACTIVATE.reply,
      ],
      [MOCK_TEXT_OK],
    ],
  );
}, TIMEOUT);
