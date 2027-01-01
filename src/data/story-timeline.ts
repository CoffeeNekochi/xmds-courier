import type { AssetId } from '@/lib/assets';

export interface StoryDialogue {
  speaker: string;
  role: string;
  avatarAssetId: AssetId;
  accentColor: string;
  line: string;
}

export interface StoryArc {
  id: string;
  level: number;
  eraLabel: string;
  title: string;
  subtitle: string;
  summary: string;
  highlights: string[];
  glossaryKeys: string[];
  dialogues: StoryDialogue[];
  ostAlbumId: 'ost-1-spotify' | 'ost-anime-spotify';
  ostLabel: string;
  wixCredits?: Array<{ label: string; href: string }>;
}

export const SPOILER_LEVEL_OPTIONS = [
  { level: 1, label: '僅看序幕（零劇透）' },
  { level: 2, label: '已讀完 第 1～2 章' },
  { level: 3, label: '已讀完 第 3 章・小雪的故事' },
  { level: 4, label: '已讀完 第 4～5 章・失落世界' },
  { level: 5, label: '已讀完 第二次消滅・天上世界' },
  { level: 6, label: '全劇透開放（含 Afterlost／外傳）' },
] as const;

export const GLOSSARY_HINTS: Record<string, { jp: string; desc: string }> = {
  念靈: {
    jp: 'タマシイ',
    desc: '在「消滅」事件中消失之人的強烈思念具現化而成的存在，唯有小雪等特殊能力者能喚醒並驅動。',
  },
  失落之地: {
    jp: 'ロスト（Lost）',
    desc: '三年前整座都市憑空消失後留下的封閉禁區，內部充滿異常空間與巨大冰柱，被視為人類禁地。',
  },
  連鎖: {
    jp: 'チェイン（Chain）',
    desc: '奔跑中連續接取念珠所累積的連段數，決定攻擊倍率提升並逐步累積進入 FEVER 的量表。',
  },
  FEVER: {
    jp: 'フィーバー',
    desc: '累積滿量表後觸發的高速衝刺狀態，路面湧現大量彩虹與屬性念珠並伴隨熱血高潮旋律。',
  },
  諾亞計畫: {
    jp: 'ノア計画',
    desc: '神祕組織在消滅事件背後暗中推進的核心實驗，牽涉複製體、超能力者與平行世界觀測。',
  },
  石灰化: {
    jp: '石灰化現象',
    desc: '自第 4 章起蔓延於世界的異變現象，象徵不同世界線劇烈碰撞並邁向崩壞的危機徵兆。',
  },
};

export const STORY_ARCS: readonly StoryArc[] = [
  {
    id: 'arc-prologue',
    level: 1,
    eraLabel: 'THREE YEARS AGO // PROLOGUE',
    title: '序幕・第一次消滅',
    subtitle: '一座都市，毫無預兆地從世界上「消滅」了。',
    summary:
      '三年前，某座大都市突然遭到「消滅（Lost）」吞噬，數以萬計居民憑空失蹤，殘留的空洞區域成為無人敢踏足的禁區「失落之地」。三年後，普通運輸員拓也接下委託，從神祕機關設施中救出唯一生還的少女「小雪」，兩人騎上機車，朝向已不存在的城市疾馳而去。',
    highlights: [
      '三年前「第一次消滅」發生，失落之地成為人類禁區',
      '拓也受託救出被囚禁、能召喚「念靈」的少女小雪',
      '小雪收到父親透過量子化暗號送出的訊息，正式展開旅程',
    ],
    glossaryKeys: ['念靈', '失落之地'],
    dialogues: [
      {
        speaker: '拓也',
        role: '專業運輸員',
        avatarAssetId: 'char.takuya.avatar',
        accentColor: 'var(--attr-dark)',
        line: '「抱緊了——既然接下這筆委託，不管終點是禁區還是地獄，我都會把妳送到。」',
      },
      {
        speaker: '小雪',
        role: '唯一生還的少女',
        avatarAssetId: 'char.yuki.avatar',
        accentColor: 'var(--attr-water)',
        line: '「謝謝你，拓也先生……爸爸一定還在『失落之地』裡面等著我。」',
      },
    ],
    ostAlbumId: 'ost-1-spotify',
    ostLabel: '消滅都市 OST 1（啟程主題）',
    wixCredits: [
      {
        label: '舊站文本連結（惡德洛曄／DN 整理）',
        href: 'https://docs.google.com/document/d/1mJPcU-PA29acF82PD7AWRMNrgzJ7q5acBnf7kbO1Zkk/edit',
      },
      {
        label: '主線劇情影音整理（YouTube 清單）',
        href: 'https://www.youtube.com/watch?v=vMoup7QdOmk&list=PLpuIQ3quCbhSi5FD4v6t1ZPHqS3EhwWKr',
      },
    ],
  },
  {
    id: 'arc-ch1-2',
    level: 2,
    eraLabel: 'CHAPTER 01 – 02 // INTO THE LOST',
    title: '第 1～2 章・穿越失落之地',
    subtitle: '神祕機關的封鎖線，與遠端支援的夥伴們。',
    summary:
      '深入失落之地外圍的拓也與小雪，在天才駭客「極客」與「調查員」的通訊支援下，一次次突破機關主任的封鎖與特務阻攔。途中遇見各式承載強烈遺憾的「念靈」，兩人也漸漸察覺這場災難並非單純天災。',
    highlights: [
      '極客與調查員加入遠端支援陣線，破解封鎖區通訊',
      '正面遭遇神祕機關與主任、桔梗等關鍵勢力',
      '透過與念靈的戰鬥與共鳴，拼湊三年前消滅瞬間的線索',
    ],
    glossaryKeys: ['念靈', '連鎖', 'FEVER'],
    dialogues: [
      {
        speaker: '極客',
        role: '天才駭客',
        avatarAssetId: 'char.geek.avatar',
        accentColor: 'var(--attr-wood)',
        line: '「前方封鎖閘門的防火牆我已經撕開 15 秒空檔，油門催到底衝過去吧！」',
      },
      {
        speaker: '調查員',
        role: '情資分析者',
        avatarAssetId: 'char.researcher.avatar',
        accentColor: 'var(--attr-light)',
        line: '「注意周圍異常的念珠波動——神祕機關的實驗紀錄，就藏在這座區域深處。」',
      },
    ],
    ostAlbumId: 'ost-1-spotify',
    ostLabel: '消滅都市 OST 1（疾走突破）',
  },
  {
    id: 'arc-ch3',
    level: 3,
    eraLabel: 'CHAPTER 03 – 3.5 // YUKI & SOMA',
    title: '第 3 章・星的故事與小雪的記憶',
    subtitle: '本該失蹤的弟弟蒼真，在無人的世界深處微笑著。',
    summary:
      '觸及失落之地核心的拓也與小雪，終於與理應消失的弟弟「蒼真」重逢，卻揭開了「諾亞計畫」、複製體實驗與父親留下的殘酷抉擇。第 3.5 章更從小雪視角補完那些未能言說的思念。',
    highlights: [
      '與失蹤三年的弟弟「蒼真」重逢，面對暴走與思念的衝突',
      '揭露「諾亞計畫」與第一次消滅背後的真相全貌',
      '銜接《星的故事》與 3.5 章《小雪的故事》核心情感高潮',
    ],
    glossaryKeys: ['諾亞計畫', '失落之地'],
    dialogues: [
      {
        speaker: '蒼真',
        role: '小雪的弟弟',
        avatarAssetId: 'char.soma.avatar',
        accentColor: 'var(--attr-light)',
        line: '「姊姊，為什麼只有妳活下來了……如果這個世界本身就是一場夢呢？」',
      },
      {
        speaker: '小雪',
        role: '唯一生還的少女',
        avatarAssetId: 'char.yuki.avatar',
        accentColor: 'var(--attr-water)',
        line: '「不是夢！就算一切都被抹去，我依然記得和蒼真一起走過的每一天！」',
      },
    ],
    ostAlbumId: 'ost-1-spotify',
    ostLabel: '消滅都市 OST 1（第 3 章高潮）',
  },
  {
    id: 'arc-ch4-5',
    level: 4,
    eraLabel: 'CHAPTER 04 – 05 // LOST WORLD',
    title: '第 4～5 章・失落世界與石灰化異變',
    subtitle: '接觸第四面牆、石灰化與沙漠化現象席捲而來。',
    summary:
      '「一年後……」平靜並未長久。世界開始出現詭異的「石灰化」與「沙漠化」異變，通往平行世界「失落世界」的裂縫被徹底打開。與關鍵少年「太陽」的相遇，讓拓也與小雪迎來跨越世界線的命運對決。',
    highlights: [
      '石灰化現象爆發，世界線邊界開始崩塌（接觸點）',
      '踏入平行時空「失落世界」，與太陽等人命運交會',
      '舊站收錄第 4 章與第 5 章跨篇章觀測整理',
    ],
    glossaryKeys: ['石灰化', '諾亞計畫'],
    dialogues: [
      {
        speaker: '太陽',
        role: '失落世界的關鍵少年',
        avatarAssetId: 'char.taiyo.avatar',
        accentColor: 'var(--attr-fire)',
        line: '「如果注定要迎來終結，我至少要親手改變這個世界的結局。」',
      },
      {
        speaker: '拓也',
        role: '專業運輸員',
        avatarAssetId: 'char.takuya.avatar',
        accentColor: 'var(--attr-dark)',
        line: '「別說喪氣話了，只要引擎還在轉，我們就能把希望送到下一個世界。」',
      },
    ],
    ostAlbumId: 'ost-anime-spotify',
    ostLabel: 'TV 動畫 OST（失落世界）',
    wixCredits: [
      {
        label: '舊站失落世界文本連結',
        href: 'https://docs.google.com/document/d/1CFldBxWSMI_BOHPj0qXa8OaPUUiihxkkgfmn2Se4fSI/edit',
      },
      {
        label: '失落世界劇情影音整理（Bilibili）',
        href: 'https://www.bilibili.com/video/av13822735/',
      },
    ],
  },
  {
    id: 'arc-2nd-lost',
    level: 5,
    eraLabel: 'SECOND LOST // CELESTIAL WORLD',
    title: '第二次消滅・天上世界',
    subtitle: '跨越重重觀測者之壁，凝視都市起源與終焉。',
    summary:
      '隨著「第二次消滅」降臨，故事邁入《消滅都市0.》宏大的最終核心「天上世界」。一路並肩作戰的夥伴、曾經對立的宿敵與萬千念靈的思念匯聚於終點，共同見證跨越十年的完結篇章。',
    highlights: [
      '「第二次消滅」引爆全新主線篇章與新舊勢力交會',
      '深入「天上世界」，解開所有世界線與觀測者的最終謎題',
      '為營運十年的《消滅都市》主線畫下動人句點',
    ],
    glossaryKeys: ['念靈', '石灰化'],
    dialogues: [
      {
        speaker: '小雪',
        role: '唯一生還的少女',
        avatarAssetId: 'char.yuki.avatar',
        accentColor: 'var(--attr-water)',
        line: '「無論重來幾次，我還是會選擇在那個夜晚，伸手握住拓也先生的手。」',
      },
    ],
    ostAlbumId: 'ost-1-spotify',
    ostLabel: '消滅都市 OST 1（終章迴響）',
    wixCredits: [
      {
        label: '第二次消滅影音參考（Bilibili）',
        href: 'https://www.bilibili.com/video/av21178718/',
      },
    ],
  },
  {
    id: 'arc-afterlost',
    level: 6,
    eraLabel: 'AFTERLOST & SIDE STORIES',
    title: 'Afterlost・小空平行線與外傳（Side Story）',
    subtitle: '主線之外同樣閃耀的平行時空、怪盜團與降臨・轉生物語。',
    summary:
      '包含以少女「小空」為主軸的 Afterlost 平行線、人氣支線「怪盜團」與「SPR5」，以及眾多降臨・轉生念靈的個人回憶錄。舊站「消滅都市小粉絲」的翻譯組（葛長均、DN 等）皆曾留下珍貴翻譯足跡。',
    highlights: [
      'Afterlost 小空平行線：以另一角度重探都市消滅後的記憶',
      '降臨・轉生與 Side Story：完整呈現念靈生前的羈絆與執念',
      '延續舊站翻譯志工群的熱情紀錄，持續於本站補完校對',
    ],
    glossaryKeys: ['念靈', '失落之地'],
    dialogues: [
      {
        speaker: '調查員',
        role: '情資分析者',
        avatarAssetId: 'char.researcher.avatar',
        accentColor: 'var(--attr-light)',
        line: '「每一條平行線與外傳，都保存著這座都市曾經真實存在過的證明。」',
      },
    ],
    ostAlbumId: 'ost-anime-spotify',
    ostLabel: 'TV 動畫 OST（平行線餘韻）',
  },
] as const;
