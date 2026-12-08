/**
 * Phần B. Đếm việc quá hạn của từng người phụ trách tại thời điểm now.
 * @param {Array} tasks danh sách việc
 * @param {Date} now thời điểm xem báo cáo
 * @returns {Object} số việc quá hạn theo tên người, ví dụ { Nam: 2, 'Chưa giao': 1 }
 */
function countOverdueByAssignee(tasks, now) {
  if (!(now instanceof Date) || !Number.isFinite(now.getTime())) {
    throw new Error('Thời điểm không hợp lệ');
  }

  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const today = `${y}-${m}-${d}`;
  const counts = new Map();

  for (const task of tasks) {
    if (task.done === true || typeof task.due !== 'string') continue;
    const due = task.due;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(due)) continue;
    const [dueYear, dueMonth, dueDay] = due.split('-').map(Number);
    const parsedDue = new Date(Date.UTC(dueYear, dueMonth - 1, dueDay));
    if (parsedDue.toISOString().slice(0, 10) !== due || due >= today) continue;

    const assignee = typeof task.assignee === 'string' ? task.assignee.trim() : '';
    const name = assignee || 'Chưa giao';
    counts.set(name, (counts.get(name) || 0) + 1);
  }

  return Object.fromEntries(counts);
}
module.exports = { countOverdueByAssignee };
