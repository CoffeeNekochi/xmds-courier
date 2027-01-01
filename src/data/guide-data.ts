export interface JpUiItem {
  category: '主畫面' | '編隊與念靈' | '強化與進化' | '戰鬥與技能';
  jp: string;
  zh: string;
  note: string;
}

export interface CoreMechanicCard {
  id: string;
  code: string;
  title: string;
  jp: string;
  summary: string;
  tip: string;
}

export interface StarterChecklistItem {
  id: string;
  label: string;
  detail: string;
}

export const JP_UI_CHEATSHEET: readonly JpUiItem[] = [
  { category: '主畫面', jp: 'ストーリー', zh: '主線劇情（Story）', note: '推進第一次消滅、失落世界、第二次消滅與天上世界主線章節。' },
  { category: '主畫面', jp: 'クエスト / 特別クエスト', zh: '關卡／特別活動關卡', note: '進入降臨、轉生、素材關卡與 Side Story。' },
  { category: '主畫面', jp: 'タマシイ', zh: '念靈選單', note: '管理隊伍編組、強化合成、進化、覺醒與技能升級。' },
  { category: '主畫面', jp: 'ガチャ', zh: '抽卡（轉蛋）', note: '離線版內可用遊戲內資源體驗各卡池收集念靈。' },
  { category: '主畫面', jp: 'メニュー / その他', zh: '系統選單／設定', note: '調整音量、畫面效能、圖鑑瀏覽與劇情回顧。' },
  { category: '編隊與念靈', jp: 'チーム編成', zh: '隊伍編組', note: '配置 1 名隊長＋4 名隊員（支援助戰角），隊長技決定全隊倍率基調。' },
  { category: '編隊與念靈', jp: 'リーダースキル', zh: '隊長技（Leader Skill）', note: '依屬性、系別或剩餘 HP 條件提供常駐攻擊倍率與減傷。' },
  { category: '編隊與念靈', jp: 'スキル', zh: '主動技能（Active Skill）', note: '吃念珠累計冷卻（CD）施放；砲擊、倍化、轉珠、延遲與減傷為五大核心。' },
  { category: '編隊與念靈', jp: 'マルチスキル', zh: '協力技能', note: '多人協力環境專用的隊友共享或強化效果。' },
  { category: '強化與進化', jp: '強化合成', zh: '念靈強化（升級）', note: '餵食大天使／經驗素材提升念靈等級。' },
  { category: '強化與進化', jp: '進化', zh: '念靈進化（升星）', note: '達滿等後消耗進化素材提升星數與最高等級上限。' },
  { category: '強化與進化', jp: 'アビリティ覚醒', zh: '能力覺醒', note: '解鎖額外被動（如開場縮短 CD、減傷、提升攻擊力與上限突破）。' },
  { category: '強化與進化', jp: 'スキルレベル', zh: '技能等級（SLv）', note: '同技能念靈合成或使用技升素材可縮短發動 CD，對高難關極為關鍵。' },
  { category: '戰鬥與技能', jp: 'チェイン (CHAIN)', zh: '連鎖（Chain）', note: '不漏球連續吃滿同組念珠可加連鎖，每 10 Chain 觸發 FEVER 並大幅增傷。' },
  { category: '戰鬥與技能', jp: 'フィーバー (FEVER)', zh: '狂熱衝刺（FEVER）', note: '進入高速無傷吃珠區間，快速充能主動技並大幅回復血量。' },
  { category: '戰鬥與技能', jp: 'READY / WAIT', zh: '可施放／等待覆蓋中', note: '同類常駐效果不可共存：純技能遇到未結束的複合技能會顯示 WAIT 暫時無法施放。' },
] as const;

export const CORE_MECHANICS: readonly CoreMechanicCard[] = [
  {
    id: 'chain',
    code: 'MECH 01',
    title: '連鎖（Chain）與衝刺（Dive）',
    jp: 'チェイン / ダイブ',
    summary: '單排同色念珠全吃可推進連鎖數；連續跳躍或使用高速衝刺（Dive）技能可跳過危險地形並快速累積 Chain。',
    tip: '失誤掉落坑洞會中斷連段並扣血，新手建議優先熟悉二段跳節奏再追求極速。',
  },
  {
    id: 'fever',
    code: 'MECH 02',
    title: 'FEVER 狂熱衝刺',
    jp: 'フィーバー',
    summary: '累積連鎖至指定區間（每 10 Chain）即進入 FEVER，沿途出現大量屬性念珠與回復珠，是補足技能 CD 與續航的核心節奏點。',
    tip: '高難關卡常刻意壓低失誤以「卡 FEVER」躲避敵方致命大招。',
  },
  {
    id: 'elements',
    code: 'MECH 03',
    title: '五屬性克制與純色隊思維',
    jp: '火・水・木・光・闇',
    summary: '火克木、木克水、水克火（三色循環），光與闇互相克制。組隊通常圍繞單一屬性搭配「倍化＋砲擊＋轉珠/吸珠」形成爆發循環。',
    tip: '開荒初期先練滿 1～2 隊純色（如火隊 SP 明或水／木平衡隊）最有效率。',
  },
  {
    id: 'wait-ready',
    code: 'MECH 04',
    title: '技能 READY / WAIT 共存規則',
    jp: 'スキル重複ルール',
    summary: '源自舊站技能總論：同類型狀態（如減傷 50% 與 75%、純倍化與複合倍化）無法同時共存，複合技能可覆蓋純技能，反之則會進入 WAIT。',
    tip: '編隊時避免放入兩隻互相卡 WAIT 的同類輔助，以免關鍵回合按不出來。',
  },
] as const;

export const STARTER_CHECKLIST: readonly StarterChecklistItem[] = [
  { id: 'c1', label: '確認安裝《消滅都市0.》官方離線版並完成介面音量／效能設定', detail: '於主畫面右下「メニュー」調整畫質與 BGM 音量。' },
  { id: 'c2', label: '熟記主畫面 4 大日文按鈕（ストーリー／クエスト／タマシイ／編成）', detail: '可隨時切回本頁「日文介面翻譯小抄」反查。' },
  { id: 'c3', label: '組建第一支純色開荒隊（隊長倍率＋轉珠／吸珠＋倍化＋砲擊）', detail: '優先讓全隊吃滿隊長技屬性或系別加成。' },
  { id: 'c4', label: '實戰練習不漏珠堆疊 10 / 20 Chain 進入 FEVER', detail: '體會連段倍率提升與 FEVER 補血充能節奏。' },
  { id: 'c5', label: '閱讀舊站搶救的《技能系統介紹》理解 READY / WAIT 與連鎖倍率', detail: '避免複合技能與純技能互卡導致關鍵減傷開不出來。' },
  { id: 'c6', label: '通關「第一次消滅」第 1～3 章並至本站劇情頁設定防雷進度', detail: '在 /story 開啟防雷進度濾鏡，安心重溫不踩劇透。' },
  { id: 'c7', label: '進階查閱《神器聖物（AF）》與《魂體攻略秘籍》規劃中後期隊伍', detail: '針對轉生與降臨關卡準備針對性對策念靈。' },
  { id: 'c8', label: '對多人連線感興趣的玩家，可前往「協力回歸」專區了解社群動向', detail: '獨立深夜專區整理非官方中立資訊與防機器人聯絡方式。' },
] as const;
