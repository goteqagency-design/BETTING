require('dotenv').config();
const { getUncachableStripeClient } = require('./server/stripeClient');

async function createProducts() {
  const stripe = await getUncachableStripeClient();

  console.log('Creating PointzWin subscription products...');

  const basicProduct = await stripe.products.create({
    name: 'Basic',
    description: 'Perfect for beginners. Build discipline and avoid overbetting.',
    metadata: {
      tier: 'basic',
      features: 'Main markets only,Confidence ratings,Bankroll guardrails',
    },
  });
  console.log('Created Basic product:', basicProduct.id);

  await stripe.prices.create({
    product: basicProduct.id,
    unit_amount: 999,
    currency: 'usd',
    recurring: { interval: 'week', interval_count: 1 },
    metadata: { cycle: '7', picks_per_day: '2' },
  });

  await stripe.prices.create({
    product: basicProduct.id,
    unit_amount: 1999,
    currency: 'usd',
    recurring: { interval: 'day', interval_count: 15 },
    metadata: { cycle: '15', picks_per_day: '4' },
  });

  await stripe.prices.create({
    product: basicProduct.id,
    unit_amount: 2999,
    currency: 'usd',
    recurring: { interval: 'month', interval_count: 1 },
    metadata: { cycle: '30', picks_per_day: '6' },
  });

  console.log('Created Basic prices');

  const proProduct = await stripe.products.create({
    name: 'Pro',
    description: 'For serious bettors. The daily edge lives here.',
    metadata: {
      tier: 'pro',
      featured: 'true',
      features: 'Pre-game + select live spots,Model-backed plays,Small parlays allowed,Weekly performance recap',
    },
  });
  console.log('Created Pro product:', proProduct.id);

  await stripe.prices.create({
    product: proProduct.id,
    unit_amount: 1399,
    currency: 'usd',
    recurring: { interval: 'week', interval_count: 1 },
    metadata: { cycle: '7', picks_per_day: '3' },
  });

  await stripe.prices.create({
    product: proProduct.id,
    unit_amount: 2399,
    currency: 'usd',
    recurring: { interval: 'day', interval_count: 15 },
    metadata: { cycle: '15', picks_per_day: '6' },
  });

  await stripe.prices.create({
    product: proProduct.id,
    unit_amount: 3399,
    currency: 'usd',
    recurring: { interval: 'month', interval_count: 1 },
    metadata: { cycle: '30', picks_per_day: '9+' },
  });

  console.log('Created Pro prices');

  const vipProduct = await stripe.products.create({
    name: 'VIP',
    description: 'Ultimate access. Priority timing. Insider channel.',
    metadata: {
      tier: 'vip',
      features: 'All sports & markets,Early access to picks,Private VIP channel,Personal handicapper option',
    },
  });
  console.log('Created VIP product:', vipProduct.id);

  await stripe.prices.create({
    product: vipProduct.id,
    unit_amount: 3499,
    currency: 'usd',
    recurring: { interval: 'week', interval_count: 1 },
    metadata: { cycle: '7', picks_per_day: 'unlimited' },
  });

  await stripe.prices.create({
    product: vipProduct.id,
    unit_amount: 6999,
    currency: 'usd',
    recurring: { interval: 'day', interval_count: 15 },
    metadata: { cycle: '15', picks_per_day: 'unlimited' },
  });

  await stripe.prices.create({
    product: vipProduct.id,
    unit_amount: 9999,
    currency: 'usd',
    recurring: { interval: 'month', interval_count: 1 },
    metadata: { cycle: '30', picks_per_day: 'unlimited' },
  });

  console.log('Created VIP prices');

  console.log('\nAll products created successfully!');
  console.log('Products will be synced to database via webhooks.');
}

createProducts().catch(console.error);
