const axios = require("axios");
require("dotenv").config();
const { App } = require("@slack/bolt");

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true
});

app.command("/alibot211-ping", async ({ command, ack, respond }) => {
  const start = Date.now();
  await ack();
  const latency = Date.now() - start;
  await respond({ text: `Pong!\nLatency: ${latency}ms` });
});

app.command("/alibot211-help", async ({ command, ack, respond }) => {
  await ack();
  await respond({
    text: `Available Commands:\n/alibot211-ping - Check bot latency\n/alibot211-catfact - Get a cat fact \n/alibot211-joke - Get a random joke\n/alibot211-roll - Roll a dice\n/alibot211-time - Get the current server time`
  });
});

app.command("/alibot211-catfact", async ({ command, ack, respond }) => {
  await ack();
  try {
    const response = await axios.get("https://catfact.ninja/fact");
    await respond({ text: `Cat Fact:\n${response.data.fact}` });
  } catch (err) {
    await respond({ text: "Failed to fetch a cat fact." });
  }
});

app.command("/alibot211-joke", async ({ command, ack, respond }) => {
  await ack();
  try {
    const response = await axios.get("https://official-joke-api.appspot.com/random_joke");
    await respond({ text: `${response.data.setup}\n\n${response.data.punchline}` });
  } catch (err) {
    await respond({ text: " I am not in the mood to tell jokes." });
  }
});

app.command('/alibot211-roll', async ({ command, ack, say }) => {
  await ack();
  const roll = Math.floor(Math.random() * 6) + 1;
  await say(` <@${command.user_id}> rolled a **${roll}**!`);
});

app.command('/alibot211-time', async ({ command, ack, say }) => {
  await ack();
  const currentTime = new Date().toLocaleTimeString();
  await say(` The current server time is **${currentTime}**.`);
});

(async () => {
  await app.start();
  console.log("bot is running");
})();