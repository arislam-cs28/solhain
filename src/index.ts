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
  app.event("member_joined_channel", async ({ event, say }) => {
    if (event.channel === process.env.CHANNEL_ID) {
      await say(
        `hey there, <@${event.user}>! i'm solhain, arisha's bot here. so happy to meet you! drop your favorite color in chat and have fun here :D`,
      );
    }
  });

  app.message(/light_blue_heart|🩵/, async ({ message, say }) => {
    console.log("a")
    if (
      "text" in message &&
      message.channel === process.env.CHANNEL_ID &&
      message.subtype === undefined
    ) {
      await say(`whoa, love the emoji choice :eyes:?`);
    }
  });

  await app.start(process.env.PORT || 3000);

  app.logger.info("Solhain is trying her best! | Slack bot is running.");
})();
