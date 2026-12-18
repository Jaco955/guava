import { App } from "@slack/bolt";
import { config } from "dotenv";

import axios from "axios";
import type { AxiosError } from "axios";

config();

const app = new App({
  token: process.env.SLACK_BOT_TOKEN!,
  signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
  app.event("member_joined_channel", async ({ event, say }) => {
    if (event.channel === process.env.CHANNEL_ID) {
      await say(
        `WElCOME <@${event.user}>, what is your favorite fruit? tell us!!(no guava glaze if you)`
      );
      await say(`everyone say hi to <@${event.user}>, HUSS HUSS HUSS`);
    }
  });

  app.message(/huss/i, async ({ message, say }) => {
    if (message.subtype === undefined && "user" in message) {
      await say(`Huss huss huss, <@${message.user}>`);
    }
  });

  app.message(/potato/i, async ({ message, say }) => {
    if (message.subtype === undefined && "user" in message) {
      await say(`viernes de papa frita bien saladita, <@${message.user}>`);
    }
  });

    app.message(/thanks guava/i, async ({ message, say }) => {
    if (message.subtype === undefined && "user" in message) {
      await say(`your human gratitude is so thanked!!`);
    }
  });

  app.command("/jolly-mixer-guava", async ({ ack, respond, logger }) => {
    await ack();

    try {
      const response = await axios.get(
        "https://www.themealdb.com/api/json/v1/1/random.php"
      );
      const  meal  = response.data.meals?.[0];

      await respond({
        text: `Your jolly meal rec is: ${meal.strMeal}`,
      });
    } catch (err) {
      const axiosErr = err as AxiosError;
      logger.error(axiosErr.message || err);
      await respond({ text: "no jolly for you :0" });
    }
  });

  app.command("/cinephile-guava", async ({ ack, respond, logger }) => {
    await ack();

    try {
      const response = await axios.get(
        "https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc"
      );
      const  drink  = response.data.drinks?.[0];

      await respond({
        text: `Your movie for today is: ${drink.strDrink}`,
      });
    } catch (err) {
      const axiosErr = err as AxiosError;
      logger.error(axiosErr.message || err);
      await respond({ text: "go out and touch grass today :P" });
    }
  });


  await app.start(Number(process.env.PORT) || 3000);
  app.logger.info("Your bot is running go catch it");
})();
