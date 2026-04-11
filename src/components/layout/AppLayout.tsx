import { Outlet } from 'react-router-dom';
import { useLanguage } from '../../app/providers/LanguageProvider';
import { LanguageToggle } from './LanguageToggle';

export function AppLayout() {
  const { t } = useLanguage();

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">{t('appEyebrow')}</p>
          <h1 className="brand">{t('brandName')}</h1>
        </div>
        <LanguageToggle />
      </header>

      <main className="app-main">
        <Outlet />
      </main>

      <footer className="app-footer">
        <p>{t('disclaimerShort')}</p>
      </footer>
    </div>
  );
}
