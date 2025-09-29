// 动态引入 Orbitron 字体
(function loadOrbitronFont() {
  const link = document.createElement("link");
  link.href = "https://fonts.googleapis.com/css2?family=Orbitron:wght@600&display=swap";
  link.rel = "stylesheet";
  document.head.appendChild(link);
})();

// 提取 JSON 并格式化 upDate 字段
function extractAndFormatDateFromJSON(xpath) {
  const nodesSnapshot = document.evaluate(
    xpath,
    document,
    null,
    XPathResult.ORDERED_NODE_SNAPSHOT_TYPE,
    null
  );

  for (let i = 0; i < nodesSnapshot.snapshotLength; i++) {
    const text = nodesSnapshot.snapshotItem(i).textContent.trim();

    try {
      const json = JSON.parse(text);
      if (json.upDate) {
        const date = new Date(json.upDate);
        const formatted = `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日 ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
        return formatted;
      }
    } catch (e) {
      // 非合法 JSON，跳过
      continue;
    }
  }

  return null;
}

// 创建弹框 UI
function createPopupBox(formattedDate) {
  const oldBox = document.getElementById('zhipin-json-popup');
  if (oldBox) oldBox.remove();

  const container = document.createElement('div');
  container.id = 'zhipin-json-popup';

  const closeBtn = document.createElement('button');
  closeBtn.innerText = '×';
  closeBtn.className = 'close-btn';
  closeBtn.onclick = () => container.remove();

  const content = document.createElement('div');
  content.className = 'content';

  if (formattedDate) {
    content.innerText = `更新时间：${formattedDate}`;
  } else {
    content.innerText = '未找到 upDate 字段';
  }

  container.appendChild(closeBtn);
  container.appendChild(content);
  document.body.appendChild(container);
}

// 执行逻辑
const formattedDate = extractAndFormatDateFromJSON('//script[@type="application/ld+json"]');
createPopupBox(formattedDate);
