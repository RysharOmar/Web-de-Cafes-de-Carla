/**
 * GET /api/session-details?id=<CHECKOUT_SESSION_ID>
 * Devuelve un resumen seguro de la sesión de Stripe para la pantalla /success.
 */
import Stripe from 'stripe';

function cleanStripeKey(value: string | undefined): string | null {
  let trimmed = value?.trim();
  if (!trimmed) return null;
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    trimmed = trimmed.slice(1, -1).trim();
  }
  if (!/^(sk|rk)_(test|live)_[A-Za-z0-9]+$/.test(trimmed)) return null;
  return trimmed;
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Método no permitido' });
    return;
  }

  const stripeSecret = cleanStripeKey(process.env.STRIPE_SECRET_KEY);
  if (!stripeSecret) {
    res.status(500).json({ error: 'Stripe no configurado' });
    return;
  }

  const id = String(req.query?.id || '').trim();
  if (!id || !id.startsWith('cs_')) {
    res.status(400).json({ error: 'session_id no válido' });
    return;
  }

  try {
    const stripe = new Stripe(stripeSecret);
    const session = await stripe.checkout.sessions.retrieve(id, {
      expand: ['line_items.data.price.product'],
    });

    const lineItems = ((session.line_items?.data ?? []) as any[]).map((line) => {
      const product = line.price?.product;
      const productObj = product && typeof product === 'object' ? product : null;
      const name = productObj?.name || line.description || 'Producto';
      const quantity = Number(line.quantity || 1);
      const amountTotalCents = Number(line.amount_total || 0);
      return {
        name,
        quantity,
        amountTotalCents,
        unitAmountCents: line.price?.unit_amount ?? null,
      };
    });

    const amountTotalCents = Number(session.amount_total || 0);
    const metadata = (session.metadata ?? {}) as Record<string, string>;

    console.log('[session-details] Sesión recuperada', {
      sessionId: session.id,
      paymentStatus: session.payment_status,
      tipo: metadata.tipo ?? null,
      mesa: metadata.mesa ?? metadata.mesa_id ?? null,
      itemsCount: lineItems.length,
    });

    res.status(200).json({
      ok: true,
      sessionId: session.id,
      status: session.status,
      paymentStatus: session.payment_status,
      amountTotalCents,
      currency: session.currency,
      metadata,
      items: lineItems,
    });
  } catch (err: any) {
    const message = err?.message ? String(err.message) : String(err);
    console.error('[session-details] Error obteniendo sesión', { id, message });
    res.status(500).json({ error: 'No se pudo obtener el detalle del pedido', detail: message });
  }
}
