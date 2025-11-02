require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');

// Création du client Discord avec les intents nécessaires
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ],
});

client.once('ready', () => {
  console.log(`✅ Connecté en tant que ${client.user.tag}`);
});

client.on('messageCreate', async (message) => {
  // Ignorer les messages du bot lui-même
  if (message.author.bot) return;

  // Vérifie si le message est dans le bon salon
  if (message.channel.id !== process.env.CHANNEL_ID) return;

  // Vérifie si le message contient un fichier média (image ou vidéo)
  const hasMedia = message.attachments.some(att => {
    const type = att.contentType || '';
    return type.startsWith('image/') || type.startsWith('video/');
  });

  // Si le message n'a pas de média → on le supprime
  if (!hasMedia) {
    try {
      await message.delete();
      console.log(`🗑️ Message supprimé : ${message.content}`);
    } catch (err) {
      console.error('Erreur lors de la suppression du message :', err);
    }
  } else {
    console.log('🖼️ Média détecté, message conservé.');
  }
});

// Connexion du bot
client.login(process.env.TOKEN);
