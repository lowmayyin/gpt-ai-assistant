import {
  afterEach,
  beforeEach,
  expect,
  test,
} from '@jest/globals';
import { handleEvents } from '../app/index.js';
import { COMMAND_SYS_COMMAND } from '../app/commands/index.js';
import { createEvents, TIMEOUT, MOCK_USER_01 } from './utils.js';

beforeEach(() => {
  //
});

afterEach(() => {
});

test('COMMAND_SYS_COMMAND', async () => {
  const events = [
    ...createEvents([`${COMMAND_SYS_COMMAND.text}`]),
  ];
  let results;
  try {
    results = await handleEvents(events);
  } catch (err) {
    console.error(err);
  }
  const replies = results.map(({ messages }) => messages.map(({ altText }) => altText));
  expect(replies).toEqual(
    [
      [COMMAND_SYS_COMMAND.label],
    ],
  );
}, TIMEOUT);
