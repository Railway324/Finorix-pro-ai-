const { Telegraf, Markup } = require('telegraf');
const express = require('express');

// Express server for Railway ping (prevent sleep/restart)
const app = express();
app.get('/', (req, res) => res.send('Bot is running'));
app.listen(process.env.PORT || 3000, () => console.log('Express server running'));

// ==========================
// Bot Token from Environment Variable
// ==========================
const BOT_TOKEN = process.env.BOT_TOKEN;
if (!BOT_TOKEN) {
  console.error("❌ BOT_TOKEN not set in environment variables!");
  process.exit(1);
}

const bot = new Telegraf(BOT_TOKEN);

// ==========================
// Channel link and Rules
// ==========================
const CHANNEL_LINK = 'https://t.me/finorixproai';
const RULES = {
  English: `📌 Trading Rules:
1️⃣ First, select your pair and upload the image.
2️⃣ Take a screenshot if candle time is 30 seconds.
3️⃣ Trade when candle is big.
4️⃣ Use MTG when loss.
5️⃣ Don't download from update market.
6️⃣ Trade GAP UP and GAP DOWN accordingly.`,
  বাংলা: `📌 ট্রেডিং রুলস:
1️⃣ প্রথমে পেয়ার সিলেক্ট করুন, তারপর ইমেজ আপলোড করুন।
2️⃣ ক্যান্ডেল টাইম ৩০ সেকেন্ড হলে স্ক্রিনশট নিন।
3️⃣ ক্যান্ডেল বড় হলে ট্রেড করুন।
4️⃣ লস হলে MTG ব্যবহার করুন।
5️⃣ আপডেট মার্কেটে ডাউন এন্ট্রি নেবেন না।
6️⃣ GAP UP এবং GAP DOWN অনুযায়ী ট্রেড করুন।`,
  हिन्दी: `📌 ट्रेडिंग रूल्स:
1️⃣ पहले पेयर चुनें, फिर इमेज अपलोड करें।
2️⃣ कैंडल टाइम 30 सेकंड हो तो स्क्रीनशॉट लें।
3️⃣ कैन्डल बड़ा हो तो ट्रेड करें।
4️⃣ नुकसान हो तो MTG इस्तेमाल करें।
5️⃣ अपडेट मार्केट में डाउन एंट्री न लें।
6️⃣ GAP UP और GAP DOWN अनुसार ट्रेड करें।`
};

// ==========================
// /start Command
// ==========================
bot.start(async (ctx) => {
  try {
    await ctx.reply(
      "Welcome! Please join our Telegram channel first.",
      Markup.inlineKeyboard([
        Markup.button.url("Join Telegram ✅", CHANNEL_LINK),
        Markup.button.callback("Confirm ✅", "confirm_join")
      ])
    );
  } catch (err) {
    console.error(err);
  }
});

// ==========================
// Confirm Join
// ==========================
bot.action("confirm_join", async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await ctx.editMessageText(
      "Please select your language:",
      Markup.inlineKeyboard([
        Markup.button.callback("English", "lang_English"),
        Markup.button.callback("বাংলা", "lang_বাংলা"),
        Markup.button.callback("हिन्दी", "lang_हिन्दी")
      ])
    );
  } catch (err) {
    console.error(err);
  }
});

// ==========================
// Language selection
// ==========================
bot.action(/lang_(.+)/, async (ctx) => {
  try {
    const lang = ctx.match[1];
    await ctx.answerCbQuery();
    await ctx.editMessageText(
      RULES[lang],
      Markup.inlineKeyboard([
        Markup.button.callback("Confirm ✅", "final_confirm")
      ])
    );
  } catch (err) {
    console.error(err);
  }
});

// ==========================
// Final Confirm → Bot Button
// ==========================
bot.action("final_confirm", async (ctx) => {
  try {
    await ctx.answerCbQuery();
    await ctx.editMessageText(
      "All set! Open Finorix Pro AI:",
      Markup.inlineKeyboard([
        Markup.button.url(
          "Finorix Pro AI",
          "https://courageous-bubblegum-a6fe2e.netlify.app/"
        )
      ])
    );
  } catch (err) {
    console.error(err);
  }
});

// ==========================
// Launch bot
// ==========================
bot.launch()
  .then(() => console.log("✅ Bot is running..."))
  .catch(err => console.error("❌ Bot failed to launch:", err));

// Graceful stop
process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));