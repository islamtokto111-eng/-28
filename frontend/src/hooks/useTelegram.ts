import { useEffect, useState } from 'react';

export function useTelegram() {
  const [webApp, setWebApp] = useState<any>(null);

  useEffect(() => {
    const tg = (window as any).Telegram?.WebApp;
    if (tg) {
      setWebApp(tg);
      tg.ready();
      tg.expand();
    }
  }, []);

  return {
    webApp,
    user: webApp?.initDataUnsafe?.user,
    sendData: (data: any) => {
      if (webApp) {
        webApp.sendData(JSON.stringify(data));
      } else {
        console.log("No WebApp found, data would be:", data);
      }
    }
  };
}
