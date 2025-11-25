require("dotenv").config();
const {
    Client,
    GatewayIntentBits,
    PermissionsBitField
} = require("discord.js");

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers
    ]
});

// ===========================
// أمر إنشاء الرتب !createroles
// ===========================

client.on("messageCreate", async (msg) => {
    if (msg.content !== "!createroles") return;

    if (!msg.member.permissions.has(PermissionsBitField.Flags.Administrator))
        return msg.reply("🚫 تحتاج صلاحية Administrator.");

    const guild = msg.guild;

    msg.reply("🔧 جاري إنشاء الرتب... الرجاء الانتظار.");

    const rolesData = [

        // ========== الإدارة ==========
        { name: "SERVER OWNER", color: "#FFD700", perms: [PermissionsBitField.Flags.Administrator] },
        { name: "Co-Owner", color: "#FFB000", perms: [PermissionsBitField.Flags.ManageGuild, PermissionsBitField.Flags.ManageRoles] },
        { name: "President", color: "#FF9900", perms: [PermissionsBitField.Flags.ManageRoles, PermissionsBitField.Flags.ManageChannels] },

        // ========== الحماية ==========
        { name: "Vet Manager", color: "#FF7043", perms: [PermissionsBitField.Flags.ViewAuditLog, PermissionsBitField.Flags.KickMembers] },
        { name: "Vet Bot's", color: "#795548", perms: [] },
        { name: "نقص حدك", color: "#5D4037", perms: [] },

        // ========== ملكي ==========
        { name: "Royal", color: "#AB47BC", perms: [] },
        { name: "Mythical", color: "#7E57C2", perms: [] },
        { name: "Ab Server ★", color: "#5C6BC0", perms: [] },

        // ========== VIP ==========
        { name: "MAZ THE GOAT", color: "#42A5F5", perms: [] },
        { name: "ALJABRI THE GOAT", color: "#29B6F6", perms: [] },
        { name: "أفضل لاعب فورت", color: "#26C6DA", perms: [] },
        { name: "خط أحمر", color: "#26A69A", perms: [] },
        { name: "محور الكون", color: "#66BB6A", perms: [] },
        { name: "الديوب", color: "#9CCC65", perms: [] },
        { name: "طفل", color: "#D4E157", perms: [] },

        // ========== المزح ==========
        { name: "حرامي التلفونات", color: "#FFEB3B", perms: [] },
        { name: "حرامي التواير", color: "#FDD835", perms: [] },
        { name: "حرامي الملابس", color: "#FBC02D", perms: [] },
        { name: "حرامي الدراجات", color: "#FFB300", perms: [] },
        { name: "حرامي البيوت", color: "#FFA000", perms: [] },
        { name: "حرامي سكوترات", color: "#FF8F00", perms: [] },
        { name: "حرامي لابتوبات", color: "#FF6F00", perms: [] },
        { name: "حرامي سيرفر", color: "#E65100", perms: [] },
        { name: "حرامي قايدة المدرسة", color: "#BF360C", perms: [] },

        // ========== الأعضاء ==========
        { name: "Friends", color: "#8D6E63", perms: [] },
        { name: "Access", color: "#795548", perms: [] },
        { name: "Mange Role’s", color: "#6D4C41", perms: [PermissionsBitField.Flags.ManageNicknames] },
        { name: "Booster", color: "#FF00FF", perms: [] },
        { name: "Room Bot’s", color: "#4E342E", perms: [] },

        // ========== النظام ==========
        { name: "Vet House Member", color: "#424242", perms: [] },
        { name: "ProBot", color: "#616161", perms: [] },
        { name: "Muted", color: "#212121", perms: [] },
        { name: "carl-bot", color: "#757575", perms: [] }
    ];

    for (const r of rolesData) {
        await guild.roles.create({
            name: r.name,
            color: r.color,
            permissions: r.perms,
            reason: "MAGLS Role Creator System Final"
        });
    }

    msg.channel.send("✅ تم إنشاء جميع الرتب بنجاح!");
});

// =======================
// تسجيل دخول البوت
// =======================
client.login(process.env.TOKEN);
