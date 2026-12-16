import { DayChapter, Scenario } from '../types/game';

export const DAYS: DayChapter[] = [
  {
    day: 1,
    title: 'Ngày 1: Lớp học và những lời "đùa cho vui"',
    shortTitle: 'Lời đùa nơi lớp học',
    personaName: 'Minh Anh',
    personaRole: 'Học sinh THCS — Góc nhìn thứ nhất trong lớp học',
    personaSprite: 'minhanh_sad',
    wakeupBrief:
      'Hôm nay bạn thức dậy trong thân phận một nữ sinh có vóc dáng to cao, sau đó chứng kiến bạn nữ cùng lớp bị trêu chọc khiếm nhã. Giờ ra chơi tưởng chừng bình yên nhưng lại ẩn chứa những lời nói gây tổn thương.',
    sceneImage: 'assets/scenes/bg_classroom.png',
    scenarioIds: ['s1', 's2'],
  },
  {
    day: 2,
    title: 'Ngày 2: Đường về chiều muộn & chuyến xe buổi tối',
    shortTitle: 'An toàn trên đường về',
    personaName: 'Đạt & Bảo An',
    personaRole: 'Đồng hành cùng Lan tan trường & Bảo An đi xe công nghệ buổi tối',
    personaSprite: 'dat_calm',
    wakeupBrief:
      'Ngày thứ hai đưa bạn qua hai tình huống di chuyển thực tế: trong vai Đạt cùng bạn thân Lan đối diện kẻ lạ bám theo lúc chiều muộn, và trong vai Bảo An ngồi trên chuyến xe công nghệ lúc 20h30 tối khi tài xế bất ngờ rẽ vào đường vắng.',
    sceneImage: 'assets/scenes/bg_afternoon_street.png',
    scenarioIds: ['s3', 's4'],
  },
  {
    day: 3,
    title: 'Ngày 3: Góc khuất nơi công cộng & phòng thử đồ',
    shortTitle: 'Góc khuất nơi công cộng',
    personaName: 'Hà Vy',
    personaRole: 'Học sinh THPT — Di chuyển & mua sắm nơi công cộng',
    personaSprite: 'havy_determined',
    wakeupBrief:
      'Một ngày bạn đứng chờ xe buýt và ghé vào phòng thử đồ công cộng. Những không gian tưởng chừng bình thường nhất lại đòi hỏi sự tỉnh táo để bảo vệ quyền riêng tư của bản thân và cộng đồng.',
    sceneImage: 'assets/scenes/bg_bus_stop.png',
    scenarioIds: ['s5', 's6'],
  },
  {
    day: 4,
    title: 'Ngày 4: Miệt thị & quấy rối trên không gian mạng',
    shortTitle: 'An toàn không gian mạng',
    personaName: 'Gia Hân',
    personaRole: 'Học sinh THPT — Đối diện bạo lực mạng xã hội',
    personaSprite: 'havy_worried',
    wakeupBrief:
      'Trên các trang mạng xã hội, một bức ảnh bình thường cũng có thể kéo theo những bình luận miệt thị ngoại hình hoặc bị kẻ lạ lấy hình ảnh trái phép để bêu rếu, xúc phạm nhân phẩm.',
    sceneImage: 'assets/scenes/bg_bedroom_night.png',
    scenarioIds: ['s7', 's8'],
  },
  {
    day: 5,
    title: 'Ngày 5: Tin nhắn đe dọa & người lạ gõ cửa nhà',
    shortTitle: 'Khi ở nhà một mình',
    personaName: 'Thảo My',
    personaRole: 'Học sinh — Bảo vệ sự riêng tư lúc ở nhà một mình',
    personaSprite: 'havy_worried',
    wakeupBrief:
      'Từ tin nhắn đe dọa bằng ảnh chỉnh sửa trí tuệ nhân tạo trong phòng ngủ lúc nửa đêm, đến chiều cuối tuần ở nhà một mình học bài khi có người lạ mặc áo bảo hộ giục mở cổng.',
    sceneImage: 'assets/scenes/bg_bedroom_night.png',
    scenarioIds: ['s9', 's10'],
  },
  {
    day: 6,
    title: 'Ngày 6: Từ bữa cơm gia đình đến quán cà phê quen',
    shortTitle: 'Gia đình và bạn thân',
    personaName: 'Cái N. & Châu Anh',
    personaRole: 'Bảo vệ ranh giới trong gia đình & lắng nghe bạn thân Khánh Linh',
    personaSprite: 'minhanh_firm',
    wakeupBrief:
      'Áp lực đôi khi đến từ chính lời nhận xét vô tư trong bữa cơm gia đình có họ hàng, hoặc từ lời tâm sự hoảng sợ của người bạn thân Khánh Linh đang bị quấy rối qua tin nhắn.',
    sceneImage: 'assets/scenes/bg_family_dining.png',
    scenarioIds: ['s11', 's12'],
  },
  {
    day: 7,
    title: 'Ngày 7: Con ngõ tối và thang máy đóng kín',
    shortTitle: 'Ngõ tối và thang máy',
    personaName: 'Linh Chi',
    personaRole: 'Học sinh đi học thêm về muộn',
    personaSprite: 'lan_scared',
    wakeupBrief:
      'Ngày cuối cùng đặt bạn vào hai tình huống thử thách bản lĩnh tự vệ: bị kẻ biến thái đeo bám trong con ngõ tối muộn và bị chặn lối ra trong khoang thang máy đóng kín.',
    sceneImage: 'assets/scenes/bg_night_alley.png',
    scenarioIds: ['s13', 's14'],
  },
];

export const SCENARIOS: Scenario[] = [
  // ================= NGÀY 1 =================
  {
    id: 's1',
    number: 1,
    day: 1,
    title: 'Tình huống 1: Miệt thị ngoại hình',
    category: 'body_shaming',
    locationLabel: 'Trong lớp học — Giờ ra chơi',
    sceneImage: 'assets/scenes/bg_classroom.png',
    dialogueScene: 'assets/events/cg_s1_teasing_window.png',
    resolutionScene: 'assets/events/cg_s1_teacher_support.png',
    introSprite: 'minhanh_sad',
    hotspots: [
      {
        id: 's1_desk',
        label: 'Bàn học & Ba lô',
        x: 24,
        y: 72,
        observation:
          'Chiếc cặp sách đặt ngay ngắn bên bàn, bên cạnh là tập vở thể dục vừa mới phát.',
        innerThought:
          'Mỗi lần tới tiết thể dục hay giờ ra chơi, mình lại thấy tự ti trước ánh nhìn trêu chọc của nhóm bạn...',
        isClue: true,
      },
      {
        id: 's1_board',
        label: 'Bảng lớp & Bục giảng',
        x: 62,
        y: 34,
        observation:
          'Bục giảng có quyển sổ đầu bài. Cô giáo chủ nhiệm vừa ra hành lang ngay gần cửa lớp.',
        innerThought:
          'Nếu sự việc kéo dài và ảnh hưởng tới mình, mình luôn có thể chủ động tìm cô giáo để chia sẻ.',
        isClue: true,
      },
    ],
    introNarration:
      'Một bạn nữ có vóc dáng to cao. Trong giờ ra chơi, một nhóm bạn thường xuyên gọi bạn là “béo phì”, “nặng cân”, thậm chí đem cân nặng của bạn ra làm trò cười trước lớp. Ban đầu, bạn cố cười cho qua nhưng dần cảm thấy tự ti, ngại giao tiếp và không muốn tham gia các hoạt động tập thể.',
    dialogueLines: [
      {
        speaker: 'Hoàng',
        role: 'npc',
        avatarId: 'friend_male',
        sprite: 'peer_boy_smug',
        emotionLabel: 'Cợt nhả',
        stageSide: 'right',
        text: 'Ê, cậu lại tăng cân à? Nhìn dạo này tròn hơn trước nhiều đấy!',
      },
      {
        speaker: 'Ngọc',
        role: 'npc',
        avatarId: 'friend_female',
        sprite: 'peer_girl_teasing',
        emotionLabel: 'Trêu chọc',
        stageSide: 'right',
        text: 'Ha ha, đúng rồi! Chắc phải gọi là béo phì mới đúng!',
      },
      {
        speaker: 'Huy',
        role: 'npc',
        avatarId: 'friend_male',
        sprite: 'peer_boy_smug',
        emotionLabel: 'Chế giễu',
        stageSide: 'right',
        text: 'Không biết chạy thể dục có nổi không nữa. Cẩn thận làm gãy cân đấy!',
      },
      {
        speaker: 'Minh Anh',
        role: 'player',
        avatarId: 'player_female',
        sprite: 'minhanh_firm',
        emotionLabel: 'Không vui',
        stageSide: 'left',
        text: 'Các cậu đừng nói thế nữa được không? Tớ không thấy vui chút nào cả.',
      },
      {
        speaker: 'Ngọc',
        role: 'npc',
        avatarId: 'friend_female',
        sprite: 'peer_girl_teasing',
        emotionLabel: 'Phớt lờ',
        stageSide: 'right',
        text: 'Ôi, có thế thôi mà cũng giận à? Bọn tớ chỉ đùa thôi mà!',
      },
      {
        speaker: 'Hoàng',
        role: 'npc',
        avatarId: 'friend_male',
        sprite: 'peer_boy_smug',
        emotionLabel: 'Xem nhẹ',
        stageSide: 'right',
        text: 'Đúng rồi, đừng nhạy cảm quá chứ!',
      },
    ],
    choices: [
      {
        id: 'A',
        text: 'Mắng lại các bạn',
        points: 2,
        outcome: 'Có thể khiến mâu thuẫn trở nên căng thẳng hơn.',
        isOptimal: false,
        riskLevel: 'risky',
      },
      {
        id: 'B',
        text: 'Giả vờ không quan tâm và báo lại thầy cô',
        points: 10,
        outcome:
          'Hạn chế xung đột trực tiếp và nhận được sự hỗ trợ bên ngoài để giải quyết tình trạng bắt nạt.',
        isOptimal: true,
        riskLevel: 'safe',
      },
      {
        id: 'C',
        text: 'Mặc nhiều lớp quần áo để che đi khuyết điểm',
        points: 5,
        outcome: 'Gây nhiều bất tiện cho bản thân và không phải giải pháp lâu dài.',
        isOptimal: false,
        riskLevel: 'partial',
      },
      {
        id: 'D',
        text: 'Cười hùa theo để hòa nhập và không bị bắt nạt.',
        points: 0,
        outcome: 'Vẫn tiếp tục bị trêu chọc.',
        isOptimal: false,
        riskLevel: 'danger',
      },
    ],
    resolutionIntro:
      'Minh Anh chủ động tìm gặp cô giáo chủ nhiệm Thảo để trình bày sự việc.',
    resolutionDialogue: [
      {
        speaker: 'Minh Anh',
        role: 'player',
        avatarId: 'player_female',
        sprite: 'minhanh_sad',
        emotionLabel: 'Chia sẻ thật lòng',
        stageSide: 'left',
        text: 'Cô ơi, em có chuyện này muốn nói với cô. Dạo gần đây mấy bạn trong lớp cứ hay gọi em là béo phì, nặng cân rồi lấy cân nặng của em ra trêu trước lớp. Em thấy khó chịu lắm ạ.',
      },
      {
        speaker: 'Cô Thảo (GVCN)',
        role: 'ally',
        avatarId: 'teacher',
        sprite: 'teacher_kind',
        emotionLabel: 'Lắng nghe',
        stageSide: 'right',
        text: 'Sao em không nói với cô sớm hơn? Chuyện này xảy ra lâu chưa?',
      },
      {
        speaker: 'Minh Anh',
        role: 'player',
        avatarId: 'player_female',
        sprite: 'minhanh_sad',
        emotionLabel: 'Kể rõ sự việc',
        stageSide: 'left',
        text: 'Cũng được một thời gian rồi ạ. Lúc đầu em nghĩ chắc các bạn chỉ đùa thôi, nhưng ngày nào cũng nghe những lời như vậy nên em chẳng còn muốn nói chuyện hay tham gia hoạt động cùng các bạn nữa.',
      },
      {
        speaker: 'Cô Thảo (GVCN)',
        role: 'ally',
        avatarId: 'teacher',
        sprite: 'teacher_kind',
        emotionLabel: 'Ân cần bảo vệ',
        stageSide: 'right',
        text: 'Ừ, cô hiểu rồi. Cô sẽ nói chuyện với các bạn để tìm hiểu rõ hơn và nhắc nhở các bạn không được tiếp tục trêu chọc em như vậy. Nếu còn chuyện gì khiến em khó chịu, cứ nói với cô nhé.',
      },
      {
        speaker: 'Minh Anh',
        role: 'player',
        avatarId: 'player_female',
        sprite: 'minhanh_relieved',
        emotionLabel: 'Nhẹ nhõm',
        stageSide: 'left',
        text: 'Dạ, em cảm ơn cô ạ.',
      },
    ],
    knowledgeCard: {
      heading: 'Bảo vệ bản thân trước hành vi miệt thị ngoại hình',
      message:
        'Những lời trêu chọc về ngoại hình có thể gây tổn thương và ảnh hưởng đến sự tự tin của bạn. Bạn không cần phải thay đổi bản thân để làm hài lòng bất kỳ ai. Hãy chia sẻ sự việc với giáo viên, phụ huynh hoặc người đáng tin cậy để nhận được sự giúp đỡ. Đừng im lặng chịu đựng khi bị bắt nạt.',
      keyTips: [
        'Không tự trách bản thân hoặc ép mình hòa theo lời đùa gây tổn thương.',
        'Hạn chế đôi co nóng nảy làm mâu thuẫn căng thẳng hơn.',
        'Tìm giáo viên chủ nhiệm, phụ huynh hoặc người đáng tin cậy để được bảo vệ kịp thời.',
      ],
      sdgTag: 'Mục tiêu 10 — Giảm bất bình đẳng & Tôn trọng đa dạng',
    },
  },
  {
    id: 's2',
    number: 2,
    day: 1,
    title: 'Tình huống 2: Quấy rối học đường',
    category: 'school_harassment',
    locationLabel: 'Trong lớp học hoặc câu lạc bộ',
    sceneImage: 'assets/scenes/bg_classroom.png',
    dialogueScene: 'assets/events/cg_s2_club_harass.png',
    resolutionScene: 'assets/events/cg_s1_teacher_support.png',
    introSprite: 'lan_uncomfortable',
    hotspots: [
      {
        id: 's2_window',
        label: 'Góc bàn cạnh cửa sổ',
        x: 28,
        y: 44,
        observation:
          'Một bạn nữ đang thu dọn sách vở, nét mặt khó chịu khi có bạn nam cố tình đứng chặn sát gần bàn.',
        innerThought:
          'Bạn nữ đã từ chối nhiều lần rồi nhưng người kia vẫn gặng hỏi và xem như chuyện đùa...',
        isClue: true,
      },
      {
        id: 's2_bag',
        label: 'Khu vực sinh hoạt chung',
        x: 74,
        y: 65,
        observation:
          'Xung quanh có các bạn khác và ngay ngoài hành lang có phòng giáo viên trực.',
        innerThought:
          'Nếu có người chứng kiến lên tiếng đúng mực, bạn nữ sẽ không phải chịu đựng một mình.',
        isClue: true,
      },
    ],
    introNarration:
      'Một bạn nam thường xuyên có những lời nói khiếm nhã với bạn nữ cùng lớp, cố tình trêu chọc, tiếp cận dù bạn nữ đã thể hiện sự không thoải mái. Khi bạn nữ phản đối, người đó lại nói rằng “đùa thôi mà” hoặc “có gì đâu mà nghiêm trọng”.',
    dialogueLines: [
      {
        speaker: 'Tuấn',
        role: 'npc',
        avatarId: 'stranger',
        sprite: 'peer_boy_smug',
        emotionLabel: 'Cợt nhả',
        stageSide: 'right',
        text: 'Hôm nay trông cậu xinh thế, cho tớ xin số điện thoại đi!',
      },
      {
        speaker: 'Thư',
        role: 'ally',
        avatarId: 'friend_female',
        sprite: 'lan_uncomfortable',
        emotionLabel: 'Từ chối rõ ràng',
        stageSide: 'left',
        text: 'Không, tớ không muốn. Cậu đừng hỏi nữa.',
      },
      {
        speaker: 'Tuấn',
        role: 'npc',
        avatarId: 'stranger',
        sprite: 'peer_boy_smug',
        emotionLabel: 'Tiếp tục ép',
        stageSide: 'right',
        text: 'Làm gì mà khó tính thế? Cho xin số thôi mà. Hay là cậu ngại tớ?',
      },
      {
        speaker: 'Thư',
        role: 'ally',
        avatarId: 'friend_female',
        sprite: 'lan_scared',
        emotionLabel: 'Căng thẳng',
        stageSide: 'left',
        text: 'Tớ đã bảo không rồi mà. Cậu đừng đứng gần tớ như thế nữa.',
      },
      {
        speaker: 'Tuấn',
        role: 'npc',
        avatarId: 'stranger',
        sprite: 'peer_boy_smug',
        emotionLabel: 'Xem nhẹ',
        stageSide: 'right',
        text: 'Ôi, đùa tí thôi mà. Có gì đâu mà phải căng!',
      },
    ],
    choices: [
      {
        id: 'A',
        text: 'Cười theo để không khí lớp học vui vẻ hơn.',
        points: 0,
        outcome:
          'Khiến bạn nữ cảm thấy không được tôn trọng, đồng thời vô tình cổ súy hành vi quấy rối.',
        isOptimal: false,
        riskLevel: 'danger',
      },
      {
        id: 'B',
        text: 'Khuyên bạn nữ bỏ qua vì hai người vẫn là bạn cùng lớp.',
        points: 2,
        outcome:
          'Bạn nữ phải tiếp tục chịu đựng sự việc và cảm thấy không được bảo vệ.',
        isOptimal: false,
        riskLevel: 'risky',
      },
      {
        id: 'C',
        text: 'Lên tiếng yêu cầu dừng hành vi nếu an toàn, hỗ trợ bạn nữ và báo giáo viên khi cần.',
        points: 10,
        outcome:
          'Giúp ngăn chặn hành vi quấy rối, thể hiện sự ủng hộ với bạn nữ và giúp bạn nhận được sự hỗ trợ cần thiết.',
        isOptimal: true,
        riskLevel: 'safe',
      },
      {
        id: 'D',
        text: 'Đăng bài lên mạng xã hội để mọi người cùng chỉ trích bạn nam.',
        points: 5,
        outcome:
          'Có thể khiến sự việc trở nên phức tạp hơn, gây tranh cãi và ảnh hưởng đến quyền riêng tư của những người liên quan.',
        isOptimal: false,
        riskLevel: 'partial',
      },
    ],
    resolutionIntro:
      'Lúc này, Minh Anh chứng kiến sự việc và quyết định lên tiếng. Sau đó, Minh Anh ở lại hỗ trợ Thư và cùng bạn tìm đến giáo viên để trình bày sự việc.',
    resolutionDialogue: [
      {
        speaker: 'Minh Anh',
        role: 'player',
        avatarId: 'player_female',
        sprite: 'minhanh_firm',
        emotionLabel: 'Kiên quyết',
        stageSide: 'left',
        text: 'Bạn ấy đã nói không muốn rồi mà. Cậu đừng tiếp tục làm phiền bạn ấy nữa.',
      },
      {
        speaker: 'Tuấn',
        role: 'npc',
        avatarId: 'stranger',
        sprite: 'peer_boy_smug',
        emotionLabel: 'Khó chịu',
        stageSide: 'right',
        text: 'Chuyện của bọn tớ, cậu xen vào làm gì?',
      },
      {
        speaker: 'Thư',
        role: 'ally',
        avatarId: 'friend_female',
        sprite: 'lan_uncomfortable',
        emotionLabel: 'Dứt khoát',
        stageSide: 'left',
        text: 'Không, tớ cũng không thoải mái với cách cậu nói chuyện và hành động như vậy. Tớ muốn cậu dừng lại.',
      },
      {
        speaker: 'Minh Anh',
        role: 'player',
        avatarId: 'player_female',
        sprite: 'minhanh_firm',
        emotionLabel: 'Bảo vệ bạn',
        stageSide: 'left',
        text: 'Bạn ấy đã nói rõ rồi đấy. Nếu cậu vẫn tiếp tục thì bọn tớ sẽ báo với giáo viên.',
      },
    ],
    knowledgeCard: {
      heading: 'Ngăn chặn hành vi quấy rối học đường và bảo vệ bạn bè',
      message:
        'Đừng xem những lời nói hoặc hành vi khiến người khác khó chịu là trò đùa vô hại. Hãy lên tiếng khi có thể, hỗ trợ người bị quấy rối và báo với giáo viên hoặc người có trách nhiệm khi cần thiết. Tôn trọng ranh giới cá nhân và không đổ lỗi cho người bị quấy rối.',
      keyTips: [
        'Không cười hùa theo hay cổ vũ cho lời nói “đùa thôi mà” gây khó chịu.',
        'Lên tiếng dứt khoát khi an toàn, đứng về phía người bị quấy rối.',
        'Không tự ý bóc phốt trên mạng xã hội gây ảnh hưởng quyền riêng tư; hãy báo giáo viên hoặc người có trách nhiệm.',
      ],
      sdgTag: 'Mục tiêu 4 & 5 — Môi trường học đường an toàn & Bình đẳng giới',
    },
  },

  // ================= NGÀY 2 =================
  {
    id: 's3',
    number: 3,
    day: 2,
    title: 'Tình huống 3: Người quen gặp tình huống quấy rối',
    category: 'street_harassment',
    locationLabel: 'Buổi chiều muộn — Đoạn đường vắng từ trường về nhà',
    sceneImage: 'assets/scenes/bg_afternoon_street.png',
    dialogueScene: 'assets/events/cg_s3_street_stalker.png',
    resolutionScene: 'assets/events/cg_s4_convenience_safe.png',
    introSprite: 'lan_scared',
    hotspots: [
      {
        id: 's3_store',
        label: 'Cửa hàng tiện lợi sáng đèn',
        x: 84,
        y: 48,
        observation:
          'Phía trước có một cửa hàng tiện lợi đang bật đèn sáng trưng, bên trong có nhân viên bảo vệ và người qua lại.',
        innerThought:
          'Nếu cần cắt đuôi người lạ, nơi đông người và sáng đèn ngay phía trước là điểm trú ẩn an toàn nhất.',
        isClue: true,
      },
      {
        id: 's3_sidewalk',
        label: 'Đoạn vỉa hè vắng người',
        x: 28,
        y: 72,
        observation:
          'Đoạn đường chiều muộn khá thưa người, một chiếc xe máy lạ đang chạy chầm chậm áp sát phía sau hai bạn.',
        innerThought:
          'Lan đang nắm chặt quai cặp vì hoảng sợ. Mình phải giữ bình tĩnh cho cả hai.',
        isClue: true,
      },
    ],
    introNarration:
      'Người chơi và một bạn nữ cùng lớp (Lan) đang đi bộ cùng nhau trên vỉa hè. Đoạn đường lúc này khá thưa người qua lại. Bỗng nhiên, một người đàn ông lạ mặt đi xe máy chầm chậm áp sát, liên tục buông lời khiếm nhã, nhận xét về ngoại hình của Lan và cố tình bám theo phía sau hai bạn.',
    dialogueLines: [
      {
        speaker: 'Kẻ lạ mặt',
        role: 'npc',
        avatarId: 'stranger',
        sprite: 'stranger_creepy',
        emotionLabel: 'Khiếm nhã',
        stageSide: 'right',
        text: 'Em gái đi đâu mà vội thế? Trông xinh xắn thế này để anh chở về cho đỡ mỏi chân nào!',
      },
      {
        speaker: 'Lan',
        role: 'ally',
        avatarId: 'friend_female',
        sprite: 'lan_scared',
        emotionLabel: 'Hoảng sợ',
        stageSide: 'left',
        text: 'Đạt ơi... ông ấy cứ đi theo bọn mình mãi. Mình sợ quá, giờ phải làm sao bây giờ?',
      },
      {
        speaker: 'Đạt (Suy nghĩ)',
        role: 'thought',
        avatarId: 'thought',
        sprite: 'dat_calm',
        emotionLabel: 'Cảnh giác',
        stageSide: 'left',
        text: 'Người này trông rất khả nghi và cố tình bám theo bọn mình suốt một đoạn dài rồi. Lan đang rất hoảng loạn. Nếu xử lý không khéo có thể khiến hắn kích động hoặc gây nguy hiểm cho cả hai. Mình nên làm gì lúc này?',
      },
      {
        speaker: 'Kẻ lạ mặt',
        role: 'npc',
        avatarId: 'stranger',
        sprite: 'stranger_creepy',
        emotionLabel: 'Áp sát & cười cợt',
        stageSide: 'right',
        text: 'Làm gì mà căng thẳng thế em, anh trêu tí thôi mà, lên xe đi!',
      },
    ],
    choices: [
      {
        id: 'A',
        text: 'Giữ bình tĩnh, kéo bạn di chuyển nhanh vào khu vực đông người (cửa hàng tiện lợi, chốt bảo vệ) và gọi người thân đến đón.',
        points: 10,
        outcome:
          'Đảm bảo an toàn cho cả hai, cắt đứt sự bám đuổi và nhận được sự hỗ trợ kịp thời.',
        isOptimal: true,
        riskLevel: 'safe',
      },
      {
        id: 'B',
        text: 'Đứng lại tranh cãi gay gắt, yêu cầu người đó giải thích tại sao lại có hành vi khiếm nhã như vậy.',
        points: 0,
        outcome:
          'Dễ khiến đối tượng bị kích động, dẫn đến hành vi hung hãn và gây nguy hiểm trực tiếp.',
        isOptimal: false,
        riskLevel: 'danger',
      },
      {
        id: 'C',
        text: 'Cười trừ cho qua chuyện vì nghĩ người đó chỉ đang đùa cợt vô hại rồi tiếp tục đi bộ bình thường.',
        points: 2,
        outcome:
          'Gián tiếp dung túng cho hành vi quấy rối, tạo cơ hội để kẻ xấu tiếp tục bám theo.',
        isOptimal: false,
        riskLevel: 'risky',
      },
      {
        id: 'D',
        text: 'Bảo bạn tự giải quyết vì cho rằng đó là chuyện riêng của bạn ấy, còn mình thì đi thẳng về trước.',
        points: 0,
        outcome:
          'Khiến bạn rơi vào tình thế đơn độc, hoảng loạn và dễ gặp nguy hiểm nghiêm trọng hơn.',
        isOptimal: false,
        riskLevel: 'danger',
      },
    ],
    resolutionIntro:
      'Đạt hít một hơi thật sâu để giữ bình tĩnh, khẽ ra hiệu cho Lan không nhìn lại hay đôi co với kẻ lạ mặt, nhanh chóng dẫn Lan rẽ vào cửa hàng tiện lợi sáng đèn và nhờ chú Hùng bảo vệ để ý giúp rồi gọi phụ huynh ra đón. Thấy hai bạn đã vào nơi đông người và có trợ giúp, kẻ lạ mặt đành rồ ga bỏ đi.',
    resolutionDialogue: [
      {
        speaker: 'Đạt',
        role: 'player',
        avatarId: 'player_male',
        sprite: 'dat_protective',
        emotionLabel: 'Bình tĩnh dẫn lối',
        stageSide: 'left',
        text: 'Bình tĩnh nhé Lan, đừng quay lại nhìn ông ta. Bọn mình vào cửa hàng này đứng đợi rồi gọi bố mẹ ra đón.',
      },
      {
        speaker: 'Lan',
        role: 'ally',
        avatarId: 'friend_female',
        sprite: 'lan_relieved',
        emotionLabel: 'Thở phào nhẹ nhõm',
        stageSide: 'left',
        text: 'Ừ, may quá có cửa hàng ở đây. Cảm ơn Đạt nhé, nãy mình sợ đến mức đứng hình luôn.',
      },
      {
        speaker: 'Chú Hùng (Bảo vệ)',
        role: 'ally',
        avatarId: 'staff',
        sprite: 'staff_helpful',
        emotionLabel: 'Hỗ trợ an toàn',
        stageSide: 'right',
        text: 'Hai cháu cứ đứng hẳn vào bên trong đợi bố mẹ tới đón nhé, chú quan sát ngoài cửa giúp cho.',
      },
    ],
    knowledgeCard: {
      heading: 'Bảo vệ an toàn và hỗ trợ bạn bè khi bị bám theo ngoài đường',
      message:
        'Bạn không có nghĩa vụ phải chịu đựng hay đôi co với những lời lẽ khiếm nhã nơi công cộng. Hãy giữ bình tĩnh, nhanh chóng di chuyển cùng bạn đến khu vực đông người, có sự hỗ trợ và liên hệ ngay với người thân, phụ huynh để được đón về an toàn. Đừng tự mình đối đầu trực tiếp với kẻ quấy rối.',
      keyTips: [
        'Không đứng lại cãi tay đôi hay cười trừ khi kẻ lạ cố tình bám theo.',
        'Nhanh chóng rẽ vào nơi sáng đèn, đông người như cửa hàng tiện lợi hoặc chốt bảo vệ.',
        'Nhờ nhân viên hỗ trợ và gọi phụ huynh, người thân ra đón về an toàn.',
      ],
      sdgTag: 'Mục tiêu 11 — Không gian đô thị & cộng đồng an toàn',
    },
  },
  {
    id: 's4',
    number: 4,
    day: 2,
    title: 'Tình huống 4: Tài xế xe công nghệ đi lệch lộ trình vào đường vắng buổi tối',
    category: 'rideshare_safety',
    locationLabel: 'Khoảng 20h30 tối — Trên xe ô tô công nghệ từ trung tâm học thêm',
    sceneImage: 'assets/scenes/bg_rideshare_night.png',
    dialogueScene: 'assets/events/cg_s4_rideshare_detour.png',
    resolutionScene: 'assets/events/cg_s4_convenience_safe.png',
    introSprite: 'driver_suspicious',
    hotspots: [
      {
        id: 's4_gps',
        label: 'Màn hình bản đồ lộ trình',
        x: 50,
        y: 63,
        observation:
          'Trên ứng dụng đặt xe, tuyến đường chính vẫn hiển thị thông thoáng nhưng biểu tượng xe đã rẽ hẳn vào đường nhánh tối om, ít nhà dân.',
        innerThought:
          'Rõ ràng tài xế đang đi sai lộ trình và cố tình tránh trục đường lớn!',
        isClue: true,
      },
      {
        id: 's4_mirror',
        label: 'Gương chiếu hậu & Cửa xe',
        x: 50,
        y: 24,
        observation:
          'Tài xế liên tục liếc gương chiếu hậu nhìn về ghế sau và hỏi dò xem tối nay ở nhà có người lớn hay không.',
        innerThought:
          'Cần tuyệt đối cảnh giác, tận dụng tính năng Chia sẻ chuyến đi và chọn điểm sáng đèn đông người để xuống xe.',
        isClue: true,
      },
    ],
    introNarration:
      'Khoảng 20h30 tối, Bảo An đặt xe ô tô công nghệ từ trung tâm học thêm về nhà. Ban đầu xe chạy đúng tuyến đường lớn, nhưng đi được nửa đường thì tài xế bất ngờ rẽ vào một con đường nhánh tối tăm, ít nhà dân và không khớp với bản đồ hiển thị trên ứng dụng. Đồng thời, tài xế liếc gương chiếu hậu và bắt đầu hỏi han những câu mang tính dò xét đời tư.',
    dialogueLines: [
      {
        speaker: 'Tài xế (Ông Lộc)',
        role: 'npc',
        avatarId: 'stranger',
        sprite: 'driver_suspicious',
        emotionLabel: 'Dò xét',
        stageSide: 'right',
        text: 'Em ở nhà một mình à? Giờ này bố mẹ chưa về đúng không? Đường chính đang tắc nên anh đi tắt lối này cho vắng.',
      },
      {
        speaker: 'Bảo An (Suy nghĩ)',
        role: 'thought',
        avatarId: 'thought',
        sprite: 'dat_calm',
        emotionLabel: 'Lo lắng & Cảnh giác',
        stageSide: 'left',
        text: 'Rõ ràng trên ứng dụng báo đường chính thông thoáng, sao ông ấy lại rẽ vào lối tối om này? Lại còn hỏi mình có ở nhà một mình không nữa... Nếu ngồi im chờ xem sao thì quá nguy hiểm, mà cãi tay đôi trong xe kín thế này cũng bất lợi. Mình phải hành động ngay!',
      },
      {
        speaker: 'Tài xế (Ông Lộc)',
        role: 'npc',
        avatarId: 'stranger',
        sprite: 'driver_suspicious',
        emotionLabel: 'Nhấn ga & Gặng hỏi',
        stageSide: 'right',
        text: 'Sao im thế em, ngại nói chuyện với anh à?',
      },
    ],
    choices: [
      {
        id: 'A',
        text: 'Nhấn nút chia sẻ hành trình trực tiếp cho người thân trên ứng dụng, gọi điện thông báo rõ vị trí hiện tại cho bố mẹ nghe thấy và yêu cầu tài xế dừng xe ngay tại điểm sáng đèn gần nhất.',
        points: 10,
        outcome:
          'Tạo áp lực tâm lý khiến đối tượng chùn bước, giúp người thân nắm được vị trí và thoát khỏi xe an toàn.',
        isOptimal: true,
        riskLevel: 'safe',
      },
      {
        id: 'B',
        text: 'Ngồi im thin thít ở ghế sau, nhắn tin cầu cứu trong im lặng và chờ xem tài xế định chở mình đi đâu.',
        points: 2,
        outcome:
          'Đánh mất cơ hội ngăn chặn kịp thời khi xe càng lúc càng đi sâu vào khu vực hẻo lánh.',
        isOptimal: false,
        riskLevel: 'risky',
      },
      {
        id: 'C',
        text: 'Hoảng loạn la hét, giật tay nắm cửa xe đòi nhảy xuống khi xe đang chạy tốc độ cao.',
        points: 0,
        outcome:
          'Dễ gây tai nạn giao thông nghiêm trọng hoặc kích động tài xế có hành vi mất kiểm soát.',
        isOptimal: false,
        riskLevel: 'danger',
      },
      {
        id: 'D',
        text: 'Thành thật trả lời rằng mình đang ở nhà một mình và tỏ ra lúng túng, sợ sệt.',
        points: 0,
        outcome:
          'Vô tình cung cấp thông tin bất lợi cho kẻ xấu, làm tăng nguy cơ bị lợi dụng hoặc đe dọa.',
        isOptimal: false,
        riskLevel: 'danger',
      },
    ],
    resolutionIntro:
      'Bảo An lập tức bấm tính năng “Chia sẻ chuyến đi” gửi cho mẹ, sau đó gọi điện thoại bật loa ngoài vừa đủ nghe và nói rõ biển số xe cùng điểm hẹn gần nhất. Nhân lúc xe giảm tốc độ ở đoạn sáng đèn, Bảo An yêu cầu dừng lại và bước thẳng vào cửa hàng tiện lợi đợi người thân tới đón.',
    resolutionDialogue: [
      {
        speaker: 'Bảo An (Gọi điện)',
        role: 'player',
        avatarId: 'player_male',
        sprite: 'dat_protective',
        emotionLabel: 'Bình tĩnh, dứt khoát',
        stageSide: 'left',
        text: 'A-lô bố à, con đang trên xe sắp rẽ ra ngã tư gần chỗ cửa hàng tiện lợi ngay gần nhà mình rồi ạ. Bố đứng sẵn ngoài cổng đón con nhé, con chia sẻ định vị trực tiếp cho bố rồi đấy!',
      },
      {
        speaker: 'Bảo An',
        role: 'player',
        avatarId: 'player_male',
        sprite: 'dat_calm',
        emotionLabel: 'Chủ động xuống xe',
        stageSide: 'left',
        text: 'Anh cho em dừng ngay chỗ cửa hàng tiện lợi phía trước nhé, người nhà em đang đứng đợi ở đó rồi.',
      },
      {
        speaker: 'Bảo An',
        role: 'player',
        avatarId: 'player_male',
        sprite: 'dat_relieved',
        emotionLabel: 'An toàn tại cửa hàng',
        stageSide: 'left',
        text: 'May quá mình kiểm tra bản đồ sớm và xuống đúng khu vực sáng đèn đông người!',
      },
    ],
    knowledgeCard: {
      heading: 'Chủ động bảo vệ an toàn khi đi xe công nghệ buổi tối',
      message:
        'Khi sử dụng dịch vụ xe công nghệ, đặc biệt vào buổi tối, hãy luôn kiểm tra biển số xe, theo dõi sát lộ trình trên bản đồ và sử dụng tính năng chia sẻ chuyến đi cho người thân. Nếu phát hiện tài xế đi sai đường hoặc có dấu hiệu bất thường, hãy bình tĩnh gọi điện thông báo vị trí rõ ràng và yêu cầu xuống xe tại khu vực đông người, sáng đèn gần nhất.',
      keyTips: [
        'Luôn kiểm tra biển số, theo dõi định vị và bật “Chia sẻ chuyến đi” cho gia đình.',
        'Tuyệt đối không tiết lộ việc bạn ở nhà một mình cho tài xế.',
        'Không ngồi im chờ đợi hay nhảy khỏi xe đang chạy nhanh; hãy gọi lớn báo vị trí cho người thân nghe thấy và xuống tại điểm sáng đèn đông người.',
      ],
      sdgTag: 'Mục tiêu 11 — Không gian đô thị & giao thông công cộng an toàn',
    },
  },

  // ================= NGÀY 3 =================
  {
    id: 's5',
    number: 5,
    day: 3,
    title: 'Tình huống 5: Nạn quay/chụp lén ở nơi công cộng',
    category: 'public_privacy',
    locationLabel: 'Ngoài trạm xe buýt hoặc nơi mua sắm',
    sceneImage: 'assets/scenes/bg_bus_stop.png',
    dialogueScene: 'assets/events/cg_s4_bus_candid.png',
    resolutionScene: 'assets/scenes/bg_bus_stop.png',
    introSprite: 'stranger_phone',
    hotspots: [
      {
        id: 's5_bench',
        label: 'Khu vực chờ trạm xe buýt',
        x: 38,
        y: 66,
        observation:
          'Bạn đang đứng chờ xe buýt, bất ngờ nhận ra một góc điện thoại đặt thấp hướng bất thường về phía chân và góc khuất.',
        innerThought: 'Khoan đã... máy ảnh điện thoại kia đang mở và chĩa thẳng về phía mình!',
        isClue: true,
      },
      {
        id: 's5_shops',
        label: 'Dãy cửa hàng & Người xung quanh',
        x: 84,
        y: 52,
        observation:
          'Xung quanh trạm xe buýt có nhiều người dân và nhân viên cửa hàng đang qua lại.',
        innerThought: 'Nếu hô lớn thu hút sự chú ý và giữ nguyên hiện trạng, mọi người sẽ hỗ trợ ngay.',
        isClue: true,
      },
    ],
    introNarration:
      'Nhân vật đang đứng chờ xe buýt, bỗng cảm thấy có chiếc điện thoại bất thường chĩa vào góc khuất hoặc chân. Quay lại thấy một kẻ đang cầm điện thoại mở sẵn chế độ quay chụp hướng về phía mình.',
    dialogueLines: [
      {
        speaker: 'Hà Vy (Suy nghĩ)',
        role: 'thought',
        avatarId: 'thought',
        sprite: 'havy_determined',
        emotionLabel: 'Phát hiện khả nghi',
        stageSide: 'left',
        text: 'Kẻ này đang làm cái gì vậy? Liệu nó có ý đồ gì không?',
      },
    ],
    choices: [
      {
        id: 'A',
        text: 'Giữ bình tĩnh, hô to thu hút sự chú ý của xung quanh, yêu cầu kiểm tra thư viện ảnh và giữ nguyên hiện trạng.',
        points: 10,
        outcome: 'Được mọi người hỗ trợ và có thể bảo vệ được bản thân.',
        isOptimal: true,
        riskLevel: 'safe',
      },
      {
        id: 'B',
        text: 'Lờ đi vì xấu hổ, nghĩ không làm được gì, ngượng ngùng bỏ đi.',
        points: 0,
        outcome:
          'Kẻ gian tiếp tục tái phạm với nạn nhân khác hoặc bám theo, quấy rối quá đáng hơn với nhân vật.',
        isOptimal: false,
        riskLevel: 'danger',
      },
      {
        id: 'C',
        text: 'Chửi bới, đánh đập, giật lấy điện thoại của kẻ xấu rồi ném đi hoặc giật lấy bỏ chạy',
        points: 5,
        outcome: 'Dễ bị vu oan thành tội gây rối trật tự / cướp giật …',
        isOptimal: false,
        riskLevel: 'partial',
      },
      {
        id: 'D',
        text: 'Tự dùng điện thoại của mình quay phim, chụp ảnh cận mặt đối phương rồi đăng lên mạng xã hội để "bóc phốt"',
        points: 2,
        outcome:
          'Kẻ gian có thời gian xóa sạch ảnh trong máy để chối tội, đồng thời bạn có thể vướng rắc rối pháp lý vì tự ý đăng hình ảnh người khác lên mạng.',
        isOptimal: false,
        riskLevel: 'risky',
      },
    ],
    resolutionIntro:
      'Mọi người xung quanh đã hỗ trợ nhân vật thoát khỏi tình huống không mong muốn. Đồng thời kẻ xấu đã bị trình báo lên cơ quan có thẩm quyền.',
    resolutionDialogue: [
      {
        speaker: 'Hà Vy',
        role: 'player',
        avatarId: 'player_female',
        sprite: 'havy_determined',
        emotionLabel: 'Dứt khoát',
        stageSide: 'left',
        text: 'Tại sao ông làm như thế? Đưa máy đây tôi kiểm tra, tôi sẽ báo cơ quan công an. Thật kinh tởm!',
      },
      {
        speaker: 'Cô Mai & hành khách xung quanh',
        role: 'ally',
        avatarId: 'staff',
        sprite: 'staff_helpful',
        emotionLabel: 'Hỗ trợ kịp thời',
        stageSide: 'right',
        text: 'Cũng may là con bé phát hiện sớm và xử lý nhanh nhẹn. Nếu không thì nó còn lộng hành.',
      },
    ],
    knowledgeCard: {
      heading: 'Tìm kiếm sự hỗ trợ khi phát hiện quay, chụp lén nơi công cộng',
      message:
        'Khi phát hiện kẻ lạ tiếp cận hoặc có hành động đáng nghi ngờ, bạn nên giữ bình tĩnh và tìm cách xử lý rõ ràng. Không nên lo sợ vì kẻ xấu sẽ bị xử lý và bạn sẽ được bảo vệ bởi mọi người xung quanh.',
      keyTips: [
        'Hô to thu hút sự chú ý tại nơi đông người để nhận hỗ trợ làm chứng.',
        'Giữ nguyên hiện trạng chứng cứ thay vì tự giật/đập máy hay đăng ảnh “bóc phốt” thiếu kiểm soát.',
        'Nhanh chóng báo cho người quản lý địa điểm hoặc cơ quan công an.',
      ],
      sdgTag: 'Mục tiêu 16 — Bảo vệ quyền cá nhân & Công lý',
    },
  },
  {
    id: 's6',
    number: 6,
    day: 3,
    title: 'Tình huống 6: Máy quay ẩn / thiết bị quay lén trong phòng thử đồ',
    category: 'public_privacy',
    locationLabel: 'Trong không gian kín như phòng thử đồ, nhà vệ sinh',
    sceneImage: 'assets/scenes/bg_fitting_room.png',
    dialogueScene: 'assets/events/cg_s5_hidden_cam.png',
    resolutionScene: 'assets/events/cg_s12_lobby_safe.png',
    introSprite: 'havy_determined',
    hotspots: [
      {
        id: 's6_hook',
        label: 'Móc treo quần áo & vật thể lạ',
        x: 82,
        y: 26,
        observation:
          'Phát hiện móc treo quần áo có gắn bóng đèn nhỏ nhấp nháy, hoặc khe hở/cục sạc đặt ngược hướng khả nghi chĩa thẳng vào không gian riêng tư.',
        innerThought: 'Khoan đã! Đây rất có thể là máy quay ẩn ngụy trang!',
        isClue: true,
      },
      {
        id: 's6_mirror',
        label: 'Cửa phòng & Không gian riêng tư',
        x: 36,
        y: 56,
        observation:
          'Bạn chưa cởi trang phục và cửa phòng đang đóng kín. Có thể bảo vệ sự riêng tư ngay lập tức.',
        innerThought:
          'May mình kiểm tra kỹ trước khi thay đồ! Giờ cần giữ nguyên hiện trường bằng chứng rồi báo cơ quan chức năng.',
        isClue: true,
      },
    ],
    introNarration:
      'Nhân vật vào phòng thử đồ hoặc nhà vệ sinh công cộng và phát hiện vật thể lạ (móc treo quần áo có gắn bóng đèn nhỏ nhấp nháy, cục sạc dự phòng đặt ngược hướng, khe hở khả nghi) chĩa thẳng vào không gian riêng tư.',
    dialogueLines: [
      {
        speaker: 'Hà Vy',
        role: 'player',
        avatarId: 'player_female',
        sprite: 'havy_determined',
        emotionLabel: 'Cảnh giác cao độ',
        stageSide: 'left',
        text: 'Ối cái gì thế này. May mình phát hiện kịp. Giờ mình nên làm gì tiếp đây?',
      },
    ],
    choices: [
      {
        id: 'A',
        text: 'Tháo máy quay ẩn ra, đập nát thiết bị hoặc tiêu huỷ bằng cách xả nước vì không muốn bị quay hình lại.',
        points: 2,
        outcome: 'Làm mất dấu vân tay và bằng chứng.',
        isOptimal: false,
        riskLevel: 'risky',
      },
      {
        id: 'B',
        text: 'Ra ngoài, hét to để mọi người cùng biết.',
        points: 5,
        outcome: 'Có sự trợ giúp của mọi người.',
        isOptimal: false,
        riskLevel: 'partial',
      },
      {
        id: 'C',
        text: 'Ghi lại đầy đủ bằng chứng đầy đủ, rời khỏi đó và báo cho cơ quan chức năng có thể xử lý.',
        points: 10,
        outcome:
          'Có thể tìm ra được người đứng sau và xử lý thiết bị quay lén này để tránh phát tán đoạn ghi hình.',
        isOptimal: true,
        riskLevel: 'safe',
      },
      {
        id: 'D',
        text: 'Lấy giấy hoặc băng dính che ống kính máy quay lại, sau đó lặng lẽ rời đi và coi như chưa có chuyện gì xảy ra.',
        points: 0,
        outcome:
          'Không ngăn chặn được hành vi phạm pháp, kẻ gian sẽ tiếp tục quay lén nhiều nạn nhân khác mà không bị xử lý.',
        isOptimal: false,
        riskLevel: 'danger',
      },
    ],
    resolutionIntro:
      'Hà Vy chụp lại các bằng chứng và báo cơ quan chức năng.',
    resolutionDialogue: [
      {
        speaker: 'Hà Vy',
        role: 'player',
        avatarId: 'player_female',
        sprite: 'havy_determined',
        emotionLabel: 'Trình báo rõ ràng',
        stageSide: 'left',
        text: 'Tôi đã phát hiện 1 chiếc máy quay giấu kín trong phòng thay đồ này và đây là bằng chứng của tôi.',
      },
      {
        speaker: 'Trung úy Phong (Công an phường)',
        role: 'ally',
        avatarId: 'staff',
        sprite: 'staff_helpful',
        emotionLabel: 'Tiếp nhận xử lý',
        stageSide: 'right',
        text: 'Chúng tôi ghi nhận thông tin. Chúng tôi sẽ tiến hành tìm kiếm kẻ đứng sau và xử lý chiếc máy quay này. Đồng thời tăng cường cảnh báo các cửa hàng, quản lý nơi công cộng để tiến hành rà soát thường xuyên, tránh sự việc xấu xảy ra.',
      },
    ],
    knowledgeCard: {
      heading: 'Bảo vệ quyền riêng tư khi phát hiện máy quay ẩn',
      message:
        'Khi phát hiện máy quay ẩn trong không gian kín riêng tư, bạn cần bảo vệ sự riêng tư của mình đầu tiên, rồi ghi lại bằng chứng và báo cơ quan chức năng. Hành động của bạn không những bảo vệ quyền riêng tư của bản thân, mà còn cho cả cộng đồng.',
      keyTips: [
        'Luôn kiểm tra móc treo đồ, ổ cắm, cục sạc, khe hở bất thường trong phòng thử đồ / nhà vệ sinh.',
        'Không tự ý tháo gỡ hay đập nát thiết bị làm hỏng dấu vân tay và chứng cứ.',
        'Chụp/quay ghi nhận vị trí nguyên trạng, rời khỏi phòng và trình báo cơ quan chức năng.',
      ],
      sdgTag: 'Mục tiêu 16 — Quyền riêng tư & An toàn cộng đồng',
    },
  },

  // ================= NGÀY 4 =================
  {
    id: 's7',
    number: 7,
    day: 4,
    title: 'Tình huống 7: Miệt thị ngoại hình trên mạng xã hội',
    category: 'cyber_bullying',
    locationLabel: 'Mạng xã hội — Phòng ngủ buổi tối',
    sceneImage: 'assets/scenes/bg_bedroom_night.png',
    dialogueScene: 'assets/events/cg_s6_bedroom_cry.png',
    resolutionScene: 'assets/events/cg_s8_evidence_mom.png',
    introSprite: 'havy_worried',
    hotspots: [
      {
        id: 's7_desk',
        label: 'Bàn học & Điện thoại có thông báo mới',
        x: 16,
        y: 52,
        observation:
          'Điện thoại trên bàn vừa rung liên tục vì hàng loạt bình luận mới dưới bài đăng cá nhân trên mạng xã hội.',
        innerThought: 'Tại sao họ lại chụp lại ảnh của mình để chế giễu ác ý như thế chứ...',
        isClue: true,
      },
      {
        id: 's7_notes',
        label: 'Khung ghi chú trên bàn',
        x: 24,
        y: 35,
        observation:
          'Trên tường là những mẩu giấy nhắc nhở yêu thương từ gia đình và bạn thân.',
        innerThought:
          'Những lời ác ý từ người lạ trên mạng không định nghĩa con người mình. Mình có thể chia sẻ với mẹ.',
        isClue: true,
      },
    ],
    introNarration:
      'Một học sinh đăng ảnh cá nhân lên mạng xã hội. Dưới bài đăng xuất hiện những bình luận như “mập quá”, “xấu thế”, “nhìn chẳng giống ai”. Một số người còn chụp ảnh và đăng lại để chế giễu.',
    dialogueLines: [
      {
        speaker: 'Gia Hân (Suy nghĩ)',
        role: 'thought',
        avatarId: 'thought',
        sprite: 'havy_worried',
        emotionLabel: 'Tổn thương & Bối rối',
        stageSide: 'left',
        text: 'Sao mọi người lại bình luận ác ý như vậy? Mình phải làm gì bây giờ?',
      },
    ],
    choices: [
      {
        id: 'A',
        text: 'Chỉnh sửa ảnh thật đẹp trước khi đăng ảnh',
        points: 2,
        outcome:
          'Khiến bạn dần tự ti, phụ thuộc vào đánh giá bên ngoài và không giải quyết được hành vi bắt nạt, quấy rối trên mạng.',
        isOptimal: false,
        riskLevel: 'risky',
      },
      {
        id: 'B',
        text: 'Để ý những bình luận tiêu cực và buồn bã',
        points: 0,
        outcome:
          'Gây tổn thương tâm lý nghiêm trọng, dễ dẫn đến căng thẳng, lo âu kéo dài.',
        isOptimal: false,
        riskLevel: 'danger',
      },
      {
        id: 'C',
        text: 'Giữ bình tĩnh, mặc kệ hoặc chặn tài khoản, báo cáo những bình luận khiếm nhã',
        points: 10,
        outcome:
          'Bảo vệ được sức khỏe tinh thần, ngăn chặn hành vi công kích lan rộng.',
        isOptimal: true,
        riskLevel: 'safe',
      },
      {
        id: 'D',
        text: 'Cãi nhau trên mạng xã hội',
        points: 2,
        outcome:
          'Khiến cuộc tranh cãi bùng phát dữ dội hơn, dễ bị kẻ xấu cắt ghép lời nói để công kích ngược lại.',
        isOptimal: false,
        riskLevel: 'risky',
      },
    ],
    resolutionIntro:
      'Gia Hân đã bình tĩnh, sử dụng tính năng chặn và báo cáo vi phạm trên nền tảng mạng xã hội, đồng thời tâm sự với mẹ Hương để nhận được lời khuyên cũng như sự hỗ trợ kịp thời.',
    resolutionDialogue: [
      {
        speaker: 'Gia Hân',
        role: 'player',
        avatarId: 'player_female',
        sprite: 'havy_worried',
        emotionLabel: 'Chia sẻ với Mẹ',
        stageSide: 'left',
        text: 'Mẹ ơi, hôm nay con đăng ảnh lên mạng thì bị một số người vào bình luận chê bai ngoại hình rồi chụp lại để chế giễu. Lúc đầu con buồn lắm, nhưng con đã mặc kệ và chặn hết các tài khoản đó rồi ạ.',
      },
      {
        speaker: 'Mẹ (Cô Hương)',
        role: 'ally',
        avatarId: 'mother',
        sprite: 'mother_warm',
        emotionLabel: 'Ấm áp động viên',
        stageSide: 'right',
        text: 'Con xử lý như vậy là rất bình tĩnh và đúng đắn. Những lời ác ý trên mạng không định nghĩa giá trị của con. Mọi người sẽ luôn ở bên cạnh con.',
      },
    ],
    knowledgeCard: {
      heading: 'Bảo vệ sức khỏe tinh thần trước miệt thị ngoại hình trên mạng xã hội',
      message:
        'Khi bị công kích hoặc miệt thị ngoại hình trên mạng xã hội, bạn không nên đôi co hay tự trách bản thân. Hãy giữ bình tĩnh, có thể lưu lại bằng chứng nếu muốn, sử dụng công cụ chặn, báo cáo của nền tảng và tìm kiếm sự đồng hành từ gia đình, thầy cô hoặc người đáng tin cậy.',
      keyTips: [
        'Không sa vào tranh cãi tay đôi trên mạng để tránh bị cắt ghép công kích ngược.',
        'Chủ động Chặn & Báo cáo bình luận, tài khoản vi phạm.',
        'Tâm sự với cha mẹ, bạn bè để giải tỏa áp lực và bảo vệ sức khỏe tinh thần.',
      ],
      sdgTag: 'Mục tiêu 3 — Sức khỏe tinh thần & An toàn số',
    },
  },
  {
    id: 's8',
    number: 8,
    day: 4,
    title: 'Tình huống 8: Quấy rối trên mạng (Sử dụng hình ảnh trái phép, bêu rếu)',
    category: 'cyber_bullying',
    locationLabel: 'Không gian mạng — Trang cá nhân người lạ',
    sceneImage: 'assets/scenes/bg_bedroom_night.png',
    dialogueScene: 'assets/events/cg_s8_cyber_defame.png',
    resolutionScene: 'assets/events/cg_s8_evidence_mom.png',
    introSprite: 'havy_worried',
    hotspots: [
      {
        id: 's8_window',
        label: 'Cửa sổ buổi tối yên tĩnh',
        x: 78,
        y: 25,
        observation:
          'Ánh đèn phố hắt vào cửa sổ. Thay vì hành động nóng nảy một mình, bạn cần hít thở sâu và giữ bình tĩnh.',
        innerThought:
          'Mình không làm gì sai cả — kẻ lấy ảnh trái phép để bêu rếu mới là người vi phạm pháp luật!',
        isClue: true,
      },
      {
        id: 's8_books',
        label: 'Sổ tay quyền riêng tư trên kệ',
        x: 20,
        y: 15,
        observation:
          'Cuốn sổ ghi chú về quyền bất khả xâm phạm hình ảnh, danh dự cá nhân và quy trình lưu trữ chứng cứ số.',
        innerThought:
          'Chụp ảnh màn hình, quay màn hình, lưu đường dẫn và báo cáo kèm sự hỗ trợ của bố mẹ là hướng đi chắc chắn nhất.',
        isClue: true,
      },
    ],
    introNarration:
      'Nhân vật bị một người lạ sử dụng hình ảnh mặt mà mình đăng lên mạng xã hội để bôi nhọ, xúc phạm nhân phẩm. Nhân vật đang lướt mạng xã hội thì bỗng nhiên nhìn thấy hình ảnh chụp bản thân đã đăng lại xuất hiện trên trang cá nhân của một người lạ. Bài đăng có những nội dung mang tính chất xúc phạm, sử dụng từ ngữ tiêu cực, tục tĩu để nói về nhân vật.',
    dialogueLines: [
      {
        speaker: 'Gia Hân (Suy nghĩ)',
        role: 'thought',
        avatarId: 'thought',
        sprite: 'havy_worried',
        emotionLabel: 'Bàng hoàng',
        stageSide: 'left',
        text: 'Mình đã làm gì cơ chứ? Tại sao lại sử dụng hình ảnh của mình đăng lên và nói những thứ như vậy?',
      },
    ],
    choices: [
      {
        id: 'A',
        text: 'Nhắn tin hỏi cho ra lẽ, gọi điện liên tục cho người đăng.',
        points: 0,
        outcome:
          'Khiến đối tượng nắm thế chủ động, tiếp tục khiêu khích hoặc làm gia tăng áp lực tâm lý cho bản thân.',
        isOptimal: false,
        riskLevel: 'danger',
      },
      {
        id: 'B',
        text: 'Chửi rủa, xúc phạm người đăng bài, thuê kẻ xâm nhập trái phép giúp mình truy cập vào tài khoản đó.',
        points: 0,
        outcome:
          'Có thể bị báo cáo ngược lại về hành vi vi phạm tiêu chuẩn cộng đồng hoặc vướng vào các vấn đề pháp lý không đáng có.',
        isOptimal: false,
        riskLevel: 'danger',
      },
      {
        id: 'C',
        text: 'Chụp ảnh màn hình, quay màn hình lại lấy đầy đủ bằng chứng, sử dụng tính năng báo cáo trên ứng dụng mạng xã hội và nộp đơn tố giác.',
        points: 10,
        outcome:
          'Ngăn chặn kịp thời hành vi phát tán nội dung bôi nhọ, bảo vệ được quyền lợi hợp pháp và có đầy đủ cơ sở pháp lý để xử lý người vi phạm.',
        isOptimal: true,
        riskLevel: 'safe',
      },
      {
        id: 'D',
        text: 'Đề nghị trả tiền cho người đăng tải để được xoá bài.',
        points: 0,
        outcome:
          'Tiếp tay cho hành vi tống tiền, quấy rối và không đảm bảo bài đăng sẽ thực sự được xoá vĩnh viễn.',
        isOptimal: false,
        riskLevel: 'danger',
      },
    ],
    resolutionIntro:
      'Gia Hân đã giữ bình tĩnh, thu thập đầy đủ bằng chứng (chụp ảnh màn hình, quay màn hình), sử dụng tính năng báo cáo của nền tảng mạng xã hội và nhờ sự can thiệp của mẹ Hương, cơ quan chức năng để xử lý hành vi xúc phạm danh dự.',
    resolutionDialogue: [
      {
        speaker: 'Gia Hân',
        role: 'player',
        avatarId: 'player_female',
        sprite: 'havy_determined',
        emotionLabel: 'Thu thập đầy đủ chứng cứ',
        stageSide: 'left',
        text: 'Mẹ ơi, có kẻ xấu lấy hình ảnh của con trên mạng để cắt ghép, bêu rếu và xúc phạm nhân phẩm con. Lúc đầu con rất hoảng loạn định vào cãi nhau, nhưng cuối cùng con đã chụp lại toàn bộ màn hình bài viết, quay lại trang cá nhân của kẻ đó, lưu lại đường dẫn và đồng thời dùng tính năng báo cáo vi phạm trên mạng xã hội rồi ạ.',
      },
      {
        speaker: 'Mẹ (Cô Hương)',
        role: 'ally',
        avatarId: 'mother',
        sprite: 'mother_warm',
        emotionLabel: 'Kiên quyết bảo vệ theo pháp luật',
        stageSide: 'right',
        text: 'Con làm rất đúng. Đừng quá lo lắng, mẹ con mình sẽ in toàn bộ những bằng chứng này ra và báo cáo lên cơ quan công an để họ truy tìm và xử lý nghiêm hành vi vi phạm pháp luật này. Kẻ xấu phải chịu trách nhiệm trước pháp luật.',
      },
    ],
    knowledgeCard: {
      heading: 'Xử lý tình huống bị sử dụng hình ảnh trái phép & bôi nhọ trên mạng',
      message:
        'Khi bị sử dụng hình ảnh trái phép hoặc bêu rếu trên mạng, tuyệt đối không đôi co, chửi rủa hay thỏa hiệp. Hãy nhanh chóng lưu lại bằng chứng, sử dụng tính năng báo cáo của nền tảng và thông báo ngay cho người lớn hoặc cơ quan chức năng để được bảo vệ theo pháp luật.',
      keyTips: [
        'Không trả tiền thỏa hiệp, không thuê kẻ xâm nhập trái phép hay đôi co qua lại với tài khoản xấu.',
        'Chụp ảnh màn hình, quay màn hình và lưu lại đường dẫn bài đăng + trang cá nhân.',
        'Báo cáo vi phạm ngay trên nền tảng và cùng cha mẹ nộp đơn trình báo cơ quan công an.',
      ],
      sdgTag: 'Mục tiêu 16 — Bảo vệ quyền cá nhân & Công lý',
    },
  },

  // ================= NGÀY 5 =================
  {
    id: 's9',
    number: 9,
    day: 5,
    title: 'Tình huống 9: Tin nhắn và hình ảnh đe dọa từ tài khoản ẩn danh',
    category: 'blackmail',
    locationLabel: 'Buổi tối — Phòng ngủ của Thảo My',
    sceneImage: 'assets/scenes/bg_bedroom_night.png',
    dialogueScene: 'assets/events/cg_s8_midnight_threat.png',
    resolutionScene: 'assets/events/cg_s8_mother_hug.png',
    introSprite: 'anon_shadow',
    hotspots: [
      {
        id: 's9_phone',
        label: 'Điện thoại có tin nhắn từ tài khoản lạ',
        x: 68,
        y: 62,
        observation:
          'Một tài khoản không xác định gửi tới loạt hình ảnh cá nhân đã bị chỉnh sửa bằng trí tuệ nhân tạo kèm lời đe dọa đếm ngược 24 giờ.',
        innerThought: 'Hình ảnh này bị cắt ghép bằng trí tuệ nhân tạo! Nhưng nếu hắn phát tán lên mạng thì sao...',
        isClue: true,
      },
      {
        id: 's9_light',
        label: 'Phòng bố mẹ ngay kế bên',
        x: 42,
        y: 28,
        observation:
          'Ánh đèn ấm từ phòng bố mẹ vẫn sáng. Gia đình là chỗ dựa an toàn nhất lúc này.',
        innerThought: 'Mình không hề làm gì sai cả — cần lưu bằng chứng và nói với mẹ ngay.',
        isClue: true,
      },
    ],
    introNarration:
      'Thảo My đang nằm trên giường, lướt điện thoại sau một ngày học tập. Một thông báo tin nhắn từ tài khoản không xác định bất ngờ xuất hiện. Thảo My mở tin nhắn: một số hình ảnh cá nhân đã bị chỉnh sửa bằng trí tuệ nhân tạo được gửi đến kèm theo lời đe dọa phát tán.',
    dialogueLines: [
      {
        speaker: 'Tài khoản ẩn danh (@bong_dem)',
        role: 'npc',
        avatarId: 'anonymous',
        sprite: 'anon_shadow',
        emotionLabel: 'Đe dọa',
        stageSide: 'right',
        text: 'Nếu không muốn bạn bè và gia đình nhìn thấy những thứ này, thì mày phải làm theo lời tao nói.',
      },
      {
        speaker: 'Thảo My (Suy nghĩ)',
        role: 'thought',
        avatarId: 'thought',
        sprite: 'havy_worried',
        emotionLabel: 'Hoang mang',
        stageSide: 'left',
        text: 'Ai vậy? Mình không biết người này... Những hình ảnh này rõ ràng đã bị chỉnh sửa bằng trí tuệ nhân tạo. Nhưng nếu họ phát tán chúng lên mạng thì sao? Bạn bè, gia đình có thể hiểu lầm mình. Mình phải làm gì bây giờ?',
      },
      {
        speaker: 'Tài khoản ẩn danh (@bong_dem)',
        role: 'npc',
        avatarId: 'anonymous',
        sprite: 'anon_shadow',
        emotionLabel: 'Gây áp lực',
        stageSide: 'right',
        text: 'Tao không đùa đâu. Mày có 24 tiếng để suy nghĩ!',
      },
    ],
    choices: [
      {
        id: 'A',
        text: 'Âm thầm chịu đựng, làm theo yêu cầu của kẻ xấu vì sợ bị mọi người bàn tán, dị nghị.',
        points: 0,
        outcome: 'Tiếp tục bị thao túng và đe dọa.',
        isOptimal: false,
        riskLevel: 'danger',
      },
      {
        id: 'B',
        text: 'Vào bình luận đôi co, chửi mắng lại trên mạng xã hội để bảo vệ danh dự cá nhân.',
        points: 2,
        outcome:
          'Có thể khiến tình hình leo thang và tạo thêm cơ hội cho kẻ xấu quấy rối.',
        isOptimal: false,
        riskLevel: 'risky',
      },
      {
        id: 'C',
        text: 'Chụp ảnh màn hình làm bằng chứng, chặn và báo cáo tài khoản, đồng thời chia sẻ sự việc với phụ huynh hoặc giáo viên chủ nhiệm.',
        points: 10,
        outcome: 'Được hỗ trợ và có hướng xử lý an toàn.',
        isOptimal: true,
        riskLevel: 'safe',
      },
      {
        id: 'D',
        text: 'Xóa toàn bộ tin nhắn, khóa tài khoản mạng xã hội hiện tại và tự đăng bài thanh minh trên trang cá nhân.',
        points: 5,
        outcome:
          'Có nguy cơ mất bằng chứng và khiến sự việc lan rộng không cần thiết.',
        isOptimal: false,
        riskLevel: 'partial',
      },
    ],
    resolutionIntro:
      'Thảo My chụp lại các tin nhắn và hình ảnh làm bằng chứng, sau đó tìm đến mẹ Hạnh để chia sẻ sự việc.',
    resolutionDialogue: [
      {
        speaker: 'Thảo My',
        role: 'player',
        avatarId: 'player_female',
        sprite: 'havy_worried',
        emotionLabel: 'Tìm sự giúp đỡ',
        stageSide: 'left',
        text: 'Mẹ ơi, có tài khoản lạ dùng hình ảnh bị chỉnh sửa bậy bạ của con để đe dọa con. Nói rằng nếu con không nghe theo lời hắn thì hắn sẽ phát tán đống hình đó lên mạng…',
      },
      {
        speaker: 'Mẹ (Cô Hạnh)',
        role: 'ally',
        avatarId: 'mother',
        sprite: 'mother_warm',
        emotionLabel: 'Lắng nghe',
        stageSide: 'right',
        text: 'Đâu cho mẹ xem tin nhắn đấy nào. Con có lưu lại những tin nhắn đó không?',
      },
      {
        speaker: 'Thảo My',
        role: 'player',
        avatarId: 'player_female',
        sprite: 'havy_determined',
        emotionLabel: 'Đã lưu bằng chứng',
        stageSide: 'left',
        text: 'Có ạ. Con đã chụp màn hình lại rồi. Con không biết người đó là ai.',
      },
      {
        speaker: 'Mẹ (Cô Hạnh)',
        role: 'ally',
        avatarId: 'mother',
        sprite: 'mother_warm',
        emotionLabel: 'Chở che',
        stageSide: 'right',
        text: 'Quá đáng thật! Con không làm gì sai cả. Việc người khác sử dụng hình ảnh để đe dọa con là hành vi không thể chấp nhận được. Mẹ sẽ cùng con tìm cách giải quyết.',
      },
    ],
    knowledgeCard: {
      heading: 'Ứng phó khi bị tống tiền, đe dọa bằng ảnh giả mạo trí tuệ nhân tạo',
      message:
        'Bạn không có trách nhiệm phải đáp ứng những yêu cầu của người đang đe dọa mình. Hãy lưu giữ bằng chứng, sử dụng chức năng báo cáo, chặn tài khoản và tìm kiếm sự hỗ trợ từ phụ huynh, giáo viên hoặc người đáng tin cậy. Đừng tự mình đối đầu với người đe dọa.',
      keyTips: [
        'Không làm theo bất kỳ yêu sách nào vì kẻ tống tiền sẽ tiếp tục leo thang.',
        'Không xóa tin nhắn kẻo mất dấu vết; hãy chụp màn hình lưu bằng chứng trước.',
        'Chặn, báo cáo tài khoản và chia sẻ ngay với cha mẹ hoặc thầy cô.',
      ],
      sdgTag: 'Mục tiêu 5 & 16 — Chống bạo lực & tống tiền trên không gian số',
    },
  },
  {
    id: 's10',
    number: 10,
    day: 5,
    title: 'Tình huống 10: Người lạ tự xưng nhân viên sửa chữa/giao hàng yêu cầu mở cửa khi ở nhà một mình',
    category: 'home_security',
    locationLabel: 'Chiều cuối tuần — Ở nhà một mình học bài',
    sceneImage: 'assets/scenes/bg_home_gate.png',
    dialogueScene: 'assets/events/cg_s10_stranger_gate.png',
    resolutionScene: 'assets/events/cg_s10_locked_safe.png',
    introSprite: 'repairman_stranger',
    hotspots: [
      {
        id: 's10_door',
        label: 'Chốt khóa cửa & Khe quan sát',
        x: 72,
        y: 44,
        observation:
          'Nhìn qua khe cửa, có một người đàn ông mặc áo bảo hộ, đội mũ che kín mặt cầm tập giấy tờ đứng ngay ngoài cổng, không rõ thẻ nhân viên.',
        innerThought:
          'Bố mẹ đi vắng và trước đó chẳng hề dặn mình về lịch sửa điện hay kiểm tra đồng hồ nước nào cả!',
        isClue: true,
      },
      {
        id: 's10_phone',
        label: 'Điện thoại trên bàn học',
        x: 22,
        y: 62,
        observation:
          'Chiếc điện thoại đặt trên bàn học có thể gọi xác minh ngay cho bố mẹ và nhắn tin cho bác hàng xóm bên cạnh.',
        innerThought:
          'Tuyệt đối không mở hé cửa cổng khi ở nhà một mình nếu chưa có sự xác nhận của bố mẹ.',
        isClue: true,
      },
    ],
    introNarration:
      'Chiều cuối tuần, bố mẹ đi vắng, Thảo My đang ở nhà một mình học bài. Bỗng có tiếng chuông cửa vang lên liên tục. Nhìn qua khe cửa hoặc mắt thần, Thảo My thấy một người đàn ông mặc áo bảo hộ, đội mũ che kín mặt đang đứng ngoài cổng, tay cầm một tập giấy tờ.',
    dialogueLines: [
      {
        speaker: 'Người lạ (Xưng thợ sửa điện)',
        role: 'npc',
        avatarId: 'stranger',
        sprite: 'repairman_stranger',
        emotionLabel: 'Gọi lớn & Gấp gáp',
        stageSide: 'right',
        text: 'Cháu ơi mở cổng cho chú vào kiểm tra đường dây điện và đồng hồ nước! Bên điện lực báo khu nhà mình đang có sự cố rò rỉ, phải vào tận trong nhà để đo đạc kiểm tra lại ngay kẻo chập cháy!',
      },
      {
        speaker: 'Thảo My (Suy nghĩ)',
        role: 'thought',
        avatarId: 'thought',
        sprite: 'havy_worried',
        emotionLabel: 'Bối rối & Cảnh giác',
        stageSide: 'left',
        text: 'Bố mẹ đi vắng cả rồi, giờ chỉ có mỗi mình ở nhà. Ông chú này nói chuyện rất gấp gáp, thúc giục mở cửa ngay nhưng lại không có thẻ nhân viên rõ ràng và bố mẹ cũng chưa từng báo trước rằng sẽ có nhân viên kỹ thuật đến kiểm tra. Nếu mở cửa cho người lạ vào nhà lúc này thì cực kỳ rủi ro. Mình nên xử lý thế nào?',
      },
      {
        speaker: 'Người lạ (Xưng thợ sửa điện)',
        role: 'npc',
        avatarId: 'stranger',
        sprite: 'repairman_stranger',
        emotionLabel: 'Đập cửa thúc giục',
        stageSide: 'right',
        text: 'Nhanh lên cháu ơi, chú còn phải đi kiểm tra mấy nhà khác nữa, để lâu là ảnh hưởng đến cả xóm bây giờ!',
      },
    ],
    choices: [
      {
        id: 'A',
        text: 'Tuyệt đối giữ chặt khóa cổng/cửa, nói vọng ra hẹn quay lại khi có người lớn ở nhà, đồng thời gọi ngay cho bố mẹ để xác minh thông tin.',
        points: 10,
        outcome:
          'Giữ vững hàng rào an toàn vật lý, tránh bị kẻ gian đột nhập và xác minh được sự thật từ gia đình.',
        isOptimal: true,
        riskLevel: 'safe',
      },
      {
        id: 'B',
        text: 'Mở hé cửa cổng cho người đó bước vào sân đứng đợi rồi mới vào nhà gọi điện hỏi bố mẹ.',
        points: 0,
        outcome:
          'Tạo cơ hội để đối tượng áp sát, đẩy cửa đột nhập vào nhà khi người chơi mất cảnh giác.',
        isOptimal: false,
        riskLevel: 'danger',
      },
      {
        id: 'C',
        text: 'Tin lời vì thấy đối tượng mặc áo bảo hộ và nói chuyện gấp gáp nên vội vàng mở cửa dẫn vào trong nhà kiểm tra.',
        points: 0,
        outcome:
          'Rơi thẳng vào bẫy giả danh của kẻ xấu, đối mặt với nguy cơ bị khống chế hoặc trộm cắp tài sản.',
        isOptimal: false,
        riskLevel: 'danger',
      },
      {
        id: 'D',
        text: 'Sợ hãi tắt hết đèn, trốn vào phòng ngủ im lặng mà không báo cho bố mẹ hay hàng xóm biết.',
        points: 2,
        outcome:
          'Dù chưa mở cửa nhưng khiến người thân không nắm được tình hình để hỗ trợ kịp thời nếu đối tượng cố tình cạy cửa.',
        isOptimal: false,
        riskLevel: 'risky',
      },
    ],
    resolutionIntro:
      'Thảo My kiểm tra chắc chắn chốt cửa đã khóa kỹ, giữ khoảng cách an toàn bên trong và trả lời dứt khoát qua cửa, ngay sau đó gọi điện thông báo cho mẹ Hạnh và nhắn tin sang cho bác hàng xóm bên cạnh để ý giúp. Nghe thấy việc bố mẹ sắp về và bị từ chối mở cửa, người đàn ông lạ mặt lẩm bẩm rồi nhanh chóng bỏ đi.',
    resolutionDialogue: [
      {
        speaker: 'Thảo My',
        role: 'player',
        avatarId: 'player_female',
        sprite: 'havy_determined',
        emotionLabel: 'Giữ chốt cửa & Dứt khoát',
        stageSide: 'left',
        text: 'Bố mẹ cháu đang đi làm gần đây, để cháu gọi bố mẹ về rồi chú làm việc trực tiếp với người lớn nhé. Cháu không tự mở cửa được ạ.',
      },
      {
        speaker: 'Mẹ (Cô Hạnh — Qua điện thoại)',
        role: 'ally',
        avatarId: 'mother',
        sprite: 'mother_warm',
        emotionLabel: 'Xác minh & Bảo vệ',
        stageSide: 'right',
        text: 'Nhà mình không có hẹn thợ điện nào cả! Con cứ khóa chặt cửa trong nhà nhé, bố mẹ và bác hàng xóm đang để ý rồi.',
      },
      {
        speaker: 'Thảo My',
        role: 'player',
        avatarId: 'player_female',
        sprite: 'havy_relieved',
        emotionLabel: 'An toàn trong nhà',
        stageSide: 'left',
        text: 'Dạ vâng ạ, ông ta đã bỏ đi khỏi cổng rồi mẹ ơi.',
      },
    ],
    knowledgeCard: {
      heading: 'An toàn cá nhân khi ở nhà một mình có người lạ gõ cửa',
      message:
        'Kẻ gian thường lợi dụng tâm lý vội vàng, lo sợ sự cố (như sửa điện, giao hàng, thu tiền dịch vụ) để yêu cầu mở cửa khi thấy chỉ có học sinh ở nhà một mình. Hãy luôn giữ cửa khóa chắc chắn, tuyệt đối không cho người lạ vào nhà khi chưa có sự xác nhận trực tiếp từ phụ huynh và chủ động liên hệ với người thân hoặc hàng xóm tin cậy khi cần hỗ trợ.',
      keyTips: [
        'Không mở hé cổng hay mở cửa dù người ngoài mặc áo bảo hộ, đồng phục giao hàng.',
        'Nói vọng qua cửa kín rằng không tự mở được cửa khi chưa có người lớn.',
        'Gọi ngay cho bố mẹ để xác minh và báo hàng xóm tin cậy cùng quan sát giúp.',
      ],
      sdgTag: 'Mục tiêu 16 — An toàn cá nhân & phòng chống xâm hại',
    },
  },

  // ================= NGÀY 6 =================
  {
    id: 's11',
    number: 11,
    day: 6,
    title: 'Tình huống 11: Miệt thị ngoại hình trong gia đình',
    category: 'family_boundary',
    locationLabel: 'Bữa cơm gia đình (bố, mẹ, em trai/gái, bác trai, bác gái)',
    sceneImage: 'assets/scenes/bg_family_dining.png',
    dialogueScene: 'assets/events/cg_s9_family_dinner.png',
    resolutionScene: 'assets/scenes/bg_family_dining.png',
    introSprite: 'uncle_joking',
    hotspots: [
      {
        id: 's11_table',
        label: 'Mâm cơm gia đình',
        x: 50,
        y: 68,
        observation:
          'Bữa cơm gia đình gồm bố, mẹ, em trai/gái, bác trai và bác gái đang quây quần dùng bữa.',
        innerThought:
          'Không khí đang vui vẻ nhưng những câu nhận xét về cân nặng, ngoại hình lại làm mình khó chịu.',
        isClue: true,
      },
      {
        id: 's11_cabinet',
        label: 'Tủ chén & Bầu không khí bàn ăn',
        x: 20,
        y: 44,
        observation:
          'Mọi người đều là người thân, đôi khi buông lời đùa mà chưa nghĩ người nghe đang bị tổn thương.',
        innerThought:
          'Nếu mình thẳng thắn nói cảm nhận một cách lịch sự, mọi người sẽ hiểu và dừng lại.',
        isClue: true,
      },
    ],
    introNarration:
      'Trong bữa cơm gia đình, khi cả nhà đang cùng nhau dùng bữa, bỗng bác gái của người chơi đưa ra nhận xét về cân nặng của người chơi.',
    dialogueLines: [
      {
        speaker: 'Bác trai (Bác Thắng)',
        role: 'npc',
        avatarId: 'family_uncle',
        sprite: 'uncle_joking',
        emotionLabel: 'Nhận xét khiếm nhã',
        stageSide: 'right',
        text: 'Dạo này trông cái N có vẻ béo lên nhỉ, ngực phải nở, mông phải cong thì mới lấy được chồng chứ.',
      },
      {
        speaker: 'Cái N. (Suy nghĩ)',
        role: 'thought',
        avatarId: 'thought',
        sprite: 'minhanh_sad',
        emotionLabel: 'Không thoải mái',
        stageSide: 'left',
        text: 'Cái N. tỏ ra vẻ mặt không thoải mái, thấy vậy bác gái cho rằng mình chỉ nói đùa.',
      },
      {
        speaker: 'Bác trai (Bác Thắng)',
        role: 'npc',
        avatarId: 'family_uncle',
        sprite: 'uncle_joking',
        emotionLabel: 'Cho là nói đùa',
        stageSide: 'right',
        text: 'Khiếp, xị cái mặt ra cho ai coi. Bác cũng chỉ nói thế vì có ý tốt. Nhìn bác gái xem, phải như thế này mới lấy được tấm chồng tốt.',
      },
    ],
    choices: [
      {
        id: 'A',
        text: 'Hùa cùng mọi người để ăn cơm vui vẻ.',
        points: 0,
        outcome: 'Việc bị miệt thị ngoại hình sẽ không chấm dứt hoàn toàn nếu mình không lên tiếng.',
        isOptimal: false,
        riskLevel: 'danger',
      },
      {
        id: 'B',
        text: 'Nói với mọi người rằng điều đó mình cảm thấy không thoải mái.',
        points: 10,
        outcome: 'Mọi người sẽ hiểu được mình không vui và hạn chế nhất vấn đề đó xảy ra.',
        isOptimal: true,
        riskLevel: 'safe',
      },
      {
        id: 'C',
        text: 'Giận dỗi và bỏ bữa cơm.',
        points: 2,
        outcome: 'Có thể gây ra xung đột trong gia đình và bị cho là “phản ứng thái quá”.',
        isOptimal: false,
        riskLevel: 'risky',
      },
      {
        id: 'D',
        text: 'Cáu gắt và cho rằng mọi người quá đáng.',
        points: 5,
        outcome: 'Có thể gây ra xung đột trong gia đình và bị cho là “phản ứng thái quá”.',
        isOptimal: false,
        riskLevel: 'partial',
      },
    ],
    resolutionIntro:
      'Cái N. bình tĩnh chia sẻ thẳng thắn với cả nhà. Mọi người trong gia đình nghe vậy liền hiểu ra và không còn trêu đùa nữa, bầu không khí bữa ăn trở nên nhẹ nhàng và tôn trọng nhau hơn.',
    resolutionDialogue: [
      {
        speaker: 'Cái N.',
        role: 'player',
        avatarId: 'player_female',
        sprite: 'minhanh_firm',
        emotionLabel: 'Lịch sự & Thẳng thắn',
        stageSide: 'left',
        text: 'Con cảm ơn sự quan tâm của mọi người, nhưng những lời nhận xét về ngoại hình như thế này thực sự khiến con thấy không thoải mái và tổn thương lắm ạ. Con hy vọng nhà mình khi ăn cơm sẽ không bàn luận về những chuyện này nữa.',
      },
      {
        speaker: 'Mẹ (Cô Lan Anh)',
        role: 'ally',
        avatarId: 'mother',
        sprite: 'mother_warm',
        emotionLabel: 'Lắng nghe & Tôn trọng',
        stageSide: 'right',
        text: 'Cả nhà hiểu rồi, ăn cơm vui vẻ thôi đừng trêu cháu như thế nữa nhé.',
      },
    ],
    knowledgeCard: {
      heading: 'Bảo vệ ranh giới cá nhân một cách văn minh trong gia đình',
      message:
        'Khi bị miệt thị ngoại hình, việc im lặng hay phản ứng quá gay gắt đều không giải quyết được vấn đề. Hãy thẳng thắn bày tỏ cảm xúc của mình một cách lịch sự để mọi người hiểu và tôn trọng bạn.',
      keyTips: [
        'Không cần cười hùa hay giận dỗi bỏ bữa mà chưa nói rõ cảm nhận.',
        'Dùng lời lẽ bình tĩnh, lịch sự nhưng dứt khoát đặt ranh giới về cơ thể.',
        'Bầu không khí gia đình sẽ tôn trọng hơn khi mọi người hiểu điều bạn không thoải mái.',
      ],
      sdgTag: 'Mục tiêu 5 & 10 — Tôn trọng cá nhân & Giao tiếp phi bạo lực',
    },
  },
  {
    id: 's12',
    number: 12,
    day: 6,
    title: 'Tình huống 12: Người quen bị quấy rối qua tin nhắn',
    category: 'cyber_bullying',
    locationLabel: 'Buổi chiều — Trong một quán cà phê',
    sceneImage: 'assets/scenes/bg_cafe.png',
    dialogueScene: 'assets/events/cg_s10_cafe_phone.png',
    resolutionScene: 'assets/events/cg_s10_cafe_phone.png',
    introSprite: 'lan_scared',
    hotspots: [
      {
        id: 's12_table',
        label: 'Bàn gỗ & Chiếc điện thoại bạn cầm',
        x: 54,
        y: 66,
        observation:
          'Bạn thân ngồi đối diện trông rất căng thẳng, tay cầm điện thoại muốn cho bạn xem chuyện đang làm cậu ấy áp lực nặng nề.',
        innerThought: 'Cậu ấy cần được lắng nghe và chỉ cách giữ bằng chứng an toàn.',
        isClue: true,
      },
      {
        id: 's12_window',
        label: 'Góc bàn yên tĩnh trong quán',
        x: 36,
        y: 44,
        observation:
          'Góc quán cà phê riêng tư, đủ yên tĩnh để hai bạn trò chuyện nghiêm túc.',
        innerThought:
          'Mình tuyệt đối không nên khuyên bạn xóa tin nhắn hay tự ý bóc phốt trên mạng.',
        isClue: true,
      },
    ],
    introNarration:
      'Châu Anh đang đi chơi cùng người bạn thân Khánh Linh trong quán cà phê buổi chiều. Cả 2 đang trò chuyện thì Khánh Linh liền kể cho Châu Anh một bí mật (cảnh hai người cùng xem điện thoại, không để lộ nội dung nhạy cảm ra ngoài).',
    dialogueLines: [
      {
        speaker: 'Khánh Linh',
        role: 'ally',
        avatarId: 'friend_female',
        sprite: 'lan_uncomfortable',
        emotionLabel: 'Căng thẳng',
        stageSide: 'right',
        text: 'Mày ơi, dạo này tao căng thẳng quá.',
      },
      {
        speaker: 'Châu Anh',
        role: 'player',
        avatarId: 'player_female',
        sprite: 'minhanh_firm',
        emotionLabel: 'Lắng nghe',
        stageSide: 'left',
        text: 'Có chuyện gì thế?',
      },
      {
        speaker: 'Khánh Linh',
        role: 'ally',
        avatarId: 'friend_female',
        sprite: 'lan_scared',
        emotionLabel: 'Lo sợ cầu cứu',
        stageSide: 'right',
        text: 'Dạo này t cứ gặp một đứa toàn gửi tin nhắn với hình ảnh nhạy cảm cho tao ý, sợ chết đi được. Giờ tao phải làm sao hả mày?',
      },
    ],
    choices: [
      {
        id: 'A',
        text: 'Nói với bạn nên xóa toàn bộ tin nhắn và không kể thêm với ai vì sợ chuyện bị lan truyền.',
        points: 0,
        outcome:
          'Làm mất bằng chứng quan trọng để xử lý và khiến bạn của mình phải tự mình chịu đựng áp lực trong im lặng.',
        isOptimal: false,
        riskLevel: 'danger',
      },
      {
        id: 'B',
        text: 'Yêu cầu bạn lưu bằng chứng, chặn và báo cáo tài khoản, đồng thời tìm người đáng tin cậy hỗ trợ nếu cần.',
        points: 10,
        outcome:
          'Bảo vệ bản thân an toàn, ngăn chặn hành vi quấy rối và nhận được sự hỗ trợ cần thiết.',
        isOptimal: true,
        riskLevel: 'safe',
      },
      {
        id: 'C',
        text: 'Đăng thông tin cá nhân của người quấy rối lên mạng để trả đũa.',
        points: 5,
        outcome:
          'Khiến sự việc leo thang căng thẳng, có nguy cơ vi phạm pháp luật về quyền riêng tư và bị kẻ quấy trả thù ngược lại.',
        isOptimal: false,
        riskLevel: 'partial',
      },
      {
        id: 'D',
        text: 'Tiếp tục trả lời để tìm hiểu xem người đó muốn gì.',
        points: 2,
        outcome:
          'Tạo thêm cơ hội cho kẻ quấy rối tiếp tục làm phiền, thao túng tâm lý và gây áp lực nặng nề hơn.',
        isOptimal: false,
        riskLevel: 'risky',
      },
    ],
    resolutionIntro:
      'Châu Anh bảo Khánh Linh chụp lại toàn bộ tin nhắn làm bằng chứng, sau đó tiến hành chặn tài khoản và gửi báo cáo vi phạm lên ứng dụng. Đồng thời, Châu Anh khuyên Khánh Linh chia sẻ sự việc với người thân hoặc giáo viên để nhận được sự hỗ trợ và bảo vệ kịp thời.',
    resolutionDialogue: [
      {
        speaker: 'Châu Anh',
        role: 'player',
        avatarId: 'player_female',
        sprite: 'minhanh_firm',
        emotionLabel: 'Hướng dẫn bình tĩnh',
        stageSide: 'left',
        text: 'Bây giờ mày lưu lại hết những tin nhắn này lại cho tao, xong rồi chặn và báo cáo tài khoản này ngay và luôn',
      },
      {
        speaker: 'Khánh Linh',
        role: 'ally',
        avatarId: 'friend_female',
        sprite: 'lan_relieved',
        emotionLabel: 'Nhẹ nhõm',
        stageSide: 'right',
        text: 'Ừ, tao đã làm xong hết rồi. Có cần phải làm gì nữa không nhỉ?',
      },
      {
        speaker: 'Châu Anh',
        role: 'player',
        avatarId: 'player_female',
        sprite: 'minhanh_relieved',
        emotionLabel: 'Đồng hành',
        stageSide: 'left',
        text: 'Tao nghĩ là mày có thể chia sẻ với bố mẹ mày để họ có thể đưa ra cách giải quyết phù hợp nhất.',
      },
    ],
    knowledgeCard: {
      heading: 'Hỗ trợ người quen bị quấy rối bằng hình ảnh nhạy cảm qua tin nhắn',
      message:
        'Hãy luôn lưu giữ bằng chứng, sử dụng chức năng báo cáo, chặn tài khoản và tìm kiếm sự hỗ trợ từ phụ huynh, giáo viên hoặc người đáng tin cậy. Đừng tự mình đối đầu với người lạ khi mình không biết rõ họ là ai.',
      keyTips: [
        'Không khuyên bạn xóa tin nhắn hay giữ bí mật chịu đựng một mình.',
        'Chụp lưu bằng chứng tin nhắn, tài khoản trước khi Chặn & Báo cáo vi phạm.',
        'Động viên bạn chia sẻ với bố mẹ, thầy cô hoặc gọi Tổng đài 111 khi cần.',
      ],
      sdgTag: 'Mục tiêu 3 & 16 — Hỗ trợ đồng đẳng & An toàn số',
    },
  },

  // ================= NGÀY 7 =================
  {
    id: 's13',
    number: 13,
    day: 7,
    title: 'Tình huống 13: Gặp biến thái (Bị đeo bám ở đoạn đường vắng tối)',
    category: 'street_harassment',
    locationLabel: 'Buổi tối muộn — Con ngõ tối vắng về nhà',
    sceneImage: 'assets/scenes/bg_night_alley.png',
    dialogueScene: 'assets/events/cg_s11_alley_follow.png',
    resolutionScene: 'assets/events/cg_s4_convenience_safe.png',
    introSprite: 'stranger_creepy',
    hotspots: [
      {
        id: 's13_store',
        label: 'Cửa hàng tiện lợi sáng đèn đầu ngõ',
        x: 82,
        y: 44,
        observation:
          'Ngay gần lối ra đường lớn có một cửa hàng tiện lợi sáng đèn và có nhân viên trực bên trong.',
        innerThought: 'Đó là nơi đông đúc, có ánh sáng và có thể nhờ trợ giúp ngay!',
        isClue: true,
      },
      {
        id: 's13_lamp',
        label: 'Con ngõ tối & Ánh đèn đường thưa',
        x: 30,
        y: 66,
        observation:
          'Con ngõ vắng tanh buổi đêm, một người đàn ông đi xe máy chạy chậm bám theo sau và liên tục gọi với.',
        innerThought:
          'Tuyệt đối không rẽ vào hẻm cụt tối hơn hay dừng lại đôi co — phải đổi hướng ra chỗ đông người ngay!',
        isClue: true,
      },
    ],
    introNarration:
      'Nhân vật đang đi bộ về nhà qua một con ngõ tối vào buổi tối muộn. Một kẻ lạ mặt tiếp cận, đi xe máy chậm theo sau, liên tục gọi với lại hỏi dò đường và có ý định áp sát chặn đường.',
    dialogueLines: [
      {
        speaker: 'Gã đàn ông lạ mặt',
        role: 'npc',
        avatarId: 'stranger',
        sprite: 'stranger_creepy',
        emotionLabel: 'Đeo bám',
        stageSide: 'right',
        text: 'Em ơi, cho anh hỏi đường một chút!',
      },
      {
        speaker: 'Gã đàn ông lạ mặt',
        role: 'npc',
        avatarId: 'stranger',
        sprite: 'stranger_creepy',
        emotionLabel: 'Tiếp tục gọi với',
        stageSide: 'right',
        text: 'Này, sao không trả lời? Đi đâu mà vội thế?',
      },
      {
        speaker: 'Linh Chi (Suy nghĩ)',
        role: 'thought',
        avatarId: 'thought',
        sprite: 'lan_scared',
        emotionLabel: 'Cảnh giác cao độ',
        stageSide: 'left',
        text: 'Sao người này cứ đi theo mình vậy? Mình không quen biết ông ta. Đường này vắng quá, nếu có chuyện gì xảy ra thì sao? Mình phải làm gì bây giờ?',
      },
    ],
    choices: [
      {
        id: 'A',
        text: 'Đi nhanh qua đoạn vắng, cố gắng im lặng và cúi mặt bước tiếp vì sợ làm lớn chuyện.',
        points: 0,
        outcome: 'Có nguy cơ bị tiếp tục đeo bám và bị cô lập.',
        isOptimal: false,
        riskLevel: 'danger',
      },
      {
        id: 'B',
        text: 'Lập tức đổi hướng sang hướng đông đúc (cửa hàng tiện lợi, nhà hàng), gọi điện thoại to tiếng cho người nhà hoặc bạn bè đang ở gần và nói rõ địa chỉ mình đang đứng.',
        points: 10,
        outcome: 'Tăng khả năng được hỗ trợ và đảm bảo an toàn.',
        isOptimal: true,
        riskLevel: 'safe',
      },
      {
        id: 'C',
        text: 'Dừng lại đôi co, cãi tay đôi với kẻ lạ mặt để thể hiện sự cứng rắn.',
        points: 2,
        outcome:
          'Có thể khiến đối tượng tiếp tục áp sát và tình huống trở nên nguy hiểm hơn.',
        isOptimal: false,
        riskLevel: 'risky',
      },
      {
        id: 'D',
        text: 'Chạy thật nhanh vào một con hẻm nhỏ hoặc góc khuất tối để trốn, tắt nguồn điện thoại vì sợ ánh sáng màn hình làm lộ vị trí.',
        points: 0,
        outcome: 'Có nguy cơ tự đưa mình vào nơi vắng vẻ, khó liên lạc khi cần trợ giúp.',
        isOptimal: false,
        riskLevel: 'danger',
      },
    ],
    resolutionIntro:
      'Linh Chi lập tức đổi hướng đến một cửa hàng tiện lợi gần đó. Khi vào bên trong, Linh Chi nhờ nhân viên hỗ trợ và gọi điện cho mẹ Thu.',
    resolutionDialogue: [
      {
        speaker: 'Linh Chi',
        role: 'player',
        avatarId: 'player_female',
        sprite: 'lan_scared',
        emotionLabel: 'Gọi cứu trợ kịp lúc',
        stageSide: 'left',
        text: 'Mẹ ơi, con đang ở gần cửa hàng tiện lợi trên đường về nhà. Có một người đàn ông lạ đi xe máy cứ đi theo và có ý định chặn đường con. Mẹ đến đón con được không ạ?',
      },
      {
        speaker: 'Mẹ (Cô Thu)',
        role: 'ally',
        avatarId: 'mother',
        sprite: 'mother_warm',
        emotionLabel: 'Trấn an & Đến đón',
        stageSide: 'right',
        text: 'Con đang ở trong cửa hàng đúng không? Cứ ở đó, đừng đi ra ngoài một mình. Mẹ sẽ đến ngay và liên hệ thêm người hỗ trợ nếu cần.',
      },
      {
        speaker: 'Linh Chi',
        role: 'player',
        avatarId: 'player_female',
        sprite: 'lan_relieved',
        emotionLabel: 'An toàn',
        stageSide: 'left',
        text: 'Vâng ạ. Con đã vào chỗ đông người rồi. Con sẽ nhờ nhân viên cửa hàng giúp đỡ trong lúc chờ mẹ.',
      },
      {
        speaker: 'Mẹ (Cô Thu)',
        role: 'ally',
        avatarId: 'mother',
        sprite: 'mother_warm',
        emotionLabel: 'Khẳng định ưu tiên an toàn',
        stageSide: 'right',
        text: 'Con làm đúng rồi. Nếu cảm thấy bị đe dọa, con không cần phải lịch sự hay tiếp tục nói chuyện với người lạ. An toàn của con là quan trọng nhất.',
      },
    ],
    knowledgeCard: {
      heading: 'Kỹ năng tự vệ khi bị người lạ đeo bám ở đường vắng tối',
      message:
        'Hãy ưu tiên di chuyển đến nơi đông người, có ánh sáng và người có thể hỗ trợ. Liên hệ với người thân, bạn bè hoặc lực lượng chức năng khi cảm thấy bị đe dọa. Bạn không cần phải đối đầu hay chứng minh sự can đảm với người đang khiến mình sợ hãi. Hãy tin vào cảm giác bất an của bản thân và chủ động tìm kiếm sự giúp đỡ.',
      keyTips: [
        'Không rẽ vào ngõ nhỏ tối hay tắt điện thoại mất liên lạc.',
        'Đổi hướng ngay về phía cửa hàng sáng đèn, đông người và gọi điện báo rõ địa chỉ.',
        'Chờ trong khu vực có nhân viên/người lớn tới khi người thân đến đón.',
      ],
      sdgTag: 'Mục tiêu 11 — An toàn di chuyển & Kỹ năng tự vệ tình huống',
    },
  },
  {
    id: 's14',
    number: 14,
    day: 7,
    title: 'Tình huống 14: Quấy rối trong không gian kín (Thang máy)',
    category: 'confined_space',
    locationLabel: 'Thang máy chung cư hoặc tòa nhà học thêm',
    sceneImage: 'assets/scenes/bg_elevator.png',
    dialogueScene: 'assets/events/cg_s12_elevator_tense.png',
    resolutionScene: 'assets/events/cg_s12_lobby_safe.png',
    introSprite: 'stranger_creepy',
    hotspots: [
      {
        id: 's14_panel',
        label: 'Bảng điều khiển tầng & Chuông khẩn cấp',
        x: 76,
        y: 62,
        observation:
          'Bảng nút bấm có nút mở cửa, các tầng trung gian có sảnh lễ tân và chuông báo động.',
        innerThought:
          'Mình không cần chờ tới đúng tầng của mình — hễ cửa mở ở tầng có người là phải thoát ra ngay!',
        isClue: true,
      },
      {
        id: 's14_door',
        label: 'Cửa thang máy đóng kín',
        x: 32,
        y: 36,
        observation:
          'Khoang thang máy đang chỉ có hai người và người đàn ông lạ bất ngờ bấm nút dừng giữa chừng.',
        innerThought:
          'Sẵn sàng vật dụng cá nhân tạo khoảng cách, tận dụng cơ hội thoát ra ngoài và kêu cứu ngay khi cửa mở.',
        isClue: true,
      },
    ],
    introNarration:
      'Nhân vật bước vào thang máy chung cư hoặc tòa nhà học thêm để lên trên tầng cao. Chỉ có nhân vật và một người đàn ông lạ mặt bên trong. Người này bấm nút dừng thang giữa chừng và có hành vi chặn cửa hoặc tiến sát quấy rối.',
    dialogueLines: [
      {
        speaker: 'Gã đàn ông lạ mặt',
        role: 'npc',
        avatarId: 'stranger',
        sprite: 'stranger_creepy',
        emotionLabel: 'Chặn lối ra',
        stageSide: 'right',
        text: 'Đừng sợ, anh chỉ muốn nói chuyện với em một chút thôi.',
      },
      {
        speaker: 'Linh Chi (Suy nghĩ)',
        role: 'thought',
        avatarId: 'thought',
        sprite: 'lan_scared',
        emotionLabel: 'Tìm đường thoát hiểm',
        stageSide: 'left',
        text: 'Mình không quen người này. Ông ta đang chặn đường mình. Mình rất sợ, nhưng phải tìm cách thoát khỏi đây và gọi người giúp đỡ.',
      },
    ],
    choices: [
      {
        id: 'A',
        text: 'Im lặng, không dám cử động hay làm gì vì sợ hãi.',
        points: 0,
        outcome:
          'Có nguy cơ tiếp tục bị quấy rối và khó tìm được cơ hội thoát ra.',
        isOptimal: false,
        riskLevel: 'danger',
      },
      {
        id: 'B',
        text: 'Nếu có cơ hội, nhanh chóng di chuyển ra khỏi thang máy khi cửa mở tại tầng có người hoặc khu vực an toàn; lớn tiếng kêu cứu, tìm người hỗ trợ và sử dụng vật dụng cá nhân để tạo khoảng cách nếu cần thiết.',
        points: 10,
        outcome: 'Tăng khả năng thoát khỏi tình huống nguy hiểm và nhận được sự trợ giúp.',
        isOptimal: true,
        riskLevel: 'safe',
      },
      {
        id: 'C',
        text: 'Khóc lóc cầu xin mong được thoát ra.',
        points: 2,
        outcome:
          'Có thể không ngăn được hành vi quấy rối và khiến người chơi khó tập trung tìm cách thoát hiểm.',
        isOptimal: false,
        riskLevel: 'risky',
      },
      {
        id: 'D',
        text: 'Lấy điện thoại ra gọi điện cho bố mẹ hoặc người quen ở gần đó nhất đến giúp mình.',
        points: 3,
        outcome:
          'Có nguy cơ bỏ lỡ cơ hội thoát khỏi không gian kín và tiếp tục bị cô lập.',
        isOptimal: false,
        riskLevel: 'partial',
      },
    ],
    resolutionIntro:
      'Khi thang máy mở cửa tại một tầng có người qua lại, Linh Chi lập tức bước ra ngoài và chạy đến khu vực lễ tân gặp anh Dũng bảo vệ tòa nhà.',
    resolutionDialogue: [
      {
        speaker: 'Linh Chi',
        role: 'player',
        avatarId: 'player_female',
        sprite: 'lan_scared',
        emotionLabel: 'Kêu cứu dứt khoát',
        stageSide: 'left',
        text: 'Chú ơi, giúp cháu với! Có một người đàn ông trong thang máy vừa chặn đường và quấy rối cháu. Cháu không quen người đó!',
      },
      {
        speaker: 'Anh Dũng (Bảo vệ tòa nhà)',
        role: 'ally',
        avatarId: 'staff',
        sprite: 'staff_helpful',
        emotionLabel: 'Hỗ trợ tức thì',
        stageSide: 'right',
        text: 'Cháu bình tĩnh nhé, cứ ở đây với chú. Chú sẽ gọi bảo vệ và hỗ trợ cháu ngay.',
      },
      {
        speaker: 'Linh Chi',
        role: 'player',
        avatarId: 'player_female',
        sprite: 'lan_relieved',
        emotionLabel: 'Đã an toàn',
        stageSide: 'left',
        text: 'Cháu cảm ơn chú. Cháu muốn gọi cho mẹ để mẹ đến đón cháu ạ.',
      },
      {
        speaker: 'Anh Dũng (Bảo vệ tòa nhà)',
        role: 'ally',
        avatarId: 'staff',
        sprite: 'staff_helpful',
        emotionLabel: 'Trấn an',
        stageSide: 'right',
        text: 'Được rồi, cháu cứ gọi cho mẹ. Cháu không cần quay lại thang máy hay tự mình đối mặt với người đó đâu.',
      },
      {
        speaker: 'Mẹ (Cô Thu)',
        role: 'ally',
        avatarId: 'mother',
        sprite: 'mother_warm',
        emotionLabel: 'Đồng hành bảo vệ',
        stageSide: 'right',
        text: 'Con không có lỗi trong chuyện này. Mẹ sẽ đến ngay. Nếu cần, mẹ sẽ cùng con báo cho ban quản lý tòa nhà và cơ quan chức năng để xử lý.',
      },
    ],
    knowledgeCard: {
      heading: 'Kỹ năng thoát hiểm khi bị quấy rối trong không gian kín',
      message:
        'Trong không gian kín, hãy ưu tiên tìm cơ hội di chuyển đến nơi có người và có thể nhận được sự giúp đỡ. Nếu bị quấy rối hoặc đe dọa, hãy lên tiếng kêu cứu khi có thể, tìm cách thoát khỏi tình huống và liên hệ với người đáng tin cậy. Bạn không cần phải chờ đến đúng tầng của mình mới được rời khỏi thang máy. Hãy nhớ rằng: sự an toàn của bạn luôn quan trọng hơn việc giữ phép lịch sự với người đang có hành vi không phù hợp.',
      keyTips: [
        'Thoát ra ngay khi cửa mở ở bất kỳ tầng nào có người qua lại, không chờ đúng tầng.',
        'Dùng vật dụng cá nhân tạo khoảng cách, lớn tiếng kêu cứu tới quầy lễ tân / bảo vệ.',
        'Sự an toàn của bản thân luôn quan trọng hơn phép lịch sự với kẻ quấy rối.',
      ],
      sdgTag: 'Mục tiêu 5 & 11 — Kỹ năng thoát hiểm & Bảo vệ bản thân',
    },
  },
];
