import { supabase } from '@/lib/supabaseClient';

export { supabase };

/**
 * Verifica el código OTP enviado por correo usando Supabase.
 */
export async function verifyOtpCode(email: string, code: string): Promise<boolean> {
  const { data, error } = await supabase.auth.verifyOtp({
    email,
    token: code,
    type: 'email',
  });

  if (error) return false;
  return !!data.session;
}
