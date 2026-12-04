/**
 * 让某一段（或一整块）内容跳过首行缩进。
 *
 *   :::noindent
 *   居中说明、署名、短句……
 *   :::
 *
 * 首行缩进本身是 CSS 做的（见 `src/styles/prose.css` 的 `.prose-indent`），
 * 这里只负责把内容包进 `<div class="no-indent">`，样式再把里面的段落清零。
 *
 * 和 `:::toggle` 一样可以嵌套，也可以写在折叠块里面：
 *
 *   :::toggle[标题]
 *   :::noindent
 *   这一段顶格。
 *   :::
 *   :::
 */

const DIRECTIVE_NAME = 'noindent';
const CLASS_NAME = 'no-indent';

/** 把 `:::noindent` 容器标记成带 class 的 div，子节点继续按 Markdown 渲染。 */
function markNoIndent(node) {
  const data = node.data ?? {};
  const hProperties = data.hProperties ?? {};
  const className = hProperties.className ?? [];
  node.data = {
    ...data,
    hName: 'div',
    hProperties: {
      ...hProperties,
      className: [...className, CLASS_NAME],
    },
  };
}

/** 深度优先，逐层处理，嵌套的 noindent 各自包一层 div。 */
function transformChildren(parent) {
  if (!Array.isArray(parent.children)) return;

  for (const child of parent.children) {
    if (child.type === 'containerDirective' && child.name === DIRECTIVE_NAME) {
      markNoIndent(child);
    }
    transformChildren(child);
  }
}

export default function remarkNoIndent() {
  return (tree) => {
    transformChildren(tree);
  };
}
