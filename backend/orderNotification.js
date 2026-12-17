const recipient = 'hashkatipe2004@gmail.com';

async function sendOrderNotification(order) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.RAXWO_ORDER_EMAIL_FROM?.trim();
  if (!apiKey || !from) return 'unconfigured';

  const { customer, items } = order;
  const currency = order.currency === 'USD' ? 'USD' : 'LKR';
  const format = amount => `${currency} ${Number(amount).toLocaleString('en')}`;
  const text = [
    `Order: ${order.orderId}`,
    `Invoice: ${order.invoiceNumber}`,
    `Placed at: ${order.createdAt}`,
    '',
    `Customer: ${customer.name}`,
    `Email: ${customer.email}`,
    `Phone: ${customer.phone}`,
    customer.company && `Company: ${customer.company}`,
    customer.address && `Address: ${customer.address}`,
    '',
    'Items:',
    ...items.map(item => {
      const product = item.name || item.productId;
      const packageLabel = item.packageType ? ` (${item.packageType})` : '';
      return `- ${product}${packageLabel} × ${item.quantity || 1} — ${format(currency === 'USD' ? item.priceUSD : item.priceLKR)} each`;
    }),
    '',
    `Total: ${format(currency === 'USD' ? order.totalUSD : order.totalLKR)}`,
    `Payment method: ${order.paymentMethod.replaceAll('_', ' ')}`,
    `Payment status: ${order.paymentStatus}`,
  ].filter(line => line !== undefined && line !== null && line !== false).join('\n');

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'Idempotency-Key': `order-notification/${order.orderId}`,
    },
    body: JSON.stringify({ from, to: [recipient], subject: `New Raxwo order ${order.orderId}`, text }),
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw new Error(`Email provider returned HTTP ${response.status}`);
  return 'accepted';
}

module.exports = { sendOrderNotification };
