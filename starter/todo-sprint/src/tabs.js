/**
 * Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
 * @param {Array} tasks danh sách việc
 * @param {string} current thẻ đang chọn: 'all', 'active' hoặc 'done'
 * @returns {string} ví dụ '[Tất cả (6)] · Đang làm (5) · Đã xong (1)'
 */
function renderTabs(tasks, current) {
  const normalized = typeof current === 'string' ? current.trim().toLowerCase() : 'all';
  const selected = ['all', 'active', 'done'].includes(normalized) ? normalized : 'all';
  const counts = {
    all: tasks.length,
    active: tasks.filter(task => task.done !== true).length,
    done: tasks.filter(task => task.done === true).length,
  };
  const labels = [
    ['all', 'Tất cả'],
    ['active', 'Đang làm'],
    ['done', 'Đã xong'],
  ];

  return labels.map(([status, label]) => {
    const tab = `${label} (${counts[status]})`;
    return status === selected ? `[${tab}]` : tab;
  }).join(' · ');
}
module.exports = { renderTabs };
