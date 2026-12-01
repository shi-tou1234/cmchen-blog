import { visit } from 'unist-util-visit';

export function customFigurePlugin() {
  return (tree, file) => {
    const localImages = new Set(file.data.astro?.localImagePaths);
    let firstImage = true;

    visit(tree, { type: 'element', tagName: 'img' }, (node, index, parent) => {
      const properties = node.properties ??= {};
      properties.loading ??= firstImage ? 'eager' : 'lazy';
      properties.decoding ??= firstImage ? 'sync' : 'async';
      firstImage = false;

      const { src } = properties;
      if (typeof src === 'string' && /\.(avif|jpe?g|png|webp)$/i.test(src) && localImages.has(decodeURI(src))) {
        // Keep Astro's full-size src for the lightbox and use smaller variants in the article.
        properties.layout ??= 'constrained';
        properties.fit ??= 'none';
        properties.sizes ??= properties.loading === 'lazy'
          ? 'auto, (max-width: 900px) 100vw, 1120px'
          : '(max-width: 900px) 100vw, 1120px';
      }

      // 检查是否存在 title 属性
      const { title } = properties;
      if (!title) return;

      // 创建 figcaption 节点
      const figcaption = {
        type: 'element',
        tagName: 'figcaption',
        children: [{ type: 'text', value: title }],
        properties: {
            className: ['text-center', 'text-sm', 'text-[var(--text-color)]/60'],
        }
      };

      // 创建 figure 容器，将原图片和说明文字包裹起来
      const figure = {
        type: 'element',
        tagName: 'figure',
        children: [node, figcaption],
        properties: { style: 'text-align: center;' }
      };

      // 用 figure 替换原有的 img
      parent.children[index] = figure;
    });
  };
}