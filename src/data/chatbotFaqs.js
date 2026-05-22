export const faqQuestions = [
  "哪些食物狗狗絕對不能吃？",
  "如何訓練狗狗定點上廁所？",
  "幼犬一天該睡多久？",
  "推薦適合新手養的狗嗎？",
  "柴犬真的跟貓一樣固執嗎？"
];

export const initialMessages = [
  {
    id: "welcome-1",
    sender: "bot",
    text: "汪汪！我是小汪博士 🐾，您的智能狗狗知識客服！",
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  },
  {
    id: "welcome-2",
    sender: "bot",
    text: "不論您是想了解狗狗品種特性、日常飼養技巧、飲食安全禁忌，或是新手訓練問題，我都很樂意為您解答喔！🐶",
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  },
  {
    id: "welcome-3",
    sender: "bot",
    text: "您可以直接在下方輸入問題，或是點選上方的「熱門常見問題」快速諮詢！👇",
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }
];

export function getBotResponse(userMessage) {
  const query = userMessage.trim().toLowerCase();

  // 1. Food Taboo Query
  if (query.includes("食物") || query.includes("不能吃") || query.includes("禁忌") || query.includes("中毒") || query.includes("巧克力")) {
    return {
      type: "list",
      text: "⚠️ 這是非常重要的安全知識！以下是狗狗絕對不能碰的致命食物，請家長們務必收好：",
      data: [
        { title: "🍫 巧克力與可可製品", desc: "含有可可鹼，會影響心臟及神經系統，嚴重可能致命。" },
        { title: "🧅 洋蔥、大蒜與韭菜", desc: "含有二硫化物，會破壞狗狗的紅血球，引發溶血性貧血。" },
        { title: "🍇 葡萄與葡萄乾", desc: "極少分量即可導致急性的腎衰竭，症狀為嘔吐、無精打采。" },
        { title: "🥑 酪梨 (牛油果)", desc: "果肉、果核與葉子中含有毒素『Persin』，會引發胃腸不適與呼吸困難。" },
        { title: "堅果類 (尤其是夏威夷豆)", desc: "會造成肌肉無力、發燒、嘔吐，甚至短暫癱瘓。" },
        { title: "☕ 咖啡因與茶鹼", desc: "茶、咖啡、可樂等含有咖啡因，會引發心悸、手腳顫抖與癲癇。" },
        { title: "🍬 木糖醇 (Xylitol)", desc: "常見於無糖口香糖、部分花生醬。會引發胰島素激增，導致低血糖與急性肝衰竭。" }
      ]
    };
  }

  // 2. Potty Training Query
  if (query.includes("上廁所") || query.includes("定點") || query.includes("大小便") || query.includes("訓練")) {
    return {
      type: "text",
      text: "🧻 訓練狗狗「定點上廁所」需要耐心與讚美，以下是小汪博士整理的黃金步驟：\n\n" +
            "1️⃣ **規劃專屬廁所**：選擇一個安靜的地方放置尿墊，並在上面沾一點狗狗的尿液作為氣味誘引。\n\n" +
            "2️⃣ **掌握關鍵時間**：狗狗通常在【起床後】、【進食後 15-30 分鐘】、【激烈運動後】會有便意，請在此時將牠帶至尿墊旁。\n\n" +
            "3️⃣ **建立口令連結**：當狗狗開始排泄時，輕聲說出「尿尿」或「便便」等指令，讓牠將指令與動作連結。\n\n" +
            "4️⃣ **黃金 3 秒讚美**：排泄完成後【3秒內】給予熱烈讚美並餵食高價值零食！這能讓牠知道在這邊上廁所有極大的好處。\n\n" +
            "❌ **切記**：如果發現狗狗隨地尿尿，『絕對不要事後打罵』，因為牠無法理解過去的錯誤，反而會誤以為「排泄這件事會挨打」而躲起來偷尿。直接默默清理乾淨並徹底除臭即可！"
    };
  }

  // 3. Puppy Sleep Query
  if (query.includes("睡眠") || query.includes("睡覺") || query.includes("幼犬") || query.includes("休息")) {
    return {
      type: "text",
      text: "💤 **幼犬的睡眠時間是非常驚人的喔！**\n\n" +
            "• **2-4 個月大的幼犬**：每天需要 **18 - 20 小時** 的睡眠。牠們的身體正在快速發育，大腦需要充足的睡眠來進行整合。\n" +
            "• **成年犬 (1歲以上)**：每天也需要 **12 - 14 小時** 的睡眠，其中包含深層睡眠與淺層小憩。\n\n" +
            "💡 **博士貼士**：\n" +
            "如果幼犬在睡覺，請交代家人絕對不要去吵醒牠。睡眠不足的狗狗容易情緒焦慮、免疫力下降，甚至會變得愛咬人或過度興奮喔！"
    };
  }

  // 4. Beginner dog recommendation Query
  if (query.includes("新手") || query.includes("推薦") || query.includes("適合養")) {
    return {
      type: "text",
      text: "🎒 **小汪博士為新手家長推薦的兩大犬種：**\n\n" +
            "1️⃣ **黃金獵犬**：性格超級溫順、容忍度極高、學習能力強。雖然體型較大、掉毛較多，但其極佳的脾氣能讓新手的飼養挫折感降到最低！\n" +
            "2️⃣ **貴賓犬**：智商超高、好訓練。最關鍵的是牠們「幾乎不掉毛、無體味」，非常適合住在公寓的都市家庭。只需注意需要定期送美容剪毛。\n\n" +
            "⚠️ **新手不推薦首養**：哈士奇（精力過剩易拆家）、柴犬（個性固執且自主性強，需要非常豐富的訓練心法與原則）。"
    };
  }

  // 5. Breed inquiries
  if (query.includes("柴犬") || query.includes("shiba")) {
    return {
      type: "breedCard",
      text: "🐕 關於【柴犬】的分析：柴犬自主性極高，雖然外表可愛，但教導牠們需要『溫柔而堅定』的原則，像貓咪一樣需要尊重牠們的個人空間喔！",
      data: {
        id: "shiba",
        name: "柴犬 (Shiba Inu)",
        stats: { energy: 4, friendliness: 3, grooming: 3, trainability: 2 },
        spec: "體重：8-11 kg | 壽命：12-15 年",
        tip: "換毛期毛量驚人，固執脾氣需要耐心引導。"
      }
    };
  }

  if (query.includes("黃金獵犬") || query.includes("黃金") || query.includes("golden")) {
    return {
      type: "breedCard",
      text: "🦮 關於【黃金獵犬】的分析：牠們是人見人愛的「暖男」，非常體貼且親人，對新手的容錯率極高，只是要注意牠們的食量與關節保健！",
      data: {
        id: "golden",
        name: "黃金獵犬 (Golden Retriever)",
        stats: { energy: 5, friendliness: 5, grooming: 4, trainability: 5 },
        spec: "體重：27-34 kg | 壽命：10-12 年",
        tip: "溫順熱情，需要適量運動與關節防護。"
      }
    };
  }

  if (query.includes("邊境") || query.includes("邊牧") || query.includes("border")) {
    return {
      type: "breedCard",
      text: "🧠 關於【邊境牧羊犬】的分析：牠們是狗狗界的「智商天花板」！飼養牠們不只要消耗牠們的體力，更要透過智力遊戲消耗腦力，否則牠們會自己發明「拆家遊戲」喔！",
      data: {
        id: "border",
        name: "邊境牧羊犬 (Border Collie)",
        stats: { energy: 5, friendliness: 4, grooming: 3, trainability: 5 },
        spec: "體重：12-20 kg | 壽命：12-15 年",
        tip: "智商世界第一，需要高度的精神與體力刺激。"
      }
    };
  }

  if (query.includes("柯基") || query.includes("corgi")) {
    return {
      type: "breedCard",
      text: "🍑 關於【柯基犬】的分析：柯基的蜜桃臀跟短腿極具療癒感，但原為牧牛犬的牠們其實精力非常旺盛，且脊椎結構長，需要嚴防肥胖與跳躍！",
      data: {
        id: "corgi",
        name: "威爾斯柯基犬 (Corgi)",
        stats: { energy: 4, friendliness: 5, grooming: 3, trainability: 4 },
        spec: "體重：10-14 kg | 壽命：12-15 年",
        tip: "需嚴格控制體重，避免頻繁上下樓梯傷及脊椎。"
      }
    };
  }

  if (query.includes("貴賓") || query.includes("poodle")) {
    return {
      type: "breedCard",
      text: "🐩 關於【貴賓犬】的分析：超級聰明且非常黏人，完全是小天使。牠們幾乎不掉毛，非常推薦給容易過敏的飼主，但要常常梳毛避免打結喔！",
      data: {
        id: "poodle",
        name: "貴賓犬 (Poodle)",
        stats: { energy: 3, friendliness: 5, grooming: 5, trainability: 5 },
        spec: "體重：3-8 kg (玩具/迷你) | 壽命：12-16 年",
        tip: "不掉毛無體味，但毛髮極易打結，需要深度美容。"
      }
    };
  }

  // 6. Generic Fallback
  return {
    type: "text",
    text: "汪汪！🐾 您的問題很有趣！小汪博士推薦您可以輸入以下關鍵字來做更精準的查詢：\n\n" +
          "• 輸入 **『柴犬』**、**『黃金獵犬』**、**『柯基』**、**『貴賓』** 等品種，可查看詳細的數據評分卡！\n" +
          "• 輸入 **『食物』** 查詢狗狗有哪些絕對不能吃的禁忌。\n" +
          "• 輸入 **『訓練』** 學習定點上廁所的五大黃金步驟。\n" +
          "• 輸入 **『睡眠』** 了解幼犬一天到底需要睡多久。\n\n" +
          "有任何問題，隨時問我唷！🦴"
  };
}
