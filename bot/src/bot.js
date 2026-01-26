// susWords + scoring helpers here or import them from other files
const susWords = {
    'ps5': 10,
    'xbox': 10,
    'camera': 10,
    'macbook': 10,
    'mac book': 10,
    'tv': 10,
    'bike': 10,
    'ticket': 10,

    'giving away': 10,
    'giving out': 10,
    'resell': 10,

    'free': 5,

    'http': 3,
};

const THRESHOLD = 15;

function countSubstrings(text, word) {
    let count = 0;
    let pos = text.indexOf(word);
    while (pos !== -1) {
        count++;
        pos = text.indexOf(word, pos + word.length);
    }
    return count;
}

function scoreText(textRaw) {
    const text = (textRaw || '').toLowerCase();
    let score = 0;

    for (const [word, weight] of Object.entries(susWords)) {
        const count = countSubstrings(text, word);
        if (count > 0) {
            // optional cap
            score += Math.min(count, 5) * weight;
        }
    }

    // simple link bonus (regex-free alternative is text.includes('http'))
    if (text.includes('http://') || text.includes('https://')) score += 10;

    return score;
}

async function evaluateMessage(message) {
    let banCheck = 0;
    // handle partials if you enabled partials (optional)
    if (message.partial) {
        try { await message.fetch(); } catch { return; }
    }

    if (!message.content) return;
    if (message.author?.bot || message.webhookId) return;

    if (message.content === "test"){
        await message.reply("test");
        return;
    }
    const score = scoreText(message.content);

    if (score >= THRESHOLD) {
        //check possibility of the user being a scammer
        //check their join date, duplicated message and stuff 
        await message.reply('This message is suspicious.');

        banCheck += 1;
        console.log("CONTENT:", JSON.stringify(message.content));
        console.log("SCORE:", score);
        console.log("BanCheck Count:", banCheck);

        // optional: await message.delete();
    }
}

// ✅ This function wires events using the passed-in client
export function setupBot(client) {
    client.once('ready', () => {
    console.log(`Logged in as ${client.user.tag}`);
    });

    client.on('messageCreate', async (message) => {
        try {
            await evaluateMessage(message);
        } catch (err) {
            console.error('messageCreate handler error:', err);
        }
    });

    client.on('messageUpdate', async (oldMessage, newMessage) => {
    try {
        // skip if content unchanged (oldMessage might be partial)
        if (oldMessage?.content && newMessage?.content && oldMessage.content === newMessage.content) return;

        await evaluateMessage(newMessage);
    } catch (err) {
        console.error('messageUpdate handler error:', err);
    }
    });
}

