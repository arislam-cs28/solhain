/*
Main file for @Solhain's slack bot
*/

import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

// CREATING APP OBJECT --------------------------------------------------------------------------------------------------------------------------------------------------------------
const app = new App({
  token: process.env.SLACK_BOT_TOKEN!, // slackbot token
  signingSecret: process.env.SLACK_SIGNING_SECRET!, // environment variables---kept secret
});

// SETTING CONSTANTS FOR FULL CODE --------------------------------------------------------------------------------------------------------------------------------------------------
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// MEMBER JOINING RECOGNITION -------------------------------------------------------------------------------------------------------------------------------------------------------
app.event("member_joined_channel", async ({ event, say }) => {
  if (event.channel === process.env.CHANNEL_ID) {
    await say(
      `hey there, <@${event.user}>! i'm solhain, arisha's bot here. so happy to meet you! drop your favorite color in chat and have fun here :D`,
    );
  }
});

// KEYWORD RECOGNITION IN GENERAL MESSAGES FOR SOLHAIN ------------------------------------------------------------------------------------------------------------------------------
app.message(/light_blue_heart|🩵/, async ({ message, say }) => {
  if (
    "text" in message &&
    message.channel === process.env.CHANNEL_ID &&
    message.subtype === undefined
  ) {
    await say(`whoa, love the emoji choice :eyes:?`);
  }
});

app.message(/^solhain$/, async ({ message, say }) => {
  if (
    "text" in message &&
    message.channel === process.env.CHANNEL_ID &&
    message.subtype === undefined
  ) {
    await say(`did someone call me?`);
  }
});

app.message(/^college/, async ({ message, say }) => {
  if (
    "text" in message &&
    message.channel === process.env.CHANNEL_ID &&
    message.subtype === undefined
  ) {
    await say(
      `censor that to cxllege, please. i still censor acxdemy from my acxdemy days. never again.`,
    );
  }
});

app.message("scobarthyus", async ({ message, say }) => {
  if (
    "text" in message &&
    message.channel === process.env.CHANNEL_ID &&
    message.subtype === undefined
  ) {
    await say(
      `i remember scobarthyus. reminds me of my pet slime. is he still alive?`,
    );
  }
});

app.message(/die solhain/i, async ({ message, say }) => {
  if (
    "text" in message &&
    message.channel === process.env.CHANNEL_ID &&
    message.subtype === undefined
  ) {
    await say(
      `whoaaaa ok there i've already survived a few assassination attempts i can do another smh`,
    );
    await sleep(3000);
    await say(`people rlly say anything these days, <@${message.user}>`);
  }
});

app.message("pfp", async ({ message, say }) => {
  if (
    "text" in message &&
    message.channel === process.env.CHANNEL_ID &&
    message.subtype === undefined
  ) {
    await say(
      `i might honestly change my pfp one of these days. it's still a photo from my academy days`,
    );
    await sleep(3000);
    await say(`i do NOT look like that anymore`);
  }
});

app.message(
  /cheesecake|tiramisu|biryani|hot chocolate|rice|breakfast|dinner|lunch|snack/,
  async ({ message, say }) => {
    if (
      "text" in message &&
      message.channel === process.env.CHANNEL_ID &&
      message.subtype === undefined
    ) {
      await say(`i want food too yo`);
      await sleep(3000);
      await say(
        `used to have to fight ppl to get the last egg in rijkmond hall's dining line`,
      );
      await sleep(2000);
      await say(`pls pls pls give smth :pleading: <@${message.user}>?`);
    }
  },
);

// ALL APP COMMANDS BELOW --------------------------------------------------------------------------------------------------------------------------------------------------------

// => FUN COMMANDS ===========================================================

// => STORYLINE / PLOT COMMANDS ==============================================

// STARTING APP AND LOGGING ALL FUNCTIONS ---------------------------------------------------------------------------------------------------------------------------------------------------
(async () => {
  await app.start(process.env.PORT || 3000); // connecting to port 3000 if not instantly connected with default port
  app.logger.info("Solhain is trying her best! | Slack bot is running."); // logging that solhain is actually working
})();
