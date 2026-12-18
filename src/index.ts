import { App } from "@slack/bolt";
import { config } from "dotenv";

import axios from "axios";
import type { AxiosRequestConfig, AxiosResponse, AxiosError } from "axios";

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
            app.message('huss', async ({ message, say }) => {
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'
        ) {
            await say(`Huss huss huss, <@${message.user}>`);
        }
        });
    app.message('potato', async ({ message, say }) => {
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'
        ) {
            await say(`viernes de papa frita bien saladita, <@${message.user}>`);
        }
        });
            app.command("/silly-guava", async ({ ack, respond }) => {
    await ack();

    try {
        const response = await axios.get("https://official-joke-api.appspot.com/random_joke/5");
        await respond({
        text:
    `${response.data.setup}

    ${response.data.punchline}`
        });
    } catch (err) {
        await respond({ text: "entertain yo self" });
    }
    });

        }
        })
    await app.start(process.env.PORT || 3000);
    app.logger.info('Your bot is running go catch it')
})();

