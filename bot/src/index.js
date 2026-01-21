import 'dotenv/config';
import { Client, IntentsBitField } from 'discord.js';

const client = new Client(
    {
        intents: [
            IntentsBitField.Flags.Guilds,
            IntentsBitField.Flags.GuildMembers,
            IntentsBitField.Flags.GuildModeration,
            IntentsBitField.Flags.GuildMessages,
            IntentsBitField.Flags.MessageContent,
        ]
    }
);

// suspicious words with their score on the "scamness"
const susWords = {
    //very sus
    'ps5': 10,
    'giving away': 10,
    'camera': 10,
    'macbook': 10,
    'tv': 10,
    'bike': 10,
    'ticket': 10,
    'resell': 10,
    'xbox': 10,
    
    //kinda sus
    'free': 5,

    //sus in some context
    'http': 3
}
client.login(process.env.TOKEN);
console.log(!!process.env.TOKEN); // should print true

client.once('ready', () => {
  console.log(`Logged in as ${client.user.tag}`);
  console.log("✅✅ Bot is ready");
});

client.on ('messageCreate', (msg) => {
    
    //sanity check
    if (msg.author.bot){return}
    const text = msg.content.toLowerCase();
    
    if (text === "test"){
        msg.reply("test");
        return;
    }
    
    let score = 0;
    let banCheck = 0;

    for (const [word, weight] of Object.entries(susWords)){
        if(text.includes(word)){ score += weight }
    }

    //check possibility of the user being a scammer
    //check their join date, duplicated message and stuff 
    if (score >= 13){
        msg.reply("This message is suspicious")
        banCheck += 1;
    }

    
});
