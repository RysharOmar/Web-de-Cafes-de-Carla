import { supabase } from '@/lib/supabaseClient';

export { supabase };

export async function verifyOtpCode(email: string, code: string): Promise<boolean> {
  const { data, error } = await supabase.auth.verifyOtp({
    email,
    token: code,
    type: 'email',
  });

  if (error) {
    console.error('Error al verificar OTP:', error.message);
    return false;
  }

  return !!data.session;
}
