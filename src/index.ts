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

(async ()=> {
    await app.start(process.env.PORT || 3000);

    app.logger.info("Solhain is trying her best! | Slack bot is running.")
})();