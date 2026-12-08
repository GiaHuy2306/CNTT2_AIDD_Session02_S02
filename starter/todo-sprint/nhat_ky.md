# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | 13ca6ac | Auto (Codex theo xác nhận của người dùng) | src/filters.js | tests 14, pass 7, fail 7 | Giữ | Diff chỉ đổi thân filterByStatus trong src/filters.js; 3 test A qua. node -e cho ' Done ' ra 1 mục, status thiếu/null ra mảng đủ 4 mục và mảng trả về khác tham chiếu đầu vào. |
| 2 | B | 9d84124 | Auto (Codex theo xác nhận của người dùng) | src/report.js | tests 14, pass 9, fail 5 | Giữ | Diff chỉ đổi src/report.js; hai test B qua. Thử ngày hạn hôm nay không tính, giờ 23:59 cùng ngày vẫn đúng, hạn trống/ngày sai bị bỏ qua, tên được trim, done='false' vẫn tính; danh sách không đổi. now sai ném đúng thông báo. TZ Pacific/Kiritimati cho ngày cục bộ 8/12 đếm hạn 7/12, Pacific/Honolulu cho ngày cục bộ 7/12 không đếm hạn cùng ngày. |
| 3 | C | 7b54e4a | Auto (Codex theo xác nhận của người dùng) | src/tasks.js | tests 14, pass 12, fail 2 | Giữ | Diff chỉ đổi hàm renameTask ở src/tasks.js; 3 test C qua. Thử trim, giữ trường phụ và task khác, không đổi mảng gốc, chuỗi 60 ký tự hợp lệ, 61 ký tự và kiểu sai báo đúng lỗi, T9 báo đúng lỗi. Ca thử 61 khoảng trắng trim còn 1 nên đã sửa thành 61 chữ a và chạy lại thành công. |
| 4 | D | 725390a | Auto (Codex theo yêu cầu bổ sung của người dùng) | src/tabs.js | tests 14, pass 14, fail 0 | Giữ | Diff chỉ thêm phần thân renderTabs trong src/tabs.js. Hai test D qua; thử ACTIVE và ' Done ' chọn đúng, số đếm dùng done === true, current kiểu số chọn Tất cả, đầu vào không đổi. Thực hiện theo yêu cầu mới của người dùng thay cho quy tắc D tự viết. |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

Triển khai phần A trong src/filters.js: filterByStatus(tasks, status) chuẩn hóa status bằng trim và không phân biệt hoa thường; 'all' và mọi status không hợp lệ (kể cả thiếu, null, số) trả mảng mới chứa toàn bộ tasks; 'active' chỉ lấy task có done !== true; 'done' chỉ lấy task có done === true. Giữ thứ tự, không sửa tasks hay các task. Chỉ sửa tệp của phần A; không dùng thư viện ngoài. Sau khi làm, đọc diff và chạy npm test.

### Lượt 2

Triển khai phần B trong src/report.js: countOverdueByAssignee(tasks, now) đếm việc chưa xong chỉ khi done !== true, có due đúng ngày lịch YYYY-MM-DD hợp lệ và due trước ngày cục bộ của now. Hạn hôm nay hoặc trống không tính. Chuẩn hóa tên assignee bằng trim; giá trị thiếu/null/rỗng ghi 'Chưa giao'. Không sửa đầu vào. now không hợp lệ phải ném Error('Thời điểm không hợp lệ'). Kết quả không có người quá hạn là {}. Chỉ sửa tệp phần B; không dùng thư viện ngoài. Đọc diff, chạy npm test và thử dữ liệu biên cùng hai múi giờ.

### Lượt 3

Triển khai phần C trong src/tasks.js: renameTask(list, id, newTitle) phải yêu cầu newTitle là chuỗi sau trim không rỗng; độ dài sau trim tối đa 60 ký tự; báo lỗi chính xác theo đề nếu tiêu đề sai, quá dài hoặc không tìm thấy id. Trả mảng mới, chỉ tạo bản sao cho task được đổi tên, giữ các trường còn lại và các task khác; không sửa dữ liệu gốc. Chỉ sửa tệp phần C; không dùng thư viện ngoài. Đọc diff, chạy npm test và thử giới hạn 60/61 ký tự.

### Lượt 4

làm luôn phần D cho tôi
