require('dotenv').config();
const { Telegraf, Markup } = require('telegraf');

const bot = new Telegraf(process.env.BOT_TOKEN);
const ADMIN_ID = process.env.ADMIN_ID;

const fs = require('fs');
let WEB_APP_URL = process.env.WEB_APP_URL || 'https://c3f3a297d32ea1.lhr.life'; 
if (!process.env.WEB_APP_URL && fs.existsSync('./url.txt')) {
    WEB_APP_URL = fs.readFileSync('./url.txt', 'utf8').trim();
} 

bot.start(async (ctx) => {
    try {
        await ctx.reply(
            "Добро пожаловать! Выберите язык / Куш келипсиз! Тилди тандаңыз:",
            Markup.inlineKeyboard([
                [Markup.button.callback('🇷🇺 Русский', 'lang_ru'), Markup.button.callback('🇰🇬 Кыргызча', 'lang_kg')]
            ])
        );
    } catch (e) {
        console.error('Start xatosi:', e.description);
    }
});

bot.action('lang_ru', async (ctx) => {
    try {
        await ctx.deleteMessage().catch(() => {});
        await ctx.reply(
            "🍕🍣 *Служба доставки Пиццы и Суши!*\n\n✨ Насладитесь самыми вкусными блюдами в городе.\n🚀 Быстрая доставка, свежие ингредиенты и незабываемый вкус!\n\n👇 Нажмите кнопку ниже, чтобы открыть наше удобное меню:",
            {
                parse_mode: 'Markdown',
                ...Markup.keyboard([
                    Markup.button.webApp("📱 Открыть меню", WEB_APP_URL)
                ]).resize()
            }
        );
    } catch (e) {
        console.error(e);
    }
});

bot.action('lang_kg', async (ctx) => {
    try {
        await ctx.deleteMessage().catch(() => {});
        await ctx.reply(
            "🍕🍣 *Пицца жана Суши жеткирүү кызматы!*\n\n✨ Шаарыбыздагы эң даамдуу тамактардан даам сызыңыз.\n🚀 Тез жеткирүү, жаңы азыктар жана өзгөчө даам!\n\n👇 Менюну көрүү үчүн төмөнкү баскычты басыңыз:",
            {
                parse_mode: 'Markdown',
                ...Markup.keyboard([
                    Markup.button.webApp("📱 Менюну ачуу", WEB_APP_URL)
                ]).resize()
            }
        );
    } catch (e) {
        console.error(e);
    }
});

bot.on('web_app_data', async (ctx) => {
    try {
        const data = JSON.parse(ctx.webAppData.data.text());
        const { name, phone, items, total } = data;

        let orderText = `🛍 Жаңы буйрутма!\n\n`;
        orderText += `👤 Аты-жөнү: ${name}\n`;
        orderText += `📞 Телефон: ${phone}\n\n`;
        orderText += `🍕 Буйрутма курамы:\n`;
        
        items.forEach(item => {
            orderText += `- ${item.name} x ${item.quantity} = ${(item.price * item.quantity).toLocaleString()} сом\n`;
        });

        orderText += `\n💰 Жалпы сумма: ${total.toLocaleString()} сом`;

        // Adminga yuborish
        if (ADMIN_ID) {
            await bot.telegram.sendMessage(ADMIN_ID, orderText);
        }

        // Mijozga javob
        await ctx.reply("Буйрутмаңыз ийгиликтүү кабыл алынды! Курьерибиз жакында сиз менен байланышат");
    } catch (e) {
        console.error('Xatolik:', e);
        ctx.reply("Катачылык кетти. Сураныч, кайра аракет кылып көрүңүз.");
    }
});

bot.catch((err, ctx) => {
    console.error('Bot error:', err);
});

console.log('Starting bot...');
bot.launch().then(() => {
    console.log('Bot ishga tushdi!');
}).catch((err) => {
    console.error('Launch xatosi:', err);
});

// Enable graceful stop
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
