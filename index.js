import { Client, GatewayIntentBits } from "discord.js";
import cron from "node-cron";

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages
  ]
});

// Your channel + role IDs
const ANNOUNCE_CHANNEL = "1420580431702523908";
const ROLE_ID = "1518920058749845627";

// Message pool with @everyone
const messages = [
  `@everyone\n🌺 **Pioneer Archives Update**\n\n{member} has officially survived 365 days in the streets with us. Their badge glows brighter today. Respect the journey.`,
  `@everyone\n🛹 **Pioneer Anniversary Check**\n\n{member} hit the one-year mark today. Still rolling. Still solid. Still family.`,
  `@everyone\n🔥 **Anniversary Alert**\n\n{member} been stuck with us for a whole year. No refunds. No exchanges. You locked in now.`,
  `@everyone\n🌺 **Pioneer Ohana Moment**\n\n{member} joined us one year ago today. Grateful you’re part of the crew. Much love always.`,
  `@everyone\n⚡ **Pioneer Time Warp**\n\n{member} just hit their one-year mark. Twelve months of chaos, vibes, and questionable decisions. Certified Pioneer now.`
];

// Daily check at 9 AM Hawaii time (19:00 UTC)
cron.schedule("0 19 * * *", async () => {
  const guild = client.guilds.cache.first();
  if (!guild) return;

  await guild.members.fetch();

  const channel = guild.channels.cache.get(ANNOUNCE_CHANNEL);
  if (!channel) return;

  const today = new Date();

  guild.members.cache.forEach(member => {
    if (member.user.bot) return;

    const joined = new Date(member.joinedAt);
    const oneYearLater = new Date(joined);
    oneYearLater.setFullYear(joined.getFullYear() + 1);

    const sameDay =
      oneYearLater.getDate() === today.getDate() &&
      oneYearLater.getMonth() === today.getMonth() &&
      oneYearLater.getFullYear() === today.getFullYear();

    if (sameDay) {
      const msg = messages[Math.floor(Math.random() * messages.length)]
        .replace("{member}", `${member}`);

      channel.send(msg);
      member.roles.add(ROLE_ID).catch(() => {});
    }
  });
});

client.once("ready", () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.login(process.env.BOT_TOKEN);
