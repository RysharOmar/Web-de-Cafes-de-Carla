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

export default function Success() {
  const [items, setItems] = useState<CartSummaryItem[]>([]);
  const [total, setTotal] = useState(0);
  const { t, lang } = useLanguage();
  const params = new URLSearchParams(window.location.search);
  const mesa = params.get('mesa');
  const sessionId = params.get('session_id');

  useEffect(() => {
    try {
      const raw = localStorage.getItem('cart_success');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setItems(parsed);
          setTotal(parsed.reduce((s: number, i: CartSummaryItem) => s + i.priceCents * i.qty, 0));
        }
      }
    } catch {}

    // Tras un pago exitoso (Stripe redirect), limpiar carrito/resumen local.
    if (sessionId || mesa) {
      try {
        localStorage.removeItem('cart_success');
      } catch {}
    }
  }, [mesa, sessionId]);

  const firstItemName = items.length > 0 ? items[0].name : '';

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
              <>Coming right <br /><em className="text-[#738e4d]">{firstItemName ? `up: ${firstItemName}` : 'up: an americano'}</em>!</>
            ) : (
              <>¡Marchando <br /><em className="text-[#738e4d]">{firstItemName ? `un ${firstItemName}` : 'un americanito'}</em>!</>
            )}
          </h1>
          <p className="text-[#6d6755] text-sm leading-relaxed mt-3">
            {t('Tu pago se ha confirmado. Gracias por pasarte por')} <strong>Cafés de Carla</strong>.
          </p>
        </div>

        <div className="w-full border-t border-[#ddd1be] pt-5 mt-2 space-y-2">
          {items.length === 0 && !mesa && (
            <div className="flex items-center justify-between text-sm text-[#4a3322] whitespace-nowrap">
              <span><strong>{lang === 'en' ? 'Americano Coffee' : 'Café Americano'}</strong> · 1 {t('unidad')}</span>
              <span className="font-serif text-lg shrink-0">1,68 €</span>
            </div>
          )}
          {items.length === 0 && mesa && (
            <p className="text-sm text-[#6d6755]">{lang === 'en' ? `Table ${mesa} payment confirmed.` : `Pago de la mesa ${mesa} confirmado.`}</p>
          )}
          {items.map((it, idx) => (
            <div key={idx} className="flex items-center justify-between gap-4 text-sm text-[#4a3322] whitespace-nowrap">
              <span className="truncate">
                <strong>{it.name}</strong> · {it.qty} {it.qty > 1 ? t('unidades') : t('unidad')} ({displaySizeLabel(it.category ?? '', it.sizeLabel, lang)}{it.variant ? ` · ${it.variant}` : ''})
              </span>
              <span className="font-serif text-lg shrink-0">{(it.priceCents * it.qty / 100).toFixed(2).replace('.', ',')} €</span>
            </div>
          ))}
          {items.length > 0 && (
            <div className="flex items-center justify-between text-base font-bold text-[#422d1d] pt-2 border-t border-[#ddd1be] mt-2">
              <span>{t('Total')}</span>
              <span className="font-serif">{(total / 100).toFixed(2).replace('.', ',')} €</span>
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
