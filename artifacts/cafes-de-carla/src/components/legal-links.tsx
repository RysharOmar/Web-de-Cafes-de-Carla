import { useLanguage } from '@/context/LanguageContext';

export default function LegalLinks({ className = '' }: { className?: string }) {
  const { t } = useLanguage();
  return (
    <nav className={`footer-legal ${className}`} aria-label="Información legal">
      <a href="/aviso-legal" data-testid="link-aviso-legal">{t('Aviso legal')}</a>
      <a href="/privacidad" data-testid="link-politica-privacidad">{t('Privacidad')}</a>
      <a href="/cookies" data-testid="link-politica-cookies">{t('Cookies')}</a>
      <a href="/condiciones-venta" data-testid="link-condiciones-venta">{t('Condiciones de venta')}</a>
      <a href="/desistimiento" data-testid="link-desistimiento">{t('Desistimiento')}</a>
    </nav>
  );
}
