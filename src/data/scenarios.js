// Game Scenarios - Startup Life: Hanoi Version
// 12 tuần hành trình startup tại Hà Nội

export const SCENARIOS = [
  {
    week: 1,
    title: "Ngày Đầu Sau Layoff",
    location: "Phòng trọ Cầu Giấy",
    description:
      "Sáng thứ Hai. Bạn ngồi trên chiếc ghế xoay cũ kỹ, laptop mở, tài khoản ngân hàng hiện $5,000. Tin nhắn từ sếp cũ vẫn còn đó: 'Sorry Long, chúng tôi phải cắt giảm nhân sự.' Ngoài cửa sổ, tiếng xe máy Hà Nội ồn ào như thường ngày. Bạn có một ý tưởng về SaaS tool cho developers. Bước đi đầu tiên là gì?",
    choices: [
      {
        text: "Làm freelance ngay để có tiền dự phòng",
        flavor: "Bạn lên Upwork và Toptal, gửi proposal cho 5 client. Cuối tuần có $1,500 từ job fix bug cho startup Singapore.",
        impact: { money: 1500, health: -10, energy: -15, ethics: 0, productProgress: 0, quality: 0 }
      },
      {
        text: "Full focus xây MVP, tiết kiệm từng đồng",
        flavor: "Bạn code từ 8 giờ sáng đến 2 giờ đêm, ăn mì tôm, bỏ qua Facebook. Phòng trọ $150/tháng là đủ.",
        impact: { money: -800, health: -5, energy: -10, ethics: 10, productProgress: 15, quality: 10 }
      },
      {
        text: "Nghiên cứu thị trường — phỏng vấn 10 developer",
        flavor: "Bạn nhắn tin cho đồng nghiệp cũ, hẹn cà phê ở The Coffee House Cầu Giấy. 8/10 người xác nhận pain point bạn nghĩ đến là thật.",
        impact: { money: -300, health: 0, energy: -5, ethics: 5, productProgress: 5, quality: 5, customers: 1 }
      },
      {
        text: "Tìm co-founder chia sẻ gánh nặng",
        flavor: "Bạn đăng lên group Startup Vietnam. Minh — backend dev 5 năm kinh nghiệm — reply trong 2 tiếng. Bạn có người đồng hành.",
        impact: { money: 0, health: 5, energy: 10, ethics: 5, productProgress: 10, quality: 5 }
      }
    ]
  },
  {
    week: 2,
    title: "Chọn Tech Stack",
    location: "Cà phê Nhân — Phố Nhân",
    description:
      "Cốc cà phê trứng thứ ba trong ngày. Bạn cần chọn tech stack cho sản phẩm. Next.js đang hot nhưng bạn chỉ biết PHP/jQuery. Dùng đồ quen thì nhanh nhưng recruit sau này sẽ khó. Deadline tự đặt ra là cuối tháng.",
    choices: [
      {
        text: "PHP + jQuery — làm nhanh, ship sớm",
        flavor: "Code chạy ngay trong 3 ngày. Không đẹp nhưng functional. Bạn ship được demo sớm hơn 2 tuần.",
        impact: { money: 0, health: 0, energy: 5, ethics: 0, productProgress: 20, quality: -5 }
      },
      {
        text: "Học React + Next.js từ đầu",
        flavor: "3 ngày đầu stuck với Hydration Error. Đến ngày thứ 7, mọi thứ click. Code clean hơn nhiều.",
        impact: { money: -200, health: -15, energy: -20, ethics: 5, productProgress: 5, quality: 15 }
      },
      {
        text: "Thuê freelancer code frontend mới",
        flavor: "Bạn tìm trên Fiverr, trả $500 cho dev Đà Nẵng. Code ổn nhưng bạn không hiểu hết codebase của mình.",
        impact: { money: -1500, health: 0, energy: 10, ethics: -5, productProgress: 15, quality: 10 }
      },
      {
        text: "Mix: backend quen, frontend học dần",
        flavor: "Express.js backend bạn thuần thục. Frontend thì học từng component. Chậm hơn nhưng kiến thức tích lũy dần.",
        impact: { money: -100, health: -5, energy: -10, ethics: 0, productProgress: 12, quality: 8 }
      }
    ]
  },
  {
    week: 3,
    title: "Khách Hàng Đầu Tiên",
    location: "Toà nhà VP Bank Tower — Cầu Giấy",
    description:
      "Tin nhắn từ Quân — CEO một edtech startup nhỏ: 'Mình nghe Minh kể về tool của bạn. Có thể demo không? Tụi mình cần tính năng import CSV bulk.' MVP chưa xong, tính năng đó chưa có. Nhưng đây là cơ hội thật sự đầu tiên.",
    choices: [
      {
        text: "Hứa hẹn quá mức, nhận deal $2,000 trước",
        flavor: "Quân chuyển khoản. Nhưng khi nhận được tool thì anh ấy thất vọng vì tính năng CSV chưa có. Reputation bắt đầu lung lay.",
        impact: { money: 2000, health: -10, energy: -15, ethics: -20, productProgress: 5, quality: -10, customers: 1, satisfaction: -15 }
      },
      {
        text: "Từ chối lịch sự, focus vào MVP",
        flavor: "'Mình muốn deliver đúng thứ bạn cần. Cho tôi 3 tuần nữa.' Quân appreciate sự thẳng thắn và hứa sẽ quay lại.",
        impact: { money: 0, health: 0, energy: 0, ethics: 10, productProgress: 18, quality: 10 }
      },
      {
        text: "Chào giá $3,500 cho custom project",
        flavor: "Bạn làm việc 14 giờ/ngày trong 2 tuần, deliver đúng hạn. Quân hài lòng, giới thiệu thêm 2 startup khác.",
        impact: { money: 3500, health: -20, energy: -25, ethics: 5, productProgress: -5, quality: 0, customers: 1, satisfaction: 10 }
      },
      {
        text: "Offer beta miễn phí lấy feedback",
        flavor: "'Dùng thử 2 tuần, phản hồi thật lòng là đủ.' Quân đồng ý và trở thành beta tester nhiệt tình nhất.",
        impact: { money: 0, health: -5, energy: -10, ethics: 15, productProgress: 10, quality: 8, customers: 1, satisfaction: 20 }
      }
    ]
  },
  {
    week: 4,
    title: "Cảnh Báo Sức Khoẻ",
    location: "Phòng khám đa khoa — Đống Đa",
    description:
      "80 giờ làm việc mỗi tuần trong 3 tuần liên tiếp. Mắt mờ, đau vai gáy, mất ngủ. Bác sĩ nói: 'Anh cần nghỉ ngơi nghiêm túc.' Nhưng MVP chưa xong. $" + (5000 - 1500) + " còn lại. Áp lực từ mọi phía.",
    choices: [
      {
        text: "Nghỉ 1 tuần, đi Sapa reset đầu óc",
        flavor: "Bạn book vé tàu Hà Nội—Lào Cai. 5 ngày ở Sapa không mở laptop. Về Hà Nội, đầu óc clear hơn bao giờ hết.",
        impact: { money: -500, health: 40, energy: 50, ethics: 0, productProgress: 0, quality: 0 }
      },
      {
        text: "Tiếp tục grind, thêm caffeine",
        flavor: "3 lon Red Bull mỗi ngày. Code chạy nhưng quality giảm rõ rệt. Bạn push thêm được 25% progress nhưng phải trả giá.",
        impact: { money: -50, health: -25, energy: -20, ethics: -5, productProgress: 25, quality: -5 }
      },
      {
        text: "Áp dụng Deep Work — 6h focused/ngày",
        flavor: "Cal Newport method: sáng 8-11h code, chiều 2-5h review. Tối tắt máy. Hiệu suất tăng bất ngờ khi não được nghỉ.",
        impact: { money: -200, health: 15, energy: 10, ethics: 5, productProgress: 15, quality: 12 }
      },
      {
        text: "Tìm part-time job buổi sáng ổn định",
        flavor: "Dạy lập trình tại FPT Aptech buổi sáng, $1,800/tháng. Chiều code startup. Thu nhập ổn nhưng energy bị chia nhỏ.",
        impact: { money: 1800, health: -15, energy: -20, ethics: 0, productProgress: 5, quality: 0 }
      }
    ]
  },
  {
    week: 5,
    title: "Cơ Hội Freelance Bất Ngờ",
    location: "Toho — Hanoi Creative Hub",
    description:
      "Anh Đức từ agency Hà Nội liên hệ: 'Tụi mình cần dev gấp 2 tuần, $3,000. Anh làm không?' Nhưng bạn có demo meeting với 3 potential customers vào cuối tuần — cơ hội để chuyển beta users thành paying customers.",
    choices: [
      {
        text: "Nhận job freelance, hoãn demo",
        flavor: "Tiền vào tài khoản sáng hôm sau. Nhưng 2 trong 3 potential customers đã ký với competitor khác trong lúc bạn chờ.",
        impact: { money: 3000, health: -10, energy: -20, ethics: 0, productProgress: -5, quality: 0 }
      },
      {
        text: "Từ chối freelance, tập trung demo",
        flavor: "Demo thành công. 2/3 người ký trial $150/tháng. Revenue đầu tiên trong đời. Cảm giác không thể diễn tả bằng lời.",
        impact: { money: 0, health: -5, energy: -10, ethics: 5, productProgress: 20, quality: 15, customers: 1 }
      },
      {
        text: "Làm cả hai — thức đến 3 giờ sáng mỗi đêm",
        flavor: "7 đêm liên tiếp. Bạn deliver được nhưng ngã bệnh vào cuối tuần. Demo vẫn ổn nhờng adrenaline. Cơ thể trả giá.",
        impact: { money: 3000, health: -30, energy: -40, ethics: -5, productProgress: 10, quality: -10 }
      },
      {
        text: "Thương lượng làm part-time 20h/$1,500",
        flavor: "Anh Đức chấp nhận. Bạn làm sáng, demo chiều. Không quá tốt, không quá tệ — đủ để tồn tại.",
        impact: { money: 1500, health: -12, energy: -15, ethics: 0, productProgress: 12, quality: 5 }
      }
    ]
  },
  {
    week: 6,
    title: "MVP Xong Rồi — Giờ Sao?",
    location: "Sân thượng chung cư Cầu Giấy, 10 giờ đêm",
    description:
      "MVP hoàn thành sau 6 tuần. Bạn đứng trên sân thượng, ngắm đường vành đai 3 sáng đèn. Sản phẩm còn nhiều bugs và UI chưa đẹp, nhưng nó chạy được. Tiền bắt đầu cạn. Launch ngay hay polish thêm?",
    choices: [
      {
        text: "Launch ngay — ship it, fix it later",
        flavor: "Product Hunt ngày thứ Hai. 47 upvotes. 3 người sign up. 2 người report bug nghiêm trọng ngay hôm đó. Twitter bắt đầu có comments tiêu cực.",
        impact: { money: 0, health: -5, energy: -10, ethics: -10, productProgress: 5, quality: -15, customers: 2, satisfaction: -20 }
      },
      {
        text: "Polish thêm 2 tuần — làm đúng",
        flavor: "UX consultant người quen review giúp miễn phí. Redesign onboarding. Khi launch, retention rate ngày đầu đạt 73%.",
        impact: { money: -800, health: -10, energy: -15, ethics: 10, productProgress: 10, quality: 25 }
      },
      {
        text: "Freelance thêm để có tiền polish",
        flavor: "2 tuần freelance, $2,000 vào tài khoản. Sau đó dành toàn thời gian polish MVP. Mệt nhưng stable.",
        impact: { money: 2000, health: -15, energy: -25, ethics: 0, productProgress: 5, quality: 10 }
      },
      {
        text: "Invite-only beta cho early adopters",
        flavor: "Email 20 người từ waitlist. 'Bạn là một trong những người đầu tiên trải nghiệm.' 8 người activate, 5 người ở lại sau tuần đầu. Quality feedback vô giá.",
        impact: { money: 500, health: -5, energy: -8, ethics: 8, productProgress: 8, quality: 5, customers: 3, satisfaction: 15 }
      }
    ]
  },
  {
    week: 7,
    title: "Đối Thủ Xuất Hiện",
    location: "LinkedIn feed, 7 giờ sáng",
    description:
      "Bạn mở LinkedIn buổi sáng và thấy: 'Topcoder vừa launch tính năng mới gần giống sản phẩm của bạn, backed by $2M Series A.' Tim bạn dừng lại. Họ có team 10 người, budget marketing khổng lồ, và 50,000 user có sẵn.",
    choices: [
      {
        text: "Panic — pivot sang idea hoàn toàn mới",
        flavor: "Bạn bỏ 3 tuần code, xóa hết codebase. Nhưng idea mới không tốt hơn idea cũ. Bạn đã tự tay phá đi những gì mình xây dựng.",
        impact: { money: -500, health: -20, energy: -25, ethics: -10, productProgress: -30, quality: -20 }
      },
      {
        text: "Double down vào niche — Vietnamese developer market",
        flavor: "Họ global, bạn local. Bạn thêm tiếng Việt, hỗ trợ VNPay, tích hợp với các tool phổ biến ở VN. Niche community support mạnh.",
        impact: { money: -300, health: -5, energy: -10, ethics: 10, productProgress: 15, quality: 15, customers: 2, satisfaction: 10 }
      },
      {
        text: "Copy features tốt của họ về sản phẩm mình",
        flavor: "Bạn clone dashboard của họ. Users nhận ra, một số người post lên Twitter. Reputation bị ảnh hưởng. Ethics giảm mạnh.",
        impact: { money: 0, health: -10, energy: -15, ethics: -15, productProgress: 10, quality: 5 }
      },
      {
        text: "Focus vào customer service — thứ startup lớn không làm được",
        flavor: "Bạn reply mọi ticket trong 2 giờ, gọi video call với từng user tuần một lần. Users nói: 'Chưa thấy SaaS nào support tốt thế này.'",
        impact: { money: -200, health: 0, energy: -5, ethics: 15, productProgress: 5, quality: 10, customers: 2, satisfaction: 25 }
      }
    ]
  },
  {
    week: 8,
    title: "Revenue Đầu Tiên!",
    location: "Phở Bát Đàn — Hoàn Kiếm",
    description:
      "Tài khoản Stripe hiện $800 MRR. Bạn đứng xếp hàng chờ phở, nhìn vào điện thoại và cười một mình. Nhưng ngay lúc đó, Quân nhắn tin: 'Long ơi, system bị lỗi, export data không được. Tụi mình đang chạy campaign, cần fix gấp!'",
    choices: [
      {
        text: "Bỏ phở, về fix bug ngay lập tức",
        flavor: "30 phút sau bug được fix. Quân gửi lời cảm ơn và 5-star review. Cái phở nguội nhưng satisfaction của bạn không có giá nào mua được.",
        impact: { money: 800, health: -15, energy: -20, ethics: 15, productProgress: 0, quality: 15, satisfaction: 30 }
      },
      {
        text: "Hứa fix sau bữa ăn, xây thêm feature trước",
        flavor: "Quân chờ 3 tiếng. Lúc bạn fix xong thì campaign của anh ấy đã bị ảnh hưởng. Tin nhắn tiếp theo là yêu cầu refund.",
        impact: { money: 800, health: -5, energy: -10, ethics: -15, productProgress: 15, quality: -10, satisfaction: -15 }
      },
      {
        text: "Offer refund và xin lỗi thành thật",
        flavor: "'Tôi xin lỗi. Đây là refund đầy đủ. Tôi sẽ fix và email bạn kết quả.' Quân surprised — không phải startup nào cũng dám làm vậy.",
        impact: { money: 500, health: 0, energy: -5, ethics: 10, productProgress: 10, quality: 5, customers: -1, satisfaction: 10 }
      },
      {
        text: "Thuê dev freelance fix gấp — bạn ăn, họ code",
        flavor: "Bạn trả $300 cho dev quen biết. Bug fix trong 45 phút. Bạn ăn phở nóng và handle cùng lúc. Hiệu quả.",
        impact: { money: 300, health: -5, energy: 0, ethics: 5, productProgress: 10, quality: 10, satisfaction: 20 }
      }
    ]
  },
  {
    week: 9,
    title: "Scaling — Cơn Đau Tăng Trưởng",
    location: "Văn phòng tại nhà, 2 giờ sáng",
    description:
      "Users tăng gấp đôi trong 2 tuần. Server lag. Response time từ 200ms lên 3 giây. Users complain trên Twitter. AWS bill tháng này là $400 — gấp 4 lần tháng trước. Infrastructure cũ không đáp ứng được nữa.",
    choices: [
      {
        text: "Upgrade server ngay — tốn tiền nhưng cần thiết",
        flavor: "EC2 t3.medium lên t3.xlarge. Response time trở lại 180ms. Users hết complain. Bạn ngủ được cả đêm lần đầu tiên trong 2 tuần.",
        impact: { money: -1200, health: -5, energy: -10, ethics: 5, productProgress: 5, quality: 15, satisfaction: 20 }
      },
      {
        text: "Optimize code — tốn sức nhưng tiết kiệm tiền",
        flavor: "5 ngày refactor database queries, thêm Redis cache. Query time giảm 80%. Bill tháng sau chỉ $120. Nhưng bạn kiệt sức.",
        impact: { money: 0, health: -20, energy: -25, ethics: 10, productProgress: 0, quality: 20, satisfaction: 15 }
      },
      {
        text: "Tăng giá để giảm traffic lại",
        flavor: "Tăng 40% giá. 3 users cancel ngay. Revenue vẫn ổn nhưng cảm giác tệ. Một số users post Twitter complain.",
        impact: { money: 1500, health: 0, energy: 0, ethics: -10, productProgress: 0, quality: 0, customers: -2, satisfaction: -25 }
      },
      {
        text: "Tìm seed funding để giải quyết infrastructure",
        flavor: "Angel investor Ngọc Anh — founder thế hệ trước — invest $15,000 để đổi lấy 10% equity. Bạn có runway và mentorship.",
        impact: { money: 5000, health: -10, energy: -20, ethics: -5, productProgress: 10, quality: 10 }
      }
    ]
  },
  {
    week: 10,
    title: "Burnout Gõ Cửa",
    location: "Giường, 11 giờ sáng — không muốn dậy",
    description:
      "10 tuần. Bạn nhìn trần nhà 20 phút rồi mới ngồi dậy. Không còn hứng thú code. Mọi task đều cảm thấy nặng nề. Có 8 paying customers, $2,400 MRR, nhưng chưa profitable. Burnout thật sự đã đến.",
    choices: [
      {
        text: "Nghỉ ngơi hoàn toàn 1 tuần — không mở laptop",
        flavor: "Bạn đi Hội An 5 ngày. Đọc sách, ăn cao lầu, ngủ đủ 8 tiếng. Ngày thứ 4, ý tưởng feature mới bất ngờ xuất hiện khi đang ngắm phố.",
        impact: { money: -300, health: 45, energy: 50, ethics: 0, productProgress: 0, quality: 0 }
      },
      {
        text: "Bán startup cho competitor $8,000",
        flavor: "Topcoder mua lại code và userbase. Bạn nhận tiền và chữ ký. Nhẹ người. Nhưng trong lòng biết mình bỏ cuộc sớm.",
        impact: { money: 8000, health: 20, energy: 20, ethics: -20, productProgress: 0, quality: 0, customers: 0 }
      },
      {
        text: "Thuê Virtual Assistant hỗ trợ support",
        flavor: "Linh — sinh viên năm 4 RMIT — nhận job $400/tháng xử lý tickets. Bạn giải phóng được 3 tiếng mỗi ngày. Đủ để thở.",
        impact: { money: -600, health: 15, energy: 20, ethics: 5, productProgress: 8, quality: 5, satisfaction: 15 }
      },
      {
        text: "Push through — chỉ còn 2 tuần nữa là tháng 3",
        flavor: "Bạn grind tiếp. Code ra. Bug ít hơn. Nhưng bạn gắt với user hơn trong email. Một customer hỏi: 'Bạn có ổn không?'",
        impact: { money: 0, health: -30, energy: -35, ethics: -5, productProgress: 15, quality: 10 }
      }
    ]
  },
  {
    week: 11,
    title: "Make or Break",
    location: "HS Incubator — Hoàng Đạo Thúy",
    description:
      "Ngọc Anh giới thiệu bạn với nhóm Angel investors tại HS Incubator. 'Long, đây là cơ hội pitch $50K seed round. Nhưng nếu không raise được, bạn cần grow organic thêm 3 tháng nữa mới có thể tăng lương cho mình.' Bạn chọn con đường nào?",
    choices: [
      {
        text: "Chuẩn bị pitch deck — đặt cược vào funding",
        flavor: "2 tuần làm deck, 1h pitch, 3 tuần due diligence. Investors offer $30K for 20% equity. Thấp hơn kỳ vọng nhưng vẫn là runway 8 tháng.",
        impact: { money: -300, health: -15, energy: -20, ethics: 0, productProgress: 5, quality: 5 }
      },
      {
        text: "Focus organic — content marketing và community",
        flavor: "Bạn viết blog về developer tools, join Slack communities, guest post trên viblo.asia. 3 tuần sau, 4 inbound leads mà không tốn một đồng ads.",
        impact: { money: -200, health: -5, energy: -10, ethics: 10, productProgress: 10, quality: 10, customers: 3, satisfaction: 20 }
      },
      {
        text: "Chạy paid ads Google/Facebook aggressive",
        flavor: "$1,500 ads budget. 1,200 clicks, 8 trials, 3 conversions. CAC $500 với LTV $1,800. Unit economics dương nhưng vừa đủ.",
        impact: { money: -1500, health: -10, energy: -15, ethics: 0, productProgress: 5, quality: 0, customers: 5, satisfaction: 10 }
      },
      {
        text: "Build in public — chia sẻ hành trình trên Twitter/X",
        flavor: "Thread 'Từ layoff đến $2,400 MRR trong 10 tuần' viral 500 shares. 4 developers DM bạn muốn dùng thử. Hà Nội startup community bắt đầu biết tên bạn.",
        impact: { money: 0, health: -8, energy: -12, ethics: 12, productProgress: 8, quality: 8, customers: 4, satisfaction: 15 }
      }
    ]
  },
  {
    week: 12,
    title: "Tuần Cuối — Và Sau Đó?",
    location: "Cầu Long Biên, hoàng hôn",
    description:
      "Bạn đứng trên Cầu Long Biên nhìn về phía Tây Hồ. 12 tuần. Từ một người vừa bị lay off đến một founder đang điều hành startup thật sự. Bất kể con số success rate là bao nhiêu, bạn đã làm được điều mà 99% người chỉ nói mà không làm. Bước tiếp theo là gì?",
    choices: [
      {
        text: "Tiếp tục xây dựng — chặng đường mới bắt đầu",
        flavor: "Bạn mở laptop, tạo Q2 roadmap. Có 3 features users yêu cầu nhiều nhất. Hành trình thật sự mới chỉ bắt đầu.",
        impact: { money: 1000, health: -10, energy: -15, ethics: 10, productProgress: 15, quality: 15, customers: 3, satisfaction: 20 }
      },
      {
        text: "Pivot sang model mới dựa trên learning",
        flavor: "Data từ 12 tuần cho thấy rõ: users yêu thích tính năng X hơn Y. Bạn rebuild tập trung vào điểm mạnh. Táo bạo nhưng có cơ sở.",
        impact: { money: 0, health: -15, energy: -20, ethics: 5, productProgress: 10, quality: 10, customers: 2, satisfaction: 10 }
      },
      {
        text: "Consolidate — ổn định hoá, cải thiện sản phẩm hiện tại",
        flavor: "Fix all bugs, cải thiện UX, viết documentation đẹp. Churn rate giảm từ 15% xuống 4%. NPS tăng 40 điểm. Nền tảng vững chắc.",
        impact: { money: 500, health: 5, energy: 0, ethics: 15, productProgress: 10, quality: 25, satisfaction: 25 }
      },
      {
        text: "Series A — pitch với traction hiện tại",
        flavor: "Bạn book lịch với 5 VCs tại Hà Nội và Singapore. Deck đã sẵn sàng. Traction thật, team nhỏ nhưng solid. Cơ hội thật sự.",
        impact: { money: 2000, health: -12, energy: -18, ethics: 8, productProgress: 12, quality: 12, customers: 5, satisfaction: 18 }
      }
    ]
  }
];

// Random events có thể xảy ra bất kỳ tuần nào
export const RANDOM_EVENTS = [
  {
    id: 'power_cut',
    title: "Cúp Điện Đột Ngột",
    description: "Điện cúp lúc 2 giờ chiều. Laptop chưa save. 1 tiếng code bị mất.",
    impact: { money: 0, health: -5, energy: -10, ethics: 0, productProgress: -3, quality: 0 }
  },
  {
    id: 'coffee_friend',
    title: "Gặp Cố Vấn Bất Ngờ",
    description: "Cà phê sáng gặp anh Hoàng — CTO một unicorn. Anh ấy cho bạn 1 tiếng advice miễn phí.",
    impact: { money: 0, health: 5, energy: 10, ethics: 5, productProgress: 5, quality: 5 }
  },
  {
    id: 'traffic_jam',
    title: "Tắc Đường Kinh Hoàng",
    description: "Kẹt xe trên đường Nguyễn Trãi 2 tiếng. Nhưng bạn dùng thời gian đó nghe podcast và có ý tưởng mới.",
    impact: { money: 0, health: -3, energy: -5, ethics: 0, productProgress: 3, quality: 0 }
  },
  {
    id: 'viral_tweet',
    title: "Tweet Viral Không Ngờ",
    description: "Một tweet ngẫu nhiên về hành trình của bạn được RT 200 lần. 3 người DM muốn dùng sản phẩm.",
    impact: { money: 0, health: 5, energy: 10, ethics: 5, productProgress: 0, quality: 0, customers: 2, satisfaction: 10 }
  },
  {
    id: 'sick_day',
    title: "Bị Cảm Đột Ngột",
    description: "Sốt 38.5 độ. Uống thuốc, ngủ cả ngày. Cơ thể buộc bạn phải nghỉ.",
    impact: { money: -100, health: -15, energy: -20, ethics: 0, productProgress: 0, quality: 0 }
  },
  {
    id: 'landlord_discount',
    title: "Chủ Nhà Giảm Tiền Phòng",
    description: "Chủ nhà cũ thấy bạn khởi nghiệp vất vả, giảm thuê phòng 20% trong 2 tháng. 'Cô cổ vũ cháu!'",
    impact: { money: 200, health: 10, energy: 5, ethics: 5, productProgress: 0, quality: 0 }
  },
  {
    id: 'competitor_bug',
    title: "Competitor Gặp Sự Cố",
    description: "Topcoder bị outage 4 giờ. Users frustrated và tìm alternative. Đây là cơ hội vàng cho bạn.",
    impact: { money: 0, health: 0, energy: 10, ethics: 0, productProgress: 0, quality: 0, customers: 2, satisfaction: 5 }
  },
  {
    id: 'free_workspace',
    title: "Được Dùng Coworking Miễn Phí",
    description: "Toho Space offer 1 tháng miễn phí cho early-stage startup. Bạn có workspace đàng hoàng và network mới.",
    impact: { money: 300, health: 10, energy: 15, ethics: 0, productProgress: 5, quality: 0 }
  }
];

// Cinematic intro slides
export const INTRO_SLIDES = [
  {
    image: 'introStress',
    text: "Hà Nội, tháng Một. Long — developer 5 năm kinh nghiệm — đang chìm trong áp lực công việc và văn hoá 'ăn cơm tăng ca' tại công ty cũ."
  },
  {
    image: 'introMeeting',
    text: "Giữa lúc kiệt sức, anh nhận được project freelance từ Chi Thảo — chủ chuỗi thời trang 'Cô Thảo's Style'. Chị cần Chatbot AI xử lý hàng nghìn tin nhắn mỗi ngày."
  },
  {
    image: 'introBond',
    text: "Long giao hàng đúng hạn, vượt expectation. Chi Thảo trả $3,000 và mời bữa tối tại nhà hàng trên Hồ Tây. Đó là $3,000 đầu tiên và câu hỏi: 'Tại sao mình không tự làm cho mình?'"
  }
];
