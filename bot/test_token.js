require('dotenv').config();
const { Telegraf } = require('telegraf');
const bot = new Telegraf(process.env.BOT_TOKEN);

console.log('Testing token...');
bot.telegram.getMe().then((me) => {
    console.log('Token is valid! Bot name:', me.first_name);
    process.exit(0);
}).catch((err) => {
    console.error('Token is invalid or network error:', err.message);
    process.exit(1);
});
