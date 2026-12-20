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
    if (
      "text" in message &&
      message.channel === process.env.CHANNEL_ID &&
      message.subtype === undefined
    ) {
      await say(`whoaaaa ok there i've already survived a few assassination attempts i can do another smh`);
      await say(`people rlly say anything these days, <@${message.user}>`)
    }
  });

  await app.start(process.env.PORT || 3000);

  app.logger.info("Solhain is trying her best! | Slack bot is running.");
})();
