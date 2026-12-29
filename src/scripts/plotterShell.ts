/**
 * Shared client controller for the interactive Plotter workspace sidebar
 * (mobile drawer + desktop collapse/expand + canvas resize triggers).
 */
export function initPlotterShell(): void {
  const controlPanel = document.getElementById('control-panel');
  const mobileToggle = document.getElementById('mobile-sidebar-toggle-btn');
  const closeSidebarBtn = document.getElementById('close-sidebar-btn');
  const sidebarBackdrop = document.getElementById('sidebar-backdrop');
  let isDesktopMinimized = false;

  function triggerCanvasResize(): void {
    window.dispatchEvent(new Event('resize'));
    setTimeout(() => {
      window.dispatchEvent(new Event('resize'));
    }, 150);
  }

  function openMobileSidebar(): void {
    controlPanel?.classList.remove('-translate-x-full');
    sidebarBackdrop?.classList.remove('hidden');
    sidebarBackdrop?.classList.add('block');
  }

  function closeMobileSidebar(): void {
    controlPanel?.classList.add('-translate-x-full');
    sidebarBackdrop?.classList.add('hidden');
    sidebarBackdrop?.classList.remove('block');
  }

  function setDesktopMinimized(minimized: boolean): void {
    isDesktopMinimized = minimized;
    if (isDesktopMinimized) {
      controlPanel?.classList.add('lg:-ml-[360px]', 'lg:opacity-0', 'lg:pointer-events-none');
    } else {
      controlPanel?.classList.remove('lg:-ml-[360px]', 'lg:opacity-0', 'lg:pointer-events-none');
    }

    window.dispatchEvent(
      new CustomEvent('gmo-sidebar-minimized-state', {
        detail: { minimized: isDesktopMinimized }
      })
    );

    triggerCanvasResize();
  }

  function toggleDesktopSidebar(): void {
    setDesktopMinimized(!isDesktopMinimized);
  }

  mobileToggle?.addEventListener('click', () => {
    if (window.innerWidth < 1024) {
      const isMobileClosed = controlPanel?.classList.contains('-translate-x-full');
      if (isMobileClosed) {
        openMobileSidebar();
      } else {
        closeMobileSidebar();
      }
    } else {
      toggleDesktopSidebar();
    }
  });

  document.addEventListener('DOMContentLoaded', () => {
    const closeBtn = document.getElementById('close-sidebar-btn');
    closeBtn?.addEventListener('click', closeMobileSidebar);
  });

  closeSidebarBtn?.addEventListener('click', closeMobileSidebar);
  sidebarBackdrop?.addEventListener('click', closeMobileSidebar);

  window.addEventListener('gmo-toggle-sidebar-minimize', () => {
    if (window.innerWidth < 1024) {
      closeMobileSidebar();
    } else {
      toggleDesktopSidebar();
    }
  });

  window.addEventListener('gmo-set-sidebar-minimized', (e: Event) => {
    const customEvent = e as CustomEvent<{ minimize?: boolean }>;
    if (window.innerWidth < 1024) {
      closeMobileSidebar();
    } else {
      setDesktopMinimized(Boolean(customEvent.detail?.minimize));
    }
  });

  window.addEventListener('gmo-trigger-tool-selection', () => {
    if (window.innerWidth < 1024) {
      closeMobileSidebar();
    }
  });

  window.addEventListener('gmo-select-grid', () => {
    if (window.innerWidth < 1024) {
      closeMobileSidebar();
    }
  });
}
