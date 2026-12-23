import { PanelsTopLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AuthForm, type AuthMode } from '../../../features/auth-form';

interface AuthPageProps {
  mode: AuthMode;
  onSubmit: (email: string, password: string, confirmation: string) => Promise<void>;
}

export function AuthPage({ mode, onSubmit }: AuthPageProps) {
  const isRegister = mode === 'register';
  return (
    <main className="auth-page">
      <section className="auth-panel">
        <div className="auth-box">
          <Link className="auth-brand" to="/login"><PanelsTopLeft size={25} /> ТреЛоЛо</Link>
          <h2>{isRegister ? 'Регистрация' : 'Вход'}</h2>
          <AuthForm mode={mode} onSubmit={onSubmit} />
          <p className="auth-switch">
            {isRegister ? 'Уже есть аккаунт?' : 'Нет аккаунта?'}{' '}
            <Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'Войти' : 'Зарегистрироваться'}</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
