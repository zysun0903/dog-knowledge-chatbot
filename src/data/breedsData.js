export const breedsData = [
  {
    id: "shiba",
    name: "柴犬",
    engName: "Shiba Inu",
    size: "medium",
    character: ["獨立", "忠誠", "愛乾淨", "固執"],
    image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=800",
    bgColor: "from-amber-100 to-orange-100",
    accentColor: "#D97706",
    description: "源自日本的古老犬種，體型精實、雙耳直立、尾巴捲曲。柴犬天性獨立，有時帶點小固執，被戲稱為「披著狗皮的貓」。但牠們對主人極其忠誠，且非常注重個人整潔。",
    stats: {
      energy: 4,
      friendliness: 3,
      grooming: 3,
      trainability: 2
    },
    specs: {
      weight: "8 - 11 kg",
      lifeSpan: "12 - 15 年",
      origin: "日本",
      intellectual: "中等 (自主性強)"
    },
    careTips: {
      diet: "柴犬容易有皮膚過敏問題，建議選擇低敏、含 Omega-3 的優質飼料。控制食量，避免因肥胖造成關節負擔。",
      exercise: "每天需要至少 1 小時的戶外散步與嗅聞活動。出門務必繫牽繩，因為牠們的狩獵本能極強，一旦奔跑很難喚回。",
      grooming: "屬於雙層毛，平常每週梳毛 1-2 次即可。但在春秋換毛季時，毛量會非常驚人，需要每天使用針梳徹底梳理。"
    }
  },
  {
    id: "golden",
    name: "黃金獵犬",
    engName: "Golden Retriever",
    size: "large",
    character: ["溫順", "聰明", "熱情", "友善"],
    image: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=800",
    bgColor: "from-yellow-50 to-amber-100",
    accentColor: "#F59E0B",
    description: "世界上最受歡迎的家庭犬之一。牠們擁有標誌性的金色絲質長毛，眼神溫柔。黃金獵犬非常熱情、樂天且極度聰明，對人類與其他動物都展現出極高的包容力與友善態度。",
    stats: {
      energy: 5,
      friendliness: 5,
      grooming: 4,
      trainability: 5
    },
    specs: {
      weight: "27 - 34 kg",
      lifeSpan: "10 - 12 年",
      origin: "英國蘇格蘭",
      intellectual: "極高 (世界第四)"
    },
    careTips: {
      diet: "屬於「吃貨型」狗狗，極易肥胖。飲食需定時定量，並可補充葡萄糖胺和軟骨素，以保護中大型犬易退化的關節。",
      exercise: "活動量大，每天需要 1.5 到 2 小時的運動，如慢跑、接球或游泳（牠們天生是游泳好手）。",
      grooming: "美麗的金色長毛容易打結，需每天梳理。耳朵呈下垂狀，洗澡後需徹底吹乾，並定期清理耳垢以防發炎。"
    }
  },
  {
    id: "border",
    name: "邊境牧羊犬",
    engName: "Border Collie",
    size: "large",
    character: ["極聰明", "專注", "活力無限", "敏捷"],
    image: "https://images.unsplash.com/photo-1503256207526-0d5d80fa2f47?auto=format&fit=crop&q=80&w=800",
    bgColor: "from-slate-100 to-zinc-200",
    accentColor: "#374151",
    description: "公認智商第一名的犬種，智商相當於 6-8 歲人類小孩。牠們具有強烈的牧羊本能，眼神專注犀利。學習速度極快，能理解繁複的指令，但同時也需要大量的精神刺激與體能消耗。",
    stats: {
      energy: 5,
      friendliness: 4,
      grooming: 3,
      trainability: 5
    },
    specs: {
      weight: "12 - 20 kg",
      lifeSpan: "12 - 15 年",
      origin: "英國/蘇格蘭邊境",
      intellectual: "世界第一"
    },
    careTips: {
      diet: "高運動量需要高優質蛋白質與脂肪來源的飲食。推薦含有肉類蛋白、燕麥與適量膳食纖維的天然糧。",
      exercise: "單純的散步無法滿足牠們！需要飛盤遊戲、障礙賽或敏捷犬訓練等結合體力與智力的運動，每天至少 2 小時以上。",
      grooming: "有長毛與短毛兩種類型。長毛型需要定期修剪足底毛，並在運動後檢查毛髮中是否夾帶戶外的草屑、樹枝。"
    }
  },
  {
    id: "corgi",
    name: "潘布魯克威爾斯柯基犬",
    engName: "Welsh Corgi",
    size: "small",
    character: ["活潑", "大膽", "親人", "警覺心高"],
    image: "https://images.unsplash.com/photo-1612536057832-2ff7ead58194?auto=format&fit=crop&q=80&w=800",
    bgColor: "from-amber-50 to-orange-100",
    accentColor: "#EA580C",
    description: "以招牌「短腿」與「渾圓蜜桃臀」風靡全球。原為牧牛犬，雖然腿短但奔跑速度極快。性格開朗大膽、樂於與人類互動，對環境變化保持警覺，是極佳的家庭伴侶犬。",
    stats: {
      energy: 4,
      friendliness: 5,
      grooming: 3,
      trainability: 4
    },
    specs: {
      weight: "10 - 14 kg",
      lifeSpan: "12 - 15 年",
      origin: "英國威爾斯",
      intellectual: "高 (世界第十一)"
    },
    careTips: {
      diet: "柯基是著名的『易胖體質』，肥胖對牠們長胸短腿的脊椎是致命傷害。應嚴格控制零食攝取，避免油膩食物。",
      exercise: "別小看短腿的威力，牠們精力充沛！每天需要 1 小時左右的散步。注意避免讓牠們頻繁上下樓梯或劇烈跳躍，以免造成脊椎受傷（如IVDD）。",
      grooming: "毛量厚重且掉毛頻繁。每週需進行 2-3 次深度梳理，使用除毛梳能有效減少家裡紛飛的毛髮。"
    }
  },
  {
    id: "poodle",
    name: "貴賓犬",
    engName: "Poodle",
    size: "small",
    character: ["極聰明", "不掉毛", "黏人", "多才多藝"],
    image: "https://images.unsplash.com/photo-1598191950906-f3e41a629b30?auto=format&fit=crop&q=80&w=800",
    bgColor: "from-orange-50 to-amber-50",
    accentColor: "#B45309",
    description: "智商第二名的犬種，分為巨型、標準、迷你與玩具型。擁有捲曲、不易脫落且無體味的毛髮，是過敏體質家庭的首選。貴賓犬性格極為親人、撒嬌，且學習與適應能力極強。",
    stats: {
      energy: 3,
      friendliness: 5,
      grooming: 5,
      trainability: 5
    },
    specs: {
      weight: "3 - 8 kg (玩具/迷你)",
      lifeSpan: "12 - 16 年",
      origin: "法國 / 德國",
      intellectual: "世界第二"
    },
    careTips: {
      diet: "部分小型貴賓犬較挑食。可提供高適口性的濕糧或將飼料泡軟。並注意補充葉黃素等保護亮麗雙眼的營養素。",
      exercise: "每天 40 - 60 分鐘的散步與智力尋寶遊戲即可滿足。小型貴賓關節較為脆弱，需避免從高處沙發直接跳下。",
      grooming: "單層捲毛幾乎不掉毛，但極易打結。每天必須用針梳與排梳梳理，且每 6 - 8 週需要送往專業寵物美容進行修剪造型。"
    }
  }
];
