import { getSupabaseConfigError } from '../../lib/supabase';

export default function ConfigWarning() {
  const error = getSupabaseConfigError();
  if (!error) return null;

  return (
    <div className="config-warning" role="alert">
      {error}
    </div>
  );
}
