const express = require('express');
const mongoose = require('mongoose');
const { createHash, timingSafeEqual } = require('node:crypto');
const Order = require('../models/Order');
const store = require('../store');

const router = express.Router();
const pageSize = 50;
const digest = value => createHash('sha256').update(value).digest();

function shareableOrder(order) {
  const { orderId, invoiceNumber, createdAt, customer, items, totalLKR, totalUSD,
    currency, paymentMethod, paymentStatus, status } = order;
  return {
    orderId, invoiceNumber, createdAt: new Date(createdAt).toISOString(),
    customer: {
      name: customer?.name, email: customer?.email, phone: customer?.phone,
      company: customer?.company, address: customer?.address,
    },
    items: (items || []).map(({ productId, name, packageType, quantity, priceLKR, priceUSD }) => ({
      productId, name, packageType, quantity, priceLKR, priceUSD,
    })),
    totalLKR, totalUSD, currency, paymentMethod, paymentStatus, status,
  };
}

router.get('/', async (req, res, next) => {
  res.set('Cache-Control', 'no-store');
  const secret = process.env.RAXWO_ORDERS_SYNC_TOKEN?.trim();
  if (!secret || secret.length < 32) {
    return res.status(503).json({ message: 'Order integration is not configured.' });
  }
  if (!timingSafeEqual(digest(req.get('Authorization') || ''), digest(`Bearer ${secret}`))) {
    return res.status(401).json({ message: 'Order integration authentication required.' });
  }

  const { before, beforeId } = req.query;
  const cursor = typeof before === 'string' && beforeId && typeof beforeId === 'string'
    ? new Date(before) : null;
  if ((before !== undefined || beforeId !== undefined) &&
    (!cursor || !Number.isFinite(cursor.getTime()) || beforeId.length > 100)) {
    return res.status(400).json({ message: 'Invalid order cursor.' });
  }

  try {
    const databaseFilter = cursor ? {
      $or: [{ createdAt: { $lt: cursor } }, { createdAt: cursor, orderId: { $lt: beforeId } }],
    } : {};
    const databaseOrders = mongoose.connection.readyState === 1
      ? await Order.find(databaseFilter).sort({ createdAt: -1, orderId: -1 }).limit(pageSize + 1).lean()
      : [];
    const localOrders = store.inMemoryOrders.filter(order => {
      if (order.id === 'ord_demo_01' || !order.orderId || !Number.isFinite(Date.parse(order.createdAt))) return false;
      const date = new Date(order.createdAt);
      return !cursor || date < cursor || (date.getTime() === cursor.getTime() && order.orderId < beforeId);
    });
    const orders = [...new Map([...localOrders, ...databaseOrders].map(order => [order.orderId, order])).values()]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt) || (a.orderId < b.orderId ? 1 : -1));
    const page = orders.slice(0, pageSize).map(shareableOrder);
    const last = page.at(-1);
    return res.json({
      orders: page,
      next: orders.length > pageSize ? { before: last.createdAt, beforeId: last.orderId } : null,
    });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
