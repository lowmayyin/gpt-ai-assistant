import {
  afterEach, beforeEach, expect, test,
} from '@jest/globals';
import { handleEvents } from '../app/index.js';
import { COMMAND_BOT_TALK } from '../app/commands/index.js';
import {
  createEvents, TIMEOUT, MOCK_USER_01, MOCK_TEXT_OK,
} from './utils.js';

beforeEach(() => {
  //
});

afterEach(() => {
});

test('COMMAND_BOT_TALK', async () => {
  const events = [
    ...createEvents([`${COMMAND_BOT_TALK.text}人工智慧`]),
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
