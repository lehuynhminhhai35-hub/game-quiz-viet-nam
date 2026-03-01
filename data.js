// Data file: provinces and fun facts

// Registry of all 34 provinces (2025 reform) — maps slug → metadata
// gameIdx: index into DATA[region].provinces[] or null if no quiz data
const PROVINCE_MAP = {
    // North (15)
    'ha-noi':      { nameVi: 'Hà Nội',       region: 'north',   gameIdx: 0 },
    'lao-cai':     { nameVi: 'Lào Cai',       region: 'north',   gameIdx: 1 },
    'quang-ninh':  { nameVi: 'Quảng Ninh',    region: 'north',   gameIdx: 2 },
    'dien-bien':   { nameVi: 'Điện Biên',     region: 'north',   gameIdx: 3 },
    'tuyen-quang': { nameVi: 'Tuyên Quang',   region: 'north',   gameIdx: 4 },
    'cao-bang':    { nameVi: 'Cao Bằng',       region: 'north',   gameIdx: 5 },
    'lang-son':    { nameVi: 'Lạng Sơn',      region: 'north',   gameIdx: 6 },
    'lai-chau':    { nameVi: 'Lai Châu',      region: 'north',   gameIdx: 7 },
    'son-la':      { nameVi: 'Sơn La',        region: 'north',   gameIdx: 8 },
    'thai-nguyen': { nameVi: 'Thái Nguyên',   region: 'north',   gameIdx: 9 },
    'phu-tho':     { nameVi: 'Phú Thọ',       region: 'north',   gameIdx: 10 },
    'bac-ninh':    { nameVi: 'Bắc Ninh',      region: 'north',   gameIdx: 11 },
    'hung-yen':    { nameVi: 'Hưng Yên',      region: 'north',   gameIdx: 12 },
    'hai-phong':   { nameVi: 'Hải Phòng',     region: 'north',   gameIdx: 13 },
    'ninh-binh':   { nameVi: 'Ninh Bình',     region: 'north',   gameIdx: 14 },
    // Central (11)
    'hue':         { nameVi: 'Huế',            region: 'central', gameIdx: 0 },
    'da-nang':     { nameVi: 'Đà Nẵng',       region: 'central', gameIdx: 1 },
    'khanh-hoa':   { nameVi: 'Khánh Hòa',     region: 'central', gameIdx: 2 },
    'dak-lak':     { nameVi: 'Đắk Lắk',       region: 'central', gameIdx: 3 },
    'quang-tri':   { nameVi: 'Quảng Trị',     region: 'central', gameIdx: 4 },
    'thanh-hoa':   { nameVi: 'Thanh Hóa',     region: 'central', gameIdx: 5 },
    'nghe-an':     { nameVi: 'Nghệ An',       region: 'central', gameIdx: 6 },
    'ha-tinh':     { nameVi: 'Hà Tĩnh',       region: 'central', gameIdx: 7 },
    'quang-ngai':  { nameVi: 'Quảng Ngãi',    region: 'central', gameIdx: 8 },
    'gia-lai':     { nameVi: 'Gia Lai',        region: 'central', gameIdx: 9 },
    'lam-dong':    { nameVi: 'Lâm Đồng',      region: 'central', gameIdx: 10 },
    // South (8)
    'tp-hcm':      { nameVi: 'TP. Hồ Chí Minh', region: 'south', gameIdx: 0 },
    'can-tho':     { nameVi: 'Cần Thơ',       region: 'south',   gameIdx: 1 },
    'an-giang':    { nameVi: 'An Giang',       region: 'south',   gameIdx: 2 },
    'dong-thap':   { nameVi: 'Đồng Tháp',     region: 'south',   gameIdx: 3 },
    'dong-nai':    { nameVi: 'Đồng Nai',      region: 'south',   gameIdx: 4 },
    'tay-ninh':    { nameVi: 'Tây Ninh',      region: 'south',   gameIdx: 5 },
    'vinh-long':   { nameVi: 'Vĩnh Long',     region: 'south',   gameIdx: 6 },
    'ca-mau':      { nameVi: 'Cà Mau',        region: 'south',   gameIdx: 7 },
};

const DATA = {
    north: {
        name: 'Miền Bắc',
        badgeClass: 'north',
        provinces: [
            {
                name: 'Hà Nội',
                slug: 'ha-noi',
                image: 'images/ha-noi-1.jpg',
                icon: '🏛️',
                landmark: 'Hồ Hoàn Kiếm · Văn Miếu',
                questions: [
                    {
                        q: 'Hồ Hoàn Kiếm ở Hà Nội gắn với truyền thuyết nào của lịch sử Việt Nam?',
                        image: 'images/ha-noi-1.jpg',
                        opts: ['Truyện Kiều', 'Trả gươm thần cho Rùa Vàng', 'Trận Đống Đa', 'Bánh chưng bánh giầy'],
                        ans: 1,
                        explain: 'Vua Lê Lợi sau khi đánh thắng giặc Minh, đã trả gươm thần tại hồ này, nên gọi là Hồ Hoàn Kiếm (Hồ Trả Gươm).'
                    },
                    {
                        q: 'Phở bò Hà Nội nổi tiếng với đặc điểm gì?',
                        image: 'images/ha-noi-2.jpg',
                        opts: ['Nước dùng ngọt thanh, ít gia vị', 'Nước dùng màu đỏ, nhiều sả ớt', 'Ăn với giá sống và rau thơm', 'Thêm mắm ruốc'],
                        ans: 0,
                        explain: 'Phở Hà Nội nổi bật với nước dùng trong, ngọt thanh từ xương bò, ít gia vị phức tạp – khác hẳn phở miền Nam.'
                    },
                    {
                        q: 'Văn Miếu – Quốc Tử Giám được xây dựng năm nào?',
                        image: 'images/ha-noi-3.jpg',
                        opts: ['939', '1010', '1070', '1428'],
                        ans: 2,
                        explain: 'Văn Miếu xây năm 1070 dưới thời vua Lý Thánh Tông, là trường đại học đầu tiên của Việt Nam!'
                    },
                    {
                        q: 'Khu phố cổ Hà Nội nổi tiếng với đặc điểm gì?',
                        image: 'images/ha-noi-4.jpg',
                        opts: ['Các tòa nhà cao tầng hiện đại', '36 phố phường buôn bán theo nghề', 'Hệ thống kênh rạch chằng chịt', 'Nhiều biệt thự kiểu Pháp'],
                        ans: 1,
                        explain: 'Khu phố cổ Hà Nội gồm 36 phố phường, mỗi phố chuyên bán một mặt hàng như phố Hàng Bạc, Hàng Đào, Hàng Mã...'
                    },
                    {
                        q: 'Lễ hội nào ở Hà Nội diễn ra vào ngày mùng 5 tháng Giêng?',
                        image: 'images/ha-noi-5.jpg',
                        opts: ['Lễ hội chùa Hương', 'Lễ hội Đống Đa', 'Lễ hội đền Hùng', 'Lễ hội Trung thu'],
                        ans: 1,
                        explain: 'Lễ hội Đống Đa diễn ra ngày mùng 5 Tết để kỷ niệm chiến thắng Ngọc Hồi - Đống Đa của vua Quang Trung năm 1789.'
                    }

                ]
            },
            {
                name: 'Lào Cai',
                slug: 'lao-cai',
                image: 'images/lao-cai-1.jpg',
                icon: '⛰️',
                landmark: 'Fansipan · Sapa · Mù Cang Chải',
                questions: [
                    {
                        q: 'Đỉnh núi Fansipan ở Lào Cai cao bao nhiêu mét, được mệnh danh là gì?',
                        image: 'images/lao-cai-1.jpg',
                        opts: ['2.500m – Nóc nhà Đông Nam Á', '3.143m – Nóc nhà Đông Dương', '2.800m – Đỉnh núi huyền bí', '3.500m – Mái nhà Châu Á'],
                        ans: 1,
                        explain: 'Fansipan cao 3.143m, là đỉnh núi cao nhất Đông Dương (Việt Nam, Lào, Campuchia)!'
                    },
                    {
                        q: 'Chợ tình Sapa họp vào dịp nào, thu hút chủ yếu dân tộc nào?',
                        image: 'images/lao-cai-2.jpg',
                        opts: ['Cuối tuần – người Kinh', "Tối thứ Bảy – dân tộc H'Mông, Dao đỏ", 'Ngày Tết – dân tộc Tày', 'Ngày rằm – người Thái'],
                        ans: 1,
                        explain: "Chợ tình Sapa họp tối thứ Bảy, là nơi gặp gỡ hẹn hò truyền thống của người H'Mông và Dao đỏ."
                    },
                    {
                        q: 'Ruộng bậc thang Mù Cang Chải đẹp nhất vào mùa nào?',
                        image: 'images/lao-cai-3.jpg',
                        opts: ['Mùa xuân khi lúa xanh', 'Mùa hè khi lúa chín vàng', 'Mùa thu tháng 9-10 khi lúa chín', 'Mùa đông khi có tuyết'],
                        ans: 2,
                        explain: 'Tháng 9-10 là thời điểm lúa chín vàng óng, tạo nên cảnh sắc ruộng bậc thang tuyệt đẹp!'
                    },
                    {
                        q: 'Ruộng bậc thang Mù Cang Chải thuộc địa phận tỉnh nào?',
                        image: 'images/lao-cai-4.jpg',
                        opts: ['Lào Cai', 'Yên Bái', 'Lai Châu', 'Hà Giang'],
                        ans: 0,
                        explain: 'Mù Cang Chải nằm ở Yên Bái nhưng vùng ruộng bậc thang nổi tiếng trải dài sang cả Lào Cai, đặc biệt ở Sa Pa.'
                    },
                    {
                        q: 'Dân tộc nào chiếm đông nhất ở Sa Pa, Lào Cai?',
                        image: 'images/lao-cai-5.jpg',
                        opts: ['Kinh', 'Tày', 'H\'Mông', 'Thái'],
                        ans: 2,
                        explain: 'Người H\'Mông chiếm khoảng 52% dân số Sa Pa, là dân tộc đông nhất ở vùng cao này.'
                    }

                ]
            },
            {
                name: 'Quảng Ninh',
                slug: 'quang-ninh',
                image: 'images/quang-ninh-1.jpg',
                icon: '🌊',
                landmark: 'Vịnh Hạ Long',
                questions: [
                    {
                        q: 'Vịnh Hạ Long được UNESCO công nhận là Di sản Thiên nhiên Thế giới lần đầu vào năm nào?',
                        image: 'images/quang-ninh-1.jpg',
                        opts: ['1985', '1990', '1994', '2000'],
                        ans: 2,
                        explain: 'Vịnh Hạ Long được công nhận lần đầu năm 1994, rồi tái công nhận năm 2000 về giá trị thẩm mỹ.'
                    },
                    {
                        q: 'Vịnh Hạ Long có khoảng bao nhiêu hòn đảo lớn nhỏ?',
                        image: 'images/quang-ninh-2.jpg',
                        opts: ['500', '1.000', '1.969', '3.000'],
                        ans: 2,
                        explain: 'Vịnh Hạ Long có 1.969 hòn đảo lớn nhỏ, trong đó có 989 đảo được đặt tên.'
                    },
                    {
                        q: 'Đặc sản nổi tiếng nhất của Quảng Ninh là gì?',
                        image: 'images/quang-ninh-3.jpg',
                        opts: ['Chả mực Hạ Long', 'Bánh cuốn Hà Giang', 'Nem cua bể', 'Xôi ngũ sắc'],
                        ans: 0,
                        explain: 'Chả mực Hạ Long làm từ mực tươi giã tay là đặc sản nổi tiếng nhất Quảng Ninh!'
                    },
                    {
                        q: 'Vịnh Hạ Long có khoảng bao nhiêu hòn đảo đá vôi?',
                        image: 'images/quang-ninh-4.jpg',
                        opts: ['Khoảng 500', 'Khoảng 1.000', 'Khoảng 1.969', 'Khoảng 3.000'],
                        ans: 2,
                        explain: 'Vịnh Hạ Long có khoảng 1.969 hòn đảo lớn nhỏ, phần lớn là đảo đá vôi, tạo nên cảnh quan hùng vĩ độc đáo.'
                    },
                    {
                        q: 'Yên Tử ở Quảng Ninh được biết đến là gì?',
                        image: 'images/quang-ninh-5.jpg',
                        opts: ['Kinh đô cổ', 'Đất tổ của Phật giáo Trúc Lâm', 'Nơi phát tích nhà Trần', 'Cảng biển lớn nhất miền Bắc'],
                        ans: 1,
                        explain: 'Yên Tử là nơi vua Trần Nhân Tông từ bỏ ngai vàng lên tu hành, sáng lập thiền phái Trúc Lâm Yên Tử.'
                    }

                ]
            },
            {
                name: 'Điện Biên',
                slug: 'dien-bien',
                image: 'images/dien-bien-1.jpg',
                icon: '⚔️',
                landmark: 'Chiến thắng Điện Biên Phủ',
                questions: [
                    {
                        q: 'Chiến thắng Điện Biên Phủ diễn ra vào ngày nào?',
                        image: 'images/dien-bien-1.jpg',
                        opts: ['2/9/1945', '7/5/1954', '30/4/1975', '19/8/1945'],
                        ans: 1,
                        explain: 'Chiến thắng Điện Biên Phủ ngày 7/5/1954 kết thúc cuộc kháng chiến chống Pháp vĩ đại của nhân dân ta!'
                    },
                    {
                        q: 'Ai là Tổng tư lệnh của chiến dịch Điện Biên Phủ?',
                        image: 'images/dien-bien-2.jpg',
                        opts: ['Hồ Chí Minh', 'Võ Nguyên Giáp', 'Nguyễn Chí Thanh', 'Lê Duẩn'],
                        ans: 1,
                        explain: 'Đại tướng Võ Nguyên Giáp là Tổng tư lệnh chiến dịch, được thế giới ca ngợi là thiên tài quân sự!'
                    },
                    {
                        q: 'Đặc sản nổi tiếng của Điện Biên là?',
                        image: 'images/dien-bien-3.jpg',
                        opts: ['Cơm lam gà nướng', 'Bún bò', 'Bánh tráng nướng', 'Hủ tiếu'],
                        ans: 0,
                        explain: 'Cơm lam (nấu trong ống tre) với gà đồi nướng là đặc sản đậm bản sắc Tây Bắc!'
                    },
                    {
                        q: 'Chiến dịch Điện Biên Phủ kéo dài bao nhiêu ngày?',
                        image: 'images/dien-bien-4.jpg',
                        opts: ['36 ngày', '46 ngày', '56 ngày', '66 ngày'],
                        ans: 2,
                        explain: 'Chiến dịch Điện Biên Phủ kéo dài 56 ngày đêm (13/3 – 7/5/1954), kết thúc bằng chiến thắng lịch sử.'
                    },
                    {
                        q: 'Hoa ban là biểu tượng của vùng nào ở Việt Nam?',
                        image: 'images/dien-bien-5.jpg',
                        opts: ['Đồng bằng sông Hồng', 'Tây Bắc', 'Tây Nguyên', 'Đồng bằng sông Cửu Long'],
                        ans: 1,
                        explain: 'Hoa ban trắng là biểu tượng của vùng Tây Bắc, nở rộ vào tháng 3, gắn liền với văn hóa dân tộc Thái.'
                    }

                ]
            },
            {
                name: 'Tuyên Quang',
                slug: 'tuyen-quang',
                image: 'images/tuyen-quang-1.jpg',
                icon: '🏮',
                landmark: 'Tân Trào · Lễ hội Thành Tuyên',
                questions: [
                    {
                        q: 'Tân Trào (Tuyên Quang) có ý nghĩa lịch sử gì đặc biệt?',
                        image: 'images/tuyen-quang-1.jpg',
                        opts: ['Nơi ký Hiệp định Genève', 'Thủ đô kháng chiến, nơi họp Quốc dân Đại hội 1945', 'Nơi diễn ra trận Điện Biên Phủ', 'Kinh đô nhà Trần'],
                        ans: 1,
                        explain: 'Tân Trào là "Thủ đô kháng chiến", nơi diễn ra Quốc dân Đại hội tháng 8/1945, quyết định Tổng khởi nghĩa!'
                    },
                    {
                        q: 'Cao nguyên đá Đồng Văn (nay thuộc Tuyên Quang) được UNESCO công nhận là gì?',
                        image: 'images/tuyen-quang-2.jpg',
                        opts: ['Di sản Văn hóa Thế giới', 'Công viên Địa chất Toàn cầu', 'Khu dự trữ Sinh quyển', 'Di sản Thiên nhiên Thế giới'],
                        ans: 1,
                        explain: 'Cao nguyên đá Đồng Văn là Công viên Địa chất Toàn cầu đầu tiên tại Việt Nam, được UNESCO công nhận năm 2010!'
                    },
                    {
                        q: 'Lễ hội Thành Tuyên nổi tiếng với hoạt động gì đặc sắc?',
                        image: 'images/tuyen-quang-3.jpg',
                        opts: ['Đua thuyền trên sông', 'Rước đèn trung thu khổng lồ', 'Hội chọi trâu', 'Lễ hội hoa đăng'],
                        ans: 1,
                        explain: 'Lễ hội Thành Tuyên (Trung thu Tuyên Quang) nổi tiếng với mô hình đèn lồng khổng lồ, được ví như "Lễ hội Carnival Việt Nam"!'
                    },
                    {
                        q: 'Lễ hội Thành Tuyên ở Tuyên Quang nổi tiếng với hoạt động gì?',
                        image: 'images/tuyen-quang-4.jpg',
                        opts: ['Đua thuyền', 'Rước đèn Trung thu khổng lồ', 'Đấu vật', 'Hát quan họ'],
                        ans: 1,
                        explain: 'Lễ hội Thành Tuyên tổ chức vào Trung thu hàng năm với các mô hình đèn lồng khổng lồ, được ví như "Lễ hội Carnival Việt Nam".'
                    },
                    {
                        q: 'Tuyên Quang từng là nơi diễn ra sự kiện lịch sử quan trọng nào?',
                        image: 'images/tuyen-quang-5.png',
                        opts: ['Hội nghị Diên Hồng', 'Đại hội Đảng lần thứ II', 'Khởi nghĩa Lam Sơn', 'Cách mạng tháng 8 tại Hà Nội'],
                        ans: 1,
                        explain: 'Đại hội đại biểu toàn quốc lần thứ II của Đảng được tổ chức tại Tuyên Quang năm 1951, gọi là "Thủ đô kháng chiến".'
                    }

                ]
            },
            {
                name: 'Cao Bằng',
                slug: 'cao-bang',
                image: 'images/cao-bang-1.jpg',
                icon: '🏔️',
                landmark: 'Thác Bản Giốc · Pác Bó',
                questions: [
                    {
                        q: 'Thác Bản Giốc ở Cao Bằng là loại thác nước gì đặc biệt?',
                        image: 'images/cao-bang-1.jpg',
                        opts: ['Thác nước nhân tạo', 'Thác nước xuyên biên giới Việt-Trung lớn nhất Đông Nam Á', 'Thác nước ngầm dưới lòng đất', 'Thác nước mặn'],
                        ans: 1,
                        explain: 'Thác Bản Giốc nằm trên biên giới Việt-Trung, là thác nước tự nhiên lớn nhất Đông Nam Á!'
                    },
                    {
                        q: 'Hang Pác Bó ở Cao Bằng gắn liền với sự kiện lịch sử nào?',
                        image: 'images/cao-bang-2.jpg',
                        opts: ['Nơi Bác Hồ sống và làm việc khi về nước năm 1941', 'Nơi ký Hiệp định Genève', 'Kinh đô nhà Mạc', 'Nơi phát hiện trống đồng'],
                        ans: 0,
                        explain: 'Năm 1941, Bác Hồ trở về Tổ quốc sau 30 năm và sống tại hang Pác Bó, lãnh đạo cách mạng!'
                    },
                    {
                        q: 'Công viên Địa chất Non nước Cao Bằng được UNESCO công nhận năm nào?',
                        image: 'images/cao-bang-3.jpg',
                        opts: ['2010', '2015', '2018', '2020'],
                        ans: 2,
                        explain: 'Năm 2018, Non nước Cao Bằng trở thành Công viên Địa chất Toàn cầu UNESCO thứ 2 của Việt Nam!'
                    },
                    {
                        q: 'Thác Bản Giốc ở Cao Bằng nằm ở biên giới với nước nào?',
                        image: 'images/cao-bang-4.jpg',
                        opts: ['Lào', 'Trung Quốc', 'Campuchia', 'Myanmar'],
                        ans: 1,
                        explain: 'Thác Bản Giốc nằm trên sông Quây Sơn, là thác nước tự nhiên lớn nhất Đông Nam Á, ở biên giới Việt-Trung.'
                    },
                    {
                        q: 'Hang Pác Bó ở Cao Bằng gắn liền với ai?',
                        image: 'images/cao-bang-5.jpg',
                        opts: ['Vua Lý Thái Tổ', 'Hồ Chí Minh', 'Trần Hưng Đạo', 'Lê Lợi'],
                        ans: 1,
                        explain: 'Hang Pác Bó là nơi Bác Hồ sống và làm việc khi mới về nước năm 1941, cùng suối Lê-nin và núi Các Mác.'
                    }

                ]
            },
            {
                name: 'Lạng Sơn',
                slug: 'lang-son',
                image: 'images/lang-son-1.jpg',
                icon: '🏯',
                landmark: 'Ải Chi Lăng · Cửa khẩu Hữu Nghị',
                questions: [
                    {
                        q: 'Ải Chi Lăng ở Lạng Sơn nổi tiếng với chiến thắng nào?',
                        image: 'images/lang-son-1.jpg',
                        opts: ['Trận Bạch Đằng', 'Đánh tan quân Tống xâm lược', 'Trận Điện Biên Phủ', 'Khởi nghĩa Hai Bà Trưng'],
                        ans: 1,
                        explain: 'Ải Chi Lăng là nơi nhiều lần đánh bại quân xâm lược phương Bắc, nổi tiếng nhất là trận thắng quân Tống!'
                    },
                    {
                        q: 'Đặc sản nổi tiếng nhất của Lạng Sơn là gì?',
                        image: 'images/lang-son-2.jpg',
                        opts: ['Phở bò', 'Vịt quay Lạng Sơn', 'Bánh cuốn', 'Bún chả'],
                        ans: 1,
                        explain: 'Vịt quay Lạng Sơn với lớp da giòn rụm, thịt thơm ngọt là đặc sản nổi tiếng khắp cả nước!'
                    },
                    {
                        q: 'Cửa khẩu quốc tế nào ở Lạng Sơn là cửa ngõ giao thương quan trọng với Trung Quốc?',
                        image: 'images/lang-son-3.jpg',
                        opts: ['Cửa khẩu Lào Cai', 'Cửa khẩu Hữu Nghị', 'Cửa khẩu Móng Cái', 'Cửa khẩu Tà Lùng'],
                        ans: 1,
                        explain: 'Cửa khẩu Hữu Nghị (Lạng Sơn) là cửa khẩu quốc tế đường bộ quan trọng nhất trên biên giới Việt-Trung!'
                    },
                    {
                        q: 'Đặc sản nào sau đây nổi tiếng nhất của Lạng Sơn?',
                        image: 'images/lang-son-4.jpg',
                        opts: ['Bún bò Huế', 'Vịt quay Lạng Sơn', 'Bún chả Hà Nội', 'Mì Quảng'],
                        ans: 1,
                        explain: 'Vịt quay Lạng Sơn nổi tiếng với lớp da giòn rụm, thịt mềm thấm gia vị, là đặc sản phải thử khi đến Lạng Sơn.'
                    },
                    {
                        q: 'Cửa khẩu quốc tế nào ở Lạng Sơn là một trong những cửa khẩu lớn nhất Việt Nam?',
                        image: 'images/lang-son-5.jpg',
                        opts: ['Cửa khẩu Móng Cái', 'Cửa khẩu Hữu Nghị', 'Cửa khẩu Lao Bảo', 'Cửa khẩu Mộc Bài'],
                        ans: 1,
                        explain: 'Cửa khẩu Hữu Nghị (Lạng Sơn) là cửa khẩu quốc tế quan trọng trên biên giới Việt Nam - Trung Quốc.'
                    }

                ]
            },
            {
                name: 'Lai Châu',
                slug: 'lai-chau',
                image: 'images/lai-chau-1.jpg',
                icon: '🌄',
                landmark: 'Đèo Ô Quy Hồ · Dân tộc Hà Nhì',
                questions: [
                    {
                        q: 'Đèo Ô Quy Hồ nối Lai Châu với Lào Cai được mệnh danh là gì?',
                        image: 'images/lai-chau-1.jpg',
                        opts: ['Đèo dài nhất', 'Vua của các con đèo Tây Bắc', 'Đèo nguy hiểm nhất', 'Đèo thấp nhất'],
                        ans: 1,
                        explain: 'Đèo Ô Quy Hồ dài gần 50 km, cao 2.000m, được mệnh danh là "Vua của các con đèo" Tây Bắc!'
                    },
                    {
                        q: 'Lai Châu có bao nhiêu dân tộc cùng sinh sống?',
                        image: 'images/lai-chau-2.jpg',
                        opts: ['5 dân tộc', '10 dân tộc', '20 dân tộc', '14 dân tộc'],
                        ans: 2,
                        explain: 'Lai Châu có khoảng 20 dân tộc sinh sống, trong đó người Thái chiếm đa số, tạo nên văn hóa đa dạng!'
                    },
                    {
                        q: 'Lai Châu nổi tiếng với loại chè gì quý hiếm?',
                        image: 'images/lai-chau-3.jpg',
                        opts: ['Chè ô long', 'Chè Shan tuyết cổ thụ', 'Chè xanh Thái Nguyên', 'Chè sen'],
                        ans: 1,
                        explain: 'Chè Shan tuyết cổ thụ Lai Châu mọc trên núi cao, tuổi đời hàng trăm năm, hương vị đặc biệt!'
                    },
                    {
                        q: 'Đèo Ô Quy Hồ nối Lai Châu với tỉnh nào?',
                        image: 'images/lai-chau-4.jpg',
                        opts: ['Điện Biên', 'Sơn La', 'Lào Cai', 'Yên Bái'],
                        ans: 2,
                        explain: 'Đèo Ô Quy Hồ (còn gọi là đèo Hoàng Liên) dài khoảng 50 km, nối Lai Châu với Lào Cai, là một trong "tứ đại đỉnh đèo" miền Bắc.'
                    },
                    {
                        q: 'Lai Châu có khí hậu đặc trưng gì khác biệt so với các tỉnh Tây Bắc khác?',
                        image: 'images/lai-chau-5.jpg',
                        opts: ['Mưa nhiều nhất cả nước', 'Nóng nhất miền Bắc vào mùa hè', 'Tuyết rơi quanh năm', 'Không có mùa đông'],
                        ans: 1,
                        explain: 'Lai Châu được gọi là "chảo lửa" của Tây Bắc vì địa hình thung lũng kín gió, mùa hè nhiệt độ có thể lên trên 40°C.'
                    }

                ]
            },
            {
                name: 'Sơn La',
                slug: 'son-la',
                image: 'images/son-la-1.jpg',
                icon: '🌿',
                landmark: 'Mộc Châu · Nhà máy Thủy điện',
                questions: [
                    {
                        q: 'Cao nguyên Mộc Châu ở Sơn La nổi tiếng với cảnh đẹp nào?',
                        image: 'images/son-la-1.jpg',
                        opts: ['Đồi cát', 'Đồi chè và đồng cỏ xanh bát ngát', 'Rừng ngập mặn', 'Sa mạc đá'],
                        ans: 1,
                        explain: 'Mộc Châu được ví như "Đà Lạt của miền Bắc" với đồi chè xanh mướt và thảo nguyên tuyệt đẹp!'
                    },
                    {
                        q: 'Nhà máy Thủy điện Sơn La có công suất thuộc loại nào ở Đông Nam Á?',
                        image: 'images/son-la-2.jpg',
                        opts: ['Nhỏ nhất', 'Lớn nhất', 'Trung bình', 'Cổ nhất'],
                        ans: 1,
                        explain: 'Thủy điện Sơn La với công suất 2.400 MW là nhà máy thủy điện lớn nhất Đông Nam Á!'
                    },
                    {
                        q: 'Dân tộc Thái ở Sơn La nổi tiếng với điệu múa nào?',
                        image: 'images/son-la-3.jpg',
                        opts: ['Múa sạp', 'Múa lân', 'Múa rối nước', 'Múa xòe'],
                        ans: 0,
                        explain: 'Múa sạp là điệu múa truyền thống đặc sắc của người Thái, nhảy qua các thanh tre gõ nhịp!'
                    },
                    {
                        q: 'Sơn La nổi tiếng với loại nông sản nào?',
                        image: 'images/son-la-4.jpg',
                        opts: ['Cà phê', 'Chè', 'Sữa bò', 'Cả 3 đều đúng'],
                        ans: 3,
                        explain: 'Sơn La là vùng trồng cà phê Arabica, chè Shan Tuyết lớn, đồng thời có trang trại bò sữa Mộc Châu nổi tiếng.'
                    },
                    {
                        q: 'Cao nguyên Mộc Châu nổi tiếng với cảnh đẹp vào mùa nào?',
                        image: 'images/son-la-5.png',
                        opts: ['Mùa hoa mận trắng (tháng 1-2)', 'Mùa hoa phượng (tháng 6)', 'Mùa lá đỏ (tháng 10)', 'Mùa hoa sen (tháng 7)'],
                        ans: 0,
                        explain: 'Mộc Châu đẹp nhất vào cuối đông đầu xuân khi hoa mận trắng nở rộ trên khắp các sườn đồi.'
                    }

                ]
            },
            {
                name: 'Thái Nguyên',
                slug: 'thai-nguyen',
                image: 'images/thai-nguyen-1.jpg',
                icon: '🍵',
                landmark: 'Thủ đô chè · ATK Định Hóa',
                questions: [
                    {
                        q: 'Thái Nguyên được mệnh danh là gì nhờ sản phẩm nông nghiệp nổi tiếng?',
                        image: 'images/thai-nguyen-1.jpg',
                        opts: ['Thủ đô lúa', 'Thủ đô chè', 'Thủ đô cà phê', 'Thủ đô hoa'],
                        ans: 1,
                        explain: 'Thái Nguyên được mệnh danh là "Thủ đô chè" với vùng chè Tân Cương nổi tiếng nhất Việt Nam!'
                    },
                    {
                        q: 'ATK Định Hóa ở Thái Nguyên có ý nghĩa lịch sử gì?',
                        image: 'images/thai-nguyen-2.jpg',
                        opts: ['Kinh đô cổ', 'An toàn khu – nơi đặt cơ quan đầu não kháng chiến chống Pháp', 'Trường đại học đầu tiên', 'Bến cảng quốc tế'],
                        ans: 1,
                        explain: 'ATK Định Hóa là An toàn khu, nơi Bác Hồ và Trung ương Đảng lãnh đạo cuộc kháng chiến chống Pháp!'
                    },
                    {
                        q: 'Hồ Núi Cốc ở Thái Nguyên gắn với truyền thuyết nào?',
                        image: 'images/thai-nguyen-3.jpg',
                        opts: ['Truyền thuyết Sơn Tinh Thủy Tinh', 'Truyện nàng Công chàng Cốc', 'Truyện Thánh Gióng', 'Truyện Trầu Cau'],
                        ans: 1,
                        explain: 'Hồ Núi Cốc gắn với truyền thuyết tình yêu bi thương của nàng Công và chàng Cốc!'
                    },
                    {
                        q: 'Thái Nguyên được mệnh danh là gì?',
                        image: 'images/thai-nguyen-4.png',
                        opts: ['Thủ đô gió ngàn', 'Thành phố Hoa', 'Đất Thép', 'Xứ sở sương mù'],
                        ans: 0,
                        explain: 'Thái Nguyên được gọi là "Thủ đô gió ngàn" từ thời kháng chiến chống Pháp vì là An toàn khu (ATK) của Trung ương.'
                    },
                    {
                        q: 'Hồ Núi Cốc ở Thái Nguyên gắn liền với truyền thuyết nào?',
                        image: 'images/thai-nguyen-5.jpg',
                        opts: ['Truyền thuyết sông Hương', 'Chuyện tình Nàng Công - Chàng Cốc', 'Sự tích Hồ Gươm', 'Truyện Tấm Cám'],
                        ans: 1,
                        explain: 'Hồ Núi Cốc gắn với chuyện tình bi thương giữa nàng Công và chàng Cốc, một truyền thuyết dân gian Thái Nguyên.'
                    }

                ]
            },
            {
                name: 'Phú Thọ',
                slug: 'phu-tho',
                image: 'images/phu-tho-1.jpg',
                icon: '🏛️',
                landmark: 'Đền Hùng · Hát Xoan · Giỗ Tổ',
                questions: [
                    {
                        q: 'Đền Hùng ở Phú Thọ thờ ai và có ý nghĩa gì với dân tộc Việt Nam?',
                        image: 'images/phu-tho-1.jpg',
                        opts: ['Thờ Phật Thích Ca', 'Thờ các Vua Hùng – tổ tiên dân tộc Việt', 'Thờ Khổng Tử', 'Thờ thần biển'],
                        ans: 1,
                        explain: 'Đền Hùng thờ 18 đời Vua Hùng – những người lập nên nhà nước Văn Lang, tổ tiên dân tộc Việt Nam!'
                    },
                    {
                        q: 'Hát Xoan Phú Thọ được UNESCO công nhận là Di sản gì?',
                        image: 'images/phu-tho-2.jpg',
                        opts: ['Di sản Thiên nhiên', 'Di sản Văn hóa Phi vật thể', 'Di sản Kiến trúc', 'Di sản Ẩm thực'],
                        ans: 1,
                        explain: 'Hát Xoan được UNESCO công nhận là Di sản Văn hóa Phi vật thể năm 2011, là loại hình dân ca nghi lễ cổ!'
                    },
                    {
                        q: 'Ngày Giỗ Tổ Hùng Vương (10/3 âm lịch) trở thành ngày nghỉ lễ quốc gia từ năm nào?',
                        image: 'images/phu-tho-3.jpg',
                        opts: ['1975', '1990', '2007', '2015'],
                        ans: 2,
                        explain: 'Từ năm 2007, ngày Giỗ Tổ Hùng Vương 10/3 âm lịch chính thức là ngày nghỉ lễ quốc gia!'
                    },
                    {
                        q: 'Giỗ Tổ Hùng Vương được tổ chức vào ngày nào âm lịch?',
                        image: 'images/phu-tho-4.jpg',
                        opts: ['Mùng 1 tháng 1', 'Mùng 10 tháng 3', 'Rằm tháng 7', 'Mùng 5 tháng 5'],
                        ans: 1,
                        explain: 'Giỗ Tổ Hùng Vương diễn ra ngày mùng 10 tháng 3 âm lịch hàng năm, "Dù ai đi ngược về xuôi, nhớ ngày Giỗ Tổ mùng mười tháng ba".'
                    },
                    {
                        q: 'Hát Xoan Phú Thọ được UNESCO công nhận là gì?',
                        image: 'images/phu-tho-5.jpg',
                        opts: ['Di sản thiên nhiên thế giới', 'Di sản văn hóa phi vật thể', 'Kỳ quan thế giới mới', 'Di tích lịch sử quốc gia'],
                        ans: 1,
                        explain: 'Hát Xoan Phú Thọ được UNESCO công nhận là Di sản văn hóa phi vật thể đại diện của nhân loại năm 2017.'
                    }

                ]
            },
            {
                name: 'Bắc Ninh',
                slug: 'bac-ninh',
                image: 'images/bac-ninh-1.jpg',
                icon: '🎶',
                landmark: 'Quan họ · Đình làng · Vải thiều',
                questions: [
                    {
                        q: 'Dân ca Quan họ Bắc Ninh nổi tiếng với đặc điểm gì?',
                        image: 'images/bac-ninh-1.jpg',
                        opts: ['Hát có nhạc cụ đệm', 'Hát đối đáp giao duyên giữa liền anh liền chị', 'Hát đồng ca', 'Hát kèm nhảy múa'],
                        ans: 1,
                        explain: 'Quan họ là hình thức hát giao duyên đối đáp giữa liền anh – liền chị, UNESCO công nhận năm 2009!'
                    },
                    {
                        q: 'Vải thiều Bắc Giang (nay thuộc Bắc Ninh) nổi tiếng vì điều gì?',
                        image: 'images/bac-ninh-2.jpg',
                        opts: ['Quả to nhất thế giới', 'Vị ngọt thơm đặc trưng, được xuất khẩu nhiều nước', 'Quả có màu xanh', 'Chỉ trồng được ở Việt Nam'],
                        ans: 1,
                        explain: 'Vải thiều Lục Ngạn (Bắc Giang) nổi tiếng vị ngọt thanh, xuất khẩu đi Nhật, Mỹ, EU!'
                    },
                    {
                        q: 'Bắc Ninh là vùng đất nổi tiếng với loại hình nghệ thuật dân gian nào?',
                        image: 'images/bac-ninh-3.jpg',
                        opts: ['Múa rối nước', 'Tuồng', 'Cải lương', 'Chầu văn'],
                        ans: 0,
                        explain: 'Múa rối nước là nghệ thuật dân gian độc đáo vùng đồng bằng Bắc Bộ, đặc biệt phát triển ở Bắc Ninh!'
                    },
                    {
                        q: 'Quan họ Bắc Ninh thường được hát theo hình thức nào?',
                        image: 'images/bac-ninh-4.jpg',
                        opts: ['Đơn ca', 'Hát đối đáp nam nữ', 'Hợp xướng', 'Hát kịch'],
                        ans: 1,
                        explain: 'Quan họ là lối hát đối đáp giữa "liền anh" (nam) và "liền chị" (nữ), thể hiện tình cảm giao duyên.'
                    },
                    {
                        q: 'Chùa Bút Tháp ở Bắc Ninh nổi tiếng với bức tượng gì?',
                        image: 'images/bac-ninh-5.jpg',
                        opts: ['Tượng Phật nằm', 'Tượng Quan Âm nghìn mắt nghìn tay', 'Tượng La Hán', 'Tượng Phật Di Lặc'],
                        ans: 1,
                        explain: 'Chùa Bút Tháp có bức tượng Quan Âm nghìn mắt nghìn tay bằng gỗ, là kiệt tác điêu khắc thế kỷ 17.'
                    }

                ]
            },
            {
                name: 'Hưng Yên',
                slug: 'hung-yen',
                image: 'images/hung-yen-1.jpg',
                icon: '🍈',
                landmark: 'Nhãn lồng · Phố Hiến · Chùa Keo',
                questions: [
                    {
                        q: 'Phố Hiến (Hưng Yên) từng được ví với câu nói nổi tiếng nào?',
                        image: 'images/hung-yen-1.jpg',
                        opts: ['"Thứ nhất Kinh Kỳ, thứ nhì Phố Hiến"', '"Phố Hiến là thủ đô thứ hai"', '"Phố Hiến là đất vàng"', '"Phố Hiến là cảng biển lớn nhất"'],
                        ans: 0,
                        explain: '"Thứ nhất Kinh Kỳ, thứ nhì Phố Hiến" – Phố Hiến từng là thương cảng sầm uất thứ nhì cả nước thế kỷ XVII!'
                    },
                    {
                        q: 'Đặc sản nổi tiếng nhất của Hưng Yên là gì?',
                        image: 'images/hung-yen-2.jpg',
                        opts: ['Vải thiều', 'Nhãn lồng', 'Bưởi Đoan Hùng', 'Cam Vinh'],
                        ans: 1,
                        explain: 'Nhãn lồng Hưng Yên cùi dày, vị ngọt thanh, hương thơm đặc biệt – từng là sản vật tiến vua!'
                    },
                    {
                        q: 'Chùa Keo ở Thái Bình (nay thuộc Hưng Yên) nổi tiếng với kiến trúc gì?',
                        image: 'images/hung-yen-3.jpg',
                        opts: ['Tháp đá cao nhất', 'Gác chuông gỗ 3 tầng không dùng đinh', 'Tượng Phật lớn nhất', 'Hang động bên trong chùa'],
                        ans: 1,
                        explain: 'Gác chuông chùa Keo cao 12m, 3 tầng, 12 mái, làm hoàn toàn bằng gỗ không dùng đinh – kiệt tác kiến trúc cổ!'
                    },
                    {
                        q: 'Nhãn lồng là đặc sản nổi tiếng nhất của tỉnh nào?',
                        image: 'images/hung-yen-4.jpg',
                        opts: ['Hà Nội', 'Bắc Giang', 'Hưng Yên', 'Nam Định'],
                        ans: 2,
                        explain: 'Nhãn lồng Hưng Yên nổi tiếng khắp cả nước với cùi dày, vị ngọt thơm đặc trưng, đã có từ hàng trăm năm.'
                    },
                    {
                        q: 'Hưng Yên là quê hương của vị danh nhân nào?',
                        image: 'images/hung-yen-5.jpg',
                        opts: ['Nguyễn Du', 'Hoàng Hoa Thám', 'Nguyễn Trãi', 'Phạm Ngũ Lão'],
                        ans: 3,
                        explain: 'Phạm Ngũ Lão (1255-1320) quê Hưng Yên, là danh tướng nhà Trần, nổi tiếng với bài thơ "Thuật hoài".'
                    }

                ]
            },
            {
                name: 'Hải Phòng',
                slug: 'hai-phong',
                image: 'images/hai-phong-1.jpg',
                icon: '⚓',
                landmark: 'Cát Bà · Đồ Sơn · Bánh đa cua',
                questions: [
                    {
                        q: 'Quần đảo Cát Bà ở Hải Phòng được UNESCO công nhận là gì?',
                        image: 'images/hai-phong-1.jpg',
                        opts: ['Di sản Văn hóa', 'Khu dự trữ Sinh quyển Thế giới', 'Công viên Địa chất', 'Di sản Thiên nhiên'],
                        ans: 1,
                        explain: 'Cát Bà được UNESCO công nhận là Khu dự trữ Sinh quyển Thế giới năm 2004, có voọc Cát Bà quý hiếm!'
                    },
                    {
                        q: 'Món ăn đặc trưng nhất của Hải Phòng là gì?',
                        image: 'images/hai-phong-2.jpg',
                        opts: ['Phở bò', 'Bánh đa cua', 'Bún chả', 'Mì Quảng'],
                        ans: 1,
                        explain: 'Bánh đa cua Hải Phòng với sợi bánh đa đỏ, nước dùng cua đồng đậm đà là đặc sản nổi tiếng!'
                    },
                    {
                        q: 'Hải Phòng được mệnh danh là gì?',
                        image: 'images/hai-phong-3.jpg',
                        opts: ['Thành phố Hoa', 'Thành phố Cảng', 'Thành phố Biển', 'Thành phố Gió'],
                        ans: 1,
                        explain: 'Hải Phòng là "Thành phố Cảng" – cảng biển lớn nhất miền Bắc, đóng vai trò quan trọng trong kinh tế!'
                    },
                    {
                        q: 'Hải Phòng được gọi là gì?',
                        image: 'images/hai-phong-4.jpg',
                        opts: ['Thành phố Hoa Phượng Đỏ', 'Thành phố Ngàn Hoa', 'Thành phố Sương Mù', 'Thành phố Biển Xanh'],
                        ans: 0,
                        explain: 'Hải Phòng được gọi là "Thành phố Hoa Phượng Đỏ" vì hoa phượng vĩ nở đỏ rực khắp phố phường mỗi mùa hè.'
                    },
                    {
                        q: 'Đảo Cát Bà ở Hải Phòng được UNESCO công nhận là gì?',
                        image: 'images/hai-phong-5.jpg',
                        opts: ['Di sản thiên nhiên thế giới', 'Khu dự trữ sinh quyển thế giới', 'Công viên địa chất toàn cầu', 'Kỳ quan thiên nhiên mới'],
                        ans: 1,
                        explain: 'Quần đảo Cát Bà được UNESCO công nhận là Khu dự trữ sinh quyển thế giới năm 2004.'
                    }

                ]
            },
            {
                name: 'Ninh Bình',
                slug: 'ninh-binh',
                image: 'images/ninh-binh-1.jpg',
                icon: '⛰️',
                landmark: 'Tràng An · Bái Đính · Cố đô Hoa Lư',
                questions: [
                    {
                        q: 'Quần thể danh thắng Tràng An ở Ninh Bình được UNESCO công nhận là Di sản gì?',
                        image: 'images/ninh-binh-1.jpg',
                        opts: ['Di sản Văn hóa', 'Di sản Thiên nhiên', 'Di sản Hỗn hợp (Văn hóa và Thiên nhiên)', 'Công viên Địa chất'],
                        ans: 2,
                        explain: 'Tràng An là Di sản Hỗn hợp đầu tiên của Đông Nam Á, được UNESCO công nhận năm 2014!'
                    },
                    {
                        q: 'Cố đô Hoa Lư ở Ninh Bình là kinh đô của triều đại nào?',
                        image: 'images/ninh-binh-2.jpg',
                        opts: ['Nhà Lý', 'Nhà Đinh và Tiền Lê', 'Nhà Trần', 'Nhà Nguyễn'],
                        ans: 1,
                        explain: 'Hoa Lư là kinh đô đầu tiên của Việt Nam thống nhất dưới triều Đinh (968) và Tiền Lê (980)!'
                    },
                    {
                        q: 'Chùa Bái Đính ở Ninh Bình nổi tiếng với kỷ lục gì?',
                        image: 'images/ninh-binh-3.jpg',
                        opts: ['Chùa cổ nhất', 'Ngôi chùa lớn nhất Đông Nam Á', 'Chùa cao nhất', 'Chùa nhỏ nhất'],
                        ans: 1,
                        explain: 'Chùa Bái Đính là quần thể chùa lớn nhất Đông Nam Á với nhiều kỷ lục về tượng Phật, chuông đồng!'
                    },
                    {
                        q: 'Tràng An ở Ninh Bình được ví như gì?',
                        image: 'images/ninh-binh-4.jpg',
                        opts: ['Hạ Long trên cạn', 'Venice phương Đông', 'Đà Lạt mộng mơ', 'Paris phương Đông'],
                        ans: 0,
                        explain: 'Quần thể danh thắng Tràng An được ví là "Hạ Long trên cạn" với hệ thống hang động và sông ngòi giữa núi đá vôi.'
                    },
                    {
                        q: 'Cố đô Hoa Lư ở Ninh Bình là kinh đô của triều đại nào?',
                        image: 'images/ninh-binh-5.jpg',
                        opts: ['Nhà Lý', 'Nhà Đinh và Tiền Lê', 'Nhà Trần', 'Nhà Nguyễn'],
                        ans: 1,
                        explain: 'Hoa Lư là kinh đô đầu tiên của nhà nước phong kiến Việt Nam thống nhất dưới triều Đinh (968) và Tiền Lê (980).'
                    }

                ]
            }
        ]
    },
    central: {
        name: 'Miền Trung',
        badgeClass: 'central',
        provinces: [
            {
                name: 'Huế',
                slug: 'hue',
                image: 'images/hue-1.jpg',
                icon: '🏯',
                landmark: 'Đại Nội · Cố đô Huế',
                questions: [
                    {
                        q: 'Huế từng là kinh đô của triều đại nào trong lịch sử Việt Nam?',
                        image: 'images/hue-1.jpg',
                        opts: ['Nhà Lý', 'Nhà Trần', 'Nhà Nguyễn', 'Nhà Lê'],
                        ans: 2,
                        explain: 'Huế là kinh đô nhà Nguyễn (1802-1945), triều đại phong kiến cuối cùng của Việt Nam!'
                    },
                    {
                        q: 'Bún bò Huế nổi tiếng với đặc trưng gì?',
                        image: 'images/hue-2.jpg',
                        opts: ['Nước trong, ngọt nhẹ', 'Cay nồng, thơm sả mắm ruốc', 'Béo ngậy từ nước cốt dừa', 'Màu vàng từ nghệ'],
                        ans: 1,
                        explain: 'Bún bò Huế đặc trưng bởi nước dùng cay nồng, thơm mùi sả và mắm ruốc – rất khác các loại bún khác!'
                    },
                    {
                        q: 'Cố đô Huế được UNESCO công nhận là Di sản Văn hóa Thế giới vào năm nào?',
                        image: 'images/hue-3.png',
                        opts: ['1987', '1990', '1993', '1999'],
                        ans: 2,
                        explain: 'Quần thể di tích Cố đô Huế được UNESCO công nhận năm 1993!'
                    },
                    {
                        q: 'Kinh thành Huế được xây dựng dưới triều đại nào?',
                        image: 'images/hue-4.jpg',
                        opts: ['Nhà Lê', 'Nhà Trần', 'Nhà Nguyễn', 'Nhà Lý'],
                        ans: 2,
                        explain: 'Kinh thành Huế được xây dựng từ năm 1805 dưới thời vua Gia Long, triều Nguyễn – triều đại phong kiến cuối cùng của Việt Nam.'
                    },
                    {
                        q: 'Món bún bò Huế có đặc điểm gì nổi bật nhất?',
                        image: 'images/hue-5.jpg',
                        opts: ['Nước dùng trong veo', 'Nước dùng đậm đà với sả và ruốc', 'Ăn với nước mắm pha loãng', 'Không có rau sống đi kèm'],
                        ans: 1,
                        explain: 'Bún bò Huế đặc trưng với nước dùng nấu từ xương bò, sả, ruốc (mắm tôm), tạo vị cay nồng đậm đà khó quên.'
                    }

                ]
            },
            {
                name: 'Đà Nẵng',
                slug: 'da-nang',
                image: 'images/da-nang-1.jpg',
                icon: '🐉',
                landmark: 'Cầu Rồng · Cầu Vàng · Hội An',
                questions: [
                    {
                        q: 'Cầu Rồng ở Đà Nẵng có khả năng đặc biệt gì vào cuối tuần?',
                        image: 'images/da-nang-1.jpg',
                        opts: ['Quay 360 độ', 'Phun lửa và phun nước', 'Thay màu đèn LED', 'Nâng nhịp cho tàu đi qua'],
                        ans: 1,
                        explain: 'Mỗi tối thứ 7 và Chủ nhật, Cầu Rồng phun lửa và phun nước – thu hút hàng nghìn du khách!'
                    },
                    {
                        q: 'Phố cổ Hội An (nay thuộc Đà Nẵng) nổi tiếng với kiến trúc gì?',
                        image: 'images/da-nang-2.jpg',
                        opts: ['Nhà tranh vách đất', 'Nhà gỗ mái ngói âm dương màu vàng', 'Biệt thự Pháp', 'Chùa tháp cổ'],
                        ans: 1,
                        explain: 'Hội An nổi tiếng với nhà cổ gỗ, mái ngói âm dương và những bức tường vàng rực rỡ đặc trưng!'
                    },
                    {
                        q: 'Mì Quảng khác gì so với các loại mì khác?',
                        image: 'images/da-nang-3.jpg',
                        opts: ['Sợi mì to, ít nước, nhiều nhân và rau sống', 'Sợi mì nhỏ, nhiều nước dùng', 'Làm từ bột gạo lứt', 'Ăn kèm với sữa đậu nành'],
                        ans: 0,
                        explain: 'Mì Quảng đặc trưng bởi sợi mì to bản vàng, ít nước dùng, nhiều nhân (tôm, thịt, trứng) và rau sống thơm!'
                    },
                    {
                        q: 'Cầu Vàng (Golden Bridge) ở Đà Nẵng nổi tiếng với hình ảnh gì?',
                        image: 'images/da-nang-4.jpg',
                        opts: ['Hai bàn tay đá khổng lồ nâng cầu', 'Rồng phun lửa', 'Cầu quay trên sông Hàn', 'Đèn lồng treo dọc cầu'],
                        ans: 0,
                        explain: 'Cầu Vàng tại Bà Nà Hills nổi tiếng thế giới với hai bàn tay đá khổng lồ như đang nâng đỡ cây cầu giữa mây trời.'
                    },
                    {
                        q: 'Ngũ Hành Sơn ở Đà Nẵng gồm mấy ngọn núi?',
                        image: 'images/da-nang-5.jpg',
                        opts: ['3 ngọn', '5 ngọn', '7 ngọn', '9 ngọn'],
                        ans: 1,
                        explain: 'Ngũ Hành Sơn gồm 5 ngọn núi đá vôi: Kim, Mộc, Thủy, Hỏa, Thổ – tượng trưng cho ngũ hành trong triết học phương Đông.'
                    }

                ]
            },
            {
                name: 'Khánh Hòa',
                slug: 'khanh-hoa',
                image: 'images/khanh-hoa-1.png',
                icon: '🏖️',
                landmark: 'Nha Trang · Tháp Bà Ponagar',
                questions: [
                    {
                        q: 'Vịnh Nha Trang nổi tiếng với loại hải sản cao cấp nào?',
                        image: 'images/khanh-hoa-1.png',
                        opts: ['Tôm hùm và yến sào', 'Cá ngừ và bạch tuộc', 'Cua hoàng đế và sò huyết', 'Cá mú và ốc vú nàng'],
                        ans: 0,
                        explain: 'Tôm hùm Nha Trang và yến sào Khánh Hòa là những đặc sản cao cấp nổi tiếng cả nước!'
                    },
                    {
                        q: 'Tháp Bà Ponagar ở Nha Trang là di tích của nền văn minh nào?',
                        image: 'images/khanh-hoa-2.jpg',
                        opts: ['Văn minh Óc Eo', 'Văn minh Chăm Pa', 'Văn minh Đại Việt', 'Văn minh Khmer'],
                        ans: 1,
                        explain: 'Tháp Bà Ponagar là di tích Hindu giáo của người Chăm Pa xây dựng từ thế kỷ VII-XII!'
                    },
                    {
                        q: 'Lễ hội nào nổi tiếng nhất ở Khánh Hòa?',
                        image: 'images/khanh-hoa-3.jpg',
                        opts: ['Lễ hội Katê', 'Lễ hội Tháp Bà Ponagar', 'Lễ hội Cầu Ngư', 'Lễ hội Hoa Đà Lạt'],
                        ans: 1,
                        explain: 'Lễ hội Tháp Bà Ponagar tổ chức từ ngày 21-23 tháng 3 âm lịch, thu hút hàng ngàn người từ khắp nơi!'
                    },
                    {
                        q: 'Nha Trang thuộc tỉnh Khánh Hòa được mệnh danh là gì?',
                        image: 'images/khanh-hoa-4.png',
                        opts: ['Thành phố biển xinh đẹp nhất Đông Nam Á', 'Hòn ngọc Viễn Đông', 'Thiên đường nghỉ dưỡng nhiệt đới', 'Cả A và C'],
                        ans: 0,
                        explain: 'Nha Trang được mệnh danh là "Thành phố biển xinh đẹp nhất Đông Nam Á" với bãi biển dài, nước trong xanh.'
                    },
                    {
                        q: 'Tháp Bà Ponagar ở Khánh Hòa là di tích của nền văn hóa nào?',
                        image: 'images/khanh-hoa-5.jpg',
                        opts: ['Văn hóa Đông Sơn', 'Văn hóa Champa', 'Văn hóa Óc Eo', 'Văn hóa Sa Huỳnh'],
                        ans: 1,
                        explain: 'Tháp Bà Ponagar là quần thể đền tháp Champa xây từ thế kỷ 7-12, thờ nữ thần Ponagar của người Chăm.'
                    }

                ]
            },
            {
                name: 'Đắk Lắk',
                slug: 'dak-lak',
                image: 'images/dak-lak-1.png',
                icon: '☕',
                landmark: 'Thủ phủ cà phê · Lễ hội Đua Voi',
                questions: [
                    {
                        q: 'Đắk Lắk nổi tiếng là thủ phủ của cây trồng nào ở Việt Nam?',
                        image: 'images/dak-lak-1.png',
                        opts: ['Chè', 'Cà phê', 'Hồ tiêu', 'Ca cao'],
                        ans: 1,
                        explain: 'Đắk Lắk là thủ phủ cà phê của Việt Nam – cà phê Robusta Đắk Lắk nổi tiếng toàn thế giới!'
                    },
                    {
                        q: 'Lễ hội truyền thống đặc sắc nhất của người Ê Đê ở Đắk Lắk là?',
                        image: 'images/dak-lak-2.jpg',
                        opts: ['Lễ hội Đua Voi', 'Lễ hội Cơm Mới', 'Lễ hội Cồng Chiêng', 'Lễ bỏ mả'],
                        ans: 0,
                        explain: 'Lễ hội Đua Voi tổ chức 2 năm/lần tại hồ Lắk – là lễ hội độc đáo nhất Tây Nguyên!'
                    },
                    {
                        q: 'Không gian văn hóa Cồng Chiêng Tây Nguyên được UNESCO công nhận năm nào?',
                        image: 'images/dak-lak-3.jpg',
                        opts: ['2000', '2005', '2008', '2010'],
                        ans: 1,
                        explain: 'Năm 2005, UNESCO công nhận Không gian văn hóa Cồng Chiêng Tây Nguyên là Di sản Văn hóa Phi vật thể!'
                    },
                    {
                        q: 'Lễ hội Cồng chiêng Tây Nguyên được UNESCO công nhận năm nào?',
                        image: 'images/dak-lak-4.jpg',
                        opts: ['2003', '2005', '2008', '2010'],
                        ans: 1,
                        explain: 'Không gian văn hóa Cồng chiêng Tây Nguyên được UNESCO công nhận là Kiệt tác truyền khẩu và Di sản phi vật thể năm 2005.'
                    },
                    {
                        q: 'Đắk Lắk là thủ phủ trồng loại cây nông sản nào?',
                        image: 'images/dak-lak-5.jpg',
                        opts: ['Chè', 'Cao su', 'Cà phê', 'Hồ tiêu'],
                        ans: 2,
                        explain: 'Đắk Lắk là tỉnh trồng cà phê lớn nhất Việt Nam, chiếm khoảng 30% sản lượng cà phê cả nước.'
                    }

                ]
            },
            {
                name: 'Quảng Trị',
                slug: 'quang-tri',
                image: 'images/quang-tri-1.jpg',
                icon: '🕊️',
                landmark: 'Thành cổ · Phong Nha-Kẻ Bàng',
                questions: [
                    {
                        q: 'Sông Bến Hải và cầu Hiền Lương ở Quảng Trị từng là ranh giới gì?',
                        image: 'images/quang-tri-1.jpg',
                        opts: ['Biên giới Việt-Lào', 'Giới tuyến chia cắt Bắc-Nam (vĩ tuyến 17)', 'Ranh giới Đàng Trong-Đàng Ngoài', 'Phòng tuyến chống Mông Nguyên'],
                        ans: 1,
                        explain: 'Sông Bến Hải – cầu Hiền Lương là giới tuyến quân sự tạm thời chia cắt Việt Nam theo Hiệp định Genève 1954!'
                    },
                    {
                        q: 'Vườn Quốc gia Phong Nha – Kẻ Bàng (nay thuộc Quảng Trị) có hang động nào lớn nhất thế giới?',
                        image: 'images/quang-tri-2.jpg',
                        opts: ['Hang Tiên', 'Hang Sơn Đoòng', 'Hang Én', 'Hang Tối'],
                        ans: 1,
                        explain: 'Hang Sơn Đoòng là hang động tự nhiên lớn nhất thế giới, được phát hiện năm 2009!'
                    },
                    {
                        q: 'Thành cổ Quảng Trị nổi tiếng gắn liền với sự kiện lịch sử nào?',
                        image: 'images/quang-tri-3.jpg',
                        opts: ['Trận Bạch Đằng', 'Chiến dịch 81 ngày đêm bảo vệ Thành cổ 1972', 'Khởi nghĩa Lam Sơn', 'Trận Điện Biên Phủ'],
                        ans: 1,
                        explain: '81 ngày đêm (1972) các chiến sĩ kiên cường bảo vệ Thành cổ Quảng Trị – biểu tượng bất khuất của dân tộc!'
                    },
                    {
                        q: 'Thành Cổ Quảng Trị là chứng tích của sự kiện nào?',
                        image: 'images/quang-tri-4.jpg',
                        opts: ['Chiến tranh chống Pháp', '81 ngày đêm chiến đấu mùa hè 1972', 'Khởi nghĩa Lam Sơn', 'Trận Bạch Đằng'],
                        ans: 1,
                        explain: 'Thành Cổ Quảng Trị là nơi diễn ra 81 ngày đêm chiến đấu ác liệt mùa hè 1972, trở thành biểu tượng anh hùng.'
                    },
                    {
                        q: 'Cầu Hiền Lương bắc qua sông Bến Hải từng là ranh giới gì?',
                        image: 'images/quang-tri-5.jpg',
                        opts: ['Biên giới Việt-Lào', 'Giới tuyến quân sự tạm thời chia cắt 2 miền', 'Ranh giới miền Trung-miền Nam', 'Đường phân chia vùng kinh tế'],
                        ans: 1,
                        explain: 'Cầu Hiền Lương trên sông Bến Hải (vĩ tuyến 17) là giới tuyến quân sự tạm thời chia cắt hai miền Nam-Bắc từ 1954-1975.'
                    }

                ]
            },
            {
                name: 'Thanh Hóa',
                slug: 'thanh-hoa',
                image: 'images/thanh-hoa-1.jpg',
                icon: '🏰',
                landmark: 'Thành nhà Hồ · Lam Kinh · Nem chua',
                questions: [
                    {
                        q: 'Thành nhà Hồ ở Thanh Hóa được UNESCO công nhận nhờ đặc điểm gì?',
                        image: 'images/thanh-hoa-1.jpg',
                        opts: ['Làm bằng gỗ quý', 'Thành đá lớn nhất Đông Nam Á, xây bằng đá khối', 'Thành bằng đất sét', 'Thành có hào nước'],
                        ans: 1,
                        explain: 'Thành nhà Hồ (1397) xây bằng đá khối lớn không dùng chất kết dính, là Di sản Thế giới UNESCO 2011!'
                    },
                    {
                        q: 'Đặc sản nem chua Thanh Hóa có đặc điểm gì?',
                        image: 'images/thanh-hoa-2.jpg',
                        opts: ['Làm từ cá', 'Thịt lợn sống lên men tự nhiên, chua thanh', 'Làm từ gà', 'Nấu chín trước khi ăn'],
                        ans: 1,
                        explain: 'Nem chua Thanh Hóa làm từ thịt lợn nạc giã nhuyễn, lên men tự nhiên trong lá chuối – vị chua thanh đặc trưng!'
                    },
                    {
                        q: 'Thanh Hóa được mệnh danh là gì trong lịch sử Việt Nam?',
                        image: 'images/thanh-hoa-3.jpg',
                        opts: ['Đất thần kinh', 'Đất học', 'Đất vua – nơi phát tích nhiều triều đại', 'Đất cảng'],
                        ans: 2,
                        explain: 'Thanh Hóa là quê hương của nhiều triều đại: Tiền Lê, Hậu Lê, nhà Hồ, nhà Nguyễn – được gọi là "Đất Vua"!'
                    },
                    {
                        q: 'Thành Nhà Hồ ở Thanh Hóa được UNESCO công nhận là gì?',
                        image: 'images/thanh-hoa-4.jpg',
                        opts: ['Di sản thiên nhiên', 'Di sản văn hóa thế giới', 'Khu dự trữ sinh quyển', 'Công viên địa chất'],
                        ans: 1,
                        explain: 'Thành Nhà Hồ được UNESCO công nhận là Di sản văn hóa thế giới năm 2011, xây bằng đá nguyên khối vào năm 1397.'
                    },
                    {
                        q: 'Thanh Hóa được gọi là gì trong lịch sử?',
                        image: 'images/thanh-hoa-5.jpg',
                        opts: ['Đất Thang Mộc', 'Đất học', 'Đất Tổ', 'Đất Thần Kinh'],
                        ans: 0,
                        explain: 'Thanh Hóa gắn với tên gọi "Đất Thang Mộc" vì là nơi phát tích nhiều triều đại như Tiền Lê, Hậu Lê, nhà Hồ, chúa Trịnh.'
                    }

                ]
            },
            {
                name: 'Nghệ An',
                slug: 'nghe-an',
                image: 'images/nghe-an-1.jpg',
                icon: '⭐',
                landmark: 'Quê Bác Hồ · Cửa Lò · Pù Mát',
                questions: [
                    {
                        q: 'Nghệ An là quê hương của vị lãnh tụ nào của Việt Nam?',
                        image: 'images/nghe-an-1.jpg',
                        opts: ['Võ Nguyên Giáp', 'Hồ Chí Minh', 'Trần Hưng Đạo', 'Lê Lợi'],
                        ans: 1,
                        explain: 'Chủ tịch Hồ Chí Minh sinh ngày 19/5/1890 tại làng Hoàng Trù, huyện Nam Đàn, Nghệ An!'
                    },
                    {
                        q: 'Nghệ An là tỉnh có diện tích lớn nhất Việt Nam, đúng hay sai?',
                        image: 'images/nghe-an-2.jpg',
                        opts: ['Sai – Đắk Lắk lớn nhất', 'Đúng – lớn nhất cả nước', 'Sai – Thanh Hóa lớn nhất', 'Sai – Sơn La lớn nhất'],
                        ans: 1,
                        explain: 'Nghệ An có diện tích hơn 16.490 km² – là tỉnh lớn nhất Việt Nam!'
                    },
                    {
                        q: 'VQG Pù Mát ở Nghệ An được biết đến với loài động vật quý hiếm nào?',
                        image: 'images/nghe-an-3.jpg',
                        opts: ['Voi châu Á', 'Sao la – loài thú quý hiếm bậc nhất', 'Gấu trúc', 'Hổ Đông Dương'],
                        ans: 1,
                        explain: 'Sao la được phát hiện năm 1992, là một trong những loài thú hiếm nhất hành tinh, sống ở Pù Mát!'
                    },
                    {
                        q: 'Nghệ An là quê hương của ai?',
                        image: 'images/nghe-an-4.jpg',
                        opts: ['Đại tướng Võ Nguyên Giáp', 'Chủ tịch Hồ Chí Minh', 'Vua Quang Trung', 'Nguyễn Du'],
                        ans: 1,
                        explain: 'Chủ tịch Hồ Chí Minh sinh ngày 19/5/1890 tại làng Hoàng Trù (Kim Liên), huyện Nam Đàn, tỉnh Nghệ An.'
                    },
                    {
                        q: 'Vườn quốc gia Pù Mát ở Nghệ An được biết đến vì điều gì?',
                        image: 'images/nghe-an-5.jpg',
                        opts: ['Có đỉnh núi cao nhất Việt Nam', 'Khu dự trữ sinh quyển thế giới', 'Nơi có nhiều thác nước nhất', 'Vùng trồng lúa lớn nhất'],
                        ans: 1,
                        explain: 'Vườn quốc gia Pù Mát được UNESCO công nhận là Khu dự trữ sinh quyển thế giới, bảo tồn nhiều loài động thực vật quý hiếm.'
                    }

                ]
            },
            {
                name: 'Hà Tĩnh',
                slug: 'ha-tinh',
                image: 'images/ha-tinh-1.jpg',
                icon: '📖',
                landmark: 'Nguyễn Du · Kẻ Gỗ · Kẹo Cu Đơ',
                questions: [
                    {
                        q: 'Đại thi hào Nguyễn Du quê Hà Tĩnh là tác giả của tác phẩm nào?',
                        image: 'images/ha-tinh-1.jpg',
                        opts: ['Chinh Phụ Ngâm', 'Truyện Kiều', 'Lục Vân Tiên', 'Cung Oán Ngâm Khúc'],
                        ans: 1,
                        explain: 'Nguyễn Du (1765-1820) là tác giả Truyện Kiều – kiệt tác văn học được UNESCO vinh danh!'
                    },
                    {
                        q: 'Đặc sản kẹo cu đơ Hà Tĩnh làm từ nguyên liệu chính nào?',
                        image: 'images/ha-tinh-2.jpg',
                        opts: ['Đường và sữa', 'Mật mía, lạc (đậu phộng) và gừng', 'Bột gạo và đường', 'Mè và đường phèn'],
                        ans: 1,
                        explain: 'Kẹo cu đơ làm từ mật mía, lạc rang và gừng – vị ngọt giòn béo đặc trưng Hà Tĩnh!'
                    },
                    {
                        q: 'Hà Tĩnh nổi tiếng là vùng đất gì trong truyền thống Việt Nam?',
                        image: 'images/ha-tinh-3.jpg',
                        opts: ['Đất cảng biển', 'Đất học – nổi tiếng hiếu học', 'Đất lúa', 'Đất rừng'],
                        ans: 1,
                        explain: 'Hà Tĩnh cùng Nghệ An tạo thành vùng đất "địa linh nhân kiệt", nổi tiếng truyền thống hiếu học!'
                    },
                    {
                        q: 'Hà Tĩnh là quê hương của đại thi hào nào?',
                        image: 'images/ha-tinh-4.jpg',
                        opts: ['Hồ Xuân Hương', 'Nguyễn Du', 'Cao Bá Quát', 'Nguyễn Trãi'],
                        ans: 1,
                        explain: 'Đại thi hào Nguyễn Du (1766-1820) quê ở Tiên Điền, Nghi Xuân, Hà Tĩnh – tác giả "Truyện Kiều" bất hủ.'
                    },
                    {
                        q: 'Khu kinh tế Vũng Áng ở Hà Tĩnh nổi tiếng trong lĩnh vực nào?',
                        image: 'images/ha-tinh-5.jpg',
                        opts: ['Du lịch biển', 'Công nghiệp nặng và cảng biển', 'Nông nghiệp', 'Khai thác dầu khí'],
                        ans: 1,
                        explain: 'Khu kinh tế Vũng Áng là trung tâm công nghiệp nặng lớn ở miền Trung với cảng nước sâu Sơn Dương.'
                    }

                ]
            },
            {
                name: 'Quảng Ngãi',
                slug: 'quang-ngai',
                image: 'images/quang-ngai-1.jpg',
                icon: '🏝️',
                landmark: 'Đảo Lý Sơn · Tỏi · Kon Tum',
                questions: [
                    {
                        q: 'Đảo Lý Sơn ở Quảng Ngãi nổi tiếng với đặc sản nào?',
                        image: 'images/quang-ngai-1.jpg',
                        opts: ['Mực khô', 'Tỏi Lý Sơn', 'Muối biển', 'Nước mắm'],
                        ans: 1,
                        explain: 'Tỏi Lý Sơn nổi tiếng vị thơm cay đặc biệt, trồng trên đất núi lửa, là đặc sản quý của Quảng Ngãi!'
                    },
                    {
                        q: 'Nhà thờ gỗ Kon Tum (nay thuộc Quảng Ngãi) nổi bật với kiến trúc gì?',
                        image: 'images/quang-ngai-2.jpg',
                        opts: ['Kiến trúc hiện đại', 'Kiến trúc gỗ kết hợp nhà rông Tây Nguyên', 'Kiến trúc Khmer', 'Kiến trúc Chăm'],
                        ans: 1,
                        explain: 'Nhà thờ gỗ Kon Tum xây năm 1913 bằng gỗ cà chít, kết hợp kiến trúc Gothic và nhà rông Ba Na!'
                    },
                    {
                        q: 'Quảng Ngãi gắn liền với sự kiện lịch sử đau thương nào?',
                        image: 'images/quang-ngai-3.jpg',
                        opts: ['Trận Bạch Đằng', 'Thảm sát Mỹ Lai 1968', 'Chiến dịch Hồ Chí Minh', 'Cách mạng tháng Tám'],
                        ans: 1,
                        explain: 'Thảm sát Mỹ Lai (16/3/1968) là tội ác chiến tranh do quân đội Mỹ gây ra, giết hại 504 dân thường!'
                    },
                    {
                        q: 'Đảo Lý Sơn ở Quảng Ngãi nổi tiếng với đặc sản gì?',
                        image: 'images/quang-ngai-4.jpg',
                        opts: ['Muối ớt', 'Tỏi Lý Sơn', 'Nước mắm', 'Mực một nắng'],
                        ans: 1,
                        explain: 'Tỏi Lý Sơn nổi tiếng cả nước nhờ trồng trên đất ba-zan núi lửa, có vị cay thơm đặc biệt và giá trị dinh dưỡng cao.'
                    },
                    {
                        q: 'Quảng Ngãi gắn liền với đội hùng binh nào trong lịch sử?',
                        image: 'images/quang-ngai-5.jpg',
                        opts: ['Hải đội Hoàng Sa', 'Đội quân Tây Sơn', 'Nghĩa quân Lam Sơn', 'Thủy quân Trần Khánh Dư'],
                        ans: 0,
                        explain: 'Hải đội Hoàng Sa xuất phát từ Quảng Ngãi (đảo Lý Sơn), thực thi chủ quyền trên quần đảo Hoàng Sa từ thời chúa Nguyễn.'
                    }

                ]
            },
            {
                name: 'Gia Lai',
                slug: 'gia-lai',
                image: 'images/gia-lai-1.jpg',
                icon: '🌾',
                landmark: 'Biển Hồ · Tây Sơn · Pleiku',
                questions: [
                    {
                        q: 'Biển Hồ (T\'Nưng) ở Pleiku, Gia Lai có đặc điểm gì?',
                        image: 'images/gia-lai-1.jpg',
                        opts: ['Hồ nước mặn', 'Hồ nước ngọt trên miệng núi lửa cổ', 'Hồ nhân tạo', 'Hồ sâu nhất Việt Nam'],
                        ans: 1,
                        explain: 'Biển Hồ hình thành từ miệng núi lửa cổ, nước xanh ngắt quanh năm, là "đôi mắt Pleiku" nổi tiếng!'
                    },
                    {
                        q: 'Vùng đất Bình Định (nay thuộc Gia Lai) là quê hương của phong trào lịch sử nào?',
                        image: 'images/gia-lai-2.jpg',
                        opts: ['Cần Vương', 'Khởi nghĩa Tây Sơn của ba anh em Nguyễn Nhạc, Nguyễn Huệ, Nguyễn Lữ', 'Đông Du', 'Xô Viết Nghệ Tĩnh'],
                        ans: 1,
                        explain: 'Phong trào Tây Sơn (1771) của ba anh em Nguyễn Nhạc, Nguyễn Huệ, Nguyễn Lữ lật đổ chúa Nguyễn, chúa Trịnh!'
                    },
                    {
                        q: 'Gia Lai nổi tiếng với đặc sản cà phê loại nào?',
                        image: 'images/gia-lai-3.jpg',
                        opts: ['Arabica', 'Robusta và cà phê chồn', 'Liberica', 'Excelsa'],
                        ans: 1,
                        explain: 'Gia Lai là vùng trồng cà phê lớn thứ hai cả nước, nổi tiếng với Robusta chất lượng cao và cà phê chồn!'
                    },
                    {
                        q: 'Biển Hồ (T\'Nưng) ở Gia Lai có đặc điểm gì?',
                        image: 'images/gia-lai-4.jpg',
                        opts: ['Hồ nước mặn', 'Hồ nước ngọt trên miệng núi lửa', 'Hồ nhân tạo lớn nhất Tây Nguyên', 'Hồ có thủy triều'],
                        ans: 1,
                        explain: 'Biển Hồ T\'Nưng là hồ nước ngọt tự nhiên trên miệng núi lửa cổ, được mệnh danh là "đôi mắt Pleiku".'
                    },
                    {
                        q: 'Gia Lai nổi tiếng với loại nhạc cụ truyền thống nào?',
                        image: 'images/gia-lai-5.jpg',
                        opts: ['Đàn bầu', 'Đàn tranh', 'Cồng chiêng', 'Sáo trúc'],
                        ans: 2,
                        explain: 'Cồng chiêng là nhạc cụ linh thiêng của các dân tộc Tây Nguyên, đặc biệt người Jrai và Bahnar ở Gia Lai.'
                    }

                ]
            },
            {
                name: 'Lâm Đồng',
                slug: 'lam-dong',
                image: 'images/lam-dong-1.jpg',
                icon: '🌸',
                landmark: 'Đà Lạt · Mũi Né · Thành phố hoa',
                questions: [
                    {
                        q: 'Đà Lạt (Lâm Đồng) được mệnh danh là gì?',
                        image: 'images/lam-dong-1.jpg',
                        opts: ['Thành phố biển', 'Thành phố ngàn hoa', 'Thành phố sông nước', 'Thành phố cảng'],
                        ans: 1,
                        explain: 'Đà Lạt được gọi là "Thành phố ngàn hoa" hay "Paris phương Đông" với khí hậu mát mẻ quanh năm!'
                    },
                    {
                        q: 'Mũi Né (Bình Thuận, nay thuộc Lâm Đồng) nổi tiếng với cảnh đẹp nào?',
                        image: 'images/lam-dong-2.jpg',
                        opts: ['Rừng ngập mặn', 'Đồi cát vàng và đồi cát đỏ', 'Thác nước', 'Hồ nước ngọt'],
                        ans: 1,
                        explain: 'Đồi cát Mũi Né với cát vàng đỏ uốn lượn như sa mạc thu nhỏ, là điểm du lịch nổi tiếng thế giới!'
                    },
                    {
                        q: 'Festival Hoa Đà Lạt tổ chức bao lâu một lần?',
                        image: 'images/lam-dong-3.jpg',
                        opts: ['Mỗi năm', '2 năm một lần', '3 năm một lần', '5 năm một lần'],
                        ans: 1,
                        explain: 'Festival Hoa Đà Lạt tổ chức 2 năm/lần, trưng bày hàng triệu bông hoa tuyệt đẹp từ khắp nơi!'
                    },
                    {
                        q: 'Đà Lạt ở Lâm Đồng được người Pháp xây dựng với mục đích gì?',
                        image: 'images/lam-dong-4.jpg',
                        opts: ['Khai thác mỏ', 'Nơi nghỉ mát (station climatique)', 'Căn cứ quân sự', 'Trung tâm thương mại'],
                        ans: 1,
                        explain: 'Bác sĩ Alexandre Yersin phát hiện Đà Lạt năm 1893. Người Pháp xây dựng thành trạm nghỉ mát nhờ khí hậu mát mẻ quanh năm.'
                    },
                    {
                        q: 'Đà Lạt được gọi là thành phố gì?',
                        image: 'images/lam-dong-5.jpg',
                        opts: ['Thành phố Hoa', 'Thành phố Sương Mù', 'Thành phố Ngàn Hoa', 'Cả A, B và C đều đúng'],
                        ans: 3,
                        explain: 'Đà Lạt có nhiều biệt danh: "Thành phố Hoa", "Thành phố Sương Mù", "Thành phố Ngàn Hoa", "Thành phố Mùa Xuân".'
                    }

                ]
            }
        ]
    },
    south: {
        name: 'Miền Nam',
        badgeClass: 'south',
        provinces: [
            {
                name: 'TP. Hồ Chí Minh',
                slug: 'tp-hcm',
                image: 'images/tp-hcm-1.jpg',
                icon: '🌆',
                landmark: 'Sài Gòn · Chợ Bến Thành',
                questions: [
                    {
                        q: 'Tên cũ của TP. Hồ Chí Minh trước năm 1975 là gì?',
                        image: 'images/tp-hcm-1.jpg',
                        opts: ['Gia Định', 'Sài Gòn', 'Đông Phố', 'Bến Nghé'],
                        ans: 1,
                        explain: 'Trước năm 1975, thành phố này có tên là Sài Gòn – hiện vẫn được người dân quen gọi!'
                    },
                    {
                        q: 'Hủ tiếu Nam Vang có nguồn gốc từ đâu?',
                        image: 'images/tp-hcm-2.jpg',
                        opts: ['Hoàn toàn Việt Nam', 'Người Hoa gốc Campuchia mang sang', 'Người Khmer ở Sóc Trăng', 'Người Pháp giới thiệu'],
                        ans: 1,
                        explain: 'Hủ tiếu Nam Vang do người Hoa gốc Phnom Penh (Nam Vang) mang vào, kết hợp ẩm thực Hoa – Khmer – Việt!'
                    },
                    {
                        q: 'Chợ Bến Thành được xây dựng vào năm nào?',
                        image: 'images/tp-hcm-3.jpg',
                        opts: ['1859', '1914', '1945', '1975'],
                        ans: 1,
                        explain: 'Chợ Bến Thành được xây năm 1914 thời Pháp thuộc, trở thành biểu tượng của TP.HCM!'
                    },
                    {
                        q: 'Dinh Độc Lập ở TP.HCM gắn liền với sự kiện lịch sử nào?',
                        image: 'images/tp-hcm-4.jpg',
                        opts: ['Ký kết Hiệp định Genève', 'Ngày giải phóng miền Nam 30/4/1975', 'Thành lập nước Việt Nam', 'Cách mạng tháng 8'],
                        ans: 1,
                        explain: 'Dinh Độc Lập là nơi xe tăng quân giải phóng húc đổ cổng sáng 30/4/1975, đánh dấu thống nhất đất nước.'
                    },
                    {
                        q: 'Chợ Bến Thành là biểu tượng của TP.HCM từ năm nào?',
                        image: 'images/tp-hcm-5.jpg',
                        opts: ['1870', '1914', '1945', '1975'],
                        ans: 1,
                        explain: 'Chợ Bến Thành khánh thành năm 1914, là ngôi chợ lớn nổi tiếng nhất Sài Gòn, biểu tượng của thành phố.'
                    }

                ]
            },
            {
                name: 'Cần Thơ',
                slug: 'can-tho',
                image: 'images/can-tho-1.jpg',
                icon: '🛶',
                landmark: 'Chợ nổi Cái Răng',
                questions: [
                    {
                        q: 'Chợ nổi Cái Răng họp từ mấy giờ sáng và đặc trưng là gì?',
                        image: 'images/can-tho-1.jpg',
                        opts: ['4-5 giờ sáng – bán bằng ghe trên sông', '6 giờ sáng – họp trên bờ', '7 giờ sáng – chợ đêm', '3 giờ sáng – chợ cá'],
                        ans: 0,
                        explain: 'Chợ nổi Cái Răng họp từ 4-5 giờ sáng, các ghe treo "bẹo" – dùng hàng hóa treo lên cây để quảng cáo!'
                    },
                    {
                        q: 'Cần Thơ được mệnh danh là gì?',
                        image: 'images/can-tho-2.jpg',
                        opts: ['Thành phố hoa', 'Thành phố sông nước miền Tây', 'Hòn ngọc miền Tây', 'Thủ phủ miền Tây'],
                        ans: 2,
                        explain: 'Cần Thơ được mệnh danh là "Hòn ngọc miền Tây" – thành phố trực thuộc Trung ương ở đồng bằng sông Cửu Long!'
                    },
                    {
                        q: 'Đặc sản nào của Cần Thơ nổi tiếng nhất?',
                        image: 'images/can-tho-3.jpg',
                        opts: ['Bánh tráng nướng', 'Bánh xèo, lẩu mắm, cá tai tượng chiên xù', 'Bún đỏ', 'Bánh căn'],
                        ans: 1,
                        explain: 'Cần Thơ nổi tiếng với nhiều đặc sản sông nước: bánh xèo, lẩu mắm đặc trưng miền Tây!'
                    },
                    {
                        q: 'Chợ nổi Cái Răng ở Cần Thơ họp trên sông nào?',
                        image: 'images/can-tho-4.jpg',
                        opts: ['Sông Tiền', 'Sông Hậu', 'Sông Cần Thơ', 'Sông Đồng Nai'],
                        ans: 2,
                        explain: 'Chợ nổi Cái Răng họp trên sông Cần Thơ từ sáng sớm, là chợ nổi lớn nhất miền Tây Nam Bộ.'
                    },
                    {
                        q: 'Cần Thơ được mệnh danh là gì?',
                        image: 'images/can-tho-5.jpg',
                        opts: ['Thủ phủ miền Tây', 'Tây Đô', 'Hòn ngọc Viễn Đông', 'Cả A và B'],
                        ans: 3,
                        explain: 'Cần Thơ được gọi là "Tây Đô" (thủ đô miền Tây) và "Thủ phủ miền Tây" vì là thành phố trung tâm vùng ĐBSCL.'
                    }

                ]
            },
            {
                name: 'An Giang',
                slug: 'an-giang',
                image: 'images/an-giang-1.jpg',
                icon: '⛩️',
                landmark: 'Núi Sam · Miếu Bà Chúa Xứ',
                questions: [
                    {
                        q: 'Núi Sam ở An Giang nổi tiếng với công trình tâm linh nào?',
                        image: 'images/an-giang-1.jpg',
                        opts: ['Chùa Bái Đính', 'Miếu Bà Chúa Xứ', 'Đền Hùng', 'Thiền viện Trúc Lâm'],
                        ans: 1,
                        explain: 'Miếu Bà Chúa Xứ trên núi Sam thu hút hàng triệu lượt khách hành hương mỗi năm – lễ hội Vía Bà rất nổi tiếng!'
                    },
                    {
                        q: 'Đảo Phú Quốc (nay thuộc An Giang) được mệnh danh là gì?',
                        image: 'images/an-giang-2.jpg',
                        opts: ['Đảo san hô', 'Đảo Ngọc', 'Đảo thiên đường', 'Đảo hoa'],
                        ans: 1,
                        explain: 'Phú Quốc được mệnh danh là "Đảo Ngọc" với bãi biển đẹp và nước biển xanh trong!'
                    },
                    {
                        q: 'Rừng tràm Trà Sư ở An Giang đặc biệt ở điều gì?',
                        image: 'images/an-giang-3.jpg',
                        opts: ['Là sa mạc cát lớn nhất', 'Là khu rừng ngập nước với hệ sinh thái phong phú', 'Là rừng thông lớn nhất', 'Là vườn hoa nổi tiếng'],
                        ans: 1,
                        explain: 'Rừng tràm Trà Sư là khu rừng ngập nước tuyệt đẹp với hàng ngàn con cò, vạc – một "ốc đảo xanh" giữa đồng bằng!'
                    },
                    {
                        q: 'Núi Sam ở An Giang nổi tiếng với ngôi miếu nào?',
                        image: 'images/an-giang-4.jpg',
                        opts: ['Miếu Bà Chúa Xứ', 'Miếu Ông Địa', 'Miếu Thiên Hậu', 'Miếu Ngũ Hành'],
                        ans: 0,
                        explain: 'Miếu Bà Chúa Xứ Núi Sam (Châu Đốc) là ngôi miếu linh thiêng nhất Nam Bộ, thu hút hàng triệu lượt khách mỗi năm.'
                    },
                    {
                        q: 'An Giang có rừng tràm nổi tiếng nào?',
                        image: 'images/an-giang-5.jpg',
                        opts: ['Rừng U Minh', 'Rừng Trà Sư', 'Rừng Cà Mau', 'Rừng Sác'],
                        ans: 1,
                        explain: 'Rừng tràm Trà Sư là khu rừng ngập nước đẹp nhất An Giang, là nơi cư trú của nhiều loài chim quý hiếm.'
                    }

                ]
            },
            {
                name: 'Đồng Tháp',
                slug: 'dong-thap',
                image: 'images/dong-thap-1.jpg',
                icon: '🌸',
                landmark: 'Xứ Sen · Tràm Chim · Sa Đéc',
                questions: [
                    {
                        q: 'Vườn Quốc gia Tràm Chim ở Đồng Tháp là nơi trú ngụ của loài chim quý nào?',
                        image: 'images/dong-thap-1.jpg',
                        opts: ['Sếu đầu đỏ (hạc)', 'Chim hồng hạc', 'Đại bàng', 'Công Việt Nam'],
                        ans: 0,
                        explain: 'Sếu đầu đỏ (hạc) là loài chim quý hiếm bay về Tràm Chim – Đồng Tháp Mười mỗi mùa!'
                    },
                    {
                        q: 'Làng hoa Sa Đéc ở Đồng Tháp nổi tiếng với loài hoa nào?',
                        image: 'images/dong-thap-2.jpg',
                        opts: ['Hoa hồng', 'Hoa cúc và nhiều loài hoa cảnh', 'Hoa lan', 'Hoa huệ'],
                        ans: 1,
                        explain: 'Làng hoa Sa Đéc có hàng trăm loại hoa, nổi tiếng nhất với hoa cúc cung cấp cho cả miền Nam mỗi dịp Tết!'
                    },
                    {
                        q: 'Đặc sản nào của Đồng Tháp nổi tiếng từ sen?',
                        image: 'images/dong-thap-3.jpg',
                        opts: ['Trà sen, hạt sen, bánh hạt sen', 'Dầu sen', 'Kem sen', 'Bánh tráng sen'],
                        ans: 0,
                        explain: 'Đồng Tháp – xứ sen nổi tiếng với trà sen, hạt sen, bánh từ sen – hương sen Đồng Tháp thơm ngát!'
                    },
                    {
                        q: 'Đồng Tháp nổi tiếng với loài hoa gì?',
                        image: 'images/dong-thap-4.jpg',
                        opts: ['Hoa mai', 'Hoa sen', 'Hoa đào', 'Hoa phượng'],
                        ans: 1,
                        explain: 'Đồng Tháp được mệnh danh là "Đất Sen Hồng" vì có cánh đồng sen bạt ngàn, đẹp nhất vào mùa hè (tháng 6-8).'
                    },
                    {
                        q: 'Gò Tháp ở Đồng Tháp là di tích thuộc nền văn hóa nào?',
                        image: 'images/dong-thap-5.jpg',
                        opts: ['Văn hóa Đông Sơn', 'Văn hóa Sa Huỳnh', 'Văn hóa Óc Eo', 'Văn hóa Champa'],
                        ans: 2,
                        explain: 'Gò Tháp là di tích văn hóa Óc Eo (thế kỷ 1-7), thuộc vương quốc Phù Nam cổ đại ở Nam Bộ.'
                    }

                ]
            },
            {
                name: 'Đồng Nai',
                slug: 'dong-nai',
                image: 'images/dong-nai-1.jpg',
                icon: '🌿',
                landmark: 'VQG Cát Tiên · Sông Đồng Nai',
                questions: [
                    {
                        q: 'Vườn Quốc gia Cát Tiên (thuộc Đồng Nai) được UNESCO công nhận là gì?',
                        image: 'images/dong-nai-1.jpg',
                        opts: ['Di sản Văn hóa Thế giới', 'Khu dự trữ Sinh quyển Thế giới', 'Công viên Địa chất Toàn cầu', 'Di sản Thiên nhiên Thế giới'],
                        ans: 1,
                        explain: 'Vườn Quốc gia Cát Tiên được UNESCO công nhận là Khu dự trữ Sinh quyển Thế giới năm 2001!'
                    },
                    {
                        q: 'Sông Đồng Nai có đặc điểm gì nổi bật?',
                        image: 'images/dong-nai-2.jpg',
                        opts: ['Là sông ngắn nhất Việt Nam', 'Là sông nội địa dài nhất miền Nam', 'Chảy ngược từ Nam ra Bắc', 'Nước mặn quanh năm'],
                        ans: 1,
                        explain: 'Sông Đồng Nai dài khoảng 586 km, là sông nội địa dài nhất miền Nam, cung cấp nước cho hàng triệu người!'
                    },
                    {
                        q: 'Đồng Nai nổi tiếng trong lịch sử Việt Nam với vai trò gì?',
                        image: 'images/dong-nai-3.jpg',
                        opts: ['Kinh đô nhà Nguyễn', 'Vùng đất mở đầu Nam tiến từ thế kỷ XVII', 'Nơi ký Hiệp định Paris', 'Thủ đô kháng chiến'],
                        ans: 1,
                        explain: 'Đồng Nai là một trong những vùng đất đầu tiên người Việt khai phá trong cuộc Nam tiến từ thế kỷ XVII!'
                    },
                    {
                        q: 'Khu Công nghiệp Biên Hòa ở Đồng Nai có ý nghĩa lịch sử gì?',
                        image: 'images/dong-nai-4.jpg',
                        opts: ['Khu CN đầu tiên của Việt Nam', 'Khu CN lớn nhất Đông Nam Á', 'Nơi sản xuất ô tô đầu tiên', 'Khu CN xanh đầu tiên'],
                        ans: 0,
                        explain: 'Khu công nghiệp Biên Hòa 1 thành lập năm 1963, là khu công nghiệp đầu tiên của Việt Nam.'
                    },
                    {
                        q: 'Vườn quốc gia Cát Tiên ở Đồng Nai được UNESCO công nhận là gì?',
                        image: 'images/dong-nai-5.jpg',
                        opts: ['Di sản thiên nhiên thế giới', 'Khu dự trữ sinh quyển thế giới', 'Công viên địa chất toàn cầu', 'Kỳ quan thiên nhiên'],
                        ans: 1,
                        explain: 'Vườn quốc gia Cát Tiên được UNESCO công nhận là Khu dự trữ sinh quyển thế giới năm 2001.'
                    }

                ]
            },
            {
                name: 'Tây Ninh',
                slug: 'tay-ninh',
                image: 'images/tay-ninh-1.jpg',
                icon: '⛪',
                landmark: 'Núi Bà Đen · Tòa Thánh Cao Đài',
                questions: [
                    {
                        q: 'Núi Bà Đen ở Tây Ninh cao bao nhiêu mét, có biệt danh gì?',
                        image: 'images/tay-ninh-1.jpg',
                        opts: ['500m – Đỉnh thấp nhất', '986m – Nóc nhà Nam Bộ', '1.500m – Đỉnh cao nhất', '300m – Ngọn đồi'],
                        ans: 1,
                        explain: 'Núi Bà Đen cao 986m, là ngọn núi cao nhất Nam Bộ, được gọi là "Nóc nhà Nam Bộ"!'
                    },
                    {
                        q: 'Tòa Thánh Cao Đài ở Tây Ninh là trung tâm của tôn giáo nào?',
                        image: 'images/tay-ninh-2.jpg',
                        opts: ['Phật giáo', 'Đạo Cao Đài – tôn giáo ra đời tại Việt Nam', 'Thiên Chúa giáo', 'Hồi giáo'],
                        ans: 1,
                        explain: 'Đạo Cao Đài ra đời năm 1926 tại Tây Ninh, là tôn giáo bản địa Việt Nam với kiến trúc Tòa Thánh độc đáo!'
                    },
                    {
                        q: 'Bánh tráng Tây Ninh nổi tiếng với loại nào?',
                        image: 'images/tay-ninh-3.jpg',
                        opts: ['Bánh tráng nướng', 'Bánh tráng phơi sương muối ớt', 'Bánh tráng cuốn', 'Bánh tráng chiên'],
                        ans: 1,
                        explain: 'Bánh tráng phơi sương Tây Ninh với muối ớt tôm là đặc sản quà vặt nổi tiếng khắp cả nước!'
                    },
                    {
                        q: 'Tòa Thánh Cao Đài ở Tây Ninh là trung tâm của tôn giáo nào?',
                        image: 'images/tay-ninh-4.jpg',
                        opts: ['Phật giáo Hòa Hảo', 'Đạo Cao Đài', 'Thiên Chúa giáo', 'Đạo Tin Lành'],
                        ans: 1,
                        explain: 'Tòa Thánh Cao Đài ở Tây Ninh là trung tâm của đạo Cao Đài – tôn giáo nội sinh ra đời tại Việt Nam năm 1926.'
                    },
                    {
                        q: 'Núi Bà Đen ở Tây Ninh cao bao nhiêu mét?',
                        image: 'images/tay-ninh-5.jpg',
                        opts: ['586m', '886m', '986m', '1.086m'],
                        ans: 2,
                        explain: 'Núi Bà Đen cao 986m, là ngọn núi cao nhất Nam Bộ, là điểm hành hương và du lịch tâm linh nổi tiếng.'
                    }

                ]
            },
            {
                name: 'Vĩnh Long',
                slug: 'vinh-long',
                image: 'images/vinh-long-1.jpg',
                icon: '🥥',
                landmark: 'Dừa Bến Tre · Cù lao · Trà Vinh',
                questions: [
                    {
                        q: 'Bến Tre (nay thuộc Vĩnh Long) được mệnh danh là gì?',
                        image: 'images/vinh-long-1.jpg',
                        opts: ['Xứ dừa', 'Xứ sen', 'Xứ hoa', 'Xứ lúa'],
                        ans: 0,
                        explain: 'Bến Tre là "Xứ Dừa" với hàng triệu cây dừa, sản xuất kẹo dừa, dầu dừa nổi tiếng khắp cả nước!'
                    },
                    {
                        q: 'Trà Vinh (nay thuộc Vĩnh Long) có nét văn hóa đặc sắc nào?',
                        image: 'images/vinh-long-2.jpg',
                        opts: ['Văn hóa Chăm', 'Văn hóa Khmer Nam Bộ với nhiều chùa cổ', 'Văn hóa Hoa', 'Văn hóa Tày'],
                        ans: 1,
                        explain: 'Trà Vinh có cộng đồng Khmer đông đảo với hơn 140 ngôi chùa Khmer cổ kính, rất đặc sắc!'
                    },
                    {
                        q: 'Vĩnh Long nổi tiếng với loại trái cây đặc sản nào?',
                        image: 'images/vinh-long-3.jpg',
                        opts: ['Sầu riêng', 'Bưởi Năm Roi', 'Táo', 'Nho'],
                        ans: 1,
                        explain: 'Bưởi Năm Roi Vĩnh Long quả to, vỏ mỏng, múi đều, vị ngọt thanh – là bưởi ngon nhất Việt Nam!'
                    },
                    {
                        q: 'Vĩnh Long nổi tiếng với sản phẩm thủ công nào?',
                        image: 'images/vinh-long-4.jpg',
                        opts: ['Gốm sứ Bát Tràng', 'Gạch gốm đỏ', 'Lụa tơ tằm', 'Đồ gỗ mỹ nghệ'],
                        ans: 1,
                        explain: 'Vĩnh Long nổi tiếng với nghề làm gạch gốm đỏ truyền thống, nhờ nguồn đất sét phù sa dồi dào từ sông Mekong.'
                    },
                    {
                        q: 'Cù lao nào ở Vĩnh Long thu hút du khách nhất?',
                        image: 'images/vinh-long-5.jpg',
                        opts: ['Cù lao An Bình', 'Cù lao Thới Sơn', 'Cù lao Phụng', 'Cù lao Ông Hổ'],
                        ans: 0,
                        explain: 'Cù lao An Bình là điểm du lịch sinh thái nổi tiếng nhất Vĩnh Long với vườn trái cây và trải nghiệm miệt vườn sông nước.'
                    }

                ]
            },
            {
                name: 'Cà Mau',
                slug: 'ca-mau',
                image: 'images/ca-mau-1.jpg',
                icon: '🌊',
                landmark: 'Mũi Cà Mau · Đất Mũi · Bạc Liêu',
                questions: [
                    {
                        q: 'Mũi Cà Mau có ý nghĩa địa lý gì đặc biệt?',
                        image: 'images/ca-mau-1.jpg',
                        opts: ['Điểm cao nhất Việt Nam', 'Điểm cực Nam của Tổ quốc', 'Cảng biển lớn nhất', 'Đảo xa nhất'],
                        ans: 1,
                        explain: 'Mũi Cà Mau (Đất Mũi) là điểm cực Nam của Tổ quốc, biểu tượng thiêng liêng của Việt Nam!'
                    },
                    {
                        q: 'Nhà công tử Bạc Liêu (nay thuộc Cà Mau) nổi tiếng gắn với giai thoại nào?',
                        image: 'images/ca-mau-2.jpg',
                        opts: ['Ông quan thanh liêm', 'Công tử Bạc Liêu đốt tiền nấu trứng', 'Nhà khoa học vĩ đại', 'Vị tướng tài ba'],
                        ans: 1,
                        explain: 'Trần Trinh Huy (Công tử Bạc Liêu) nổi tiếng với giai thoại phung phí xa hoa, đốt tiền nấu trứng!'
                    },
                    {
                        q: 'Cà Mau nổi tiếng với hệ sinh thái rừng gì?',
                        image: 'images/ca-mau-3.jpg',
                        opts: ['Rừng thông', 'Rừng ngập mặn – VQG U Minh Hạ', 'Rừng tre', 'Rừng cao su'],
                        ans: 1,
                        explain: 'Rừng ngập mặn U Minh Hạ là hệ sinh thái đặc trưng, là "lá phổi xanh" vùng cực Nam Tổ quốc!'
                    },
                    {
                        q: 'Mũi Cà Mau là điểm cực nào của Việt Nam?',
                        image: 'images/ca-mau-4.jpg',
                        opts: ['Cực Bắc', 'Cực Đông', 'Cực Tây', 'Cực Nam'],
                        ans: 3,
                        explain: 'Mũi Cà Mau (Đất Mũi) là điểm cực Nam của đất liền Việt Nam, nằm ở xã Đất Mũi, huyện Ngọc Hiển.'
                    },
                    {
                        q: 'Rừng U Minh ở Cà Mau thuộc loại rừng gì?',
                        image: 'images/ca-mau-5.jpg',
                        opts: ['Rừng nhiệt đới', 'Rừng ngập mặn', 'Rừng tràm ngập nước ngọt', 'Rừng thông'],
                        ans: 2,
                        explain: 'Rừng U Minh Hạ ở Cà Mau là rừng tràm trên đất than bùn ngập nước ngọt, hệ sinh thái đặc trưng của vùng cực Nam.'
                    }

                ]
            }
        ]
    }
};

const FUN_FACTS = [
    'Việt Nam có hình chữ S, trải dài 1.650 km từ Bắc đến Nam!',
    'Việt Nam là nước xuất khẩu cà phê lớn thứ 2 thế giới!',
    'Áo dài Việt Nam đã trở thành trang phục nổi tiếng toàn cầu!',
    'Việt Nam có 54 dân tộc anh em cùng sinh sống!',
    'Vịnh Hạ Long được bầu chọn là kỳ quan thiên nhiên thế giới mới!',
    'Việt Nam có hơn 3.260 km đường bờ biển!',
    'Nhã nhạc cung đình Huế là Di sản Văn hóa Phi vật thể của UNESCO!',
    'Dân ca Quan họ Bắc Ninh được UNESCO công nhận năm 2009!',
    'Đờn ca tài tử Nam Bộ là Di sản Văn hóa Phi vật thể UNESCO!',
    'Phở Việt Nam được Time Magazine bình chọn là một trong những món ăn ngon nhất thế giới!',
    'Từ năm 2025, Việt Nam có 34 tỉnh thành sau khi sáp nhập từ 63 tỉnh!'
];
