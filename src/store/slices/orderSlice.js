import { createSlice } from '@reduxjs/toolkit';

const ordersFromStorage = localStorage.getItem('orders')
  ? JSON.parse(localStorage.getItem('orders'))
  : [];

const orderSlice = createSlice({
  name: 'orders',
  initialState: {
    orders: ordersFromStorage,
    currentOrder: null,
    shippingAddress: localStorage.getItem('shippingAddress')
      ? JSON.parse(localStorage.getItem('shippingAddress'))
      : {},
    paymentMethod: localStorage.getItem('paymentMethod') || 'Credit Card',
  },
  reducers: {
    saveShippingAddress: (state, action) => {
      state.shippingAddress = action.payload;
      localStorage.setItem('shippingAddress', JSON.stringify(action.payload));
    },
    savePaymentMethod: (state, action) => {
      state.paymentMethod = action.payload;
      localStorage.setItem('paymentMethod', action.payload);
    },
    placeOrder: (state, action) => {
      const order = {
        ...action.payload,
        _id: 'ORD-' + Date.now(),
        createdAt: new Date().toISOString(),
        status: 'confirmed',
        isPaid: true,
        paidAt: new Date().toISOString(),
        isDelivered: false,
        deliveredAt: null,
        trackingNumber: 'TRK' + Math.random().toString(36).substring(2, 10).toUpperCase(),
        statusHistory: [
          { status: 'confirmed', label: 'Order Confirmed', date: new Date().toISOString(), done: true },
          { status: 'processing', label: 'Processing', date: null, done: false },
          { status: 'shipped', label: 'Shipped', date: null, done: false },
          { status: 'out_for_delivery', label: 'Out for Delivery', date: null, done: false },
          { status: 'delivered', label: 'Delivered', date: null, done: false },
        ],
      };
      state.currentOrder = order;
      state.orders.unshift(order);
      localStorage.setItem('orders', JSON.stringify(state.orders));
    },
    updateOrderStatus: (state, action) => {
      const { orderId, status } = action.payload;
      const order = state.orders.find(o => o._id === orderId);
      if (order) {
        order.status = status;
        order.statusHistory = order.statusHistory.map(s => {
          const idx = order.statusHistory.findIndex(x => x.status === status);
          const cur = order.statusHistory.findIndex(x => x.status === s.status);
          return cur <= idx ? { ...s, done: true, date: s.date || new Date().toISOString() } : s;
        });
        if (status === 'delivered') {
          order.isDelivered = true;
          order.deliveredAt = new Date().toISOString();
        }
        localStorage.setItem('orders', JSON.stringify(state.orders));
      }
    },
    clearCurrentOrder: (state) => {
      state.currentOrder = null;
    },
  },
});

export const {
  saveShippingAddress,
  savePaymentMethod,
  placeOrder,
  updateOrderStatus,
  clearCurrentOrder,
} = orderSlice.actions;

export default orderSlice.reducer;
