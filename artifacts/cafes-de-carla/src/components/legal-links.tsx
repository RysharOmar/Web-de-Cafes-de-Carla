import { useLanguage } from '@/context/LanguageContext';
import { SmartLink } from '@/lib/mesa';

export default function LegalLinks({ className = '' }: { className?: string }) {
  const { t } = useLanguage();
  return (
    <nav className={`footer-legal ${className}`} aria-label="Información legal">
      <SmartLink to="/aviso-legal" data-testid="link-aviso-legal">{t('Aviso legal')}</SmartLink>
      <SmartLink to="/privacidad" data-testid="link-politica-privacidad">{t('Privacidad')}</SmartLink>
      <SmartLink to="/cookies" data-testid="link-politica-cookies">{t('Cookies')}</SmartLink>
      <SmartLink to="/condiciones-venta" data-testid="link-condiciones-venta">{t('Condiciones de venta')}</SmartLink>
      <SmartLink to="/desistimiento" data-testid="link-desistimiento">{t('Desistimiento')}</SmartLink>
    </nav>
  );
}
