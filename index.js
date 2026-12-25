const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once('ready', () => {
  console.log('RED EYES BOT est connecté !');
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;

  if (message.content === '!suggestion') {
    const suggestion = await message.reply(
      '💡 Propose ton idée !'
    );

    await suggestion.react('👍');
    await suggestion.react('👎');
  }
});

client.login('TON_TOKEN_ICI');
