import React, { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { api, getApiErrorMessage } from '@/lib/api';
import type { OrderItem, OrderStatus, SubscriptionStatus } from '@/types/cms';

export function OrdersModule() {
  const [orders, setOrders] = useState<OrderItem[]>([]);
  const [orderFilter, setOrderFilter] = useState('all');

  const load = async () => {
    const res = await api.get<{ data: OrderItem[] }>('/admin/orders', {
      params: { orderStatus: orderFilter },
    });
    setOrders(res.data.data);
  };

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orderFilter]);

  const updateOrder = async (
    id: string,
    payload: { orderStatus?: OrderStatus; subscriptionStatus?: SubscriptionStatus }
  ) => {
    try {
      await api.patch(`/admin/orders/${id}`, payload);
      toast.success('Order & subscription updated');
      await load();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  };

  const handleDelete = async (id: string) => {
    await api.delete(`/admin/orders/${id}`);
    toast.success('Order removed');
    await load();
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {['all', 'pending_review', 'approved', 'fulfilled', 'cancelled'].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setOrderFilter(st)}
              className={`rounded-lg px-3 py-1.5 text-xs font-mono ${
                orderFilter === st
                  ? 'wvx-btn-primary'
                  : 'wvx-btn-secondary'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
        <div className="font-mono text-xs text-wvx-secondary">
          Total Records: {orders.length}
        </div>
      </div>

      <div className="space-y-3">
        {orders.length === 0 ? (
          <div className="surface-panel rounded-2xl p-10 text-center text-sm text-wvx-secondary">
            No orders or subscriptions recorded yet.
          </div>
        ) : (
          orders.map((order) => (
            <div
              key={order._id}
              className="surface-panel rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                  <span className="text-wvx-accent">{order.orderNumber}</span>
                  <span className="text-wvx-secondary/75">·</span>
                  <span className="text-wvx-accent">{order.orderType}</span>
                  <span className="text-wvx-secondary/75">·</span>
                  <span className="text-wvx-text font-semibold tabular-nums">
                    {order.amount > 0 ? `${order.currency} ${order.amount} (${order.billingCycle})` : 'Custom Quote'}
                  </span>
                </div>
                <div className="font-display text-lg font-semibold text-wvx-text">
                  {order.productName} — {order.planName}
                </div>
                <div className="text-xs text-wvx-secondary">
                  {order.customerName} ({order.customerEmail}){order.company ? ` · ${order.company}` : ''}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="space-y-1">
                  <div className="text-[10px] font-mono text-wvx-secondary/75">Order Status</div>
                  <select
                    value={order.orderStatus}
                    onChange={(e) =>
                      updateOrder(order._id, { orderStatus: e.target.value as OrderStatus })
                    }
                    className="rounded-lg border border-wvx-border bg-wvx-canvas px-2.5 py-1.5 text-xs text-wvx-text"
                  >
                    <option value="pending_review">pending_review</option>
                    <option value="approved">approved</option>
                    <option value="fulfilled">fulfilled</option>
                    <option value="cancelled">cancelled</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <div className="text-[10px] font-mono text-wvx-secondary/75">Subscription</div>
                  <select
                    value={order.subscriptionStatus}
                    onChange={(e) =>
                      updateOrder(order._id, {
                        subscriptionStatus: e.target.value as SubscriptionStatus,
                      })
                    }
                    className="rounded-lg border border-wvx-border bg-wvx-canvas px-2.5 py-1.5 text-xs text-wvx-text"
                  >
                    <option value="inactive">inactive</option>
                    <option value="trialing">trialing</option>
                    <option value="active">active</option>
                    <option value="paused">paused</option>
                    <option value="cancelled">cancelled</option>
                  </select>
                </div>

                <button
                  type="button"
                  aria-label="Delete order"
                  onClick={() => handleDelete(order._id)}
                  className="wvx-btn-secondary border-red-200 text-red-700 hover:bg-red-50 p-2 self-end"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

