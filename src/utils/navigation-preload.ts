// 与 ClientRouter 共用预取模块，避免额外注入一次全站初始化脚本。
import { prefetch } from 'astro/virtual-modules/prefetch.js';
import { baseUrl } from './url-utils';

// 由 astro:build:setup 提供。只提示资源，导航、取消、错误回退仍由 ClientRouter 处理。
declare const __BLOG_ROUTE_STYLES__: Record<string, string[]>;
const base = baseUrl('/');
const assets = baseUrl('/_astro/');
const cardImage = (source?: Element) =>
  source?.closest('.post-card')?.querySelector<HTMLImageElement>('.post-card__image');

function routeKey(pathname: string) {
  const path = pathname.slice(base.length).replace(/\/$/, '');
  if (!path || /^\d+$/.test(path)) return '/[...page]';
  if (path.startsWith('blog/')) return '/blog/[...id]';
  if (path.startsWith('categories/')) return '/categories/[category]';
  return '/' + path;
}

function missingStyles(pathname: string, anchor?: HTMLAnchorElement | null) {
  if (pathname === base) return new Set<string>(); // 首页样式已内联
  const styles = new Set((__BLOG_ROUTE_STYLES__[routeKey(pathname)] ?? []).map(baseUrl));
  for (const href of anchor?.dataset.readingStyles?.split(' ') ?? []) {
    if (href.startsWith(assets)) styles.add(href);
  }
  for (const link of document.head.querySelectorAll('link[rel="stylesheet"], style[data-astro-transition-persist]')) {
    styles.delete(link.getAttribute('href') ?? link.getAttribute('data-astro-transition-persist') ?? '');
  }
  return styles;
}

if (import.meta.env.PROD) {
  // 悬停后与 Astro 的 HTML 预取并行，复用它的去重、弱网和省流量判断。
  let hoverTimer: number;
  document.addEventListener('pointerover', event => {
    if (event.pointerType !== 'mouse' || !(event.target instanceof Element)) return;
    const anchor = event.target.closest('a');
    if (!anchor || anchor.origin !== location.origin || !anchor.pathname.startsWith(base)) return;
    if (anchor.hasAttribute('download') || anchor.dataset.astroPrefetch === 'false') return;
    window.clearTimeout(hoverTimer);
    hoverTimer = window.setTimeout(() => {
      if (!anchor.matches(':hover') || !anchor.isConnected) return;
      for (const href of missingStyles(anchor.pathname, anchor)) prefetch(href);
    }, 100);
  });

  document.addEventListener('astro:before-preparation', ({ to, sourceElement, signal }) => {
    window.clearTimeout(hoverTimer);
    if (to.origin !== location.origin || !to.pathname.startsWith(base)) return;
    const anchor = sourceElement?.closest('a');
    function preload(href: string, as: 'style' | 'image') {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = as;
      link.href = href;
      document.head.append(link);
      signal.addEventListener('abort', () => link.remove(), { once: true });
    }
    // 先让路由发出 HTML 请求，再并行加载阻塞样式。
    queueMicrotask(() => {
      if (signal.aborted) return;
      for (const href of missingStyles(to.pathname, anchor)) preload(href, 'style');
    });
    const cover = cardImage(sourceElement);
    if (!cover?.src.startsWith(location.origin + base) || cover.currentSrc === cover.src) return;
    // 用首个文档的首字节耗时给 HTML 让路，最多 100ms。已预取的页面无需等待。
    const [nav] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
    const delay = nav && !performance.getEntriesByName(to.href).length ? Math.min(100, nav.responseStart - nav.requestStart) : 0;
    window.setTimeout(() => {
      if (!signal.aborted && cover.isConnected) preload(cover.src, 'image');
    }, delay);
  });

  // 换页时浏览器可能等待图片解码再执行脚本，先并行下载新页面的模块。
  document.addEventListener('astro:before-swap', ({ newDocument, sourceElement }) => {
    // 仅复用同一篇文章已加载的本地缩略图，原图显示后释放背景。
    const card = cardImage(sourceElement);
    if (card?.naturalWidth && card.currentSrc.startsWith(location.origin + base + 'covers/cards/')) {
      const image = newDocument.querySelector<HTMLImageElement>('[data-post-cover] img');
      if (image && image.getAttribute('src') === card.getAttribute('src')) {
        image.style.background = `url("${card.currentSrc}") center / cover`;
        image.addEventListener('load', () => image.style.removeProperty('background'), { once: true });
      }
    }

    const existing = new Set(Array.from(document.scripts, script => script.src));
    for (const script of newDocument.scripts) {
      if (script.type !== 'module' || !script.src.startsWith(location.origin + assets) || existing.has(script.src)) continue;
      const link = newDocument.createElement('link');
      link.rel = 'modulepreload';
      link.href = script.src;
      newDocument.head.append(link);
    }
  });
}
