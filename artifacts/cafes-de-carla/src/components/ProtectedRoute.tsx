import type { ReactNode } from 'react';
import { Redirect } from 'wouter';
import { useAuth } from '@/context/AuthContext';
import { useMesa, withMesa } from '@/lib/mesa';

type ProtectedRouteProps = {
  requiredRole?: 'admin' | 'cocina';
  children: ReactNode;
};

export default function ProtectedRoute({ requiredRole, children }: ProtectedRouteProps) {
  const { session, role, loading } = useAuth();
  const { mesaActiva } = useMesa();

  if (loading) {
    return (
      <div className="protected-loading" role="status">
        <span className="serif">Cafés de Carla</span>
        <p>Comprobando tu sesión…</p>
      </div>
    );
  }

  if (!session) return <Redirect to={withMesa('/login', mesaActiva)} />;

  if (requiredRole && role !== requiredRole) {
    return <Redirect to={withMesa('/acceso-denegado', mesaActiva)} />;
  }

  return <>{children}</>;
}
