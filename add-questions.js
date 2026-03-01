// Script to add 2 more questions per province to data.js
const fs = require('fs');
const path = require('path');

const NEW_QUESTIONS = {
  // ========== NORTH ==========
  'ha-noi': [
    { q:'Khu phố cổ Hà Nội nổi tiếng với đặc điểm gì?', image:'', opts:['Các tòa nhà cao tầng hiện đại','36 phố phường buôn bán theo nghề','Hệ thống kênh rạch chằng chịt','Nhiều biệt thự kiểu Pháp'], ans:1, explain:'Khu phố cổ Hà Nội gồm 36 phố phường, mỗi phố chuyên bán một mặt hàng như phố Hàng Bạc, Hàng Đào, Hàng Mã...' },
    { q:'Lễ hội nào ở Hà Nội diễn ra vào ngày mùng 5 tháng Giêng?', image:'', opts:['Lễ hội chùa Hương','Lễ hội Đống Đa','Lễ hội đền Hùng','Lễ hội Trung thu'], ans:1, explain:'Lễ hội Đống Đa diễn ra ngày mùng 5 Tết để kỷ niệm chiến thắng Ngọc Hồi - Đống Đa của vua Quang Trung năm 1789.' }
  ],
  'lao-cai': [
    { q:'Ruộng bậc thang Mù Cang Chải thuộc địa phận tỉnh nào?', image:'', opts:['Lào Cai','Yên Bái','Lai Châu','Hà Giang'], ans:0, explain:'Mù Cang Chải nằm ở Yên Bái nhưng vùng ruộng bậc thang nổi tiếng trải dài sang cả Lào Cai, đặc biệt ở Sa Pa.' },
    { q:'Dân tộc nào chiếm đông nhất ở Sa Pa, Lào Cai?', image:'', opts:['Kinh','Tày','H\'Mông','Thái'], ans:2, explain:'Người H\'Mông chiếm khoảng 52% dân số Sa Pa, là dân tộc đông nhất ở vùng cao này.' }
  ],
  'quang-ninh': [
    { q:'Vịnh Hạ Long có khoảng bao nhiêu hòn đảo đá vôi?', image:'', opts:['Khoảng 500','Khoảng 1.000','Khoảng 1.969','Khoảng 3.000'], ans:2, explain:'Vịnh Hạ Long có khoảng 1.969 hòn đảo lớn nhỏ, phần lớn là đảo đá vôi, tạo nên cảnh quan hùng vĩ độc đáo.' },
    { q:'Yên Tử ở Quảng Ninh được biết đến là gì?', image:'', opts:['Kinh đô cổ','Đất tổ của Phật giáo Trúc Lâm','Nơi phát tích nhà Trần','Cảng biển lớn nhất miền Bắc'], ans:1, explain:'Yên Tử là nơi vua Trần Nhân Tông từ bỏ ngai vàng lên tu hành, sáng lập thiền phái Trúc Lâm Yên Tử.' }
  ],
  'dien-bien': [
    { q:'Chiến dịch Điện Biên Phủ kéo dài bao nhiêu ngày?', image:'', opts:['36 ngày','46 ngày','56 ngày','66 ngày'], ans:2, explain:'Chiến dịch Điện Biên Phủ kéo dài 56 ngày đêm (13/3 – 7/5/1954), kết thúc bằng chiến thắng lịch sử.' },
    { q:'Hoa ban là biểu tượng của vùng nào ở Việt Nam?', image:'', opts:['Đồng bằng sông Hồng','Tây Bắc','Tây Nguyên','Đồng bằng sông Cửu Long'], ans:1, explain:'Hoa ban trắng là biểu tượng của vùng Tây Bắc, nở rộ vào tháng 3, gắn liền với văn hóa dân tộc Thái.' }
  ],
  'tuyen-quang': [
    { q:'Lễ hội Thành Tuyên ở Tuyên Quang nổi tiếng với hoạt động gì?', image:'', opts:['Đua thuyền','Rước đèn Trung thu khổng lồ','Đấu vật','Hát quan họ'], ans:1, explain:'Lễ hội Thành Tuyên tổ chức vào Trung thu hàng năm với các mô hình đèn lồng khổng lồ, được ví như "Lễ hội Carnival Việt Nam".' },
    { q:'Tuyên Quang từng là nơi diễn ra sự kiện lịch sử quan trọng nào?', image:'', opts:['Hội nghị Diên Hồng','Đại hội Đảng lần thứ II','Khởi nghĩa Lam Sơn','Cách mạng tháng 8 tại Hà Nội'], ans:1, explain:'Đại hội đại biểu toàn quốc lần thứ II của Đảng được tổ chức tại Tuyên Quang năm 1951, gọi là "Thủ đô kháng chiến".' }
  ],
  'cao-bang': [
    { q:'Thác Bản Giốc ở Cao Bằng nằm ở biên giới với nước nào?', image:'', opts:['Lào','Trung Quốc','Campuchia','Myanmar'], ans:1, explain:'Thác Bản Giốc nằm trên sông Quây Sơn, là thác nước tự nhiên lớn nhất Đông Nam Á, ở biên giới Việt-Trung.' },
    { q:'Hang Pác Bó ở Cao Bằng gắn liền với ai?', image:'', opts:['Vua Lý Thái Tổ','Hồ Chí Minh','Trần Hưng Đạo','Lê Lợi'], ans:1, explain:'Hang Pác Bó là nơi Bác Hồ sống và làm việc khi mới về nước năm 1941, cùng suối Lê-nin và núi Các Mác.' }
  ],
  'lang-son': [
    { q:'Đặc sản nào sau đây nổi tiếng nhất của Lạng Sơn?', image:'', opts:['Bún bò Huế','Vịt quay Lạng Sơn','Bún chả Hà Nội','Mì Quảng'], ans:1, explain:'Vịt quay Lạng Sơn nổi tiếng với lớp da giòn rụm, thịt mềm thấm gia vị, là đặc sản phải thử khi đến Lạng Sơn.' },
    { q:'Cửa khẩu quốc tế nào ở Lạng Sơn là một trong những cửa khẩu lớn nhất Việt Nam?', image:'', opts:['Cửa khẩu Móng Cái','Cửa khẩu Hữu Nghị','Cửa khẩu Lao Bảo','Cửa khẩu Mộc Bài'], ans:1, explain:'Cửa khẩu Hữu Nghị (Lạng Sơn) là cửa khẩu quốc tế quan trọng trên biên giới Việt Nam - Trung Quốc.' }
  ],
  'lai-chau': [
    { q:'Đèo Ô Quy Hồ nối Lai Châu với tỉnh nào?', image:'', opts:['Điện Biên','Sơn La','Lào Cai','Yên Bái'], ans:2, explain:'Đèo Ô Quy Hồ (còn gọi là đèo Hoàng Liên) dài khoảng 50 km, nối Lai Châu với Lào Cai, là một trong "tứ đại đỉnh đèo" miền Bắc.' },
    { q:'Lai Châu có khí hậu đặc trưng gì khác biệt so với các tỉnh Tây Bắc khác?', image:'', opts:['Mưa nhiều nhất cả nước','Nóng nhất miền Bắc vào mùa hè','Tuyết rơi quanh năm','Không có mùa đông'], ans:1, explain:'Lai Châu được gọi là "chảo lửa" của Tây Bắc vì địa hình thung lũng kín gió, mùa hè nhiệt độ có thể lên trên 40°C.' }
  ],
  'son-la': [
    { q:'Sơn La nổi tiếng với loại nông sản nào?', image:'', opts:['Cà phê','Chè','Sữa bò','Cả 3 đều đúng'], ans:3, explain:'Sơn La là vùng trồng cà phê Arabica, chè Shan Tuyết lớn, đồng thời có trang trại bò sữa Mộc Châu nổi tiếng.' },
    { q:'Cao nguyên Mộc Châu nổi tiếng với cảnh đẹp vào mùa nào?', image:'', opts:['Mùa hoa mận trắng (tháng 1-2)','Mùa hoa phượng (tháng 6)','Mùa lá đỏ (tháng 10)','Mùa hoa sen (tháng 7)'], ans:0, explain:'Mộc Châu đẹp nhất vào cuối đông đầu xuân khi hoa mận trắng nở rộ trên khắp các sườn đồi.' }
  ],
  'thai-nguyen': [
    { q:'Thái Nguyên được mệnh danh là gì?', image:'', opts:['Thủ đô gió ngàn','Thành phố Hoa','Đất Thép','Xứ sở sương mù'], ans:0, explain:'Thái Nguyên được gọi là "Thủ đô gió ngàn" từ thời kháng chiến chống Pháp vì là An toàn khu (ATK) của Trung ương.' },
    { q:'Hồ Núi Cốc ở Thái Nguyên gắn liền với truyền thuyết nào?', image:'', opts:['Truyền thuyết sông Hương','Chuyện tình Nàng Công - Chàng Cốc','Sự tích Hồ Gươm','Truyện Tấm Cám'], ans:1, explain:'Hồ Núi Cốc gắn với chuyện tình bi thương giữa nàng Công và chàng Cốc, một truyền thuyết dân gian Thái Nguyên.' }
  ],
  'phu-tho': [
    { q:'Giỗ Tổ Hùng Vương được tổ chức vào ngày nào âm lịch?', image:'', opts:['Mùng 1 tháng 1','Mùng 10 tháng 3','Rằm tháng 7','Mùng 5 tháng 5'], ans:1, explain:'Giỗ Tổ Hùng Vương diễn ra ngày mùng 10 tháng 3 âm lịch hàng năm, "Dù ai đi ngược về xuôi, nhớ ngày Giỗ Tổ mùng mười tháng ba".' },
    { q:'Hát Xoan Phú Thọ được UNESCO công nhận là gì?', image:'', opts:['Di sản thiên nhiên thế giới','Di sản văn hóa phi vật thể','Kỳ quan thế giới mới','Di tích lịch sử quốc gia'], ans:1, explain:'Hát Xoan Phú Thọ được UNESCO công nhận là Di sản văn hóa phi vật thể đại diện của nhân loại năm 2017.' }
  ],
  'bac-ninh': [
    { q:'Quan họ Bắc Ninh thường được hát theo hình thức nào?', image:'', opts:['Đơn ca','Hát đối đáp nam nữ','Hợp xướng','Hát kịch'], ans:1, explain:'Quan họ là lối hát đối đáp giữa "liền anh" (nam) và "liền chị" (nữ), thể hiện tình cảm giao duyên.' },
    { q:'Chùa Bút Tháp ở Bắc Ninh nổi tiếng với bức tượng gì?', image:'', opts:['Tượng Phật nằm','Tượng Quan Âm nghìn mắt nghìn tay','Tượng La Hán','Tượng Phật Di Lặc'], ans:1, explain:'Chùa Bút Tháp có bức tượng Quan Âm nghìn mắt nghìn tay bằng gỗ, là kiệt tác điêu khắc thế kỷ 17.' }
  ],
  'hung-yen': [
    { q:'Nhãn lồng là đặc sản nổi tiếng nhất của tỉnh nào?', image:'', opts:['Hà Nội','Bắc Giang','Hưng Yên','Nam Định'], ans:2, explain:'Nhãn lồng Hưng Yên nổi tiếng khắp cả nước với cùi dày, vị ngọt thơm đặc trưng, đã có từ hàng trăm năm.' },
    { q:'Hưng Yên là quê hương của vị danh nhân nào?', image:'', opts:['Nguyễn Du','Hoàng Hoa Thám','Nguyễn Trãi','Phạm Ngũ Lão'], ans:3, explain:'Phạm Ngũ Lão (1255-1320) quê Hưng Yên, là danh tướng nhà Trần, nổi tiếng với bài thơ "Thuật hoài".' }
  ],
  'hai-phong': [
    { q:'Hải Phòng được gọi là gì?', image:'', opts:['Thành phố Hoa Phượng Đỏ','Thành phố Ngàn Hoa','Thành phố Sương Mù','Thành phố Biển Xanh'], ans:0, explain:'Hải Phòng được gọi là "Thành phố Hoa Phượng Đỏ" vì hoa phượng vĩ nở đỏ rực khắp phố phường mỗi mùa hè.' },
    { q:'Đảo Cát Bà ở Hải Phòng được UNESCO công nhận là gì?', image:'', opts:['Di sản thiên nhiên thế giới','Khu dự trữ sinh quyển thế giới','Công viên địa chất toàn cầu','Kỳ quan thiên nhiên mới'], ans:1, explain:'Quần đảo Cát Bà được UNESCO công nhận là Khu dự trữ sinh quyển thế giới năm 2004.' }
  ],
  'ninh-binh': [
    { q:'Tràng An ở Ninh Bình được ví như gì?', image:'', opts:['Hạ Long trên cạn','Venice phương Đông','Đà Lạt mộng mơ','Paris phương Đông'], ans:0, explain:'Quần thể danh thắng Tràng An được ví là "Hạ Long trên cạn" với hệ thống hang động và sông ngòi giữa núi đá vôi.' },
    { q:'Cố đô Hoa Lư ở Ninh Bình là kinh đô của triều đại nào?', image:'', opts:['Nhà Lý','Nhà Đinh và Tiền Lê','Nhà Trần','Nhà Nguyễn'], ans:1, explain:'Hoa Lư là kinh đô đầu tiên của nhà nước phong kiến Việt Nam thống nhất dưới triều Đinh (968) và Tiền Lê (980).' }
  ],

  // ========== CENTRAL ==========
  'hue': [
    { q:'Kinh thành Huế được xây dựng dưới triều đại nào?', image:'', opts:['Nhà Lê','Nhà Trần','Nhà Nguyễn','Nhà Lý'], ans:2, explain:'Kinh thành Huế được xây dựng từ năm 1805 dưới thời vua Gia Long, triều Nguyễn – triều đại phong kiến cuối cùng của Việt Nam.' },
    { q:'Món bún bò Huế có đặc điểm gì nổi bật nhất?', image:'', opts:['Nước dùng trong veo','Nước dùng đậm đà với sả và ruốc','Ăn với nước mắm pha loãng','Không có rau sống đi kèm'], ans:1, explain:'Bún bò Huế đặc trưng với nước dùng nấu từ xương bò, sả, ruốc (mắm tôm), tạo vị cay nồng đậm đà khó quên.' }
  ],
  'da-nang': [
    { q:'Cầu Vàng (Golden Bridge) ở Đà Nẵng nổi tiếng với hình ảnh gì?', image:'', opts:['Hai bàn tay đá khổng lồ nâng cầu','Rồng phun lửa','Cầu quay trên sông Hàn','Đèn lồng treo dọc cầu'], ans:0, explain:'Cầu Vàng tại Bà Nà Hills nổi tiếng thế giới với hai bàn tay đá khổng lồ như đang nâng đỡ cây cầu giữa mây trời.' },
    { q:'Ngũ Hành Sơn ở Đà Nẵng gồm mấy ngọn núi?', image:'', opts:['3 ngọn','5 ngọn','7 ngọn','9 ngọn'], ans:1, explain:'Ngũ Hành Sơn gồm 5 ngọn núi đá vôi: Kim, Mộc, Thủy, Hỏa, Thổ – tượng trưng cho ngũ hành trong triết học phương Đông.' }
  ],
  'khanh-hoa': [
    { q:'Nha Trang thuộc tỉnh Khánh Hòa được mệnh danh là gì?', image:'', opts:['Thành phố biển xinh đẹp nhất Đông Nam Á','Hòn ngọc Viễn Đông','Thiên đường nghỉ dưỡng nhiệt đới','Cả A và C'], ans:0, explain:'Nha Trang được mệnh danh là "Thành phố biển xinh đẹp nhất Đông Nam Á" với bãi biển dài, nước trong xanh.' },
    { q:'Tháp Bà Ponagar ở Khánh Hòa là di tích của nền văn hóa nào?', image:'', opts:['Văn hóa Đông Sơn','Văn hóa Champa','Văn hóa Óc Eo','Văn hóa Sa Huỳnh'], ans:1, explain:'Tháp Bà Ponagar là quần thể đền tháp Champa xây từ thế kỷ 7-12, thờ nữ thần Ponagar của người Chăm.' }
  ],
  'dak-lak': [
    { q:'Lễ hội Cồng chiêng Tây Nguyên được UNESCO công nhận năm nào?', image:'', opts:['2003','2005','2008','2010'], ans:1, explain:'Không gian văn hóa Cồng chiêng Tây Nguyên được UNESCO công nhận là Kiệt tác truyền khẩu và Di sản phi vật thể năm 2005.' },
    { q:'Đắk Lắk là thủ phủ trồng loại cây nông sản nào?', image:'', opts:['Chè','Cao su','Cà phê','Hồ tiêu'], ans:2, explain:'Đắk Lắk là tỉnh trồng cà phê lớn nhất Việt Nam, chiếm khoảng 30% sản lượng cà phê cả nước.' }
  ],
  'quang-tri': [
    { q:'Thành Cổ Quảng Trị là chứng tích của sự kiện nào?', image:'', opts:['Chiến tranh chống Pháp','81 ngày đêm chiến đấu mùa hè 1972','Khởi nghĩa Lam Sơn','Trận Bạch Đằng'], ans:1, explain:'Thành Cổ Quảng Trị là nơi diễn ra 81 ngày đêm chiến đấu ác liệt mùa hè 1972, trở thành biểu tượng anh hùng.' },
    { q:'Cầu Hiền Lương bắc qua sông Bến Hải từng là ranh giới gì?', image:'', opts:['Biên giới Việt-Lào','Giới tuyến quân sự tạm thời chia cắt 2 miền','Ranh giới miền Trung-miền Nam','Đường phân chia vùng kinh tế'], ans:1, explain:'Cầu Hiền Lương trên sông Bến Hải (vĩ tuyến 17) là giới tuyến quân sự tạm thời chia cắt hai miền Nam-Bắc từ 1954-1975.' }
  ],
  'thanh-hoa': [
    { q:'Thành Nhà Hồ ở Thanh Hóa được UNESCO công nhận là gì?', image:'', opts:['Di sản thiên nhiên','Di sản văn hóa thế giới','Khu dự trữ sinh quyển','Công viên địa chất'], ans:1, explain:'Thành Nhà Hồ được UNESCO công nhận là Di sản văn hóa thế giới năm 2011, xây bằng đá nguyên khối vào năm 1397.' },
    { q:'Thanh Hóa được gọi là gì trong lịch sử?', image:'', opts:['Đất Thang Mộc','Đất học','Đất Tổ','Đất Thần Kinh'], ans:0, explain:'Thanh Hóa gắn với tên gọi "Đất Thang Mộc" vì là nơi phát tích nhiều triều đại như Tiền Lê, Hậu Lê, nhà Hồ, chúa Trịnh.' }
  ],
  'nghe-an': [
    { q:'Nghệ An là quê hương của ai?', image:'', opts:['Đại tướng Võ Nguyên Giáp','Chủ tịch Hồ Chí Minh','Vua Quang Trung','Nguyễn Du'], ans:1, explain:'Chủ tịch Hồ Chí Minh sinh ngày 19/5/1890 tại làng Hoàng Trù (Kim Liên), huyện Nam Đàn, tỉnh Nghệ An.' },
    { q:'Vườn quốc gia Pù Mát ở Nghệ An được biết đến vì điều gì?', image:'', opts:['Có đỉnh núi cao nhất Việt Nam','Khu dự trữ sinh quyển thế giới','Nơi có nhiều thác nước nhất','Vùng trồng lúa lớn nhất'], ans:1, explain:'Vườn quốc gia Pù Mát được UNESCO công nhận là Khu dự trữ sinh quyển thế giới, bảo tồn nhiều loài động thực vật quý hiếm.' }
  ],
  'ha-tinh': [
    { q:'Hà Tĩnh là quê hương của đại thi hào nào?', image:'', opts:['Hồ Xuân Hương','Nguyễn Du','Cao Bá Quát','Nguyễn Trãi'], ans:1, explain:'Đại thi hào Nguyễn Du (1766-1820) quê ở Tiên Điền, Nghi Xuân, Hà Tĩnh – tác giả "Truyện Kiều" bất hủ.' },
    { q:'Khu kinh tế Vũng Áng ở Hà Tĩnh nổi tiếng trong lĩnh vực nào?', image:'', opts:['Du lịch biển','Công nghiệp nặng và cảng biển','Nông nghiệp','Khai thác dầu khí'], ans:1, explain:'Khu kinh tế Vũng Áng là trung tâm công nghiệp nặng lớn ở miền Trung với cảng nước sâu Sơn Dương.' }
  ],
  'quang-ngai': [
    { q:'Đảo Lý Sơn ở Quảng Ngãi nổi tiếng với đặc sản gì?', image:'', opts:['Muối ớt','Tỏi Lý Sơn','Nước mắm','Mực một nắng'], ans:1, explain:'Tỏi Lý Sơn nổi tiếng cả nước nhờ trồng trên đất ba-zan núi lửa, có vị cay thơm đặc biệt và giá trị dinh dưỡng cao.' },
    { q:'Quảng Ngãi gắn liền với đội hùng binh nào trong lịch sử?', image:'', opts:['Hải đội Hoàng Sa','Đội quân Tây Sơn','Nghĩa quân Lam Sơn','Thủy quân Trần Khánh Dư'], ans:0, explain:'Hải đội Hoàng Sa xuất phát từ Quảng Ngãi (đảo Lý Sơn), thực thi chủ quyền trên quần đảo Hoàng Sa từ thời chúa Nguyễn.' }
  ],
  'gia-lai': [
    { q:'Biển Hồ (T\'Nưng) ở Gia Lai có đặc điểm gì?', image:'', opts:['Hồ nước mặn','Hồ nước ngọt trên miệng núi lửa','Hồ nhân tạo lớn nhất Tây Nguyên','Hồ có thủy triều'], ans:1, explain:'Biển Hồ T\'Nưng là hồ nước ngọt tự nhiên trên miệng núi lửa cổ, được mệnh danh là "đôi mắt Pleiku".' },
    { q:'Gia Lai nổi tiếng với loại nhạc cụ truyền thống nào?', image:'', opts:['Đàn bầu','Đàn tranh','Cồng chiêng','Sáo trúc'], ans:2, explain:'Cồng chiêng là nhạc cụ linh thiêng của các dân tộc Tây Nguyên, đặc biệt người Jrai và Bahnar ở Gia Lai.' }
  ],
  'lam-dong': [
    { q:'Đà Lạt ở Lâm Đồng được người Pháp xây dựng với mục đích gì?', image:'', opts:['Khai thác mỏ','Nơi nghỉ mát (station climatique)','Căn cứ quân sự','Trung tâm thương mại'], ans:1, explain:'Bác sĩ Alexandre Yersin phát hiện Đà Lạt năm 1893. Người Pháp xây dựng thành trạm nghỉ mát nhờ khí hậu mát mẻ quanh năm.' },
    { q:'Đà Lạt được gọi là thành phố gì?', image:'', opts:['Thành phố Hoa','Thành phố Sương Mù','Thành phố Ngàn Hoa','Cả A, B và C đều đúng'], ans:3, explain:'Đà Lạt có nhiều biệt danh: "Thành phố Hoa", "Thành phố Sương Mù", "Thành phố Ngàn Hoa", "Thành phố Mùa Xuân".' }
  ],

  // ========== SOUTH ==========
  'tp-hcm': [
    { q:'Dinh Độc Lập ở TP.HCM gắn liền với sự kiện lịch sử nào?', image:'', opts:['Ký kết Hiệp định Genève','Ngày giải phóng miền Nam 30/4/1975','Thành lập nước Việt Nam','Cách mạng tháng 8'], ans:1, explain:'Dinh Độc Lập là nơi xe tăng quân giải phóng húc đổ cổng sáng 30/4/1975, đánh dấu thống nhất đất nước.' },
    { q:'Chợ Bến Thành là biểu tượng của TP.HCM từ năm nào?', image:'', opts:['1870','1914','1945','1975'], ans:1, explain:'Chợ Bến Thành khánh thành năm 1914, là ngôi chợ lớn nổi tiếng nhất Sài Gòn, biểu tượng của thành phố.' }
  ],
  'can-tho': [
    { q:'Chợ nổi Cái Răng ở Cần Thơ họp trên sông nào?', image:'', opts:['Sông Tiền','Sông Hậu','Sông Cần Thơ','Sông Đồng Nai'], ans:2, explain:'Chợ nổi Cái Răng họp trên sông Cần Thơ từ sáng sớm, là chợ nổi lớn nhất miền Tây Nam Bộ.' },
    { q:'Cần Thơ được mệnh danh là gì?', image:'', opts:['Thủ phủ miền Tây','Tây Đô','Hòn ngọc Viễn Đông','Cả A và B'], ans:3, explain:'Cần Thơ được gọi là "Tây Đô" (thủ đô miền Tây) và "Thủ phủ miền Tây" vì là thành phố trung tâm vùng ĐBSCL.' }
  ],
  'an-giang': [
    { q:'Núi Sam ở An Giang nổi tiếng với ngôi miếu nào?', image:'', opts:['Miếu Bà Chúa Xứ','Miếu Ông Địa','Miếu Thiên Hậu','Miếu Ngũ Hành'], ans:0, explain:'Miếu Bà Chúa Xứ Núi Sam (Châu Đốc) là ngôi miếu linh thiêng nhất Nam Bộ, thu hút hàng triệu lượt khách mỗi năm.' },
    { q:'An Giang có rừng tràm nổi tiếng nào?', image:'', opts:['Rừng U Minh','Rừng Trà Sư','Rừng Cà Mau','Rừng Sác'], ans:1, explain:'Rừng tràm Trà Sư là khu rừng ngập nước đẹp nhất An Giang, là nơi cư trú của nhiều loài chim quý hiếm.' }
  ],
  'dong-thap': [
    { q:'Đồng Tháp nổi tiếng với loài hoa gì?', image:'', opts:['Hoa mai','Hoa sen','Hoa đào','Hoa phượng'], ans:1, explain:'Đồng Tháp được mệnh danh là "Đất Sen Hồng" vì có cánh đồng sen bạt ngàn, đẹp nhất vào mùa hè (tháng 6-8).' },
    { q:'Gò Tháp ở Đồng Tháp là di tích thuộc nền văn hóa nào?', image:'', opts:['Văn hóa Đông Sơn','Văn hóa Sa Huỳnh','Văn hóa Óc Eo','Văn hóa Champa'], ans:2, explain:'Gò Tháp là di tích văn hóa Óc Eo (thế kỷ 1-7), thuộc vương quốc Phù Nam cổ đại ở Nam Bộ.' }
  ],
  'dong-nai': [
    { q:'Khu Công nghiệp Biên Hòa ở Đồng Nai có ý nghĩa lịch sử gì?', image:'', opts:['Khu CN đầu tiên của Việt Nam','Khu CN lớn nhất Đông Nam Á','Nơi sản xuất ô tô đầu tiên','Khu CN xanh đầu tiên'], ans:0, explain:'Khu công nghiệp Biên Hòa 1 thành lập năm 1963, là khu công nghiệp đầu tiên của Việt Nam.' },
    { q:'Vườn quốc gia Cát Tiên ở Đồng Nai được UNESCO công nhận là gì?', image:'', opts:['Di sản thiên nhiên thế giới','Khu dự trữ sinh quyển thế giới','Công viên địa chất toàn cầu','Kỳ quan thiên nhiên'], ans:1, explain:'Vườn quốc gia Cát Tiên được UNESCO công nhận là Khu dự trữ sinh quyển thế giới năm 2001.' }
  ],
  'tay-ninh': [
    { q:'Tòa Thánh Cao Đài ở Tây Ninh là trung tâm của tôn giáo nào?', image:'', opts:['Phật giáo Hòa Hảo','Đạo Cao Đài','Thiên Chúa giáo','Đạo Tin Lành'], ans:1, explain:'Tòa Thánh Cao Đài ở Tây Ninh là trung tâm của đạo Cao Đài – tôn giáo nội sinh ra đời tại Việt Nam năm 1926.' },
    { q:'Núi Bà Đen ở Tây Ninh cao bao nhiêu mét?', image:'', opts:['586m','886m','986m','1.086m'], ans:2, explain:'Núi Bà Đen cao 986m, là ngọn núi cao nhất Nam Bộ, là điểm hành hương và du lịch tâm linh nổi tiếng.' }
  ],
  'vinh-long': [
    { q:'Vĩnh Long nổi tiếng với sản phẩm thủ công nào?', image:'', opts:['Gốm sứ Bát Tràng','Gạch gốm đỏ','Lụa tơ tằm','Đồ gỗ mỹ nghệ'], ans:1, explain:'Vĩnh Long nổi tiếng với nghề làm gạch gốm đỏ truyền thống, nhờ nguồn đất sét phù sa dồi dào từ sông Mekong.' },
    { q:'Cù lao nào ở Vĩnh Long thu hút du khách nhất?', image:'', opts:['Cù lao An Bình','Cù lao Thới Sơn','Cù lao Phụng','Cù lao Ông Hổ'], ans:0, explain:'Cù lao An Bình là điểm du lịch sinh thái nổi tiếng nhất Vĩnh Long với vườn trái cây và trải nghiệm miệt vườn sông nước.' }
  ],
  'ca-mau': [
    { q:'Mũi Cà Mau là điểm cực nào của Việt Nam?', image:'', opts:['Cực Bắc','Cực Đông','Cực Tây','Cực Nam'], ans:3, explain:'Mũi Cà Mau (Đất Mũi) là điểm cực Nam của đất liền Việt Nam, nằm ở xã Đất Mũi, huyện Ngọc Hiển.' },
    { q:'Rừng U Minh ở Cà Mau thuộc loại rừng gì?', image:'', opts:['Rừng nhiệt đới','Rừng ngập mặn','Rừng tràm ngập nước ngọt','Rừng thông'], ans:2, explain:'Rừng U Minh Hạ ở Cà Mau là rừng tràm trên đất than bùn ngập nước ngọt, hệ sinh thái đặc trưng của vùng cực Nam.' }
  ]
};

// Read the data.js file
const filePath = path.join(__dirname, '..', 'js', 'data.js');
let content = fs.readFileSync(filePath, 'utf8');

// For each province, find its questions array and append new questions
let modified = false;
const slugToProvince = {};

// Parse content to find each province block
for (const [slug, questions] of Object.entries(NEW_QUESTIONS)) {
    // Find the pattern: slug appears in data, then find its questions array closing bracket
    // We look for the last question's closing brace + the questions array closing bracket
    // Pattern: find "slug: 'SLUG'" then find the questions array end

    // Build the new questions string
    const newQStr = questions.map(q => {
        const optsStr = q.opts.map(o => `'${o.replace(/'/g, "\\'")}'`).join(', ');
        return `                    {\n                        q: '${q.q.replace(/'/g, "\\'")}',\n                        image: '${q.image}',\n                        opts: [${optsStr}],\n                        ans: ${q.ans},\n                        explain: '${q.explain.replace(/'/g, "\\'")}'\n                    }`;
    }).join(',\n');

    // Find the province by its slug in the data
    // Look for: slug: 'SLUG',
    const slugPattern = `slug: '${slug}'`;
    const slugIdx = content.indexOf(slugPattern);
    if (slugIdx === -1) {
        console.log(`WARNING: Could not find slug '${slug}' in data.js`);
        continue;
    }

    // From the slug position, find the "questions: [" opening
    const questionsStart = content.indexOf('questions: [', slugIdx);
    if (questionsStart === -1) {
        console.log(`WARNING: Could not find questions array for '${slug}'`);
        continue;
    }

    // Now find the matching closing bracket for the questions array
    // We need to count brackets
    let depth = 0;
    let questionsEnd = -1;
    for (let i = questionsStart + 'questions: ['.length; i < content.length; i++) {
        if (content[i] === '[') depth++;
        else if (content[i] === ']') {
            if (depth === 0) {
                questionsEnd = i;
                break;
            }
            depth--;
        }
    }

    if (questionsEnd === -1) {
        console.log(`WARNING: Could not find questions array end for '${slug}'`);
        continue;
    }

    // Insert the new questions before the closing bracket
    // Find the last } before the ]
    const beforeClose = content.lastIndexOf('}', questionsEnd);
    const insertPoint = beforeClose + 1;
    content = content.slice(0, insertPoint) + ',\n' + newQStr + '\n' + content.slice(insertPoint);
    modified = true;
    console.log(`Added ${questions.length} questions to '${slug}'`);
}

if (modified) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log('\nDone! All questions added.');
} else {
    console.log('No modifications made.');
}
