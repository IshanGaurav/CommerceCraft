import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { format } from 'date-fns';

export const metadata = {
  title: 'Invoice | CommerceCraft',
};

// Next.js config to remove default layout framing for raw print view
export default async function InvoicePage({ params }: { params: { id: string } }) {
  const { id } = await params;

  // We allow public access to invoice if they know the UUID. (Security note: UUIDs are hard to guess, but could add auth if strict).
  const order = await prisma.order.findUnique({
    where: { id },
    include: {
      address: true,
      items: {
        include: { product: true }
      }
    }
  });

  if (!order) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white text-black p-8 md:p-16 max-w-4xl mx-auto">
      {/* Print styles injected locally */}
      <style dangerouslySetInnerHTML={{__html: `
        @media print {
          body { background: white; }
          .no-print { display: none !important; }
          header, nav, footer { display: none !important; }
        }
      `}} />

      <div className="flex justify-between items-start mb-12">
        <div>
          <h1 className="text-3xl font-black tracking-tighter">CommerceCraft</h1>
          <p className="text-gray-500 text-sm mt-1">123 Commerce St, Tech City, 10001</p>
        </div>
        <div className="text-right">
          <h2 className="text-2xl font-bold text-gray-300 uppercase tracking-widest">Invoice</h2>
          <p className="font-mono mt-1">{order.id}</p>
          <p className="text-sm text-gray-500 mt-1">{format(new Date(order.createdAt), 'MMMM d, yyyy')}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-12 mb-12">
        <div>
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Billed To</h3>
          <p className="font-bold">{order.address.email}</p>
          <p className="text-gray-600 mt-1">{order.address.street}</p>
          <p className="text-gray-600">{order.address.city}, {order.address.state} {order.address.postalCode}</p>
          <p className="text-gray-600">{order.address.country}</p>
          <p className="text-gray-600">{order.address.phone}</p>
        </div>
        <div className="text-right">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Payment Status</h3>
          <p className="font-bold text-green-600 uppercase">{order.status === 'PENDING' ? 'Unpaid' : 'Paid'}</p>
        </div>
      </div>

      <table className="w-full text-left border-collapse mb-8">
        <thead>
          <tr className="border-b-2 border-gray-200">
            <th className="py-3 font-bold text-sm uppercase text-gray-500">Description</th>
            <th className="py-3 font-bold text-sm uppercase text-gray-500 text-center">Qty</th>
            <th className="py-3 font-bold text-sm uppercase text-gray-500 text-right">Price</th>
            <th className="py-3 font-bold text-sm uppercase text-gray-500 text-right">Total</th>
          </tr>
        </thead>
        <tbody>
          {order.items.map((item) => (
            <tr key={item.id} className="border-b border-gray-100">
              <td className="py-4">
                <p className="font-medium">{item.product.name}</p>
                <p className="text-xs text-gray-400 font-mono mt-1">ID: {item.productId}</p>
              </td>
              <td className="py-4 text-center">{item.quantity}</td>
              <td className="py-4 text-right">${Number(item.price).toFixed(2)}</td>
              <td className="py-4 text-right font-medium">${(Number(item.price) * item.quantity).toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex justify-end">
        <div className="w-64 space-y-3 text-sm">
          <div className="flex justify-between border-t border-black pt-3 font-bold text-lg">
            <span>Total Paid</span>
            <span>${Number(order.total).toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div className="mt-24 pt-8 border-t text-center text-sm text-gray-400">
        <p>Thank you for shopping with CommerceCraft!</p>
        <p className="mt-1">If you have any questions about this invoice, please contact support@commercecraft.com.</p>
      </div>

      {/* Interactive Print Button (hidden when printed) */}
      <div className="fixed bottom-8 right-8 no-print">
        <button 
          onClick={() => window.print()} 
          className="bg-black text-white px-6 py-3 rounded-full font-bold shadow-xl hover:scale-105 transition-transform"
        >
          Print / Save PDF
        </button>
      </div>
    </div>
  );
}
