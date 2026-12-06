import { Check, ArrowUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { displaySizeLabel } from '@/lib/products';
import { useLanguage } from '@/context/LanguageContext';
import { SmartLink } from '@/lib/mesa';

type CartSummaryItem = {
  name: string;
  category?: string;
  qty: number;
  sizeLabel: string;
  variant?: string;
  priceCents: number;
};

type SessionItem = {
  name: string;
  quantity: number;
  amountTotalCents: number;
};

export default function Success() {
  const [items, setItems] = useState<CartSummaryItem[]>([]);
  const [sessionItems, setSessionItems] = useState<SessionItem[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const { t, lang } = useLanguage();
  const params = new URLSearchParams(window.location.search);
  const mesa = params.get('mesa');
  const sessionId = params.get('session_id');

  useEffect(() => {
    // Limpiar carrito/resumen local tras volver de Stripe.
    try {
      localStorage.removeItem('cart_success');
      localStorage.removeItem('cart');
      localStorage.removeItem('cafes_de_carla_cart');
      sessionStorage.removeItem('cart_success_fallback');
    } catch {}

    if (!sessionId) return;

    let cancelled = false;
    const load = async () => {
      setLoading(true);
      setLoadError(false);
      try {
        const res = await fetch(`/api/session-details?id=${encodeURIComponent(sessionId)}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error || 'No se pudo obtener el pedido');
        if (cancelled) return;
        const realItems = Array.isArray(data.items) ? data.items : [];
        setSessionItems(realItems.map((it: any) => ({
          name: String(it.name ?? 'Producto'),
          quantity: Number(it.quantity ?? 1),
          amountTotalCents: Number(it.amountTotalCents ?? 0),
        })));
        setTotal(Number(data.amountTotalCents ?? 0));
      } catch (err) {
        console.error('Error cargando detalle de sesión:', err);
        if (!cancelled) setLoadError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void load();
    return () => { cancelled = true; };
  }, [sessionId]);

  const hasRealItems = sessionItems.length > 0;
  const firstItemName = hasRealItems ? sessionItems[0].name : (items.length > 0 ? items[0].name : '');
  const displayTotal = hasRealItems ? total : total;

  return (
    <div className="min-h-screen bg-[#f7f3e9] flex flex-col items-center justify-center px-6 py-16 text-center grain">
      <div className="max-w-md w-full bg-[#fbf8f0] rounded-2xl shadow-xl border border-[#ddd1be] p-10 flex flex-col items-center gap-6">
        <div className="w-16 h-16 rounded-full bg-[#81945b]/15 text-[#81945b] flex items-center justify-center">
          <Check size={32} strokeWidth={2.5} />
        </div>
        <div>
          <span className="text-[10px] tracking-[0.2em] text-[#8b684b] uppercase font-bold">{t('Pago completado')}</span>
          <h1 className="serif text-[42px] leading-[1.05] text-[#422d1d] mt-3">
            {lang === 'en' ? (
              <>Order <br /><em className="text-[#738e4d]">confirmed!</em></>
            ) : (
              <>¡Pedido <br /><em className="text-[#738e4d]">confirmado!</em></>
            )}
          </h1>
          <p className="text-[#6d6755] text-sm leading-relaxed mt-3">
            {mesa
              ? (lang === 'en' ? `Table ${mesa} payment was received correctly.` : `El pago de la mesa ${mesa} se ha recibido correctamente.`)
              : (<>{t('Tu pago se ha confirmado. Gracias por pasarte por')} <strong>Cafés de Carla</strong>.</>)}
          </p>
        </div>

        <div className="w-full border-t border-[#ddd1be] pt-5 mt-2 space-y-2">
          {loading && (
            <p className="text-sm text-[#6d6755]">{lang === 'en' ? 'Loading your order...' : 'Cargando tu pedido...'}</p>
          )}

          {!loading && hasRealItems && sessionItems.map((it, idx) => (
            <div key={idx} className="flex items-center justify-between gap-4 text-sm text-[#4a3322]">
              <span className="text-left">
                <strong>{it.name}</strong> · {it.quantity} {it.quantity > 1 ? t('unidades') : t('unidad')}
              </span>
              <span className="font-serif text-lg shrink-0">{(it.amountTotalCents / 100).toFixed(2).replace('.', ',')} €</span>
            </div>
          ))}

          {!loading && !hasRealItems && items.length > 0 && items.map((it, idx) => (
            <div key={idx} className="flex items-center justify-between gap-4 text-sm text-[#4a3322]">
              <span className="text-left truncate">
                <strong>{it.name}</strong> · {it.qty} {it.qty > 1 ? t('unidades') : t('unidad')} ({displaySizeLabel(it.category ?? '', it.sizeLabel, lang)}{it.variant ? ` · ${it.variant}` : ''})
              </span>
              <span className="font-serif text-lg shrink-0">{(it.priceCents * it.qty / 100).toFixed(2).replace('.', ',')} €</span>
            </div>
          ))}

          {!loading && !hasRealItems && items.length === 0 && (
            <p className="text-sm text-[#6d6755]">
              {loadError
                ? (lang === 'en' ? 'Your payment was confirmed. We could not load the item details.' : 'Tu pago se ha confirmado. No pudimos cargar el detalle de los productos.')
                : (mesa
                  ? (lang === 'en' ? `Table ${mesa} is ready.` : `Mesa ${mesa} lista.`)
                  : (lang === 'en' ? 'Your order was received successfully.' : 'Tu pedido se ha recibido correctamente.'))}
            </p>
          )}

          {!loading && (hasRealItems || items.length > 0) && (
            <div className="flex items-center justify-between text-base font-bold text-[#422d1d] pt-2 border-t border-[#ddd1be] mt-2">
              <span>{t('Total')}</span>
              <span className="font-serif">{(displayTotal / 100).toFixed(2).replace('.', ',')} €</span>
            </div>
          )}
        </div>

        <SmartLink to="/" className="focus-ring w-full py-3.5 rounded-full bg-[#81945b] text-white font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#637746] transition-colors shadow-md shadow-[#81945b]/20">
          {t('Volver a la cafetería')} <ArrowUpRight size={16} />
        </SmartLink>

        <p className="text-[10px] text-[#948675]">{t('Gracias por tu pedido en Cafés de Carla.')}</p>
      </div>
    </div>
  );
}
