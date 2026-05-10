const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const TOKEN = 'MTUwMjQ5NTU1NDk5Mzc4NjkxMQ.GXYYpv.zKjfX45JVAIgFoYOD2jtWpICeb1hJhcQwqHpW0';

client.once('ready', () => {
  console.log(`Bot online hai: ${client.user.tag}`);
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;
  const content = message.content.trim().toLowerCase();
  const color = 0xBEFF6A;

  const embeds = {
    '.1step': new EmbedBuilder()
      .setColor(color)
      .setTitle('📊 1-STEP EVALUATION ACCOUNT')
      .addFields(
        { name: '🎯 Profit Target', value: '8%' },
        { name: '📅 Min Trading Days', value: '3 Days' },
        { name: '📉 Max Daily Loss', value: '3%' },
        { name: '📉 Max Overall Loss', value: '7% (Static)' },
        { name: '💰 Profit Split', value: 'Bi-weekly (On Demand with Add-on)' },
        { name: '✅ Consistency Rule', value: 'NO' }
      ),

    '.1steppro': new EmbedBuilder()
      .setColor(color)
      .setTitle('📊 1-STEP PRO ACCOUNT')
      .addFields(
        { name: '🎯 Profit Target', value: '10% (Evaluation) | None (Funded)' },
        { name: '📉 Daily Drawdown', value: '3% All Stages' },
        { name: '💰 Profit Split', value: '80% (100% with Add-on)' },
        { name: '⚡ Payout Cycle', value: 'On Demand' },
        { name: '📅 Min Trading Days', value: '3 (Evaluation) | 1 (Funded)' }
      ),

    '.consistency': new EmbedBuilder()
      .setColor(color)
      .setTitle('📋 CONSISTENCY RULE')
      .setDescription('✅ Completely **REMOVED** from all models\n✅ Applies to all accounts after **7th Jan**\n✅ No consistency rule at **ANY** stage\n✅ Includes **Instant Accounts**'),

    '.weekendholdrule': new EmbedBuilder()
      .setColor(color)
      .setTitle('⏳ WEEKEND HOLDING RULE')
      .setDescription('✅ Hold trades over weekend on all **Evaluation & Simulated Funded** accounts\n\n💡 **Instant Funding** → Purchase Weekend Holding Add-on during checkout'),

    '.maxallocation': new EmbedBuilder()
      .setColor(color)
      .setTitle('💰 MAX ALLOCATION')
      .addFields(
        { name: '🏦 Instant Funded', value: '$400,000', inline: true },
        { name: '🏦 Challenge Funded', value: '$400,000', inline: true },
        { name: '🏆 Combined Total', value: '$800,000' }
      ),

    '.currentoffer': new EmbedBuilder()
      .setColor(color)
      .setTitle('🔥 MAY MADNESS SALE IS LIVE!')
      .setDescription('✅ **40% OFF** → Instant Models\n✅ **50% OFF** → Evaluation Models\n✅ **Buy 1 Get 1 Free** (25K+)\n✅ **125%** Refundable Fees\n\n🎟️ Code: **B1G1**\n⏳ Valid till **18th May**\n\n🎁 **FREE ACCOUNT BONUS**\nEvaluation → Pass Challenge = 1 Free\nInstant → 2nd Payout = 1 Free'),

    '.ondemand': new EmbedBuilder()
      .setColor(color)
      .setTitle('⚡ ON DEMAND PAYOUT')
      .setDescription('✅ No fixed dates!\n✅ Request anytime after meeting minimum requirements\n✅ Simple, Fast & Hassle-free!'),

    '.reviewproc': new EmbedBuilder()
      .setColor(color)
      .setTitle('🔍 REVIEW PROCESS')
      .setDescription('1️⃣ **Risk Team Reviews**\n→ Email within 24-72 business hours\n\n2️⃣ **KYC Verification**\n→ Invitation sent if not done\n\n3️⃣ **Payout Approval**\n→ Confirmation email sent\n\n4️⃣ **Payment Processing**\n→ Sent within 12 hours\n→ OR $1,000 extra bonus!'),

    '.payout': new EmbedBuilder()
      .setColor(color)
      .setTitle('💸 PAYOUT INFO')
      .setDescription('🔹 **Below $300** → Crypto (USDT TRC20)\n🔹 **Above $300** → Rise Only\n\n💡 **Rise Details**\n→ $35 processing fee\n→ Charged once per month only'),

    '.refundfee': new EmbedBuilder()
      .setColor(color)
      .setTitle('💵 REFUND FEE INFO')
      .addFields(
        { name: '🔹 Evaluation', value: 'After 2nd Payout' },
        { name: '🔹 Instant Funding', value: 'After 3rd Payout' },
        { name: '🔹 Subscription', value: 'After 3rd Payout' }
      )
      .setDescription('✅ Auto refunded with payout\n✅ Same wallet as payout\n✅ Includes discounts'),

    '.ruleviolate': new EmbedBuilder()
      .setColor(color)
      .setTitle('⚠️ RULE VIOLATION INFO')
      .setDescription('❌ Violation = **Review** (NOT hard breach)\n\n🔍 Risk team reviews during:\n→ Withdrawal request\n→ After challenge completion\n\n📧 You will receive update via email'),

    '.payoutreq': new EmbedBuilder()
      .setColor(color)
      .setTitle('📋 PAYOUT REQUIREMENTS')
      .addFields(
        { name: '🔹 1-Step', value: '3 Days + $100', inline: true },
        { name: '🔹 1-Step PRO', value: '1 Day + $100', inline: true },
        { name: '🔹 2-Step', value: '5 Days + $100', inline: true },
        { name: '🔹 Instant Lite', value: '5 Days + $100', inline: true },
        { name: '🔹 Instant Squad', value: '5 Days + 4%', inline: true }
      ),

    '.inactive': new EmbedBuilder()
      .setColor(color)
      .setTitle('⚠️ INACTIVITY RULE')
      .setDescription('❌ **21 Days** no trade = Account **BREACHED**\n❌ Cannot be reinstated\n❌ Fee **NOT** refunded\n\n✅ Stay active to keep account safe!'),

    '.layering': new EmbedBuilder()
      .setColor(color)
      .setTitle('🚫 LAYERING RULE')
      .setDescription('❌ Max **2** open positions on same asset\n❌ **3 or more** = NOT ALLOWED'),
  };

  if (embeds[content]) {
    return message.channel.send({ embeds: [embeds[content]] });
  }
});

client.login(TOKEN);