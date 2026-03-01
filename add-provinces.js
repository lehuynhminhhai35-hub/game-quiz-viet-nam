/**
 * add-provinces.js
 * Generates quiz data for all 19 remaining provinces and downloads images.
 * Outputs the province entries to paste into data.js
 *
 * Usage: node tools/add-provinces.js
 */
const https = require('https');
const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'images');

// ─── 19 NEW PROVINCES WITH 3 QUESTIONS EACH ───

const NEW_PROVINCES = {
    north: [
        {
            name: 'Cao Bằng', slug: 'cao-bang', icon: '🏔️',
            landmark: 'Thác Bản Giốc · Pác Bó',
            questions: [
                {
                    q: 'Thác Bản Giốc ở Cao Bằng là loại thác nước gì đặc biệt?',
                    image: 'images/cao-bang-1.jpg',
                    opts: ['Thác nước nhân tạo', 'Thác nước xuyên biên giới Việt-Trung lớn nhất Đông Nam Á', 'Thác nước ngầm dưới lòng đất', 'Thác nước mặn'],
                    ans: 1,
                    explain: 'Thác Bản Giốc nằm trên biên giới Việt-Trung, là thác nước tự nhiên lớn nhất Đông Nam Á!',
                    wiki: 'Ban_Gioc%E2%80%93Detian_Falls'
                },
                {
                    q: 'Hang Pác Bó ở Cao Bằng gắn liền với sự kiện lịch sử nào?',
                    image: 'images/cao-bang-2.jpg',
                    opts: ['Nơi Bác Hồ sống và làm việc khi về nước năm 1941', 'Nơi ký Hiệp định Genève', 'Kinh đô nhà Mạc', 'Nơi phát hiện trống đồng'],
                    ans: 0,
                    explain: 'Năm 1941, Bác Hồ trở về Tổ quốc sau 30 năm và sống tại hang Pác Bó, lãnh đạo cách mạng!',
                    wiki: 'Pac_Bo'
                },
                {
                    q: 'Công viên Địa chất Non nước Cao Bằng được UNESCO công nhận năm nào?',
                    image: 'images/cao-bang-3.jpg',
                    opts: ['2010', '2015', '2018', '2020'],
                    ans: 2,
                    explain: 'Năm 2018, Non nước Cao Bằng trở thành Công viên Địa chất Toàn cầu UNESCO thứ 2 của Việt Nam!',
                    wiki: 'Cao_Bang_province'
                }
            ]
        },
        {
            name: 'Lạng Sơn', slug: 'lang-son', icon: '🏯',
            landmark: 'Ải Chi Lăng · Cửa khẩu Hữu Nghị',
            questions: [
                {
                    q: 'Ải Chi Lăng ở Lạng Sơn nổi tiếng với chiến thắng nào?',
                    image: 'images/lang-son-1.jpg',
                    opts: ['Trận Bạch Đằng', 'Đánh tan quân Tống xâm lược', 'Trận Điện Biên Phủ', 'Khởi nghĩa Hai Bà Trưng'],
                    ans: 1,
                    explain: 'Ải Chi Lăng là nơi nhiều lần đánh bại quân xâm lược phương Bắc, nổi tiếng nhất là trận thắng quân Tống!',
                    wiki: 'Chi_Lang_Pass'
                },
                {
                    q: 'Đặc sản nổi tiếng nhất của Lạng Sơn là gì?',
                    image: 'images/lang-son-2.jpg',
                    opts: ['Phở bò', 'Vịt quay Lạng Sơn', 'Bánh cuốn', 'Bún chả'],
                    ans: 1,
                    explain: 'Vịt quay Lạng Sơn với lớp da giòn rụm, thịt thơm ngọt là đặc sản nổi tiếng khắp cả nước!',
                    wiki: 'Lang_Son'
                },
                {
                    q: 'Cửa khẩu quốc tế nào ở Lạng Sơn là cửa ngõ giao thương quan trọng với Trung Quốc?',
                    image: 'images/lang-son-3.jpg',
                    opts: ['Cửa khẩu Lào Cai', 'Cửa khẩu Hữu Nghị', 'Cửa khẩu Móng Cái', 'Cửa khẩu Tà Lùng'],
                    ans: 1,
                    explain: 'Cửa khẩu Hữu Nghị (Lạng Sơn) là cửa khẩu quốc tế đường bộ quan trọng nhất trên biên giới Việt-Trung!',
                    wiki: 'Lang_Son_province'
                }
            ]
        },
        {
            name: 'Lai Châu', slug: 'lai-chau', icon: '🌄',
            landmark: 'Đèo Ô Quy Hồ · Dân tộc Hà Nhì',
            questions: [
                {
                    q: 'Đèo Ô Quy Hồ nối Lai Châu với Lào Cai được mệnh danh là gì?',
                    image: 'images/lai-chau-1.jpg',
                    opts: ['Đèo dài nhất', 'Vua của các con đèo Tây Bắc', 'Đèo nguy hiểm nhất', 'Đèo thấp nhất'],
                    ans: 1,
                    explain: 'Đèo Ô Quy Hồ dài gần 50 km, cao 2.000m, được mệnh danh là "Vua của các con đèo" Tây Bắc!',
                    wiki: 'O_Quy_Ho_Pass'
                },
                {
                    q: 'Lai Châu có bao nhiêu dân tộc cùng sinh sống?',
                    image: 'images/lai-chau-2.jpg',
                    opts: ['5 dân tộc', '10 dân tộc', '20 dân tộc', '14 dân tộc'],
                    ans: 2,
                    explain: 'Lai Châu có khoảng 20 dân tộc sinh sống, trong đó người Thái chiếm đa số, tạo nên văn hóa đa dạng!',
                    wiki: 'Lai_Chau_province'
                },
                {
                    q: 'Lai Châu nổi tiếng với loại chè gì quý hiếm?',
                    image: 'images/lai-chau-3.jpg',
                    opts: ['Chè ô long', 'Chè Shan tuyết cổ thụ', 'Chè xanh Thái Nguyên', 'Chè sen'],
                    ans: 1,
                    explain: 'Chè Shan tuyết cổ thụ Lai Châu mọc trên núi cao, tuổi đời hàng trăm năm, hương vị đặc biệt!',
                    wiki: 'Lai_Chau_province'
                }
            ]
        },
        {
            name: 'Sơn La', slug: 'son-la', icon: '🌿',
            landmark: 'Mộc Châu · Nhà máy Thủy điện',
            questions: [
                {
                    q: 'Cao nguyên Mộc Châu ở Sơn La nổi tiếng với cảnh đẹp nào?',
                    image: 'images/son-la-1.jpg',
                    opts: ['Đồi cát', 'Đồi chè và đồng cỏ xanh bát ngát', 'Rừng ngập mặn', 'Sa mạc đá'],
                    ans: 1,
                    explain: 'Mộc Châu được ví như "Đà Lạt của miền Bắc" với đồi chè xanh mướt và thảo nguyên tuyệt đẹp!',
                    wiki: 'M%E1%BB%99c_Ch%C3%A2u'
                },
                {
                    q: 'Nhà máy Thủy điện Sơn La có công suất thuộc loại nào ở Đông Nam Á?',
                    image: 'images/son-la-2.jpg',
                    opts: ['Nhỏ nhất', 'Lớn nhất', 'Trung bình', 'Cổ nhất'],
                    ans: 1,
                    explain: 'Thủy điện Sơn La với công suất 2.400 MW là nhà máy thủy điện lớn nhất Đông Nam Á!',
                    wiki: 'Son_La_hydropower_plant'
                },
                {
                    q: 'Dân tộc Thái ở Sơn La nổi tiếng với điệu múa nào?',
                    image: 'images/son-la-3.jpg',
                    opts: ['Múa sạp', 'Múa lân', 'Múa rối nước', 'Múa xòe'],
                    ans: 0,
                    explain: 'Múa sạp là điệu múa truyền thống đặc sắc của người Thái, nhảy qua các thanh tre gõ nhịp!',
                    wiki: 'Son_La_province'
                }
            ]
        },
        {
            name: 'Thái Nguyên', slug: 'thai-nguyen', icon: '🍵',
            landmark: 'Thủ đô chè · ATK Định Hóa',
            questions: [
                {
                    q: 'Thái Nguyên được mệnh danh là gì nhờ sản phẩm nông nghiệp nổi tiếng?',
                    image: 'images/thai-nguyen-1.jpg',
                    opts: ['Thủ đô lúa', 'Thủ đô chè', 'Thủ đô cà phê', 'Thủ đô hoa'],
                    ans: 1,
                    explain: 'Thái Nguyên được mệnh danh là "Thủ đô chè" với vùng chè Tân Cương nổi tiếng nhất Việt Nam!',
                    wiki: 'Thai_Nguyen'
                },
                {
                    q: 'ATK Định Hóa ở Thái Nguyên có ý nghĩa lịch sử gì?',
                    image: 'images/thai-nguyen-2.jpg',
                    opts: ['Kinh đô cổ', 'An toàn khu – nơi đặt cơ quan đầu não kháng chiến chống Pháp', 'Trường đại học đầu tiên', 'Bến cảng quốc tế'],
                    ans: 1,
                    explain: 'ATK Định Hóa là An toàn khu, nơi Bác Hồ và Trung ương Đảng lãnh đạo cuộc kháng chiến chống Pháp!',
                    wiki: 'Thai_Nguyen_province'
                },
                {
                    q: 'Hồ Núi Cốc ở Thái Nguyên gắn với truyền thuyết nào?',
                    image: 'images/thai-nguyen-3.jpg',
                    opts: ['Truyền thuyết Sơn Tinh Thủy Tinh', 'Truyện nàng Công chàng Cốc', 'Truyện Thánh Gióng', 'Truyện Trầu Cau'],
                    ans: 1,
                    explain: 'Hồ Núi Cốc gắn với truyền thuyết tình yêu bi thương của nàng Công và chàng Cốc!',
                    wiki: 'Nui_Coc_Lake'
                }
            ]
        },
        {
            name: 'Phú Thọ', slug: 'phu-tho', icon: '🏛️',
            landmark: 'Đền Hùng · Hát Xoan · Giỗ Tổ',
            questions: [
                {
                    q: 'Đền Hùng ở Phú Thọ thờ ai và có ý nghĩa gì với dân tộc Việt Nam?',
                    image: 'images/phu-tho-1.jpg',
                    opts: ['Thờ Phật Thích Ca', 'Thờ các Vua Hùng – tổ tiên dân tộc Việt', 'Thờ Khổng Tử', 'Thờ thần biển'],
                    ans: 1,
                    explain: 'Đền Hùng thờ 18 đời Vua Hùng – những người lập nên nhà nước Văn Lang, tổ tiên dân tộc Việt Nam!',
                    wiki: 'Hung_Kings%27_Temple'
                },
                {
                    q: 'Hát Xoan Phú Thọ được UNESCO công nhận là Di sản gì?',
                    image: 'images/phu-tho-2.jpg',
                    opts: ['Di sản Thiên nhiên', 'Di sản Văn hóa Phi vật thể', 'Di sản Kiến trúc', 'Di sản Ẩm thực'],
                    ans: 1,
                    explain: 'Hát Xoan được UNESCO công nhận là Di sản Văn hóa Phi vật thể năm 2011, là loại hình dân ca nghi lễ cổ!',
                    wiki: 'Xoan_singing'
                },
                {
                    q: 'Ngày Giỗ Tổ Hùng Vương (10/3 âm lịch) trở thành ngày nghỉ lễ quốc gia từ năm nào?',
                    image: 'images/phu-tho-3.jpg',
                    opts: ['1975', '1990', '2007', '2015'],
                    ans: 2,
                    explain: 'Từ năm 2007, ngày Giỗ Tổ Hùng Vương 10/3 âm lịch chính thức là ngày nghỉ lễ quốc gia!',
                    wiki: 'Hung_Kings%27_Festival'
                }
            ]
        },
        {
            name: 'Bắc Ninh', slug: 'bac-ninh', icon: '🎶',
            landmark: 'Quan họ · Đình làng · Vải thiều',
            questions: [
                {
                    q: 'Dân ca Quan họ Bắc Ninh nổi tiếng với đặc điểm gì?',
                    image: 'images/bac-ninh-1.jpg',
                    opts: ['Hát có nhạc cụ đệm', 'Hát đối đáp giao duyên giữa liền anh liền chị', 'Hát đồng ca', 'Hát kèm nhảy múa'],
                    ans: 1,
                    explain: 'Quan họ là hình thức hát giao duyên đối đáp giữa liền anh – liền chị, UNESCO công nhận năm 2009!',
                    wiki: 'Quan_h%E1%BB%8D'
                },
                {
                    q: 'Vải thiều Bắc Giang (nay thuộc Bắc Ninh) nổi tiếng vì điều gì?',
                    image: 'images/bac-ninh-2.jpg',
                    opts: ['Quả to nhất thế giới', 'Vị ngọt thơm đặc trưng, được xuất khẩu nhiều nước', 'Quả có màu xanh', 'Chỉ trồng được ở Việt Nam'],
                    ans: 1,
                    explain: 'Vải thiều Lục Ngạn (Bắc Giang) nổi tiếng vị ngọt thanh, xuất khẩu đi Nhật, Mỹ, EU!',
                    wiki: 'Bac_Ninh_province'
                },
                {
                    q: 'Bắc Ninh là vùng đất nổi tiếng với loại hình nghệ thuật dân gian nào?',
                    image: 'images/bac-ninh-3.jpg',
                    opts: ['Múa rối nước', 'Tuồng', 'Cải lương', 'Chầu văn'],
                    ans: 0,
                    explain: 'Múa rối nước là nghệ thuật dân gian độc đáo vùng đồng bằng Bắc Bộ, đặc biệt phát triển ở Bắc Ninh!',
                    wiki: 'Water_puppet'
                }
            ]
        },
        {
            name: 'Hưng Yên', slug: 'hung-yen', icon: '🍈',
            landmark: 'Nhãn lồng · Phố Hiến · Chùa Keo',
            questions: [
                {
                    q: 'Phố Hiến (Hưng Yên) từng được ví với câu nói nổi tiếng nào?',
                    image: 'images/hung-yen-1.jpg',
                    opts: ['"Thứ nhất Kinh Kỳ, thứ nhì Phố Hiến"', '"Phố Hiến là thủ đô thứ hai"', '"Phố Hiến là đất vàng"', '"Phố Hiến là cảng biển lớn nhất"'],
                    ans: 0,
                    explain: '"Thứ nhất Kinh Kỳ, thứ nhì Phố Hiến" – Phố Hiến từng là thương cảng sầm uất thứ nhì cả nước thế kỷ XVII!',
                    wiki: 'Pho_Hien'
                },
                {
                    q: 'Đặc sản nổi tiếng nhất của Hưng Yên là gì?',
                    image: 'images/hung-yen-2.jpg',
                    opts: ['Vải thiều', 'Nhãn lồng', 'Bưởi Đoan Hùng', 'Cam Vinh'],
                    ans: 1,
                    explain: 'Nhãn lồng Hưng Yên cùi dày, vị ngọt thanh, hương thơm đặc biệt – từng là sản vật tiến vua!',
                    wiki: 'Hung_Yen_province'
                },
                {
                    q: 'Chùa Keo ở Thái Bình (nay thuộc Hưng Yên) nổi tiếng với kiến trúc gì?',
                    image: 'images/hung-yen-3.jpg',
                    opts: ['Tháp đá cao nhất', 'Gác chuông gỗ 3 tầng không dùng đinh', 'Tượng Phật lớn nhất', 'Hang động bên trong chùa'],
                    ans: 1,
                    explain: 'Gác chuông chùa Keo cao 12m, 3 tầng, 12 mái, làm hoàn toàn bằng gỗ không dùng đinh – kiệt tác kiến trúc cổ!',
                    wiki: 'Keo_Pagoda'
                }
            ]
        },
        {
            name: 'Hải Phòng', slug: 'hai-phong', icon: '⚓',
            landmark: 'Cát Bà · Đồ Sơn · Bánh đa cua',
            questions: [
                {
                    q: 'Quần đảo Cát Bà ở Hải Phòng được UNESCO công nhận là gì?',
                    image: 'images/hai-phong-1.jpg',
                    opts: ['Di sản Văn hóa', 'Khu dự trữ Sinh quyển Thế giới', 'Công viên Địa chất', 'Di sản Thiên nhiên'],
                    ans: 1,
                    explain: 'Cát Bà được UNESCO công nhận là Khu dự trữ Sinh quyển Thế giới năm 2004, có voọc Cát Bà quý hiếm!',
                    wiki: 'Cat_Ba_Island'
                },
                {
                    q: 'Món ăn đặc trưng nhất của Hải Phòng là gì?',
                    image: 'images/hai-phong-2.jpg',
                    opts: ['Phở bò', 'Bánh đa cua', 'Bún chả', 'Mì Quảng'],
                    ans: 1,
                    explain: 'Bánh đa cua Hải Phòng với sợi bánh đa đỏ, nước dùng cua đồng đậm đà là đặc sản nổi tiếng!',
                    wiki: 'Hai_Phong'
                },
                {
                    q: 'Hải Phòng được mệnh danh là gì?',
                    image: 'images/hai-phong-3.jpg',
                    opts: ['Thành phố Hoa', 'Thành phố Cảng', 'Thành phố Biển', 'Thành phố Gió'],
                    ans: 1,
                    explain: 'Hải Phòng là "Thành phố Cảng" – cảng biển lớn nhất miền Bắc, đóng vai trò quan trọng trong kinh tế!',
                    wiki: 'Hai_Phong'
                }
            ]
        },
        {
            name: 'Ninh Bình', slug: 'ninh-binh', icon: '⛰️',
            landmark: 'Tràng An · Bái Đính · Cố đô Hoa Lư',
            questions: [
                {
                    q: 'Quần thể danh thắng Tràng An ở Ninh Bình được UNESCO công nhận là Di sản gì?',
                    image: 'images/ninh-binh-1.jpg',
                    opts: ['Di sản Văn hóa', 'Di sản Thiên nhiên', 'Di sản Hỗn hợp (Văn hóa và Thiên nhiên)', 'Công viên Địa chất'],
                    ans: 2,
                    explain: 'Tràng An là Di sản Hỗn hợp đầu tiên của Đông Nam Á, được UNESCO công nhận năm 2014!',
                    wiki: 'Trang_An'
                },
                {
                    q: 'Cố đô Hoa Lư ở Ninh Bình là kinh đô của triều đại nào?',
                    image: 'images/ninh-binh-2.jpg',
                    opts: ['Nhà Lý', 'Nhà Đinh và Tiền Lê', 'Nhà Trần', 'Nhà Nguyễn'],
                    ans: 1,
                    explain: 'Hoa Lư là kinh đô đầu tiên của Việt Nam thống nhất dưới triều Đinh (968) và Tiền Lê (980)!',
                    wiki: 'Hoa_Lu'
                },
                {
                    q: 'Chùa Bái Đính ở Ninh Bình nổi tiếng với kỷ lục gì?',
                    image: 'images/ninh-binh-3.jpg',
                    opts: ['Chùa cổ nhất', 'Ngôi chùa lớn nhất Đông Nam Á', 'Chùa cao nhất', 'Chùa nhỏ nhất'],
                    ans: 1,
                    explain: 'Chùa Bái Đính là quần thể chùa lớn nhất Đông Nam Á với nhiều kỷ lục về tượng Phật, chuông đồng!',
                    wiki: 'Bai_Dinh_Temple'
                }
            ]
        }
    ],
    central: [
        {
            name: 'Thanh Hóa', slug: 'thanh-hoa', icon: '🏰',
            landmark: 'Thành nhà Hồ · Lam Kinh · Nem chua',
            questions: [
                {
                    q: 'Thành nhà Hồ ở Thanh Hóa được UNESCO công nhận nhờ đặc điểm gì?',
                    image: 'images/thanh-hoa-1.jpg',
                    opts: ['Làm bằng gỗ quý', 'Thành đá lớn nhất Đông Nam Á, xây bằng đá khối', 'Thành bằng đất sét', 'Thành có hào nước'],
                    ans: 1,
                    explain: 'Thành nhà Hồ (1397) xây bằng đá khối lớn không dùng chất kết dính, là Di sản Thế giới UNESCO 2011!',
                    wiki: 'Citadel_of_the_Ho_dynasty'
                },
                {
                    q: 'Đặc sản nem chua Thanh Hóa có đặc điểm gì?',
                    image: 'images/thanh-hoa-2.jpg',
                    opts: ['Làm từ cá', 'Thịt lợn sống lên men tự nhiên, chua thanh', 'Làm từ gà', 'Nấu chín trước khi ăn'],
                    ans: 1,
                    explain: 'Nem chua Thanh Hóa làm từ thịt lợn nạc giã nhuyễn, lên men tự nhiên trong lá chuối – vị chua thanh đặc trưng!',
                    wiki: 'Thanh_Hoa_province'
                },
                {
                    q: 'Thanh Hóa được mệnh danh là gì trong lịch sử Việt Nam?',
                    image: 'images/thanh-hoa-3.jpg',
                    opts: ['Đất thần kinh', 'Đất học', 'Đất vua – nơi phát tích nhiều triều đại', 'Đất cảng'],
                    ans: 2,
                    explain: 'Thanh Hóa là quê hương của nhiều triều đại: Tiền Lê, Hậu Lê, nhà Hồ, nhà Nguyễn – được gọi là "Đất Vua"!',
                    wiki: 'Thanh_Hoa_province'
                }
            ]
        },
        {
            name: 'Nghệ An', slug: 'nghe-an', icon: '⭐',
            landmark: 'Quê Bác Hồ · Cửa Lò · Pù Mát',
            questions: [
                {
                    q: 'Nghệ An là quê hương của vị lãnh tụ nào của Việt Nam?',
                    image: 'images/nghe-an-1.jpg',
                    opts: ['Võ Nguyên Giáp', 'Hồ Chí Minh', 'Trần Hưng Đạo', 'Lê Lợi'],
                    ans: 1,
                    explain: 'Chủ tịch Hồ Chí Minh sinh ngày 19/5/1890 tại làng Hoàng Trù, huyện Nam Đàn, Nghệ An!',
                    wiki: 'Nghe_An_province'
                },
                {
                    q: 'Nghệ An là tỉnh có diện tích lớn nhất Việt Nam, đúng hay sai?',
                    image: 'images/nghe-an-2.jpg',
                    opts: ['Sai – Đắk Lắk lớn nhất', 'Đúng – lớn nhất cả nước', 'Sai – Thanh Hóa lớn nhất', 'Sai – Sơn La lớn nhất'],
                    ans: 1,
                    explain: 'Nghệ An có diện tích hơn 16.490 km² – là tỉnh lớn nhất Việt Nam!',
                    wiki: 'Nghe_An_province'
                },
                {
                    q: 'VQG Pù Mát ở Nghệ An được biết đến với loài động vật quý hiếm nào?',
                    image: 'images/nghe-an-3.jpg',
                    opts: ['Voi châu Á', 'Sao la – loài thú quý hiếm bậc nhất', 'Gấu trúc', 'Hổ Đông Dương'],
                    ans: 1,
                    explain: 'Sao la được phát hiện năm 1992, là một trong những loài thú hiếm nhất hành tinh, sống ở Pù Mát!',
                    wiki: 'Pu_Mat_National_Park'
                }
            ]
        },
        {
            name: 'Hà Tĩnh', slug: 'ha-tinh', icon: '📖',
            landmark: 'Nguyễn Du · Kẻ Gỗ · Kẹo Cu Đơ',
            questions: [
                {
                    q: 'Đại thi hào Nguyễn Du quê Hà Tĩnh là tác giả của tác phẩm nào?',
                    image: 'images/ha-tinh-1.jpg',
                    opts: ['Chinh Phụ Ngâm', 'Truyện Kiều', 'Lục Vân Tiên', 'Cung Oán Ngâm Khúc'],
                    ans: 1,
                    explain: 'Nguyễn Du (1765-1820) là tác giả Truyện Kiều – kiệt tác văn học được UNESCO vinh danh!',
                    wiki: 'Nguyen_Du'
                },
                {
                    q: 'Đặc sản kẹo cu đơ Hà Tĩnh làm từ nguyên liệu chính nào?',
                    image: 'images/ha-tinh-2.jpg',
                    opts: ['Đường và sữa', 'Mật mía, lạc (đậu phộng) và gừng', 'Bột gạo và đường', 'Mè và đường phèn'],
                    ans: 1,
                    explain: 'Kẹo cu đơ làm từ mật mía, lạc rang và gừng – vị ngọt giòn béo đặc trưng Hà Tĩnh!',
                    wiki: 'Ha_Tinh_province'
                },
                {
                    q: 'Hà Tĩnh nổi tiếng là vùng đất gì trong truyền thống Việt Nam?',
                    image: 'images/ha-tinh-3.jpg',
                    opts: ['Đất cảng biển', 'Đất học – nổi tiếng hiếu học', 'Đất lúa', 'Đất rừng'],
                    ans: 1,
                    explain: 'Hà Tĩnh cùng Nghệ An tạo thành vùng đất "địa linh nhân kiệt", nổi tiếng truyền thống hiếu học!',
                    wiki: 'Ha_Tinh_province'
                }
            ]
        },
        {
            name: 'Quảng Ngãi', slug: 'quang-ngai', icon: '🏝️',
            landmark: 'Đảo Lý Sơn · Tỏi · Kon Tum',
            questions: [
                {
                    q: 'Đảo Lý Sơn ở Quảng Ngãi nổi tiếng với đặc sản nào?',
                    image: 'images/quang-ngai-1.jpg',
                    opts: ['Mực khô', 'Tỏi Lý Sơn', 'Muối biển', 'Nước mắm'],
                    ans: 1,
                    explain: 'Tỏi Lý Sơn nổi tiếng vị thơm cay đặc biệt, trồng trên đất núi lửa, là đặc sản quý của Quảng Ngãi!',
                    wiki: 'Ly_Son_Island'
                },
                {
                    q: 'Nhà thờ gỗ Kon Tum (nay thuộc Quảng Ngãi) nổi bật với kiến trúc gì?',
                    image: 'images/quang-ngai-2.jpg',
                    opts: ['Kiến trúc hiện đại', 'Kiến trúc gỗ kết hợp nhà rông Tây Nguyên', 'Kiến trúc Khmer', 'Kiến trúc Chăm'],
                    ans: 1,
                    explain: 'Nhà thờ gỗ Kon Tum xây năm 1913 bằng gỗ cà chít, kết hợp kiến trúc Gothic và nhà rông Ba Na!',
                    wiki: 'Kon_Tum'
                },
                {
                    q: 'Quảng Ngãi gắn liền với sự kiện lịch sử đau thương nào?',
                    image: 'images/quang-ngai-3.jpg',
                    opts: ['Trận Bạch Đằng', 'Thảm sát Mỹ Lai 1968', 'Chiến dịch Hồ Chí Minh', 'Cách mạng tháng Tám'],
                    ans: 1,
                    explain: 'Thảm sát Mỹ Lai (16/3/1968) là tội ác chiến tranh do quân đội Mỹ gây ra, giết hại 504 dân thường!',
                    wiki: 'My_Lai_massacre'
                }
            ]
        },
        {
            name: 'Gia Lai', slug: 'gia-lai', icon: '🌾',
            landmark: 'Biển Hồ · Tây Sơn · Pleiku',
            questions: [
                {
                    q: 'Biển Hồ (T\'Nưng) ở Pleiku, Gia Lai có đặc điểm gì?',
                    image: 'images/gia-lai-1.jpg',
                    opts: ['Hồ nước mặn', 'Hồ nước ngọt trên miệng núi lửa cổ', 'Hồ nhân tạo', 'Hồ sâu nhất Việt Nam'],
                    ans: 1,
                    explain: 'Biển Hồ hình thành từ miệng núi lửa cổ, nước xanh ngắt quanh năm, là "đôi mắt Pleiku" nổi tiếng!',
                    wiki: 'Pleiku'
                },
                {
                    q: 'Vùng đất Bình Định (nay thuộc Gia Lai) là quê hương của phong trào lịch sử nào?',
                    image: 'images/gia-lai-2.jpg',
                    opts: ['Cần Vương', 'Khởi nghĩa Tây Sơn của ba anh em Nguyễn Nhạc, Nguyễn Huệ, Nguyễn Lữ', 'Đông Du', 'Xô Viết Nghệ Tĩnh'],
                    ans: 1,
                    explain: 'Phong trào Tây Sơn (1771) của ba anh em Nguyễn Nhạc, Nguyễn Huệ, Nguyễn Lữ lật đổ chúa Nguyễn, chúa Trịnh!',
                    wiki: 'Tay_Son_dynasty'
                },
                {
                    q: 'Gia Lai nổi tiếng với đặc sản cà phê loại nào?',
                    image: 'images/gia-lai-3.jpg',
                    opts: ['Arabica', 'Robusta và cà phê chồn', 'Liberica', 'Excelsa'],
                    ans: 1,
                    explain: 'Gia Lai là vùng trồng cà phê lớn thứ hai cả nước, nổi tiếng với Robusta chất lượng cao và cà phê chồn!',
                    wiki: 'Gia_Lai_province'
                }
            ]
        },
        {
            name: 'Lâm Đồng', slug: 'lam-dong', icon: '🌸',
            landmark: 'Đà Lạt · Mũi Né · Thành phố hoa',
            questions: [
                {
                    q: 'Đà Lạt (Lâm Đồng) được mệnh danh là gì?',
                    image: 'images/lam-dong-1.jpg',
                    opts: ['Thành phố biển', 'Thành phố ngàn hoa', 'Thành phố sông nước', 'Thành phố cảng'],
                    ans: 1,
                    explain: 'Đà Lạt được gọi là "Thành phố ngàn hoa" hay "Paris phương Đông" với khí hậu mát mẻ quanh năm!',
                    wiki: 'Da_Lat'
                },
                {
                    q: 'Mũi Né (Bình Thuận, nay thuộc Lâm Đồng) nổi tiếng với cảnh đẹp nào?',
                    image: 'images/lam-dong-2.jpg',
                    opts: ['Rừng ngập mặn', 'Đồi cát vàng và đồi cát đỏ', 'Thác nước', 'Hồ nước ngọt'],
                    ans: 1,
                    explain: 'Đồi cát Mũi Né với cát vàng đỏ uốn lượn như sa mạc thu nhỏ, là điểm du lịch nổi tiếng thế giới!',
                    wiki: 'Mui_Ne'
                },
                {
                    q: 'Festival Hoa Đà Lạt tổ chức bao lâu một lần?',
                    image: 'images/lam-dong-3.jpg',
                    opts: ['Mỗi năm', '2 năm một lần', '3 năm một lần', '5 năm một lần'],
                    ans: 1,
                    explain: 'Festival Hoa Đà Lạt tổ chức 2 năm/lần, trưng bày hàng triệu bông hoa tuyệt đẹp từ khắp nơi!',
                    wiki: 'Da_Lat'
                }
            ]
        }
    ],
    south: [
        {
            name: 'Tây Ninh', slug: 'tay-ninh', icon: '⛪',
            landmark: 'Núi Bà Đen · Tòa Thánh Cao Đài',
            questions: [
                {
                    q: 'Núi Bà Đen ở Tây Ninh cao bao nhiêu mét, có biệt danh gì?',
                    image: 'images/tay-ninh-1.jpg',
                    opts: ['500m – Đỉnh thấp nhất', '986m – Nóc nhà Nam Bộ', '1.500m – Đỉnh cao nhất', '300m – Ngọn đồi'],
                    ans: 1,
                    explain: 'Núi Bà Đen cao 986m, là ngọn núi cao nhất Nam Bộ, được gọi là "Nóc nhà Nam Bộ"!',
                    wiki: 'Black_Virgin_Mountain'
                },
                {
                    q: 'Tòa Thánh Cao Đài ở Tây Ninh là trung tâm của tôn giáo nào?',
                    image: 'images/tay-ninh-2.jpg',
                    opts: ['Phật giáo', 'Đạo Cao Đài – tôn giáo ra đời tại Việt Nam', 'Thiên Chúa giáo', 'Hồi giáo'],
                    ans: 1,
                    explain: 'Đạo Cao Đài ra đời năm 1926 tại Tây Ninh, là tôn giáo bản địa Việt Nam với kiến trúc Tòa Thánh độc đáo!',
                    wiki: 'Cao_Dai_Holy_See'
                },
                {
                    q: 'Bánh tráng Tây Ninh nổi tiếng với loại nào?',
                    image: 'images/tay-ninh-3.jpg',
                    opts: ['Bánh tráng nướng', 'Bánh tráng phơi sương muối ớt', 'Bánh tráng cuốn', 'Bánh tráng chiên'],
                    ans: 1,
                    explain: 'Bánh tráng phơi sương Tây Ninh với muối ớt tôm là đặc sản quà vặt nổi tiếng khắp cả nước!',
                    wiki: 'Tay_Ninh_province'
                }
            ]
        },
        {
            name: 'Vĩnh Long', slug: 'vinh-long', icon: '🥥',
            landmark: 'Dừa Bến Tre · Cù lao · Trà Vinh',
            questions: [
                {
                    q: 'Bến Tre (nay thuộc Vĩnh Long) được mệnh danh là gì?',
                    image: 'images/vinh-long-1.jpg',
                    opts: ['Xứ dừa', 'Xứ sen', 'Xứ hoa', 'Xứ lúa'],
                    ans: 0,
                    explain: 'Bến Tre là "Xứ Dừa" với hàng triệu cây dừa, sản xuất kẹo dừa, dầu dừa nổi tiếng khắp cả nước!',
                    wiki: 'Ben_Tre_province'
                },
                {
                    q: 'Trà Vinh (nay thuộc Vĩnh Long) có nét văn hóa đặc sắc nào?',
                    image: 'images/vinh-long-2.jpg',
                    opts: ['Văn hóa Chăm', 'Văn hóa Khmer Nam Bộ với nhiều chùa cổ', 'Văn hóa Hoa', 'Văn hóa Tày'],
                    ans: 1,
                    explain: 'Trà Vinh có cộng đồng Khmer đông đảo với hơn 140 ngôi chùa Khmer cổ kính, rất đặc sắc!',
                    wiki: 'Tra_Vinh_province'
                },
                {
                    q: 'Vĩnh Long nổi tiếng với loại trái cây đặc sản nào?',
                    image: 'images/vinh-long-3.jpg',
                    opts: ['Sầu riêng', 'Bưởi Năm Roi', 'Táo', 'Nho'],
                    ans: 1,
                    explain: 'Bưởi Năm Roi Vĩnh Long quả to, vỏ mỏng, múi đều, vị ngọt thanh – là bưởi ngon nhất Việt Nam!',
                    wiki: 'Vinh_Long_province'
                }
            ]
        },
        {
            name: 'Cà Mau', slug: 'ca-mau', icon: '🌊',
            landmark: 'Mũi Cà Mau · Đất Mũi · Bạc Liêu',
            questions: [
                {
                    q: 'Mũi Cà Mau có ý nghĩa địa lý gì đặc biệt?',
                    image: 'images/ca-mau-1.jpg',
                    opts: ['Điểm cao nhất Việt Nam', 'Điểm cực Nam của Tổ quốc', 'Cảng biển lớn nhất', 'Đảo xa nhất'],
                    ans: 1,
                    explain: 'Mũi Cà Mau (Đất Mũi) là điểm cực Nam của Tổ quốc, biểu tượng thiêng liêng của Việt Nam!',
                    wiki: 'Cape_Ca_Mau'
                },
                {
                    q: 'Nhà công tử Bạc Liêu (nay thuộc Cà Mau) nổi tiếng gắn với giai thoại nào?',
                    image: 'images/ca-mau-2.jpg',
                    opts: ['Ông quan thanh liêm', 'Công tử Bạc Liêu đốt tiền nấu trứng', 'Nhà khoa học vĩ đại', 'Vị tướng tài ba'],
                    ans: 1,
                    explain: 'Trần Trinh Huy (Công tử Bạc Liêu) nổi tiếng với giai thoại phung phí xa hoa, đốt tiền nấu trứng!',
                    wiki: 'Bac_Lieu'
                },
                {
                    q: 'Cà Mau nổi tiếng với hệ sinh thái rừng gì?',
                    image: 'images/ca-mau-3.jpg',
                    opts: ['Rừng thông', 'Rừng ngập mặn – VQG U Minh Hạ', 'Rừng tre', 'Rừng cao su'],
                    ans: 1,
                    explain: 'Rừng ngập mặn U Minh Hạ là hệ sinh thái đặc trưng, là "lá phổi xanh" vùng cực Nam Tổ quốc!',
                    wiki: 'Ca_Mau_province'
                }
            ]
        }
    ]
};

// ─── Download helpers ───
function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

function download(url, retries) {
    retries = retries || 3;
    return new Promise(function(resolve, reject) {
        https.get(url, { headers: { 'User-Agent': 'VietnamQuiz/1.0 (Educational)' }, timeout: 30000 }, function(res) {
            if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
                return download(res.headers.location, retries).then(resolve).catch(reject);
            }
            if (res.statusCode === 429 && retries > 0) {
                var wait = parseInt(res.headers['retry-after'] || '3') * 1000;
                return sleep(wait).then(function() { return download(url, retries - 1); }).then(resolve).catch(reject);
            }
            if (res.statusCode !== 200) return reject(new Error('HTTP ' + res.statusCode));
            var chunks = [];
            res.on('data', function(c) { chunks.push(c); });
            res.on('end', function() { resolve(Buffer.concat(chunks)); });
            res.on('error', reject);
        }).on('error', reject);
    });
}

async function getWikiImage(article) {
    var data = await download('https://en.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(article));
    var json = JSON.parse(data.toString('utf8'));
    var url = null;
    if (json.originalimage && json.originalimage.source) {
        url = json.originalimage.source;
        if (url.endsWith('.svg')) url = json.thumbnail ? json.thumbnail.source : null;
    } else if (json.thumbnail && json.thumbnail.source) {
        url = json.thumbnail.source;
    }
    if (url && url.includes('/thumb/')) url = url.replace(/\/\d+px-/, '/800px-');
    return url;
}

// ─── Main: download images ───
async function main() {
    var allQuestions = [];
    for (var region of ['north', 'central', 'south']) {
        for (var prov of NEW_PROVINCES[region]) {
            for (var q of prov.questions) {
                if (q.wiki) allQuestions.push({ file: q.image, wiki: q.wiki });
            }
        }
    }

    console.log('Downloading ' + allQuestions.length + ' images...\n');
    var ok = 0, fail = 0;

    for (var i = 0; i < allQuestions.length; i++) {
        var item = allQuestions[i];
        var filePath = path.join(__dirname, '..', item.file);

        if (fs.existsSync(filePath)) {
            console.log('[' + (i+1) + '] ' + item.file + ' EXISTS');
            ok++;
            continue;
        }

        process.stdout.write('[' + (i+1) + '/' + allQuestions.length + '] ' + item.file + '... ');
        try {
            var imgUrl = await getWikiImage(item.wiki);
            if (!imgUrl) { console.log('NO IMAGE'); fail++; await sleep(500); continue; }
            var imgData = await download(imgUrl);
            var ext = imgUrl.toLowerCase().includes('.png') ? '.png' : '.jpg';
            // Always save as the name specified in the data
            fs.writeFileSync(filePath, imgData);
            console.log('OK (' + (imgData.length / 1024).toFixed(0) + ' KB)');
            ok++;
        } catch(err) {
            console.log('FAILED: ' + err.message);
            fail++;
        }
        await sleep(1500);
    }

    console.log('\n=== Done: ' + ok + ' OK, ' + fail + ' failed ===');

    // Generate the data to paste into data.js
    console.log('\n--- Province data generated. Run merge step next. ---');
}

// Export for use by merge script
module.exports = { NEW_PROVINCES };

main().catch(function(err) { console.error('Fatal:', err); process.exit(1); });
