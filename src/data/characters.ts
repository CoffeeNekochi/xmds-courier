import type { AssetId } from '@/lib/assets';

export type CharacterGroup =
  | 'protagonists'
  | 'first-lost'
  | 'second-lost'
  | 'guides'
  | 'phantom-thieves'
  | 'spr5';

export interface MainCharacter {
  slug: string;
  nameZh: string;
  nameJp: string;
  nameEn: string;
  cv?: string;
  group: CharacterGroup;
  groupLabel: string;
  chapterRef: string;
  role: string;
  quote: string;
  profile: string;
  fullAssetId: AssetId;
  iconAssetId: AssetId;
}

export const CHARACTER_GROUP_TABS: ReadonlyArray<{ id: 'all' | CharacterGroup; label: string }> = [
  { id: 'all', label: '全部（21）' },
  { id: 'protagonists', label: '主角同行（2）' },
  { id: 'first-lost', label: '第一次消滅・夥伴（4）' },
  { id: 'second-lost', label: '第二次消滅・冰柱（3）' },
  { id: 'guides', label: '彼方引路之魂（3）' },
  { id: 'phantom-thieves', label: '怪盜團（4）' },
  { id: 'spr5', label: 'SPR5（5）' },
] as const;

export const MAIN_CHARACTERS: readonly MainCharacter[] = [
  // === 主角同行（2） ===
  {
    slug: 'takuya',
    nameZh: '拓也',
    nameJp: 'タクヤ',
    nameEn: 'TAKUYA',
    cv: '杉田智和',
    group: 'protagonists',
    groupLabel: '主角同行',
    chapterRef: '全主線核心',
    role: '專業運輸員',
    quote: '「不管前方是什麼樣的消滅，我的工作就是把委託人送到目的地。」',
    profile:
      '騎乘機車穿梭都市的「專業運輸員」，過去曾隸屬偵探組織。接受委託救出被囚禁的小雪後，陪伴她一同深入禁區「失落之地」，在無數危機與葛藤中成為故事最堅實的依靠。',
    fullAssetId: 'char.takuya.full',
    iconAssetId: 'char.takuya.icon',
  },
  {
    slug: 'yuki',
    nameZh: '小雪',
    nameJp: 'ユキ',
    nameEn: 'YUKI',
    cv: '花澤香菜',
    group: 'protagonists',
    groupLabel: '主角同行',
    chapterRef: '全主線核心',
    role: '唯一生還的少女',
    quote: '「我聽見了……爸爸的聲音，從那座已經消失的城市裡傳來。」',
    profile:
      '三年前「消滅」事件中唯一的生還者，擁有喚醒並驅動「念靈」的不可思議力量。為了尋找在消滅中失蹤的父親與弟弟蒼真，向拓也委託了一場橫跨失落之地的危險旅途。',
    fullAssetId: 'char.yuki.full',
    iconAssetId: 'char.yuki.icon',
  },

  // === cha01：第一次消滅・支撐兩人的夥伴們（4） ===
  {
    slug: 'researcher',
    nameZh: '調查員',
    nameJp: 'リサーチャー',
    nameEn: 'RESEARCHER',
    cv: '中恵光城',
    group: 'first-lost',
    groupLabel: '第一次消滅・夥伴',
    chapterRef: '「第一次消滅」',
    role: '情資與事件追蹤者',
    quote: '「因為喜歡啊……你那樣的活法。」——出自《第一次消滅》',
    profile:
      '因緣際會與踏上危險旅途的小雪、拓也相遇。歷經遺憾、猶豫與掙扎後，選擇以冷靜縝密的情資分析一路支撐兩人前進的重要夥伴。',
    fullAssetId: 'char.researcher.full',
    iconAssetId: 'char.researcher.icon',
  },
  {
    slug: 'geek',
    nameZh: '極客',
    nameJp: 'ギーク',
    nameEn: 'GEEK',
    cv: '西村太佑',
    group: 'first-lost',
    groupLabel: '第一次消滅・夥伴',
    chapterRef: '「第一次消滅」',
    role: '天才駭客',
    quote: '「系統漏洞我來開路，你只要抓緊龍頭往前衝就行了！」',
    profile:
      '身處通訊彼端的天才駭客。看似隨性愛吐槽，卻總在拓也與小雪最危急的時刻破解封鎖線與神祕機關網路，是團隊不可或缺的技術後盾。',
    fullAssetId: 'char.geek.full',
    iconAssetId: 'char.geek.icon',
  },
  {
    slug: 'headhunter',
    nameZh: '獵頭者',
    nameJp: 'ヘッドハンター',
    nameEn: 'HEADHUNTER',
    cv: '福田賢二',
    group: 'first-lost',
    groupLabel: '第一次消滅・夥伴',
    chapterRef: '「第一次消滅」',
    role: '情報仲介與掮客',
    quote: '「每個人都有自己的利害與算盤，但這趟旅程值得我押上一注。」',
    profile:
      '遊走於各方勢力之間的情報人物。起初帶著現實與利己的眼光看待委託，卻在見證拓也與小雪的決意後，化作從旁協助的關鍵助力。',
    fullAssetId: 'char.headhunter.full',
    iconAssetId: 'char.headhunter.icon',
  },
  {
    slug: 'scientist',
    nameZh: '研究者',
    nameJp: '研究者',
    nameEn: 'SCIENTIST',
    cv: '新垣樽助',
    group: 'first-lost',
    groupLabel: '第一次消滅・夥伴',
    chapterRef: '「第一次消滅」',
    role: '消滅現象研究者',
    quote: '「就算過去無法挽回，我也必須把『消滅』背後的真相親手揭開。」',
    profile:
      '深知「消滅」現象核心秘密的研究人員。背負沉重的過往與愧疚，在旅途中協助解開失落之地的異常結構，引導眾人直面事件源頭。',
    fullAssetId: 'char.scientist.full',
    iconAssetId: 'char.scientist.icon',
  },

  // === cha02：第二次消滅・圍繞冰柱而戰的人們（3） ===
  {
    slug: 'suzuna',
    nameZh: '菘',
    nameJp: 'スズナ',
    nameEn: 'SUZUNA',
    cv: '佐倉綾音',
    group: 'second-lost',
    groupLabel: '第二次消滅・冰柱',
    chapterRef: '「第二次消滅」',
    role: '冰柱事件關鍵人物',
    quote: '「為了奪回隨著消滅而失去的一切，每個人都背負著自己的正義。」',
    profile:
      '在「第二次消滅」篇章登場的核心人物之一。面對失去的珍貴之人、記憶與未來，在圍繞關鍵「冰柱」的激烈衝突中做出自己的抉擇。',
    fullAssetId: 'char.suzuna.full',
    iconAssetId: 'char.suzuna.icon',
  },
  {
    slug: 'chief',
    nameZh: '主任',
    nameJp: 'チーフ',
    nameEn: 'CHIEF',
    cv: '安元洋貴',
    group: 'second-lost',
    groupLabel: '第二次消滅・冰柱',
    chapterRef: '「第二次消滅」',
    role: '機關高層指揮者',
    quote: '「喂……你現在已經足夠幸福了吧？」——出自《第二次消滅》',
    profile:
      '掌握強大指揮權限的關鍵人物。抱持著自身堅信的正義與秩序觀，在圍繞「冰柱」展開的衝突中與拓也一行人形成強烈價值觀對撞。',
    fullAssetId: 'char.chief.full',
    iconAssetId: 'char.chief.icon',
  },
  {
    slug: 'kikyo',
    nameZh: '桔梗',
    nameJp: 'キキョウ',
    nameEn: 'KIKYO',
    cv: '愛美',
    group: 'second-lost',
    groupLabel: '第二次消滅・冰柱',
    chapterRef: '「第二次消滅」',
    role: '圍繞冰柱的行動者',
    quote: '「若是能把失去的未來親手奪回來，我什麼代價都願意付。」',
    profile:
      '捲入第二次消滅與冰柱爭奪戰的重要女性角色。在各方勢力交錯的局勢中，懷抱著難以割捨的執念踏入戰場核心。',
    fullAssetId: 'char.kikyo.full',
    iconAssetId: 'char.kikyo.icon',
  },

  // === cha03：來自彼方的引路人（3） ===
  {
    slug: 'yoshiaki',
    nameZh: '義明',
    nameJp: 'ヨシアキ',
    nameEn: 'YOSHIAKI',
    cv: '松岡禎丞',
    group: 'guides',
    groupLabel: '彼方引路之魂',
    chapterRef: '「來自彼方的引路人」',
    role: '尋找兄長的魔術師',
    quote: '「我的『思念』，將與你同在。」——出自《來自彼方的引路人》',
    profile:
      '不斷尋找失蹤兄長的魔術師。將消失之人的強烈記憶與願望化作身姿，出現在旅人面前，象徵著《消滅都市》中「思念具現化」的代表人物之一。',
    fullAssetId: 'char.yoshiaki.full',
    iconAssetId: 'char.yoshiaki.icon',
  },
  {
    slug: 'akira',
    nameZh: '明',
    nameJp: 'アキラ',
    nameEn: 'AKIRA',
    cv: '中村悠一',
    group: 'guides',
    groupLabel: '彼方引路之魂',
    chapterRef: '「來自彼方的引路人」',
    role: '誓言守護小雪的 SP',
    quote: '「只要我還站得起來，就絕不讓任何人傷害小雪！」',
    profile:
      '一心渴望守護小雪的 SP（特勤保鑣）。直率熱血且極具正義感，從物語初期便陪伴無數玩家並肩作戰的經典角色。',
    fullAssetId: 'char.akira.full',
    iconAssetId: 'char.akira.icon',
  },
  {
    slug: 'mirai',
    nameZh: '未來',
    nameJp: 'ミライ',
    nameEn: 'MIRAI',
    cv: '井澤美香子',
    group: 'guides',
    groupLabel: '彼方引路之魂',
    chapterRef: '「來自彼方的引路人」',
    role: '面臨書法大賽的女國中生',
    quote: '「還沒能寫完的那一筆，和沒說出口的心願，全都留在這裡了。」',
    profile:
      '原本正準備迎接書法大賽的女子中學生。因消滅事件而被迫中斷的日常與未竟願望，使她成為最能代表普通市民思念的動人角色。',
    fullAssetId: 'char.mirai.full',
    iconAssetId: 'char.mirai.icon',
  },

  // === cha04：怪盜團（4） ===
  {
    slug: 'tsubasa',
    nameZh: '翼',
    nameJp: 'ツバサ',
    nameEn: 'TSUBASA',
    cv: '島﨑信長',
    group: 'phantom-thieves',
    groupLabel: '怪盜團',
    chapterRef: '「覺醒之時」',
    role: '怪盜團團長',
    quote: '「今天也要華麗地……將目標竊取到手！」——出自《覺醒之時》',
    profile:
      '為了弟弟而以奪回神器（Artifact）為目標、率領個性鮮明怪盜團的團長。行事華麗大膽，為了各自的野心與羈絆而在夜色中起舞。',
    fullAssetId: 'char.tsubasa.full',
    iconAssetId: 'char.tsubasa.icon',
  },
  {
    slug: 'sumire',
    nameZh: '菫',
    nameJp: 'スミレ',
    nameEn: 'SUMIRE',
    cv: '遠藤ゆりか',
    group: 'phantom-thieves',
    groupLabel: '怪盜團',
    chapterRef: '「覺醒之時」',
    role: '怪盜團成員',
    quote: '「擋在我們面前的阻礙，就由我親手斬開吧。」',
    profile:
      '聚集於團長翼麾下的怪盜團成員之一。憑藉果斷凌厲的行動力穿梭於黑夜之中，與夥伴們共同奔赴每一場高風險行動。',
    fullAssetId: 'char.sumire.full',
    iconAssetId: 'char.sumire.icon',
  },
  {
    slug: 'yayoi',
    nameZh: '彌生',
    nameJp: 'ヤヨイ',
    nameEn: 'YAYOI',
    cv: '大橋彩香',
    group: 'phantom-thieves',
    groupLabel: '怪盜團',
    chapterRef: '「覺醒之時」',
    role: '怪盜團成員',
    quote: '「只要能和大家待在一起，這場夜幕演出就絕不會落幕。」',
    profile:
      '怪盜團中氣質鮮明的成員之一。在危險與戲劇張力交織的任務裡，懷抱著「想與重要之人在一起」的念頭在夜色下奔馳。',
    fullAssetId: 'char.yayoi.full',
    iconAssetId: 'char.yayoi.icon',
  },
  {
    slug: 'rui',
    nameZh: '路易',
    nameJp: 'ルイ',
    nameEn: 'RUI',
    cv: 'KENN',
    group: 'phantom-thieves',
    groupLabel: '怪盜團',
    chapterRef: '「覺醒之時」',
    role: '怪盜團成員',
    quote: '「把既定的規則全部扭轉過來，才配得上怪盜團之名。」',
    profile:
      '以獨特美學與從容氣場輔助團長翼的怪盜團成員，與團內夥伴共同交織出人氣極高的怪盜團系列篇章。',
    fullAssetId: 'char.rui.full',
    iconAssetId: 'char.rui.icon',
  },

  // === cha05：SPR5（5） ===
  {
    slug: 'rena',
    nameZh: '蕾娜',
    nameJp: 'レナ',
    nameEn: 'RENA',
    group: 'spr5',
    groupLabel: 'SPR5',
    chapterRef: '「邁向夢想彼端」',
    role: 'SPR5 偶像成員',
    quote: '「和大家在一起的這一瞬間，絕對會是永恆的！！！」——出自《邁向夢想彼端》',
    profile:
      '在人氣投票的浪潮與消滅陰影中掙扎前行的偶像團體成員之一。與夥伴們並肩跨越困境，朝著「武術館」演唱會的夢想全力奔跑。',
    fullAssetId: 'char.rena.full',
    iconAssetId: 'char.rena.icon',
  },
  {
    slug: 'nami',
    nameZh: '波',
    nameJp: 'ナミ',
    nameEn: 'NAMI',
    group: 'spr5',
    groupLabel: 'SPR5',
    chapterRef: '「邁向夢想彼端」',
    role: 'SPR5 偶像成員',
    quote: '「就算舞台曾被消滅奪走，我們的歌聲也不會就這樣停下。」',
    profile:
      'SPR5 成員之一，在聚光燈背後的壓力與彼此扶持之間成長，與成員們一同守護邁向夢想舞台的約定。',
    fullAssetId: 'char.nami.full',
    iconAssetId: 'char.nami.icon',
  },
  {
    slug: 'homura',
    nameZh: '焰',
    nameJp: 'ホムラ',
    nameEn: 'HOMURA',
    group: 'spr5',
    groupLabel: 'SPR5',
    chapterRef: '「邁向夢想彼端」',
    role: 'SPR5 偶像成員',
    quote: '「把內心燃燒的熱情，全部唱進這場不留遺憾的演出裡！」',
    profile:
      'SPR5 成員之一，以真摯率直的能量鼓舞著身旁的隊友，成為團體跨越迷惘與考驗時的重要支柱。',
    fullAssetId: 'char.homura.full',
    iconAssetId: 'char.homura.icon',
  },
  {
    slug: 'haruka',
    nameZh: '遙',
    nameJp: 'ハルカ',
    nameEn: 'HARUKA',
    group: 'spr5',
    groupLabel: 'SPR5',
    chapterRef: '「邁向夢想彼端」',
    role: 'SPR5 偶像成員',
    quote: '「只要五個人還在一起，再遙遠的『武術館』我們也能抵達。」',
    profile:
      'SPR5 成員之一，在殘酷的排名競爭與消滅世界裡，始終珍惜團隊間難以取代的羈絆與舞台光芒。',
    fullAssetId: 'char.haruka.full',
    iconAssetId: 'char.haruka.icon',
  },
  {
    slug: 'yua',
    nameZh: '由愛',
    nameJp: 'ユア',
    nameEn: 'YUA',
    group: 'spr5',
    groupLabel: 'SPR5',
    chapterRef: '「邁向夢想彼端」',
    role: 'SPR5 偶像成員',
    quote: '「謝謝每一個還願意聽見我們歌聲的人，我們一定會站上那座舞台。」',
    profile:
      'SPR5 成員之一，將對粉絲與同伴的珍惜化作前進動力，與眾人攜手朝著夢想的彼端邁進。',
    fullAssetId: 'char.yua.full',
    iconAssetId: 'char.yua.icon',
  },
] as const;
