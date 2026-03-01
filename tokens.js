// status can be "online", "idle", "dnd", or "invisible" or "offline"
export default [
    {
        channelId: process.env.CHANNEL_ID,
        serverId: process.env.GUILD_ID,
        token: process.env.TOKEN,
        selfDeaf: true,
        autoReconnect: {
            enabled: true,
            delay: 5, // ثواني
            maxRetries: 5,
        },
        presence: {
            status: "dnd",
        },
        selfMute: true,
    },
];
