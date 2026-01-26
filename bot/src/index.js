import 'dotenv/config';
import { Client, GatewayIntentBits } from 'discord.js';
import { setupBot } from './bot.js';

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

setupBot(client); // ✅ pass client to bot.js

client.login(process.env.DISCORD_TOKEN);
client.once('ready', () => {
  console.log('📌 Bot started at', new Date().toISOString());
  console.log(`✅ Logged in as ${client.user.tag}`);
  console.log("✅ Bot is ready");
});

