import config from '../../config/index.js';
import { generateImage } from '../../utils/index.js';
import { COMMAND_BOT_DRAW } from '../commands/index.js';
import Context from '../context.js';

/**
 * @param {Context} context
 * @returns {boolean}
 */
const check = (context) => context.hasCommand(COMMAND_BOT_DRAW);

/**
 * @param {Context} context
 * @returns {Promise<Context>}
 */
const exec = (context) => check(context) && (
  async () => {
    try {
      const trimmedText = context.trimmedText.replace(COMMAND_BOT_DRAW.text, '');
      const { url } = await generateImage({ prompt: trimmedText, size: config.OPENAI_IMAGE_GENERATION_SIZE });
      context.pushImage(url);
    } catch (err) {
      context.pushError(err);
    }
    return context;
  }
)();

export default exec;
