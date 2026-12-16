(() => {
  const button = document.getElementById('install-app');
  const panel = document.getElementById('install-guide');
  const status = document.getElementById('install-status');
  if (!button || !panel || !status) return;

  // Skip PWA install UI and Service Worker inside Capacitor native apps or local file:// builds.
  const isNative = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  if (isNative || location.protocol === 'file:') {
    button.hidden = true;
    return;
  }

  const label = button.querySelector('span');
  const game = !!document.querySelector('#entry-overlay');
  const standalone = matchMedia('(display-mode: standalone)');
  const fullscreen = matchMedia('(display-mode: fullscreen)');

  // Older home-screen installs may still launch with the previous standalone manifest.
  // Only request immersive mode from a user gesture in the installed Remaster.
  if (document.body.dataset.app === 'play') {
    const enterFullscreen = async () => {
      if (!standalone.matches || fullscreen.matches || document.fullscreenElement ||
          !document.fullscreenEnabled || !navigator.maxTouchPoints) return;
      try {
        await document.documentElement.requestFullscreen({ navigationUI: 'hide' });
      } catch {
        // Keep the compact HUD usable when the OS retains its status bar.
      }
    };
    for (const id of ['start-btn', 'resume-btn', 'intro-start', 'pause-close']) {
      document.getElementById(id)?.addEventListener('click', enterFullscreen);
    }
  }

  const apple =
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const t = (th, en) => (document.documentElement.lang === 'en' ? en : th);
  let offline;
  let pending;
  let installed = false;

  function render() {
    button.hidden = installed || standalone.matches || fullscreen.matches || !!navigator.standalone;
    label.textContent = game ? t('ติดตั้งเกม', 'Install game') : t('ติดตั้งแอปครู', 'Install teacher app');
    panel.querySelector('h2').textContent = label.textContent;
    panel.querySelector('button').textContent = t('ปิด', 'Close');
    panel.querySelector('p').textContent = apple
      ? t(
          'เปิดลิงก์นี้ใน Safari แตะแชร์ แล้วเลือก “เพิ่มไปยังหน้าจอโฮม” เปิด “เปิดเป็นเว็บแอป” ถ้ามี แล้วแตะ “เพิ่ม”',
          'Open in Safari, tap Share, then Add to Home Screen. Turn on Open as Web App if shown, then tap Add.',
        )
      : /Macintosh/.test(navigator.userAgent) &&
          /Safari/.test(navigator.userAgent) &&
          !/Chrome|Edg/.test(navigator.userAgent)
        ? t(
            'ใน Safari เลือก ไฟล์ แล้วเลือก “เพิ่มไปยัง Dock” หากมีตัวเลือกนี้',
            'In Safari use File → Add to Dock if available.',
          )
        : t(
            'เปิดเมนูเบราว์เซอร์ เลือก “ติดตั้งแอป” หรือ “เพิ่มลงในหน้าจอหลัก” หากยังไม่มีตัวเลือก ให้เปิดลิงก์นี้ใน Chrome หรือ Edge แล้วลองอีกครั้ง หรือตรวจว่าเคยติดตั้งแล้วหรือยัง',
            'Use the browser menu to install this app or add it to the home screen. If unavailable, try Chrome or Edge, or check whether it is already installed.',
          );
    if (game && offline !== undefined)
      status.textContent = offline
        ? t('พร้อมเล่นออฟไลน์', 'Ready offline')
        : t('ยังไม่พร้อมเล่นออฟไลน์', 'Offline play unavailable');
    panel.querySelector('small').textContent =
      document.body.dataset.app === 'classic'
        ? t(
            'เล่นบนคอมพิวเตอร์หรือแท็บเล็ตแนวนอน ความคืบหน้าจะเก็บไว้ในเครื่อง',
            'Use a computer or landscape tablet. Progress is saved on this device.',
          )
        : game
          ? t(
              'เล่นบนคอมพิวเตอร์ แท็บเล็ต หรือมือถือแนวนอน เชื่อมต่ออินเทอร์เน็ตเมื่อต้องการเข้าห้องและส่งคะแนน',
              'Play on a computer, tablet or phone in landscape. Joining a class and syncing scores require internet.',
            )
          : t(
              'การจัดการห้องและดูคะแนนต้องใช้อินเทอร์เน็ตและบัญชี Google เจ้าของห้อง',
              'Managing classes and viewing results requires an internet connection and the owner’s Google account.',
            );
  }

  render();
  standalone.addEventListener?.('change', render);
  fullscreen.addEventListener?.('change', render);
  new MutationObserver(render).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['lang'],
  });
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    pending = e;
    if (panel.open) panel.close();
    render();
  });
  window.addEventListener('appinstalled', () => {
    installed = true;
    pending = null;
    if (panel.open) panel.close();
    render();
  });
  panel.addEventListener('keydown', (e) => e.stopPropagation());
  panel.querySelector('button').onclick = () => panel.close();
  button.onclick = async () => {
    if (pending) {
      const prompt = pending;
      pending = null;
      try {
        await prompt.prompt();
        const choice = await prompt.userChoice;
        if (choice.outcome === 'accepted') {
          installed = true;
          render();
        }
        return;
      } catch {}
    }
    panel.showModal();
  };

  async function register() {
    if (!('serviceWorker' in navigator) || !document.body.dataset.worker) {
      offline = false;
      render();
      return;
    }
    try {
      const registration = await navigator.serviceWorker.register(document.body.dataset.worker, {
        updateViaCache: 'none',
      });
      // A parent worker can be ready before this app has cached its own files.
      const worker = registration.active || registration.installing || registration.waiting;
      if (!worker) throw Error('Missing service worker');
      function check() {
        if (worker.state === 'activated' || worker.state === 'redundant') {
          offline = worker.state === 'activated';
          worker.removeEventListener('statechange', check);
          render();
        }
      }
      worker.addEventListener('statechange', check);
      check();
    } catch {
      offline = false;
      render();
    }
  }
  register();
})();
