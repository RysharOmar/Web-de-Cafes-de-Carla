import type { ReactNode } from 'react';
import { ArrowLeft, Cookie, FileText, Scale, ShieldCheck, Undo2 } from 'lucide-react';
import LegalLinks from '@/components/legal-links';
import ThemeToggle from '@/components/theme-toggle';
import LangToggle from '@/components/lang-toggle';
import { useLanguage } from '@/context/LanguageContext';
import { resetCookieConsent } from '@/lib/cookie-consent';
import { SmartLink } from '@/lib/mesa';

export type LegalPageKind = 'aviso-legal' | 'privacidad' | 'cookies' | 'condiciones-venta' | 'desistimiento';

type Section = { title: string; body: ReactNode };
type LegalContent = { eyebrow: string; title: string; intro: string; icon: ReactNode; sections: Section[] };

const EMAIL = '[TU EMAIL]';

const contentEs: Record<LegalPageKind, LegalContent> = {
  'aviso-legal': {
    eyebrow: 'INFORMACIÓN LEGAL',
    title: 'Aviso legal y condiciones generales de uso',
    intro: 'Sitio Web: https://cafes-de-carla.vercel.app',
    icon: <FileText size={24} aria-hidden="true" />,
    sections: [
      {
        title: 'I. Información general',
        body: (
          <>
            <p>En cumplimiento con el deber de información dispuesto en la Ley 34/2002 de Servicios de la Sociedad de la Información y el Comercio Electrónico (LSSI-CE) de 11 de julio, se facilitan a continuación los siguientes datos de información general de este sitio web:</p>
            <p>La titularidad de este sitio web la ostenta: Cafés de Carla SL, con NIF: B35935071, y cuyos datos de contacto son:</p>
            <p>Dirección: Calle Córdoba 56, 9B, 35016, Las Palmas<br />Teléfono de contacto: +34928493380<br />Email de contacto: {EMAIL}</p>
          </>
        ),
      },
      {
        title: 'II. Términos y condiciones generales de uso',
        body: (
          <>
            <p>El objeto de las presentes Condiciones Generales de Uso es regular el acceso y la utilización del Sitio Web. Cafés de Carla se reserva la facultad de modificar, en cualquier momento, y sin aviso previo, la presentación y configuración del Sitio Web y de los Contenidos y Servicios que en él pudieran estar incorporados.</p>
            <p>El acceso al Sitio Web por el Usuario tiene carácter libre y, por regla general, es gratuito. La utilización de los Contenidos no requiere previa suscripción o registro alguno.</p>
            <p>El Usuario asume su responsabilidad para realizar un uso correcto del Sitio Web. Esta responsabilidad se extenderá a: un uso de la información, Contenidos y/o Servicios sin que sea contrario a lo dispuesto por las presentes Condiciones; la veracidad y licitud de las informaciones aportadas por el Usuario.</p>
            <p>El Sitio Web está dirigido principalmente a Usuarios residentes en España.</p>
          </>
        ),
      },
      {
        title: 'III. Acceso y navegación en el sitio web: exclusión de garantías y responsabilidad',
        body: <p>Cafés de Carla no garantiza la continuidad, disponibilidad y utilidad del Sitio Web, ni de los Contenidos o Servicios. No se responsabiliza o garantiza que el contenido o software al que pueda accederse a través de este Sitio Web, esté libre de error o cause un daño al sistema informático del Usuario.</p>,
      },
      {
        title: 'IV. Política de enlaces',
        body: <p>Se informa que el Sitio Web de Cafés de Carla pone o puede poner a disposición de los Usuarios medios de enlace a sitios web pertenecientes y/o gestionados por terceros. Cafés de Carla no ofrece ni comercializa por sí ni por medio de terceros los productos y/o servicios disponibles en dichos sitios enlazados.</p>,
      },
      {
        title: 'V. Propiedad intelectual e industrial',
        body: <p>Cafés de Carla por sí o como parte cesionaria, es titular de todos los derechos de propiedad intelectual e industrial del Sitio Web. Quedan expresamente prohibidas la reproducción, la distribución y la comunicación pública, incluida su modalidad de puesta a disposición, de la totalidad o parte de los contenidos de esta página web, con fines comerciales.</p>,
      },
      {
        title: 'VI. Acciones legales, legislación aplicable y jurisdicción',
        body: <p>La relación entre el Usuario y Cafés de Carla se regirá por la normativa vigente y de aplicación en el territorio español. De surgir cualquier controversia, las partes someterán sus conflictos a la jurisdicción ordinaria sometiéndose a los jueces y tribunales que correspondan conforme a derecho.</p>,
      },
    ],
  },
  privacidad: {
    eyebrow: 'PROTECCIÓN DE DATOS',
    title: 'Política de privacidad del sitio web',
    intro: 'Sitio Web: https://cafes-de-carla.vercel.app',
    icon: <ShieldCheck size={24} aria-hidden="true" />,
    sections: [
      {
        title: 'I. Política de privacidad y protección de datos',
        body: <p>Respetando lo establecido en la legislación vigente, Cafés de Carla se compromete a adoptar las medidas técnicas y organizativas necesarias, según el nivel de seguridad adecuado al riesgo de los datos recogidos.</p>,
      },
      {
        title: 'Responsable del tratamiento',
        body: <p>El responsable del tratamiento de los datos personales recogidos en Cafés de Carla es: Cafés de Carla SL, con NIF: B35935071. Sus datos de contacto son:<br />Dirección: Calle Córdoba 56, 9B, 35016, Las Palmas<br />Teléfono: +34928493380<br />Email: {EMAIL}</p>,
      },
      {
        title: 'Datos recogidos y finalidad',
        body: (
          <>
            <p>Los datos personales recabados por Cafés de Carla mediante los formularios quedarán incorporados y serán tratados en nuestro fichero con el fin de poder facilitar, agilizar y cumplir los compromisos establecidos entre Cafés de Carla y el Usuario.</p>
            <p>Las categorías de datos que se tratan en Cafés de Carla son únicamente datos identificativos (nombre, teléfono, email, dirección). En ningún caso, se tratan categorías especiales de datos personales.</p>
          </>
        ),
      },
      {
        title: 'Base legal y conservación',
        body: <p>La base legal para el tratamiento de los datos personales es el consentimiento. Los datos personales solo serán retenidos durante el tiempo mínimo necesario para los fines de su tratamiento y, en todo caso, durante 5 años, o hasta que el Usuario solicite su supresión.</p>,
      },
      {
        title: 'Destinatarios',
        body: (
          <ul className="list-disc pl-5 space-y-1">
            <li>Stripe Payments Europe, Ltd. (Pasarela de pago)</li>
            <li>Vercel Inc. (Alojamiento web)</li>
            <li>Neon Inc. (Base de datos)</li>
            <li>Supabase Inc. (Autenticación de personal)</li>
          </ul>
        ),
      },
      {
        title: 'Seguridad y derechos',
        body: (
          <>
            <p>El Sitio Web cuenta con un certificado SSL (Secure Socket Layer), que asegura que los datos personales se transmiten de forma segura y confidencial.</p>
            <p>El Usuario tiene derecho a ejercer sus derechos de acceso, rectificación, supresión, limitación del tratamiento, portabilidad de los datos y oposición mediante comunicación escrita dirigida al Responsable del tratamiento a la dirección postal Calle Córdoba 56, 9B, 35016, Las Palmas, o al correo electrónico {EMAIL}, especificando &quot;RGPD-https://cafes-de-carla.vercel.app&quot;.</p>
            <p>En caso de que el Usuario considere que existe un problema o infracción de la normativa, tiene derecho a presentar una reclamación ante la Agencia Española de Protección de Datos (https://www.aepd.es/).</p>
          </>
        ),
      },
    ],
  },
  cookies: {
    eyebrow: 'COOKIES',
    title: 'Política de cookies',
    intro: 'Sitio Web: https://cafes-de-carla.vercel.app',
    icon: <Cookie size={24} aria-hidden="true" />,
    sections: [
      {
        title: 'Información general',
        body: (
          <>
            <p>El acceso a este Sitio Web puede implicar la utilización de cookies. Las cookies son pequeñas cantidades de información que se almacenan en el navegador utilizado por cada Usuario para que el servidor recuerde cierta información que posteriormente y únicamente el servidor que la implementó leerá.</p>
            <p>Las cookies facilitan la navegación, la hacen más amigable, y no dañan el dispositivo de navegación. Las cookies que permiten identificar a una persona se consideran datos personales. Por tanto, a las mismas les será de aplicación la Política de Privacidad anteriormente descrita.</p>
          </>
        ),
      },
      {
        title: 'Cookies propias',
        body: <p>Son aquellas cookies que son enviadas al ordenador o dispositivo del Usuario y gestionadas exclusivamente por Cafés de Carla para el mejor funcionamiento del Sitio Web. La información que se recaba se emplea para mejorar la calidad del Sitio Web y su Contenido y su experiencia como Usuario (ej. mantener el carrito de compra, el modo oscuro, o el idioma seleccionado).</p>,
      },
      {
        title: 'Cookies de terceros',
        body: (
          <>
            <p>Son cookies utilizadas y gestionadas por entidades externas que proporcionan a Cafés de Carla servicios solicitados por este mismo para mejorar el Sitio Web y la experiencia del usuario. Los principales objetivos para los que se utilizan cookies de terceros son la obtención de estadísticas de accesos y analizar la información de la navegación, así como procesar los pagos.</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Stripe Payments Europe, Ltd. (Pasarela de pago)</li>
              <li>Supabase Inc. (Autenticación de personal)</li>
            </ul>
          </>
        ),
      },
      {
        title: 'Deshabilitar, rechazar y eliminar cookies',
        body: (
          <>
            <p>El Usuario puede deshabilitar, rechazar y eliminar las cookies —total o parcialmente— instaladas en su dispositivo mediante la configuración de su navegador (Chrome, Firefox, Safari, Explorer). En el supuesto de que rechace el uso de cookies —total o parcialmente— podrá seguir usando el Sitio Web, si bien podrá tener limitada la utilización de algunas de las prestaciones del mismo (como el carrito de compras).</p>
            <button type="button" className="mt-4 inline-flex items-center rounded-full border border-[#4a3322] px-4 py-2 text-sm font-medium text-[#4a3322] hover:bg-[#4a3322]/5 dark:border-[#d6cbb8] dark:text-[#f0eadc] dark:hover:bg-[#f0eadc]/10 focus-ring" onClick={() => resetCookieConsent()}>
              Cambiar preferencias de cookies
            </button>
          </>
        ),
      },
    ],
  },
  'condiciones-venta': {
    eyebrow: 'CONDICIONES DE VENTA',
    title: 'Condiciones generales de venta',
    intro: 'Sitio Web: https://cafes-de-carla.vercel.app',
    icon: <Scale size={24} aria-hidden="true" />,
    sections: [
      {
        title: '1. Información general',
        body: (
          <>
            <p>La titularidad de este sitio web la ostenta: Cafés de Carla SL, con NIF: B35935071.<br />Dirección: Calle Córdoba 56, 9B, 35016, Las Palmas<br />Teléfono: 34928493380<br />Email: {EMAIL}</p>
            <p>Este documento regula las condiciones por las que se rige la compra o adquisición de productos y/o servicios en este Sitio Web.</p>
            <p>La actividad que Cafés de Carla desarrolla a través del Sitio Web comprende: Venta de café, bollería, bocadillos, sándwiches, crepes, gofres, bebidas y cafés combinados. Los pedidos realizados online son para recogida en el establecimiento (Click &amp; Collect) o consumo en mesa.</p>
          </>
        ),
      },
      {
        title: '2. El usuario',
        body: <p>El acceso, la navegación y uso del Sitio Web confiere la condición de usuario. El Usuario declara ser mayor de 18 años y tener capacidad legal para celebrar contratos a través de este Sitio Web. El Usuario se compromete a hacer un uso correcto del Sitio Web, no realizar compras falsas, y facilitar datos de contacto veraces.</p>,
      },
      {
        title: '3. Proceso de compra',
        body: <p>Los Usuarios pueden comprar en el Sitio Web por los medios y formas establecidos. Deberán seguir el procedimiento de compra online, durante el cual varios productos pueden ser seleccionados y añadidos al carrito, y finalmente hacer clic en &quot;Terminar pedido / Pagar con tarjeta / Pagar en efectivo&quot;. Seguidamente, el Usuario recibirá un correo electrónico confirmando que Cafés de Carla ha recibido su pedido.</p>,
      },
      {
        title: '4. Disponibilidad',
        body: <p>Todos los pedidos están sujetos a la disponibilidad de los productos. Si se produjeran dificultades en cuanto al suministro o no quedaran productos en stock, Cafés de Carla se compromete a contactar al Usuario y reembolsar cualquier cantidad que pudiera haber sido abonada.</p>,
      },
      {
        title: '5. Precios y pago',
        body: <p>Los precios exhibidos en el Sitio Web son los finales, en Euros (€) e incluyen los impuestos. No existen gastos de envío al ser un modelo de recogida en tienda. Los medios de pago aceptados serán: Tarjeta de crédito o débito (vía Stripe) y Efectivo (en el local). Cafés de Carla utiliza todos los medios para garantizar la confidencialidad y la seguridad de los datos de pago transmitidos por el Usuario, utilizando un sistema de pago seguro SSL.</p>,
      },
      {
        title: '6. Entrega',
        body: <p>No se realizan entregas a domicilio. El Usuario debe recoger su pedido en la dirección del establecimiento: Calle Córdoba 56, 9B, 35016, Las Palmas. El pedido se considerará entregado en el momento en que el Usuario adquiera la posesión física de los productos en el local.</p>,
      },
      {
        title: '7. Devoluciones y derecho de desistimiento',
        body: <p>De conformidad con el artículo 103 del RDL 1/2007, el derecho de desistimiento no es aplicable a los productos de alimentación perecederos o preparados. Si el Usuario recibe un producto defectuoso o incorrecto, deberá contactar inmediatamente con Cafés de Carla para proceder al reembolso o sustitución del mismo. Los productos deberán devolverse en su estado original o ser comunicados al personal en el momento de la recogida.</p>,
      },
      {
        title: '8. Exoneración de responsabilidad',
        body: <p>Salvo disposición legal en sentido contrario, Cafés de Carla no aceptará ninguna responsabilidad por las pérdidas que no fueran atribuibles a incumplimiento alguno por su parte, o por causas de fuerza mayor.</p>,
      },
      {
        title: '9. Legislación aplicable y jurisdicción',
        body: <p>El acceso, navegación y/o uso de este Sitio Web y los contratos de compra se regirán por la legislación española. Cualquier controversia será sometida a la jurisdicción no exclusiva de los juzgados y tribunales españoles.</p>,
      },
    ],
  },
  desistimiento: {
    eyebrow: 'DESISTIMIENTO',
    title: 'Modelo de formulario de desistimiento',
    intro: 'Este documento solo se debe cumplimentar y enviar si desea desistir del contrato.',
    icon: <Undo2 size={24} aria-hidden="true" />,
    sections: [
      {
        title: 'Formulario de desistimiento',
        body: (
          <>
            <p className="font-medium text-[#4a3322] dark:text-[#f0eadc]">Asunto: Desistimiento del contrato</p>
            <div className="mt-4 rounded-xl border border-stone-300 bg-stone-50 p-6 md:p-8 dark:border-stone-600 dark:bg-stone-800/60">
              <h3 className="text-base font-semibold uppercase tracking-wide text-[#4a3322] dark:text-[#f0eadc]">A la atención de</h3>
              <div className="mt-3 space-y-1 text-base leading-relaxed text-stone-700 dark:text-stone-300">
                <p><strong>Nombre de la empresa:</strong> Cafés de Carla SL</p>
                <p><strong>CIF:</strong> B35935071</p>
                <p><strong>Dirección:</strong> Calle Córdoba 56, 9B, 35016, Las Palmas</p>
                <p><strong>Teléfono:</strong> 928 49 33 80</p>
                <p><strong>Correo electrónico:</strong> <a href="mailto:hola@cafesdecarla.es" className="underline underline-offset-2 hover:text-[#6b7c51] dark:hover:text-[#c8d4a8]">hola@cafesdecarla.es</a></p>
                <p><strong>Titular de la página web:</strong> <a href="https://cafes-de-carla.vercel.app" className="underline underline-offset-2 hover:text-[#6b7c51] dark:hover:text-[#c8d4a8]">https://cafes-de-carla.vercel.app</a></p>
              </div>

              <div className="mt-6 border-t border-stone-200 pt-6 dark:border-stone-700">
                <p>Por medio de la presente, pongo en su conocimiento mi voluntad de <strong>DESISTIR</strong> de nuestro contrato de venta de los siguientes bienes y/o prestación de los siguientes servicios:</p>

                <div className="mt-4 space-y-4">
                  <div>
                    <p className="font-medium text-[#4a3322] dark:text-[#f0eadc]">Tipo de producto(s) y/o servicio(s) y descripción del/los mismo(s) (incluya, en su caso, el número de referencia):</p>
                    <p className="mt-2 border-b border-dashed border-stone-400 pb-2 text-stone-500 dark:border-stone-500 dark:text-stone-400">........................................................................................................................................</p>
                    <p className="mt-2 border-b border-dashed border-stone-400 pb-2 text-stone-500 dark:border-stone-500 dark:text-stone-400">........................................................................................................................................</p>
                  </div>
                  <p><strong>N.º del pedido:</strong> <span className="inline-block min-w-[12rem] border-b border-dashed border-stone-400 text-stone-500 dark:border-stone-500 dark:text-stone-400">........................................................</span></p>
                  <p><strong>Fecha en la que se realizó o suscribió el pedido:</strong> <span className="inline-block min-w-[10rem] border-b border-dashed border-stone-400 text-stone-500 dark:border-stone-500 dark:text-stone-400">....................................</span></p>
                  <p><strong>Fecha de recepción del pedido:</strong> <span className="inline-block min-w-[10rem] border-b border-dashed border-stone-400 text-stone-500 dark:border-stone-500 dark:text-stone-400">....................................................</span></p>
                </div>
              </div>

              <div className="mt-6 border-t border-stone-200 pt-6 dark:border-stone-700">
                <h3 className="text-base font-semibold uppercase tracking-wide text-[#4a3322] dark:text-[#f0eadc]">Datos del consumidor</h3>
                <div className="mt-3 space-y-3">
                  <p><strong>Nombre y documento de identidad (DNI/NIE/Pasaporte) (se adjunta copia):</strong></p>
                  <p className="border-b border-dashed border-stone-400 pb-2 text-stone-500 dark:border-stone-500 dark:text-stone-400">........................................................................................................................................</p>
                  <p><strong>Dirección completa:</strong></p>
                  <p className="border-b border-dashed border-stone-400 pb-2 text-stone-500 dark:border-stone-500 dark:text-stone-400">........................................................................................................................................</p>
                  <p><strong>Teléfono:</strong> <span className="inline-block min-w-[12rem] border-b border-dashed border-stone-400 text-stone-500 dark:border-stone-500 dark:text-stone-400">...........................................................................................</span></p>
                  <p><strong>Correo electrónico:</strong> <span className="inline-block min-w-[12rem] border-b border-dashed border-stone-400 text-stone-500 dark:border-stone-500 dark:text-stone-400">.............................................................................</span></p>
                  <p><strong>Firma del consumidor (solo si el formulario se presenta en papel):</strong></p>
                  <p className="border-b border-dashed border-stone-400 pb-2 text-stone-500 dark:border-stone-500 dark:text-stone-400">........................................................................................................................................</p>
                </div>
              </div>
            </div>
          </>
        ),
      },
      {
        title: 'Derecho de desistimiento',
        body: (
          <>
            <p>En virtud de lo previsto en el Real Decreto Legislativo 1/2007, de 16 de noviembre, por el que se aprueba el texto refundido de la Ley General para la Defensa de los Consumidores y Usuarios y otras leyes complementarias, el consumidor tiene derecho a desistir del contrato celebrado a distancia en un plazo de <strong>14 días naturales</strong> sin necesidad de justificación.</p>
            <p>El plazo de desistimiento expirará a los 14 días naturales del día de la celebración del contrato.</p>
            <p>Para ejercer el derecho de desistimiento, el consumidor deberá notificar su decisión de desistir del contrato a través de una declaración inequívoca (por ejemplo, una carta enviada por correo postal o correo electrónico). Podrá utilizar este modelo de formulario de desistimiento, aunque su uso no es obligatorio. El consumidor tiene, asimismo, la opción de cumplimentar y enviar electrónicamente el modelo de formulario de desistimiento o cualquier otra declaración inequívoca enviándolo al correo electrónico <a href="mailto:hola@cafesdecarla.es" className="underline underline-offset-2 hover:text-[#6b7c51] dark:hover:text-[#c8d4a8]">hola@cafesdecarla.es</a>.</p>
          </>
        ),
      },
      {
        title: 'Excepción legal',
        body: (
          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-800/60 dark:bg-amber-950/20">
            <p>Se excluye del derecho de desistimiento a los contratos mencionados en el artículo 103 del Real Decreto Legislativo 1/2007, de 16 de noviembre. En concreto, y según el artículo 103.1.d), el derecho de desistimiento <strong>no será aplicable</strong> a los contratos que se refieran a productos que puedan deteriorarse o caducar con rapidez (como es el caso de los productos de alimentación y bebidas preparadas).</p>
            <p className="mt-3">Por lo tanto, este formulario solo aplicará a errores en el pedido o a productos no perecederos (como el café en grano o molido), nunca a comida preparada o bebidas abiertas.</p>
          </div>
        ),
      },
    ],
  },
};

const contentEn: Record<LegalPageKind, LegalContent> = {
  'aviso-legal': {
    eyebrow: 'LEGAL INFORMATION',
    title: 'Legal notice and terms of use',
    intro: 'Website: https://cafes-de-carla.vercel.app',
    icon: <FileText size={24} aria-hidden="true" />,
    sections: [
      { title: 'I. General information', body: <><p>In compliance with Law 34/2002 on Information Society Services and Electronic Commerce (LSSI-CE), the following general information is provided:</p><p>This website is owned by Cafés de Carla SL, NIF: B35935071.</p><p>Address: Calle Córdoba 56, 9B, 35016, Las Palmas<br />Phone: +34928493380<br />Email: {EMAIL}</p></> },
      { title: 'II. Terms of use', body: <><p>These General Terms of Use govern access to and use of the Website. Cafés de Carla may modify the presentation, configuration, content, and services of the Website at any time without prior notice.</p><p>Access to the Website is generally free and does not require prior registration. Users are responsible for proper use of the Website and for the accuracy and lawfulness of information they provide.</p><p>The Website is primarily intended for users residing in Spain.</p></> },
      { title: 'III. Access and liability', body: <p>Cafés de Carla does not guarantee the continuity, availability, or usefulness of the Website, its content, or services, and is not responsible for errors or damage caused to the User's computer system by accessing content or software through this Website.</p> },
      { title: 'IV. Links', body: <p>The Website may provide links to third-party websites. Cafés de Carla does not offer or market products/services available on linked sites and is not responsible for them.</p> },
      { title: 'V. Intellectual and industrial property', body: <p>Cafés de Carla owns all intellectual and industrial property rights to the Website. Reproduction, distribution, or public communication of all or part of the contents for commercial purposes is expressly prohibited.</p> },
      { title: 'VI. Applicable law and jurisdiction', body: <p>The relationship between the User and Cafés de Carla is governed by Spanish law. Any dispute shall be submitted to the competent Spanish courts.</p> },
    ],
  },
  privacidad: {
    eyebrow: 'DATA PROTECTION',
    title: 'Privacy policy',
    intro: 'Website: https://cafes-de-carla.vercel.app',
    icon: <ShieldCheck size={24} aria-hidden="true" />,
    sections: [
      { title: 'I. Privacy and data protection', body: <p>Cafés de Carla adopts the technical and organizational measures necessary to protect personal data in accordance with applicable legislation.</p> },
      { title: 'Data controller', body: <p>Data controller: Cafés de Carla SL, NIF: B35935071.<br />Address: Calle Córdoba 56, 9B, 35016, Las Palmas<br />Phone: +34928493380<br />Email: {EMAIL}</p> },
      { title: 'Data collected and purpose', body: <><p>Personal data collected through forms is processed to facilitate and fulfill commitments between Cafés de Carla and the User. Only identifying data is processed (name, phone, email, address). Special categories of personal data are not processed.</p></> },
      { title: 'Legal basis and retention', body: <p>The legal basis is consent. Data is retained for the minimum time necessary and, in any case, for 5 years, or until the User requests deletion.</p> },
      { title: 'Recipients', body: <ul className="list-disc pl-5 space-y-1"><li>Stripe Payments Europe, Ltd. (Payment gateway)</li><li>Vercel Inc. (Web hosting)</li><li>Neon Inc. (Database)</li><li>Supabase Inc. (Staff authentication)</li></ul> },
      { title: 'Security and rights', body: <><p>The Website uses SSL to transmit personal data securely. Users may exercise rights of access, rectification, erasure, restriction, portability, and objection by writing to the controller at the postal address or email {EMAIL}, specifying &quot;RGPD-https://cafes-de-carla.vercel.app&quot;.</p><p>You may also file a complaint with the Spanish Data Protection Agency (https://www.aepd.es/).</p></> },
    ],
  },
  cookies: {
    eyebrow: 'COOKIES',
    title: 'Cookie policy',
    intro: 'Website: https://cafes-de-carla.vercel.app',
    icon: <Cookie size={24} aria-hidden="true" />,
    sections: [
      { title: 'General information', body: <><p>This Website may use cookies. Cookies are small pieces of information stored in the User's browser to help the server remember certain information. Cookies that identify a person are considered personal data and are subject to the Privacy Policy.</p></> },
      { title: 'First-party cookies', body: <p>These are managed exclusively by Cafés de Carla for proper Website operation, such as maintaining the shopping cart, dark mode, or selected language.</p> },
      { title: 'Third-party cookies', body: <><p>Third-party cookies are used by external entities providing services to improve the Website and process payments.</p><ul className="list-disc pl-5 space-y-1"><li>Stripe Payments Europe, Ltd. (Payment gateway)</li><li>Supabase Inc. (Staff authentication)</li></ul></> },
      { title: 'Disable, reject, and delete cookies', body: <><p>You can disable, reject, or delete cookies through your browser settings. If you reject cookies, you may still use the Website, but some features (such as the shopping cart) may be limited.</p><button type="button" className="mt-4 inline-flex items-center rounded-full border border-[#4a3322] px-4 py-2 text-sm font-medium text-[#4a3322] hover:bg-[#4a3322]/5 dark:border-[#d6cbb8] dark:text-[#f0eadc] dark:hover:bg-[#f0eadc]/10 focus-ring" onClick={() => resetCookieConsent()}>Change cookie preferences</button></> },
    ],
  },
  'condiciones-venta': {
    eyebrow: 'TERMS OF SALE',
    title: 'General terms of sale',
    intro: 'Website: https://cafes-de-carla.vercel.app',
    icon: <Scale size={24} aria-hidden="true" />,
    sections: [
      { title: '1. General information', body: <><p>Website owner: Cafés de Carla SL, NIF: B35935071.<br />Address: Calle Córdoba 56, 9B, 35016, Las Palmas<br />Phone: 34928493380<br />Email: {EMAIL}</p><p>This document governs purchases on this Website. Cafés de Carla sells coffee, pastries, sandwiches, crepes, waffles, drinks, and specialty coffees. Online orders are for in-store pickup (Click &amp; Collect) or table service.</p></> },
      { title: '2. The user', body: <p>Users declare they are over 18 and have legal capacity to contract through this Website. Users agree to use the Website properly, not place false orders, and provide truthful contact details.</p> },
      { title: '3. Purchase process', body: <p>Users add products to the cart and complete the order by clicking &quot;Complete order / Pay by card / Pay in cash&quot;. Cafés de Carla will send a confirmation email when the order is received.</p> },
      { title: '4. Availability', body: <p>All orders are subject to product availability. If there are supply difficulties or stock runs out, Cafés de Carla will contact the User and refund any amount paid.</p> },
      { title: '5. Prices and payment', body: <p>Prices are final, in Euros (€), and include taxes. There are no delivery fees as orders are collected in store. Accepted payment methods: credit/debit card (via Stripe) and cash in store. Payment data is transmitted securely via SSL.</p> },
      { title: '6. Delivery / pickup', body: <p>No home delivery is made. The User must collect the order at: Calle Córdoba 56, 9B, 35016, Las Palmas. The order is considered delivered when the User takes physical possession of the products at the premises.</p> },
      { title: '7. Returns and right of withdrawal', body: <p>In accordance with Article 103 of RDL 1/2007, the right of withdrawal does not apply to perishable or prepared food products. If the User receives a defective or incorrect product, they must contact Cafés de Carla immediately for a refund or replacement.</p> },
      { title: '8. Liability', body: <p>Except as required by law, Cafés de Carla accepts no liability for losses not attributable to its breach or caused by force majeure.</p> },
      { title: '9. Applicable law and jurisdiction', body: <p>Purchases on this Website are governed by Spanish law. Any dispute shall be submitted to the non-exclusive jurisdiction of Spanish courts.</p> },
    ],
  },
  desistimiento: {
    eyebrow: 'WITHDRAWAL',
    title: 'Model withdrawal form',
    intro: 'This document should only be completed and sent if you wish to withdraw from the contract.',
    icon: <Undo2 size={24} aria-hidden="true" />,
    sections: [
      {
        title: 'Withdrawal form',
        body: (
          <>
            <p className="font-medium text-[#4a3322] dark:text-[#f0eadc]">Subject: Withdrawal from the contract</p>
            <div className="mt-4 rounded-xl border border-stone-300 bg-stone-50 p-6 md:p-8 dark:border-stone-600 dark:bg-stone-800/60">
              <h3 className="text-base font-semibold uppercase tracking-wide text-[#4a3322] dark:text-[#f0eadc]">To the attention of</h3>
              <div className="mt-3 space-y-1 text-base leading-relaxed text-stone-700 dark:text-stone-300">
                <p><strong>Company name:</strong> Cafés de Carla SL</p>
                <p><strong>Tax ID (CIF):</strong> B35935071</p>
                <p><strong>Address:</strong> Calle Córdoba 56, 9B, 35016, Las Palmas</p>
                <p><strong>Phone:</strong> 928 49 33 80</p>
                <p><strong>Email:</strong> <a href="mailto:hola@cafesdecarla.es" className="underline underline-offset-2 hover:text-[#6b7c51] dark:hover:text-[#c8d4a8]">hola@cafesdecarla.es</a></p>
                <p><strong>Website owner:</strong> <a href="https://cafes-de-carla.vercel.app" className="underline underline-offset-2 hover:text-[#6b7c51] dark:hover:text-[#c8d4a8]">https://cafes-de-carla.vercel.app</a></p>
              </div>

              <div className="mt-6 border-t border-stone-200 pt-6 dark:border-stone-700">
                <p>I hereby notify you of my decision to <strong>WITHDRAW</strong> from our contract for the sale of the following goods and/or provision of the following services:</p>

                <div className="mt-4 space-y-4">
                  <div>
                    <p className="font-medium text-[#4a3322] dark:text-[#f0eadc]">Type of product(s) and/or service(s) and description (include reference number, if applicable):</p>
                    <p className="mt-2 border-b border-dashed border-stone-400 pb-2 text-stone-500 dark:border-stone-500 dark:text-stone-400">........................................................................................................................................</p>
                    <p className="mt-2 border-b border-dashed border-stone-400 pb-2 text-stone-500 dark:border-stone-500 dark:text-stone-400">........................................................................................................................................</p>
                  </div>
                  <p><strong>Order No.:</strong> <span className="inline-block min-w-[12rem] border-b border-dashed border-stone-400 text-stone-500 dark:border-stone-500 dark:text-stone-400">........................................................</span></p>
                  <p><strong>Date the order was placed or subscribed:</strong> <span className="inline-block min-w-[10rem] border-b border-dashed border-stone-400 text-stone-500 dark:border-stone-500 dark:text-stone-400">....................................</span></p>
                  <p><strong>Date the order was received:</strong> <span className="inline-block min-w-[10rem] border-b border-dashed border-stone-400 text-stone-500 dark:border-stone-500 dark:text-stone-400">....................................................</span></p>
                </div>
              </div>

              <div className="mt-6 border-t border-stone-200 pt-6 dark:border-stone-700">
                <h3 className="text-base font-semibold uppercase tracking-wide text-[#4a3322] dark:text-[#f0eadc]">Consumer details</h3>
                <div className="mt-3 space-y-3">
                  <p><strong>Name and identity document (DNI/NIE/Passport) (copy attached):</strong></p>
                  <p className="border-b border-dashed border-stone-400 pb-2 text-stone-500 dark:border-stone-500 dark:text-stone-400">........................................................................................................................................</p>
                  <p><strong>Full address:</strong></p>
                  <p className="border-b border-dashed border-stone-400 pb-2 text-stone-500 dark:border-stone-500 dark:text-stone-400">........................................................................................................................................</p>
                  <p><strong>Phone:</strong> <span className="inline-block min-w-[12rem] border-b border-dashed border-stone-400 text-stone-500 dark:border-stone-500 dark:text-stone-400">...........................................................................................</span></p>
                  <p><strong>Email:</strong> <span className="inline-block min-w-[12rem] border-b border-dashed border-stone-400 text-stone-500 dark:border-stone-500 dark:text-stone-400">.............................................................................</span></p>
                  <p><strong>Consumer signature (only if this form is submitted on paper):</strong></p>
                  <p className="border-b border-dashed border-stone-400 pb-2 text-stone-500 dark:border-stone-500 dark:text-stone-400">........................................................................................................................................</p>
                </div>
              </div>
            </div>
          </>
        ),
      },
      {
        title: 'Right of withdrawal',
        body: (
          <>
            <p>Under Royal Legislative Decree 1/2007 of 16 November, approving the consolidated text of the General Law for the Defence of Consumers and Users and other complementary laws, consumers have the right to withdraw from a distance contract within <strong>14 calendar days</strong> without giving any reason.</p>
            <p>The withdrawal period will expire 14 calendar days from the day the contract was concluded.</p>
            <p>To exercise the right of withdrawal, the consumer must notify their decision by means of an unequivocal statement (for example, a letter sent by post or email). They may use this model withdrawal form, although its use is not mandatory. The consumer also has the option to complete and send this model withdrawal form electronically, or any other unequivocal statement, by email to <a href="mailto:hola@cafesdecarla.es" className="underline underline-offset-2 hover:text-[#6b7c51] dark:hover:text-[#c8d4a8]">hola@cafesdecarla.es</a>.</p>
          </>
        ),
      },
      {
        title: 'Legal exception',
        body: (
          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-800/60 dark:bg-amber-950/20">
            <p>The right of withdrawal does not apply to contracts referred to in Article 103 of Royal Legislative Decree 1/2007 of 16 November. In particular, under Article 103.1.d), the right of withdrawal <strong>does not apply</strong> to contracts for goods liable to deteriorate or expire rapidly (such as prepared food and beverages).</p>
            <p className="mt-3">Therefore, this form only applies to order errors or non-perishable products (such as whole bean or ground coffee), never to prepared food or opened drinks.</p>
          </div>
        ),
      },
    ],
  },
};

export default function LegalPage({ kind }: { kind: LegalPageKind }) {
  const { t, lang } = useLanguage();
  const page = (lang === 'en' ? contentEn : contentEs)[kind];

  return (
    <div className="site-shell grain min-h-[100dvh] bg-[#f5f0e5] dark:bg-[#1A1614]">
      <header className="site-header">
        <div className="header-inner section-wrap">
          <SmartLink to="/" className="text-cta focus-ring" data-testid="button-back-home">
            <ArrowLeft size={15} aria-hidden="true" /> {t('Volver a la carta')}
          </SmartLink>
          <div style={{ flex: 1 }} />
          <SmartLink to="/" className="serif focus-ring" style={{ fontSize: '20px', color: '#4a3322', textDecoration: 'none' }}>Cafés de Carla</SmartLink>
          <div style={{ flex: 1 }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ThemeToggle />
            <LangToggle />
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto py-20 px-6">
        <div className="mb-10 flex items-start gap-4">
          <span className="mt-1 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#6b7c51]/15 text-[#6b7c51] dark:bg-[#6b7c51]/20 dark:text-[#c8d4a8]" aria-hidden="true">{page.icon}</span>
          <div>
            <span className="eyebrow text-[#6b7c51] dark:text-[#c8d4a8]">{page.eyebrow}</span>
            <h1 className="serif mt-2 text-4xl md:text-5xl font-normal text-[#4a3322] dark:text-[#f0eadc]">{page.title}</h1>
            <p className="mt-3 text-base leading-relaxed text-stone-600 dark:text-stone-400">{page.intro}</p>
          </div>
        </div>

        <div className="space-y-10">
          {page.sections.map((section) => (
            <section key={section.title} className="border-t border-stone-200 pt-8 dark:border-stone-700">
              <h2 className="serif text-2xl md:text-3xl font-normal text-[#4a3322] dark:text-[#f0eadc]">{section.title}</h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-stone-700 dark:text-stone-300 [&_ul]:mt-2 [&_li]:leading-relaxed [&_strong]:text-[#4a3322] dark:[&_strong]:text-[#f0eadc]">
                {section.body}
              </div>
            </section>
          ))}
        </div>
      </main>

      <footer className="site-footer">
        <div className="footer-main section-wrap">
          <span className="footer-tagline serif">{t('Huele, Saborea, Disfruta.')}</span>
          <LegalLinks />
        </div>
      </footer>
    </div>
  );
}
