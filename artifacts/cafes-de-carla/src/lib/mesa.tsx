import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'wouter';

const MESA_STORAGE_KEY = 'mesaActiva';

function readMesaFromUrl(): string | null {
  if (typeof window === 'undefined') return null;
  const value = new URLSearchParams(window.location.search).get('mesa');
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

function readMesaFromStorage(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const value = sessionStorage.getItem(MESA_STORAGE_KEY);
    const trimmed = value?.trim();
    return trimmed ? trimmed : null;
  } catch {
    return null;
  }
}

export function getMesaActiva(): string | null {
  return readMesaFromUrl() ?? readMesaFromStorage();
}

export function persistMesaActiva(mesa: string | null) {
  if (typeof window === 'undefined') return;
  try {
    if (mesa && mesa.trim()) {
      sessionStorage.setItem(MESA_STORAGE_KEY, mesa.trim());
    } else {
      sessionStorage.removeItem(MESA_STORAGE_KEY);
    }
  } catch {
    // ignore storage failures
  }
}

export function withMesa(path: string, mesa: string | null | undefined): string {
  if (!mesa) return path;
  if (!path || path.startsWith('http') || path.startsWith('mailto:') || path.startsWith('tel:') || path.startsWith('#')) return path;

  const hashIndex = path.indexOf('#');
  const hash = hashIndex >= 0 ? path.slice(hashIndex) : '';
  const beforeHash = hashIndex >= 0 ? path.slice(0, hashIndex) : path;
  const qIndex = beforeHash.indexOf('?');
  const pathname = qIndex >= 0 ? beforeHash.slice(0, qIndex) : beforeHash;
  const search = qIndex >= 0 ? beforeHash.slice(qIndex + 1) : '';
  const params = new URLSearchParams(search);
  if (!params.get('mesa')) params.set('mesa', mesa);
  const qs = params.toString();
  return `${pathname}${qs ? `?${qs}` : ''}${hash}`;
}

type MesaContextValue = {
  mesaActiva: string | null;
  setMesaActiva: (mesa: string | null) => void;
};

const MesaContext = createContext<MesaContextValue>({
  mesaActiva: null,
  setMesaActiva: () => {},
});

export function MesaProvider({ children }: { children: ReactNode }) {
  const [location, navigate] = useLocation();
  const [mesaActiva, setMesaActivaState] = useState<string | null>(() => getMesaActiva());

  useEffect(() => {
    const fromUrl = readMesaFromUrl();
    if (fromUrl) {
      persistMesaActiva(fromUrl);
      setMesaActivaState(fromUrl);
      return;
    }

    const fromStorage = readMesaFromStorage();
    setMesaActivaState(fromStorage);

    // Si hay mesa en sesión pero falta en la URL, restaurarla automáticamente.
    if (fromStorage && typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (!params.get('mesa')) {
        params.set('mesa', fromStorage);
        const qs = params.toString();
        const target = `${location}${qs ? `?${qs}` : ''}${window.location.hash}`;
        navigate(target, { replace: true });
      }
    }
  }, [location, navigate]);

  const setMesaActiva = useCallback((mesa: string | null) => {
    persistMesaActiva(mesa);
    setMesaActivaState(mesa && mesa.trim() ? mesa.trim() : null);
  }, []);

  const value = useMemo(() => ({ mesaActiva, setMesaActiva }), [mesaActiva, setMesaActiva]);
  return <MesaContext.Provider value={value}>{children}</MesaContext.Provider>;
}

export function useMesa() {
  return useContext(MesaContext);
}

export function useMesaNavigate() {
  const [, navigate] = useLocation();
  const { mesaActiva } = useMesa();
  return useCallback((to: string, options?: { replace?: boolean }) => {
    navigate(withMesa(to, mesaActiva), options);
  }, [navigate, mesaActiva]);
}

type SmartLinkProps = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  to: string;
  replace?: boolean;
};

export function SmartLink({ to, replace, onClick, ...rest }: SmartLinkProps) {
  const { mesaActiva } = useMesa();
  const href = withMesa(to, mesaActiva);
  return <Link href={href} replace={replace} onClick={onClick} {...rest} />;
}
