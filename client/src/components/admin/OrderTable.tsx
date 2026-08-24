import React, { useState } from 'react';
import { Order, OrderStatus } from '../../types';
import { useOrderStore } from '../../store/useOrderStore';
import { useToastStore } from '../../store/useToastStore';
import { Modal } from '../ui/Modal';
import { OrderStatusBadge } from '../ui/Badge';
import { formatCurrency, formatDate } from '../../utils/formatters';
import {
  ShoppingBag,
  Search,
  Eye,
  Trash2,
  Clock,
  CheckCircle2,
  Truck,
  XCircle,
  Package,
  MapPin,
  User,
  CreditCard,
  QrCode
} from 'lucide-react';

export const OrderTable: React.FC = () => {
  const { orders, updateOrderStatus, deleteOrder } = useOrderStore();
  const { addToast } = useToastStore();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(search.toLowerCase()) ||
      order.customer.fullName.toLowerCase().includes(search.toLowerCase()) ||
      order.customer.email.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
    updateOrderStatus(orderId, newStatus);
    addToast({
      type: 'success',
      title: 'Status Atualizado!',
      message: `Pedido #${orderId} agora está com status "${newStatus}".`
    });
  };

  const statusOptions: { value: OrderStatus; label: string }[] = [
    { value: 'PENDING', label: 'Aguardando Pagamento' },
    { value: 'PAID', label: 'Pago / Aprovado' },
    { value: 'PROCESSING', label: 'Em Preparação' },
    { value: 'SHIPPED', label: 'Enviado' },
    { value: 'DELIVERED', label: 'Entregue' },
    { value: 'CANCELLED', label: 'Cancelado' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
          <ShoppingBag className="w-5 h-5 text-brand-400" />
          <span>Gestão de Pedidos</span>
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">
          Acompanhe os pedidos da loja e altere o fluxo de entrega e status em tempo real
        </p>
      </div>

      {/* Filter and Search */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por ID do pedido, nome do cliente ou e-mail..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
          />
        </div>

        <div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-500 cursor-pointer"
          >
            <option value="ALL">Todos os Status</option>
            {statusOptions.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div className="glass-card rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950/80 text-slate-400 font-semibold border-b border-slate-800 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-4 px-6">ID / Data</th>
                <th className="py-4 px-6">Cliente</th>
                <th className="py-4 px-6">Itens</th>
                <th className="py-4 px-6">Total</th>
                <th className="py-4 px-6">Pagamento</th>
                <th className="py-4 px-6">Status Dinâmico</th>
                <th className="py-4 px-6 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    Nenhum pedido encontrado.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-800/40 transition-colors">
                    {/* ID & Date */}
                    <td className="py-4 px-6">
                      <span className="font-mono font-bold text-brand-400 block">
                        #{order.id}
                      </span>
                      <span className="text-[10px] text-slate-500">
                        {formatDate(order.createdAt)}
                      </span>
                    </td>

                    {/* Customer */}
                    <td className="py-4 px-6">
                      <div className="font-semibold text-white">{order.customer.fullName}</div>
                      <div className="text-[11px] text-slate-400 truncate max-w-[160px]">
                        {order.customer.email}
                      </div>
                    </td>

                    {/* Items */}
                    <td className="py-4 px-6">
                      <span className="font-medium text-slate-200">
                        {order.items.reduce((sum, item) => sum + item.quantity, 0)} itens
                      </span>
                    </td>

                    {/* Total */}
                    <td className="py-4 px-6">
                      <span className="font-extrabold text-white">
                        {formatCurrency(order.total)}
                      </span>
                    </td>

                    {/* Payment Method */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-1.5 font-medium">
                        {order.paymentMethod === 'PIX' ? (
                          <>
                            <QrCode className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-400">PIX</span>
                          </>
                        ) : (
                          <>
                            <CreditCard className="w-3.5 h-3.5 text-brand-400" />
                            <span className="text-brand-300">Cartão</span>
                          </>
                        )}
                      </div>
                    </td>

                    {/* Dynamic Status Dropdown */}
                    <td className="py-4 px-6">
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusChange(order.id, e.target.value as OrderStatus)}
                        className={`text-xs font-semibold rounded-xl px-2.5 py-1.5 border focus:outline-none cursor-pointer ${
                          order.status === 'PAID' || order.status === 'DELIVERED'
                            ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                            : order.status === 'PENDING'
                            ? 'bg-amber-500/15 text-amber-400 border-amber-500/30'
                            : order.status === 'CANCELLED'
                            ? 'bg-rose-500/15 text-rose-400 border-rose-500/30'
                            : 'bg-sky-500/15 text-sky-400 border-sky-500/30'
                        }`}
                      >
                        {statusOptions.map((opt) => (
                          <option key={opt.value} value={opt.value} className="bg-slate-900 text-white">
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-6 text-right">
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="p-2 rounded-lg bg-slate-800/80 hover:bg-brand-600 hover:text-white text-slate-300 transition-colors"
                        title="Ver Detalhes do Pedido"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <Modal
          isOpen={!!selectedOrder}
          onClose={() => setSelectedOrder(null)}
          maxWidth="2xl"
          title={`Detalhes do Pedido #${selectedOrder.id}`}
          subtitle={`Criado em ${formatDate(selectedOrder.createdAt)}`}
        >
          <div className="space-y-6">
            {/* Status & Payment header */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-slate-950 rounded-2xl border border-slate-800">
              <div>
                <span className="text-[11px] text-slate-400 block mb-1">Status Atual:</span>
                <OrderStatusBadge status={selectedOrder.status} />
              </div>

              <div className="text-right">
                <span className="text-[11px] text-slate-400 block mb-1">Forma de Pagamento:</span>
                <span className="text-xs font-bold text-white uppercase">{selectedOrder.paymentMethod}</span>
              </div>
            </div>

            {/* Customer & Address details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-slate-950/80 rounded-2xl border border-slate-800 text-xs space-y-1.5">
                <div className="flex items-center gap-2 font-bold text-slate-200 mb-2">
                  <User className="w-4 h-4 text-brand-400" />
                  <span>Dados do Cliente</span>
                </div>
                <p className="text-white font-medium">{selectedOrder.customer.fullName}</p>
                <p className="text-slate-400">{selectedOrder.customer.email}</p>
                <p className="text-slate-400">{selectedOrder.customer.phone}</p>
                <p className="text-slate-500">CPF: {selectedOrder.customer.cpf}</p>
              </div>

              <div className="p-4 bg-slate-950/80 rounded-2xl border border-slate-800 text-xs space-y-1.5">
                <div className="flex items-center gap-2 font-bold text-slate-200 mb-2">
                  <MapPin className="w-4 h-4 text-emerald-400" />
                  <span>Endereço de Entrega</span>
                </div>
                <p className="text-white font-medium">
                  {selectedOrder.customer.street}, {selectedOrder.customer.number}
                  {selectedOrder.customer.complement && ` (${selectedOrder.customer.complement})`}
                </p>
                <p className="text-slate-400">
                  {selectedOrder.customer.neighborhood} - {selectedOrder.customer.city} / {selectedOrder.customer.state}
                </p>
                <p className="text-slate-500">CEP: {selectedOrder.customer.zipCode}</p>
              </div>
            </div>

            {/* Items List */}
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                Itens Comprados
              </h4>
              <div className="space-y-2 max-h-48 overflow-y-auto custom-scrollbar">
                {selectedOrder.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2.5 bg-slate-950 rounded-xl border border-slate-800 text-xs"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-10 h-10 rounded-lg object-cover bg-slate-900 border border-slate-800"
                      />
                      <div>
                        <p className="font-semibold text-white">{item.product.name}</p>
                        <p className="text-[11px] text-slate-400">Qtd: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="font-bold text-emerald-400">
                      {formatCurrency(item.product.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Financial Summary */}
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Subtotal:</span>
                <span>{formatCurrency(selectedOrder.subtotal)}</span>
              </div>
              {selectedOrder.discount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Desconto Aplicado:</span>
                  <span>-{formatCurrency(selectedOrder.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-400">
                <span>Frete:</span>
                <span>{selectedOrder.shipping === 0 ? 'GRÁTIS' : formatCurrency(selectedOrder.shipping)}</span>
              </div>
              <div className="flex justify-between text-sm font-extrabold text-white pt-2 border-t border-slate-800">
                <span>Total Pago:</span>
                <span className="text-base text-brand-400">{formatCurrency(selectedOrder.total)}</span>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
