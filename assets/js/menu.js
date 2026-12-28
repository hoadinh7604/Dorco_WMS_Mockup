/*
 * MỤC LỤC CHUNG CỦA TÀI LIỆU
 * --------------------------------------------------------------
 * Thanh bên, thanh trên, nút Trước/Sau và lưới mục ở trang chủ đều đọc từ đây.
 *
 * Quy ước làm việc 2 người:
 *   - Mỗi người chỉ sửa khối mục của mình. Khi đã chia việc, ghi tên vào chú thích của khối
 *     và thêm owner: "Tên" vào dòng mục.
 *   - Thêm màn hình: thêm một dòng vào "screens" của mục; "id" phải trùng id của <section class="screen"> trong trang.
 *   - Làm xong mục: xóa dòng "soon: true".
 *
 * Trường của một mục:
 *   no      số mục hiển thị            title   tên mục
 *   page    mã trang (trùng data-page của <body> trong file trang)
 *   href    đường dẫn file, tính từ thư mục gốc
 *   desc    mô tả ngắn (hiện ở thẻ trên trang chủ)
 *   owner   người phụ trách (chỉ để ghi nhớ, không hiển thị)
 *   soon    true = chưa có nội dung, hiện "Sắp có"
 *   screens các màn hình trong trang: { no, title, id }
 */
window.TSD_MENU = [
  { group: "Tổng quan", items: [
    { no: "A", title: "Mục tiêu và phạm vi",   page: "home", href: "index.html#scope" },
    { no: "B", title: "Quy trình nghiệp vụ kho", page: "home", href: "index.html#quy-trinh" }
  ]},

  { group: "Giải pháp hệ thống", items: [

    // ===== Mục 1 – (người phụ trách: chưa chia) =====
    { no: "1", title: "Master data", page: "01", href: "pages/01-master-data.html",
      desc: "Công ty, nhà máy, kho, vị trí, đối tác, mặt hàng, nhóm hàng, loại hàng",
      screens: [
        { no: "1.1", title: "Danh mục công ty",   id: "m-company" },
        { no: "1.2", title: "Danh mục nhà máy",   id: "m-plant" },
        { no: "1.3", title: "Danh mục kho",       id: "m-warehouse" },
        { no: "1.4", title: "Danh mục vị trí",    id: "m-location" },
        { no: "1.5", title: "Danh mục đối tác", id: "m-partner" },
        { no: "1.6", title: "Danh mục loại hàng", id: "m-material-type" },
        { no: "1.7", title: "Danh mục nhóm hàng", id: "m-material-group" },
        { no: "1.8", title: "Danh mục mặt hàng",  id: "m-material" }
      ]},

    // ===== Mục 2 – sơ đồ quy trình 1 – (người phụ trách: chưa chia) =====
    { no: "2", title: "Quy trình nhập mua", page: "02", href: "pages/02-quy-trinh-mua.html",
      desc: "Inbound từ NCC",
      screens: [
        { no: "2.1.1", title: "Yêu cầu nhập mua trong nước", id: "p-yc" },
        { no: "2.1.2", title: "Yêu cầu nhập mua nhập khẩu", id: "p-yc-nk" },
        { no: "2.2", title: "Phát hành in tem", id: "p-tem" },
        { no: "2.3", title: "IQC", id: "p-iqc" },
        { no: "2.4", title: "Nhập mua trên PDA", id: "p-pda-nm" },
        { no: "2.5.1", title: "Phiếu nhập mua trong nước", id: "p-pn" },
        { no: "2.5.2", title: "Phiếu nhập mua nhập khẩu", id: "p-pn-nk" },
        { no: "2.6", title: "Yêu cầu xuất trả nhà cung cấp", id: "p-yctl" },
        { no: "2.7", title: "Xuất trả nhà cung cấp trên PDA", id: "p-pda-xtl" },
        { no: "2.8", title: "Phiếu xuất trả nhà cung cấp", id: "p-xtl" },
        { no: "2.9", title: "Danh sách PO từ SAP", id: "p-po-sap" }
      ]},

    // ===== Mục 3 – sơ đồ quy trình 2 – (người phụ trách: chưa chia) =====
    { no: "3", title: "Quy trình nhập xuất dùng", page: "03", href: "pages/03-nhap-xuat-dung.html",
      desc: "Xuất vào sản xuất · nhập trả từ sản xuất",
      screens: [
        { no: "3.1", title: "Yêu cầu xuất kho vào sản xuất", id: "xsx-yc" },
        { no: "3.2", title: "Xuất kho vào sản xuất trên PDA", id: "xsx-pda" },
        { no: "3.3", title: "Phiếu xuất kho vào sản xuất", id: "xsx-phieu" },
        { no: "3.4", title: "Yêu cầu nhập trả từ sản xuất", id: "ntsx-yc" },
        { no: "3.5", title: "Nhập trả từ sản xuất trên PDA", id: "ntsx-pda" },
        { no: "3.6", title: "Phiếu nhập trả từ sản xuất", id: "ntsx-phieu" }
      ]},

    // ===== Mục 4 – sơ đồ quy trình 3 – (người phụ trách: chưa chia) =====
    { no: "4", title: "Quy trình gia công", page: "04", href: "pages/04-gia-cong.html",
      desc: "Xuất đi & nhận về",
      screens: [
        { no: "4.1", title: "Yêu cầu xuất nguyên liệu đi gia công", id: "gc-yc-xuat" },
        { no: "4.2", title: "Quét tem chuyển kho", id: "gc-pda-xuat" },
        { no: "4.3", title: "Phiếu xuất nguyên liệu đi gia công", id: "gc-px" },
        { no: "4.4", title: "Yêu cầu nhập hàng gia công về", id: "gc-yc-nhap" },
        { no: "4.5", title: "In tem hàng nhập gia công về", id: "gc-tem" },
        { no: "4.6", title: "Nhập hàng gia công về kho bằng PDA", id: "gc-pda" },
        { no: "4.7", title: "Phiếu nhập hàng gia công về", id: "gc-pn" }
      ]},

    // ===== Mục 5 – sơ đồ quy trình 4 – (người phụ trách: chưa chia) =====
    { no: "5", title: "Quy trình nhập kho thành phẩm / bán thành phẩm", page: "05", href: "pages/05-nhap-kho-thanh-pham.html",
      desc: "Nhập kho thành phẩm, bán thành phẩm từ sản xuất",
      screens: [
        { no: "5.1", title: "Yêu cầu nhập kho", id: "tp-yc" },
        { no: "5.2", title: "Phát hành và dán tem", id: "tp-tem" },
        { no: "5.3", title: "Quét tem nhập kho", id: "tp-quet" },
        { no: "5.4", title: "Lập phiếu nhập kho", id: "tp-phieu" }
      ]},

    // ===== Mục 6 – sơ đồ quy trình 5 – (người phụ trách: chưa chia) =====
    { no: "6", title: "Quy trình bán hàng", page: "06", href: "pages/06-ban-hang.html",
      desc: "Xuất bán & trả hàng thành phẩm",
      screens: [
        { no: "6.1", title: "Yêu cầu giao hàng", id: "bh-yc-giao" },
        { no: "6.2", title: "Quét tem giao hàng", id: "bh-quet-giao" },
        { no: "6.3", title: "Phiếu giao hàng", id: "bh-phieu-giao" },
        { no: "6.4", title: "Yêu cầu hàng bán trả lại", id: "bh-yc-tra" },
        { no: "6.5", title: "Phát hành tem", id: "bh-tem" },
        { no: "6.6", title: "Lập phiếu trả hàng", id: "bh-phieu-tra" },
        { no: "6.7", title: "Hàng thực tế về (chuyển vị trí)", id: "bh-ve-cvt" }
      ]},

    // ===== Mục 7 – sơ đồ quy trình 6 – (người phụ trách: chưa chia) =====
    { no: "7", title: "Quy trình xuất khác", page: "07", href: "pages/07-nhap-xuat-khac.html",
      desc: "Xuất khác: xuất mẫu, xuất hủy",
      screens: [
        { no: "7.1", title: "Yêu cầu xuất khác", id: "xk-yc" },
        { no: "7.2", title: "Quét tem xuất khác", id: "xk-quet" },
        { no: "7.3", title: "Phiếu xuất khác", id: "xk-phieu" }
      ]},

    // ===== Mục 8 – sơ đồ quy trình 7 – (người phụ trách: chưa chia) =====
    { no: "8", title: "Quy trình chuyển kho", page: "08", href: "pages/08-chuyen-kho.html",
      desc: "Chuyển kho · chuyển vị trí",
      screens: [
        { no: "8.1", title: "Yêu cầu chuyển kho", id: "ck-kho" },
        { no: "8.2", title: "Quét tem chuyển kho", id: "ck-kho-pda" },
        { no: "8.3", title: "Phiếu chuyển kho", id: "ck-phieu" },
        { no: "8.4", title: "Chuyển vị trí", id: "ck-vitri" },
        { no: "8.5", title: "Chuyển vị trí trên PDA", id: "ck-vitri-pda" }
      ]},

    // ===== Mục 9 – sơ đồ quy trình 8 – (người phụ trách: chưa chia) =====
    { no: "9", title: "Quy trình kiểm kê", page: "09", href: "pages/09-kiem-ke.html",
      desc: "Hằng tháng, bằng PDA",
      screens: [
        { no: "9.1", title: "Tạo kỳ kiểm kê", id: "kk-ky" },
        { no: "9.2", title: "Chốt số tồn kho", id: "kk-chot" },
        { no: "9.3", title: "Quét tem kiểm kê", id: "kk-pda" },
        { no: "9.4", title: "Ghi nhận kết quả kiểm kê", id: "kk-ketqua" },
        { no: "9.5", title: "Điều chỉnh nhập/xuất tồn", id: "kk-dieuchinh" }
      ]},

    // ===== Mục 10 – (người phụ trách: chưa chia) =====
    { no: "10", title: "Báo cáo", page: "10", href: "pages/10-bao-cao.html",
      desc: "Tồn kho, tồn lâu, chứng từ",
      screens: [
        { no: "10.1", title: "Kiểm tra tồn kho - Giao dịch", id: "bc-giao-dich" },
        { no: "10.2", title: "Kiểm tra tồn kho - Phiếu chi tiết", id: "bc-phieu" },
        { no: "10.3", title: "Kiểm tra tồn kho theo vị trí", id: "bc-vi-tri" },
        { no: "10.4", title: "Báo cáo nhập xuất tồn FIFO", id: "bc-fifo" },
        { no: "10.5", title: "Kiểm tra ngày lưu kho", id: "bc-ton-so" },
        { no: "10.6", title: "Tra cứu tồn kho trên PDA", id: "bc-tra-cuu-pda" }
      ]},

    // ===== Mục 11 – (người phụ trách: chưa chia) =====
    { no: "11", title: "Phát hành tem nhãn", page: "11", href: "pages/11-phat-hanh-tem-nhan.html",
      desc: "In tem QR nguyên vật liệu, thành phẩm, vị trí",
      screens: [
        { no: "11.1", title: "Phát hành tem NVL", id: "t-nvl" },
        { no: "11.2", title: "Phát hành tem thành phẩm / bán thành phẩm", id: "t-tp" },
        { no: "11.3", title: "Tách tem", id: "t-tach" },
        { no: "11.4", title: "Gộp tem", id: "t-gop" }
      ]}
  ]}
];
