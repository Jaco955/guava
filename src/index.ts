import { App } from "@slack/bolt";
import { config } from "dotenv";
config();
const app = new App ({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
    });
(async () =>{
    app.event('member_joined_channel', async ({event, say}) =>{
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`WElCOME <@${event.user}>, what is your favorite fruit? tell us!!(no guava glaze if you)`)
            await say(`everyone say hi to <@${event.user}>, HUSS HUSS HUSS`)
        }
    })
    await app.start(process.env.PORT || 3000);
    app.logger.info('Your bot is running go catch it')
})();

