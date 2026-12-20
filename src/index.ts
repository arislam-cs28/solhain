/*
Main file for @Solhain's slack bot
*/

import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

// creating app object
const app = new App({
  token: process.env.SLACK_BOT_TOKEN!, // slackbot token
  signingSecret: process.env.SLACK_SIGNING_SECRET!, // environment variables---kept secret
});

(async () => {
  // member joining recognition
  app.event("member_joined_channel", async ({ event, say }) => {
    if (event.channel === process.env.CHANNEL_ID) {
      await say(
        `hey there, <@${event.user}>! i'm solhain, arisha's bot here. so happy to meet you! drop your favorite color in chat and have fun here :D`,
      );
    }
  });

  // keywords and phrases that solhain can recognize
  app.message(/light_blue_heart|🩵/, async ({ message, say }) => {
    if (
      "text" in message &&
      message.channel === process.env.CHANNEL_ID &&
      message.subtype === undefined
    ) {
      await say(`whoa, love the emoji choice :eyes:?`);
    }
  });

  app.message(/^solhain$/, async ({message, say}) => {
    if (
      "text" in message &&
      message.channel === process.env.CHANNEL_ID &&
      message.subtype === undefined
    ) {
      await say(`did someone call me?`);
    }
  });

  app.message(/^college/, async ({message, say}) => {
    if (
      "text" in message &&
      message.channel === process.env.CHANNEL_ID &&
      message.subtype === undefined
    ) {
      await say(`censor that to cxllege, please. i still censor acxdemy from my acxdemy days. never again.`);
    }
  });

  app.message("scobarthyus", async ({message, say}) => {
    if (
      "text" in message &&
      message.channel === process.env.CHANNEL_ID &&
      message.subtype === undefined
    ) {
      await say(`i remember scobarthyus. reminds me of my pet slime. is he still alive?`);
    }
  });

  app.message(/die solhain/i, async ({message, say}) => {
    const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
    if (
      "text" in message &&
      message.channel === process.env.CHANNEL_ID &&
      message.subtype === undefined
    ) {
      await say(`whoaaaa ok there i've already survived a few assassination attempts i can do another smh`);
      await sleep(3000);
      await say(`people rlly say anything these days, <@${message.user}>`)
    }
  });

  app.message("pfp", async ({message, say}) => {
    const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
    if (
      "text" in message &&
      message.channel === process.env.CHANNEL_ID &&
      message.subtype === undefined
    ) {
      await say(`i havent updated my pfp in a while. still a photo from my acxdemy days`);
      await sleep(5000);
      await say(`do NOT look like that anymore`);
    }
  });

  app.message(/cheesecake|tiramisu|biryani|hot chocolate|rice|breakfast|dinner|lunch|snack/, async ({message, say}) => {
    const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
    if (
      "text" in message &&
      message.channel === process.env.CHANNEL_ID &&
      message.subtype === undefined
    ) {
      await say(`i want food too yo`);
      await sleep(3000);
      await say(`used to have to fight ppl to get the last egg in rijkmond hall's dining line`)
      await sleep(2000);
      await say(`pls pls pls give smth :pleading: <@${message.user}>`)
    }
  });

  await app.start(process.env.PORT || 3000);

  app.logger.info("Solhain is trying her best! | Slack bot is running.");
})();
