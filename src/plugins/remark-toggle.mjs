/**
 * 把 `:::toggle[标题]` 容器转换成 <details><summary>。
 *
 *   :::toggle[点开看看]
 *   这里是 **Markdown**。
 *   :::
 *
 * 标题本身保留为 Markdown 节点，所以 `$公式$`、`**加粗**` 都能正常渲染。
 *
 * 嵌套时外层比内层多写一个冒号，例如：
 *
 *   ::::toggle[外层]
 *   :::toggle[内层]
 *   内层内容
 *   :::
 *   ::::
 *
 * 先递归处理子节点，再把当前节点替换成 HTML，这样里层会先生成
 * <details>，外层再把它包进去。
 */

/** 把一个 toggle 容器节点转换成 details 节点序列。 */
function buildToggle(node) {
  const children = [...node.children];
  let labelChildren = [];

  const labelIndex = children.findIndex((child) => child.data?.directiveLabel);
  if (labelIndex >= 0) {
    const labelNode = children[labelIndex];
    labelChildren = labelNode.children ?? [];
    children.splice(labelIndex, 1);
  }

  const open = Object.prototype.hasOwnProperty.call(node.attributes ?? {}, 'open');
  const openAttribute = open ? ' open' : '';

  const summary = {
    type: 'paragraph',
    data: { hName: 'summary' },
    children:
      labelChildren.length > 0
        ? labelChildren
        : [{ type: 'text', value: '展开' }],
  };

  return [
    {
      type: 'html',
      value: `<details class="notion-toggle"${openAttribute}>`,
    },
    summary,
    ...children,
    { type: 'html', value: '</details>' },
  ];
}

/** 深度优先：先处理子节点，再替换当前节点。 */
function transformChildren(parent) {
  if (!Array.isArray(parent.children)) return;

  for (let index = 0; index < parent.children.length; index += 1) {
    const child = parent.children[index];
    transformChildren(child);

    if (child.type === 'containerDirective' && child.name === 'toggle') {
      const replacement = buildToggle(child);
      parent.children.splice(index, 1, ...replacement);
      index += replacement.length - 1;
    }
  }
}

export default function remarkToggle() {
  return (tree) => {
    transformChildren(tree);
  };
}
