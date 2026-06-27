export async function createChargilyCheckout({
  amount_dzd, product_title, order_id, app_url
}: { amount_dzd: number; product_title: string; order_id: string; app_url: string }) {
  // If Chargily credentials are not set or are placeholder, return a simulated checkout URL
  const secretKey = process.env.CHARGILY_SECRET_KEY;
  if (!secretKey || secretKey === 'MY_CHARGILY_SECRET_KEY' || secretKey.includes('placeholder')) {
    console.log('[Chargily Simulation] Creating simulated checkout for order:', order_id);
    return {
      checkout_url: `${app_url}/#payment/success?order_id=${order_id}&simulated=true`,
      checkout_id: `sim_chk_${Math.random().toString(36).substring(2, 10)}`
    };
  }

  const response = await fetch('https://pay.chargily.net/api/v2/checkouts', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${secretKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      amount: amount_dzd,
      currency: 'dzd',
      success_url: `${app_url}/#payment/success?order_id=${order_id}`,
      failure_url: `${app_url}/#payment/failed?order_id=${order_id}`,
      webhook_endpoint: `${app_url}/api/orders/webhook/chargily`,
      description: `Money Forest — ${product_title}`,
      metadata: { order_id }
    })
  });

  if (!response.ok) {
    const errText = await response.text();
    console.error('Chargily checkout API error:', errText);
    throw new Error(`Chargily checkout failed: ${errText}`);
  }

  const data = await response.json();
  return { checkout_url: data.checkout_url, checkout_id: data.id };
}

export function verifyWebhookSignature(body: string, signature: string): boolean {
  // Safe import for node crypto
  const crypto = require('crypto');
  const secret = process.env.CHARGILY_WEBHOOK_SECRET;
  if (!secret) return false;
  
  const expected = crypto
    .createHmac('sha256', secret)
    .update(body)
    .digest('hex');
  return expected === signature;
}
