import { Resend } from 'resend';
import { logger } from '@/lib/logger';

// Initialize Resend safely - avoid crashing if key is missing during dev
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function sendOrderConfirmationEmail(email: string, orderId: string, amount: number, items: { productName: string; quantity: number; price: number }[]) {
  if (!resend) {
    logger.warn('RESEND_API_KEY is not configured. Email mock send executed.', {
      to: email,
      orderId,
      amount: `$${amount.toFixed(2)}`,
    });
    return { success: true, mock: true };
  }

  try {
    const itemsHtml = items.map(item => `
      <tr>
        <td style="padding: 8px; border-bottom: 1px solid #ddd;">${item.productName}</td>
        <td style="padding: 8px; border-bottom: 1px solid #ddd;">${item.quantity}</td>
        <td style="padding: 8px; border-bottom: 1px solid #ddd;">$${item.price.toFixed(2)}</td>
      </tr>
    `).join('');

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2>Order Confirmation - CommerceCraft</h2>
        <p>Thank you for your order!</p>
        <p><strong>Order ID:</strong> ${orderId}</p>
        
        <h3>Invoice Details</h3>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          <thead>
            <tr style="background-color: #f8f9fa;">
              <th style="text-align: left; padding: 8px;">Item</th>
              <th style="text-align: left; padding: 8px;">Qty</th>
              <th style="text-align: left; padding: 8px;">Price</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHtml}
          </tbody>
        </table>
        
        <h3 style="text-align: right;">Total Paid: $${amount.toFixed(2)}</h3>
        
        <p style="margin-top: 40px; color: #666; font-size: 12px;">
          If you have any questions, please contact our support team.
        </p>
      </div>
    `;

    const data = await resend.emails.send({
      from: 'CommerceCraft <orders@commercecraft.com>', // Ensure this domain is verified in Resend for prod
      to: email,
      subject: `Order Confirmation #${orderId}`,
      html: html,
    });

    return { success: true, data };
  } catch (error) {
    logger.error('Failed to send order confirmation email', error, { to: email, orderId });
    return { success: false, error };
  }
}
