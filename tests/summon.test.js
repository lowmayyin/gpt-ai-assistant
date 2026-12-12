import {
  afterEach, beforeEach, expect, test,
} from '@jest/globals';
import { handleEvents } from '../app/index.js';
import config from '../config/index.js';
import {
  createEvents, MOCK_TEXT_OK, MOCK_USER_01, TIMEOUT,
} from './utils.js';

beforeEach(() => {
  //
});

afterEach(() => {
});

test('COMMAND_BOT_SUMMON', async () => {
  const events = [
    ...createEvents([`${config.BOT_NAME} 你好`]),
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
      [MOCK_TEXT_OK],
    ],
  );
}, TIMEOUT);
