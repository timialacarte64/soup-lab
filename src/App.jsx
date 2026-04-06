import { useState, useRef, useEffect } from "react";

const STYLE = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Zen+Kaku+Gothic+New:wght@300;400;700&display=swap');

  :root {
    --cream: #FDF6EC;
    --warm-white: #FFF9F2;
    --terracotta: #C4622D;
    --terracotta-light: #E8845A;
    --terracotta-pale: #F5D5C5;
    --brown-deep: #3D1F0D;
    --brown-mid: #7A4020;
    --forest: #3A5A3C;
    --sage: #8FAF7E;
    --sage-pale: #D8EAD0;
    --gold: #C9922A;
    --gold-pale: #F0DCA8;
    --text-dark: #2C1A0E;
    --text-mid: #5C3D22;
    --text-soft: #9B7355;
    --border: rgba(196,98,45,0.2);
    --shadow: 0 4px 24px rgba(61,31,13,0.12);
    --shadow-deep: 0 8px 40px rgba(61,31,13,0.2);
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Zen Kaku Gothic New', sans-serif; background: var(--cream); color: var(--text-dark); }

  .app {
    min-height: 100vh;
    background:
      radial-gradient(ellipse at 20% 0%, rgba(196,98,45,0.08) 0%, transparent 50%),
      radial-gradient(ellipse at 80% 100%, rgba(58,90,60,0.06) 0%, transparent 50%),
      var(--cream);
  }

  .header { text-align: center; padding: 36px 20px 24px; }
  .header::after {
    content: ''; display: block; width: 80px; height: 2px;
    background: linear-gradient(90deg, transparent, var(--terracotta), transparent);
    margin: 14px auto 0;
  }
  .header-icon { font-size: 2.6rem; margin-bottom: 6px; display: block; }
  .header h1 { font-family: 'Playfair Display', serif; font-size: 1.9rem; font-weight: 700; color: var(--brown-deep); }
  .header p { font-size: 0.75rem; color: var(--text-soft); margin-top: 5px; letter-spacing: 0.1em; text-transform: uppercase; font-weight: 300; }

  .tabs { display: flex; max-width: 720px; margin: 0 auto; padding: 0 16px; }
  .tab-btn {
    flex: 1; padding: 10px 6px;
    background: transparent; border: none;
    border-bottom: 2px solid var(--border);
    cursor: pointer; font-family: 'Zen Kaku Gothic New', sans-serif;
    font-size: 0.72rem; color: var(--text-soft);
    transition: all 0.2s;
    display: flex; flex-direction: column; align-items: center; gap: 3px;
  }
  .tab-btn .ti { font-size: 1.1rem; }
  .tab-btn:hover { color: var(--terracotta); }
  .tab-btn.active { color: var(--terracotta); border-bottom: 2px solid var(--terracotta); font-weight: 700; }

  .content { max-width: 720px; margin: 0 auto; padding: 24px 16px 60px; }

  .card {
    background: var(--warm-white);
    border-radius: 16px; border: 1px solid var(--border);
    padding: 22px; box-shadow: var(--shadow); margin-bottom: 14px;
  }
  .card-title {
    font-family: 'Playfair Display', serif; font-size: 1rem;
    color: var(--brown-deep); margin-bottom: 14px;
    display: flex; align-items: center; gap: 8px;
  }

  .tag-input-area {
    display: flex; flex-wrap: wrap; gap: 8px; padding: 12px;
    background: var(--cream); border-radius: 12px;
    border: 1.5px solid var(--border); min-height: 52px; cursor: text;
  }
  .tag {
    background: var(--terracotta-pale); color: var(--brown-mid);
    border-radius: 20px; padding: 4px 10px 4px 12px;
    font-size: 0.82rem; font-weight: 700;
    display: flex; align-items: center; gap: 4px;
    animation: popIn 0.15s ease;
  }
  @keyframes popIn { from { transform: scale(0.8); opacity: 0; } to { transform: scale(1); opacity: 1; } }
  .tag button { background: none; border: none; cursor: pointer; color: var(--brown-mid); font-size: 0.9rem; padding: 0; opacity: 0.6; }
  .tag button:hover { opacity: 1; }
  .tag-input { border: none; background: none; outline: none; font-family: inherit; font-size: 0.88rem; color: var(--text-dark); min-width: 80px; flex: 1; }

  .hint { font-size: 0.72rem; color: var(--text-soft); margin-top: 7px; }
  .preset-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
  .chip {
    padding: 5px 12px; border-radius: 20px;
    background: var(--sage-pale); color: var(--forest);
    font-size: 0.78rem; font-weight: 700;
    border: none; cursor: pointer; transition: all 0.15s;
  }
  .chip:hover { background: var(--sage); color: white; }

  .btn-primary {
    width: 100%; padding: 13px;
    background: linear-gradient(135deg, var(--terracotta), var(--terracotta-light));
    color: white; border: none; border-radius: 12px;
    font-family: inherit; font-size: 0.92rem; font-weight: 700;
    cursor: pointer; margin-top: 14px;
    box-shadow: 0 4px 16px rgba(196,98,45,0.35);
    transition: all 0.2s; letter-spacing: 0.04em;
  }
  .btn-primary:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(196,98,45,0.45); }
  .btn-primary:disabled { opacity: 0.55; cursor: not-allowed; transform: none; }

  .btn-secondary {
    width: 100%; padding: 12px;
    background: white; color: var(--terracotta);
    border: 1.5px solid var(--terracotta); border-radius: 12px;
    font-family: inherit; font-size: 0.88rem; font-weight: 700;
    cursor: pointer; margin-top: 10px; transition: all 0.2s;
  }
  .btn-secondary:hover:not(:disabled) { background: var(--terracotta-pale); }
  .btn-secondary:disabled { opacity: 0.55; cursor: not-allowed; }

  .result-box {
    background: linear-gradient(135deg, rgba(196,98,45,0.04), rgba(58,90,60,0.04));
    border: 1px solid var(--border); border-radius: 12px;
    padding: 18px; margin-top: 14px;
    font-size: 0.86rem; line-height: 1.85;
    color: var(--text-dark); white-space: pre-wrap;
    animation: fadeUp 0.3s ease;
  }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }

  .loading { display: flex; align-items: center; gap: 10px; color: var(--text-soft); font-size: 0.82rem; padding: 14px 0; }
  .dot-anim span {
    display: inline-block; width: 6px; height: 6px;
    border-radius: 50%; background: var(--terracotta);
    margin: 0 2px; animation: bounce 1.2s infinite;
  }
  .dot-anim span:nth-child(2) { animation-delay: 0.2s; }
  .dot-anim span:nth-child(3) { animation-delay: 0.4s; }
  @keyframes bounce { 0%,80%,100% { transform: scale(0.7); opacity: 0.5; } 40% { transform: scale(1); opacity: 1; } }

  .nutrient-row { display: flex; align-items: center; gap: 12px; margin-bottom: 9px; }
  .nutrient-label { font-size: 0.78rem; color: var(--text-mid); width: 78px; flex-shrink: 0; }
  .nutrient-bar-bg { flex: 1; height: 8px; background: var(--cream); border-radius: 4px; overflow: hidden; border: 1px solid var(--border); }
  .nutrient-bar-fill { height: 100%; border-radius: 4px; transition: width 0.7s ease; }
  .nutrient-val { font-size: 0.75rem; color: var(--text-soft); width: 52px; text-align: right; flex-shrink: 0; }

  .nutrition-card {
    background: linear-gradient(135deg, rgba(201,146,42,0.07), rgba(58,90,60,0.05));
    border: 1px solid rgba(201,146,42,0.28);
    border-radius: 14px; padding: 18px; margin-top: 14px;
    animation: fadeUp 0.3s ease;
  }
  .nutrition-card-title {
    font-family: 'Playfair Display', serif; font-size: 0.95rem;
    color: var(--gold); margin-bottom: 14px;
    display: flex; align-items: center; gap: 6px;
  }
  .nutrition-note { font-size: 0.7rem; color: var(--text-soft); margin-top: 10px; font-style: italic; }

  .section-divider {
    display: flex; align-items: center; gap: 12px;
    margin: 20px 0 16px; color: var(--text-soft);
    font-size: 0.72rem; letter-spacing: 0.1em; text-transform: uppercase;
  }
  .section-divider::before, .section-divider::after {
    content: ''; flex: 1; height: 1px;
    background: linear-gradient(90deg, transparent, var(--border), transparent);
  }

  .flavor-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 14px; }
  .flavor-btn {
    padding: 11px; border-radius: 11px;
    border: 1.5px solid var(--border); background: white;
    cursor: pointer; text-align: left; transition: all 0.15s;
    font-family: inherit;
  }
  .flavor-btn:hover { border-color: var(--terracotta); background: var(--terracotta-pale); }
  .flavor-btn.selected { border-color: var(--terracotta); background: var(--terracotta-pale); }
  .flavor-icon { font-size: 1.2rem; display: block; margin-bottom: 3px; }
  .flavor-label { font-size: 0.8rem; font-weight: 700; color: var(--text-dark); }
  .flavor-desc { font-size: 0.7rem; color: var(--text-soft); margin-top: 1px; }

  .soup-sel-btn {
    padding: 7px 14px; border-radius: 22px;
    border: 1.5px solid var(--border); background: white;
    color: var(--text-mid); font-size: 0.8rem;
    cursor: pointer; transition: all 0.15s; font-family: inherit;
  }
  .soup-sel-btn.active { background: var(--brown-deep); color: white; border-color: var(--brown-deep); font-weight: 700; }
  .soup-selector { display: flex; gap: 7px; flex-wrap: wrap; margin-bottom: 14px; }

  .soup-card {
    border-radius: 14px; overflow: hidden; border: 1px solid var(--border);
    background: white; margin-bottom: 10px; cursor: pointer; transition: all 0.2s;
  }
  .soup-card:hover { transform: translateY(-2px); box-shadow: var(--shadow-deep); }
  .soup-card-header { padding: 15px 18px; display: flex; align-items: center; gap: 12px; }
  .soup-flag { font-size: 1.9rem; }
  .soup-name { font-family: 'Playfair Display', serif; font-size: 0.98rem; color: var(--brown-deep); }
  .soup-region { font-size: 0.72rem; color: var(--text-soft); margin-top: 2px; }
  .soup-card-body { padding: 0 18px 14px; font-size: 0.82rem; color: var(--text-mid); line-height: 1.7; display: none; }
  .soup-card.open .soup-card-body { display: block; animation: fadeUp 0.2s ease; }
  .soup-tags-row { display: flex; gap: 5px; flex-wrap: wrap; margin-top: 9px; }
  .soup-tag { padding: 3px 9px; border-radius: 11px; background: var(--gold-pale); color: var(--brown-mid); font-size: 0.7rem; font-weight: 700; }

  .section-label { font-size: 0.72rem; font-weight: 700; color: var(--text-soft); letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 9px; }

  .genre-row { display: flex; gap: 6px; flex-wrap: wrap; }
  .genre-btn {
    padding: 7px 13px; border-radius: 22px;
    border: 1.5px solid var(--border); background: white;
    color: var(--text-mid); font-size: 0.8rem;
    cursor: pointer; transition: all 0.15s; font-family: inherit;
    display: flex; align-items: center; gap: 5px;
  }
  .genre-btn:hover { border-color: var(--forest); color: var(--forest); background: var(--sage-pale); }
  .genre-btn.active { background: var(--forest); color: white; border-color: var(--forest); font-weight: 700; }

  .serving-row { display: flex; gap: 8px; }
  .serving-btn {
    flex: 1; padding: 9px 4px; border-radius: 10px;
    border: 1.5px solid var(--border); background: white;
    color: var(--text-mid); font-size: 0.82rem; font-weight: 400;
    cursor: pointer; transition: all 0.15s; font-family: inherit;
    text-align: center;
  }
  .serving-btn:hover { border-color: var(--gold); color: var(--gold); background: var(--gold-pale); }
  .serving-btn.active { background: var(--gold); color: white; border-color: var(--gold); font-weight: 700; }

  .seasoning-tag { background: var(--sage-pale); color: var(--forest); border-radius: 20px; padding: 4px 10px 4px 12px; font-size: 0.82rem; font-weight: 700; display: flex; align-items: center; gap: 4px; animation: popIn 0.15s ease; }
  .seasoning-tag button { background: none; border: none; cursor: pointer; color: var(--forest); font-size: 0.9rem; padding: 0; opacity: 0.6; }
  .seasoning-tag button:hover { opacity: 1; }
  .seasoning-input-area { border-color: rgba(58,90,60,0.25) !important; }

  .pantry-section { margin-bottom: 20px; }
  .pantry-section-title {
    font-size: 0.8rem; font-weight: 700; color: var(--brown-mid);
    margin-bottom: 10px; display: flex; align-items: center; gap: 6px;
  }
  .pantry-registered {
    display: flex; flex-wrap: wrap; gap: 6px; min-height: 38px;
    padding: 10px 12px; border-radius: 12px;
    background: var(--cream); border: 1.5px dashed var(--border);
  }
  .pantry-empty { font-size: 0.78rem; color: var(--text-soft); align-self: center; }
  .pantry-item {
    display: flex; align-items: center; gap: 5px;
    padding: 5px 10px 5px 12px; border-radius: 20px;
    font-size: 0.82rem; font-weight: 700;
    animation: popIn 0.15s ease;
  }
  .pantry-item.ingredient { background: var(--terracotta-pale); color: var(--brown-mid); }
  .pantry-item.seasoning  { background: var(--sage-pale); color: var(--forest); }
  .pantry-item button { background: none; border: none; cursor: pointer; font-size: 0.85rem; padding: 0; opacity: 0.55; color: inherit; }
  .pantry-item button:hover { opacity: 1; }
  .pantry-add-row { display: flex; gap: 8px; margin-top: 10px; }
  .pantry-add-input {
    flex: 1; padding: 9px 14px; border-radius: 10px;
    border: 1.5px solid var(--border); background: white;
    font-family: inherit; font-size: 0.86rem; outline: none;
    transition: border-color 0.2s;
  }
  .pantry-add-input:focus { border-color: var(--terracotta); }
  .pantry-add-btn {
    padding: 9px 16px; border-radius: 10px;
    background: var(--brown-deep); color: white;
    border: none; font-family: inherit; font-size: 0.82rem; font-weight: 700;
    cursor: pointer; white-space: nowrap; transition: opacity 0.15s;
  }
  .pantry-add-btn:hover { opacity: 0.85; }
  .my-chips-label {
    font-size: 0.68rem; font-weight: 700; color: var(--terracotta);
    letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 5px; margin-top: 10px;
  }
  .my-chip {
    padding: 5px 12px; border-radius: 20px;
    font-size: 0.78rem; font-weight: 700;
    border: 1.5px solid; cursor: pointer; transition: all 0.15s;
  }
  .my-chip.ingredient { background: var(--terracotta-pale); color: var(--brown-mid); border-color: rgba(196,98,45,0.3); }
  .my-chip.ingredient:hover { background: var(--terracotta); color: white; border-color: var(--terracotta); }
  .my-chip.seasoning { background: var(--sage-pale); color: var(--forest); border-color: rgba(58,90,60,0.3); }
  .my-chip.seasoning:hover { background: var(--forest); color: white; border-color: var(--forest); }

  /* Diary */
  .diary-form-date {
    display: flex; align-items: center; gap: 10px; margin-bottom: 14px;
  }
  .diary-form-date input[type="date"] {
    flex: 1; padding: 9px 12px; border-radius: 10px;
    border: 1.5px solid var(--border); background: var(--cream);
    font-family: inherit; font-size: 0.86rem; outline: none;
    color: var(--text-dark); transition: border-color 0.2s;
  }
  .diary-form-date input[type="date"]:focus { border-color: var(--terracotta); }
  .diary-entry {
    border-radius: 14px; border: 1px solid var(--border);
    background: white; overflow: hidden;
    margin-bottom: 10px; animation: fadeUp 0.25s ease;
  }
  .diary-entry-header {
    padding: 13px 16px; display: flex; align-items: center;
    justify-content: space-between; gap: 10px;
    background: linear-gradient(135deg, rgba(196,98,45,0.05), rgba(58,90,60,0.04));
    cursor: pointer;
  }
  .diary-date-badge {
    font-family: 'Playfair Display', serif;
    font-size: 0.88rem; color: var(--brown-deep); font-weight: 700;
  }
  .diary-soup-name {
    font-size: 0.85rem; color: var(--text-mid);
    flex: 1; text-align: right; white-space: nowrap;
    overflow: hidden; text-overflow: ellipsis;
  }
  .diary-entry-body {
    padding: 0 16px 14px; font-size: 0.82rem;
    color: var(--text-mid); line-height: 1.75; display: none;
  }
  .diary-entry.open .diary-entry-body { display: block; animation: fadeUp 0.2s ease; }
  .diary-meta { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 8px; }
  .diary-badge {
    padding: 3px 10px; border-radius: 12px;
    font-size: 0.72rem; font-weight: 700;
  }
  .diary-badge.genre { background: var(--sage-pale); color: var(--forest); }
  .diary-badge.serving { background: var(--gold-pale); color: var(--brown-mid); }
  .diary-memo { font-size: 0.82rem; color: var(--text-dark); white-space: pre-wrap; margin-top: 6px; }
  .diary-del-btn {
    background: none; border: 1px solid rgba(196,98,45,0.3);
    border-radius: 8px; padding: 4px 10px;
    font-size: 0.72rem; color: var(--text-soft);
    cursor: pointer; margin-top: 10px; font-family: inherit;
    transition: all 0.15s;
  }
  .diary-del-btn:hover { background: var(--terracotta-pale); color: var(--terracotta); border-color: var(--terracotta); }
  .diary-empty { text-align: center; padding: 40px 20px; color: var(--text-soft); font-size: 0.88rem; }
  .diary-empty-icon { font-size: 2.4rem; display: block; margin-bottom: 10px; }
  .diary-count { font-size: 0.75rem; color: var(--text-soft); text-align: right; margin-bottom: 12px; }

  /* 日記反映カード */
  .diary-save-card {
    background: linear-gradient(135deg, rgba(201,146,42,0.08), rgba(58,90,60,0.06));
    border: 1.5px solid rgba(201,146,42,0.35);
    border-radius: 14px; padding: 18px; margin-top: 14px;
    animation: fadeUp 0.3s ease;
  }
  .diary-save-title {
    font-family: 'Playfair Display', serif; font-size: 0.95rem;
    color: var(--gold); margin-bottom: 14px;
    display: flex; align-items: center; gap: 7px;
  }
  .diary-save-name {
    font-size: 0.88rem; font-weight: 700; color: var(--brown-deep);
    background: white; border: 1px solid var(--border);
    border-radius: 8px; padding: 8px 12px; margin-bottom: 12px;
  }
  .btn-diary {
    width: 100%; padding: 12px;
    background: linear-gradient(135deg, var(--gold), #D4A840);
    color: white; border: none; border-radius: 12px;
    font-family: inherit; font-size: 0.9rem; font-weight: 700;
    cursor: pointer; margin-top: 12px;
    box-shadow: 0 4px 14px rgba(201,146,42,0.35);
    transition: all 0.2s; letter-spacing: 0.04em;
  }
  .btn-diary:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 6px 18px rgba(201,146,42,0.45); }
  .btn-diary:disabled { opacity: 0.55; cursor: not-allowed; transform: none; }

  /* トースト */
  .toast {
    position: fixed; bottom: 28px; left: 50%; transform: translateX(-50%);
    background: var(--brown-deep); color: white;
    padding: 12px 22px; border-radius: 24px;
    font-size: 0.86rem; font-weight: 700;
    box-shadow: 0 6px 24px rgba(61,31,13,0.3);
    z-index: 999; white-space: nowrap;
    animation: toastIn 0.3s ease;
  }
  @keyframes toastIn { from { opacity: 0; transform: translateX(-50%) translateY(12px); } to { opacity: 1; transform: translateX(-50%) translateY(0); } }
`;

const SOUPS_DB = [
    { flag: "🇫🇷", name: "フレンチオニオンスープ", region: "フランス", desc: "飴色になるまで炒めた玉ねぎとビーフブロス、グリュイエールチーズが香ばしいフランスの定番スープ。オーブンで焼いたクルートンと共に楽しみます。", tags: ["洋風", "チーズ", "玉ねぎ", "コク系"] },
    { flag: "🇯🇵", name: "豚汁", region: "日本", desc: "豚肉と根菜を味噌で仕立てた日本のごちそう汁。大根・ごぼう・こんにゃく・里芋を加えることで食べ応えが増します。", tags: ["和風", "味噌", "豚肉", "根菜"] },
    { flag: "🇹🇭", name: "トムヤムクン", region: "タイ", desc: "レモングラス・カー・こぶみかんの葉が香るタイの代表的な酸辣スープ。エビの旨みと唐辛子の辛みが複雑に絡み合います。", tags: ["アジア", "辛い", "酸っぱい", "エビ"] },
    { flag: "🇮🇹", name: "ミネストローネ", region: "イタリア", desc: "季節の野菜をたっぷり使ったイタリアのトマトベーススープ。パスタや豆を加えてボリューミーに仕上げるのが特徴。", tags: ["洋風", "トマト", "野菜", "豆"] },
    { flag: "🇰🇷", name: "スンドゥブチゲ", region: "韓国", desc: "柔らかい純豆腐と貝・豚肉・キムチを合わせた辛めのチゲ。卵を落として半熟に仕上げるのが定番スタイル。", tags: ["韓国", "辛い", "豆腐", "チゲ"] },
    { flag: "🇺🇸", name: "クラムチャウダー", region: "アメリカ", desc: "あさりの旨みが凝縮したクリーミーな白いスープ。じゃがいも・セロリ・玉ねぎがとろとろに煮えた体が温まる一杯。", tags: ["洋風", "クリーム", "貝", "じゃがいも"] },
    { flag: "🇲🇽", name: "ポサーデ", region: "メキシコ", desc: "豚肉とホミニーを煮込んだ伝統料理。チリソースで深みをつけ、ラディッシュやオレガノをトッピングします。", tags: ["メキシコ", "豚肉", "スパイシー"] },
    { flag: "🇮🇳", name: "ダールスープ", region: "インド", desc: "レンズ豆をクミン・ターメリック・コリアンダーで香りよく煮たインドの家庭料理。毎日食べても飽きない優しい旨み。", tags: ["アジア", "豆", "スパイス", "ベジタリアン"] },
];

const PRESETS = ["玉ねぎ", "じゃがいも", "トマト", "にんじん", "鶏肉", "豆腐", "白菜", "きのこ", "豚肉", "かぼちゃ"];
const SEASONING_PRESETS = ["醤油", "味噌", "塩", "コンソメ", "鶏がらスープ", "みりん", "酒", "ニンニク", "生姜", "バター", "オリーブオイル", "豆板醤"];
const GENRES = [
    { id: "any", label: "おまかせ", icon: "✨" },
    { id: "和食", label: "和食", icon: "🍱" },
    { id: "洋食", label: "洋食", icon: "🥘" },
    { id: "中華", label: "中華", icon: "🥢" },
    { id: "韓国", label: "韓国", icon: "🫕" },
    { id: "エスニック", label: "エスニック", icon: "🌏" },
];
const FLAVORS = [
    { icon: "🌶️", label: "辛味UP", desc: "ピリ辛にアレンジ", id: "spicy" },
    { icon: "🍋", label: "酸味プラス", desc: "さっぱり爽やかに", id: "sour" },
    { icon: "🧄", label: "コクを深める", desc: "うまみ・風味強化", id: "rich" },
    { icon: "🥛", label: "まろやかに", desc: "クリーミーな仕上げ", id: "mild" },
    { icon: "🌿", label: "ハーブ香る", desc: "洋風エスニックに", id: "herb" },
    { icon: "🍯", label: "甘さプラス", desc: "コク甘でまとめる", id: "sweet" },
];

const NUTRI_MAX = { cal: 400, protein: 20, fat: 25, carb: 40, fiber: 10 };
const NUTRI_COLORS = { cal: "#C4622D", protein: "#3A5A3C", fat: "#C9922A", carb: "#6B8E8F", fiber: "#8FAF7E" };
const NUTRI_LABELS = { cal: "カロリー", protein: "タンパク質", fat: "脂質", carb: "炭水化物", fiber: "食物繊維" };
const NUTRI_UNITS = { cal: "kcal", protein: "g", fat: "g", carb: "g", fiber: "g" };

const SOUPS_NUTRITION = [
    { name: "豚汁", cal: 180, protein: 10, fat: 8, carb: 18, fiber: 4 },
    { name: "フレンチオニオン", cal: 220, protein: 9, fat: 11, carb: 22, fiber: 2 },
    { name: "トムヤムクン", cal: 120, protein: 14, fat: 4, carb: 8, fiber: 2 },
    { name: "ミネストローネ", cal: 130, protein: 6, fat: 4, carb: 20, fiber: 5 },
    { name: "クラムチャウダー", cal: 260, protein: 10, fat: 16, carb: 22, fiber: 2 },
    { name: "ダールスープ", cal: 150, protein: 9, fat: 3, carb: 25, fiber: 8 },
];

async function callClaude(prompt) {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            model: "claude-sonnet-4-20250514",
            max_tokens: 1000,
            messages: [{ role: "user", content: prompt }],
        }),
    });
    const data = await res.json();
    return data.content?.[0]?.text || "エラーが発生しました。";
}

function NutritionBars({ data }) {
    return (
        <div>
            {Object.keys(NUTRI_LABELS).map(k => (
                <div key={k} className="nutrient-row">
                    <span className="nutrient-label">{NUTRI_LABELS[k]}</span>
                    <div className="nutrient-bar-bg">
                        <div
                            className="nutrient-bar-fill"
                            style={{
                                width: `${Math.min(100, ((data[k] ?? 0) / NUTRI_MAX[k]) * 100)}%`,
                                background: NUTRI_COLORS[k],
                            }}
                        />
                    </div>
                    <span className="nutrient-val">{data[k] != null ? `${data[k]}${NUTRI_UNITS[k]}` : "—"}</span>
                </div>
            ))}
        </div>
    );
}

function Loading({ text }) {
    return (
        <div className="loading">
            <div className="dot-anim"><span /><span /><span /></div>
            <span>{text}</span>
        </div>
    );
}

// ── TAB 1: レシピ＆アレンジ（統合） ──
function RecipeArrangeTab({ pantryIngredients, pantrySeasonings, onSaveToDiary }) {
    const [tags, setTags] = useState([]);
    const [input, setInput] = useState("");
    const [seasonings, setSeasonings] = useState([]);
    const [sInput, setSInput] = useState("");
    const [genre, setGenre] = useState("any");
    const [servings, setServings] = useState(2);
    const [freeComment, setFreeComment] = useState("");
    const [recipe, setRecipe] = useState("");
    const [recipeLoading, setRecipeLoading] = useState(false);
    const [nutrition, setNutrition] = useState(null);
    const [nutriLoading, setNutriLoading] = useState(false);
    const [selectedFlavors, setSelectedFlavors] = useState([]);
    const [arrangeResult, setArrangeResult] = useState("");
    const [arrangeLoading, setArrangeLoading] = useState(false);
    const [diarySaved, setDiarySaved] = useState(false);
    const [diaryMemo, setDiaryMemo] = useState("");
    const [extractedName, setExtractedName] = useState("");
    const [seasoningLoading, setSeasoningLoading] = useState(false);
    const inputRef = useRef();
    const sInputRef = useRef();

    const addTag = (val, setter, list) => {
        const v = val.trim();
        if (v && !list.includes(v)) setter(prev => [...prev, v]);
    };
    const makeKeyHandler = (inputVal, setInputVal, setter, list) => (e) => {
        if (["Enter", "、", ","].includes(e.key)) {
            e.preventDefault();
            if (inputVal.trim()) { addTag(inputVal, setter, list); setInputVal(""); }
        } else if (e.key === "Backspace" && !inputVal && list.length) {
            setter(prev => prev.slice(0, -1));
        }
    };
    const toggleFlavor = (id) =>
        setSelectedFlavors(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

    const generateRecipe = async () => {
        if (!tags.length) return;
        setRecipeLoading(true);
        setRecipe(""); setNutrition(null); setArrangeResult(""); setSelectedFlavors([]);
        setDiarySaved(false); setDiaryMemo(""); setExtractedName("");
        const genreLabel = genre === "any" ? "ジャンル不問" : genre;
        const seasoningLine = seasonings.length ? `調味料: ${seasonings.join("、")}` : "";

        const commentLine = freeComment.trim() ? `その他リクエスト: ${freeComment.trim()}` : "";

        const recipePrompt = `あなたはプロのスープシェフです。
以下の条件でスープレシピを1品提案してください。

食材: ${tags.join("、")}
${seasoningLine}
ジャンル: ${genreLabel}
人数: ${servings}人分
${commentLine}

以下の形式で：
【料理名】
🍲 概要（1〜2文）
📝 材料（${servings}人分、追加食材含む）
🔥 作り方（3〜5ステップ）
💡 コツ・ポイント

自然な日本語で、実用的で美味しそうな提案をお願いします。`;

        const recipeText = await callClaude(recipePrompt);
        setRecipe(recipeText);

        // 【料理名】を抽出
        const match = recipeText.match(/【(.+?)】/);
        if (match) setExtractedName(match[1]);

        setRecipeLoading(false);

        setNutriLoading(true);
        const nutriPrompt = `次のスープレシピ（1人前）の推定栄養価をJSONで返してください。
キー: cal（kcal・整数）, protein（g・整数）, fat（g・整数）, carb（g・整数）, fiber（g・整数）
JSONのみ返してください。マークダウン不要。

レシピ:
${recipeText}`;
        const nutriRaw = await callClaude(nutriPrompt);
        try {
            const parsed = JSON.parse(nutriRaw.replace(/```json|```/g, "").trim());
            setNutrition(parsed);
        } catch { setNutrition(null); }
        setNutriLoading(false);
    };

    const suggestSeasonings = async () => {
        if (!tags.length) return;
        setSeasoningLoading(true);
        const genreLabel = genre === "any" ? "ジャンル不問" : genre;
        const prompt = `スープシェフとして、以下の食材・ジャンルに合う調味料を4〜6個だけ提案してください。
調味料名のみをカンマ区切りで返してください。説明不要。

食材: ${tags.join("、")}
ジャンル: ${genreLabel}`;
        const raw = await callClaude(prompt);
        const suggestions = raw.split(/[,、，\n]/).map(s => s.trim()).filter(Boolean);
        suggestions.forEach(s => addTag(s, setSeasonings, seasonings));
        setSeasoningLoading(false);
    };

    const generateArrange = async () => {
        if (!recipe) return;
        setArrangeLoading(true); setArrangeResult("");
        const flavorLabels = selectedFlavors.map(id => FLAVORS.find(f => f.id === id)?.label).join("・");
        const prompt = `プロシェフとして、以下のスープを${flavorLabels ? `「${flavorLabels}」方向に` : ""}アレンジする具体的なアイデアを3つ提案してください。
それぞれに追加する食材・調味料・手順の変化を短く説明してください。

スープ:
${recipe}`;
        const r = await callClaude(prompt);
        setArrangeResult(r);
        setArrangeLoading(false);
    };

    return (
        <div>
            <div className="card">
                <div className="card-title">🥬 手持ち食材を入力</div>
                <div className="tag-input-area" onClick={() => inputRef.current?.focus()}>
                    {tags.map(t => (
                        <span key={t} className="tag">
                            {t}
                            <button onClick={e => { e.stopPropagation(); setTags(tags.filter(x => x !== t)); }}>×</button>
                        </span>
                    ))}
                    <input
                        ref={inputRef}
                        className="tag-input"
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        onKeyDown={makeKeyHandler(input, setInput, setTags, tags)}
                        onBlur={() => { if (input.trim()) { addTag(input, setTags, tags); setInput(""); } }}
                        placeholder={tags.length ? "" : "食材を入力してEnter…"}
                    />
                </div>
                <p className="hint">Enterまたは「、」で追加</p>
                <div className="preset-chips">
                    {PRESETS.map(p => <button key={p} className="chip" onClick={() => addTag(p, setTags, tags)}>{p}</button>)}
                </div>
                {pantryIngredients.length > 0 && (
                    <>
                        <div className="my-chips-label">⭐ マイ食材</div>
                        <div className="preset-chips">
                            {pantryIngredients.map(p => (
                                <button key={p} className="my-chip ingredient" onClick={() => addTag(p, setTags, tags)}>{p}</button>
                            ))}
                        </div>
                    </>
                )}

                {/* 調味料 */}
                <div style={{ marginTop: 16 }}>
                    <div className="section-label">🧂 調味料（任意）</div>
                    <div className="tag-input-area seasoning-input-area" onClick={() => sInputRef.current?.focus()}>
                        {seasonings.map(s => (
                            <span key={s} className="seasoning-tag">
                                {s}
                                <button onClick={e => { e.stopPropagation(); setSeasonings(seasonings.filter(x => x !== s)); }}>×</button>
                            </span>
                        ))}
                        <input
                            ref={sInputRef}
                            className="tag-input"
                            value={sInput}
                            onChange={e => setSInput(e.target.value)}
                            onKeyDown={makeKeyHandler(sInput, setSInput, setSeasonings, seasonings)}
                            onBlur={() => { if (sInput.trim()) { addTag(sInput, setSeasonings, seasonings); setSInput(""); } }}
                            placeholder={seasonings.length ? "" : "調味料を入力してEnter…"}
                        />
                    </div>
                    <div className="preset-chips" style={{ marginTop: 8 }}>
                        {SEASONING_PRESETS.map(p => (
                            <button key={p} className="chip" style={{ background: "var(--sage-pale)", color: "var(--forest)" }}
                                onClick={() => addTag(p, setSeasonings, seasonings)}>{p}</button>
                        ))}
                    </div>
                    {pantrySeasonings.length > 0 && (
                        <>
                            <div className="my-chips-label">⭐ マイ調味料</div>
                            <div className="preset-chips">
                                {pantrySeasonings.map(p => (
                                    <button key={p} className="my-chip seasoning" onClick={() => addTag(p, setSeasonings, seasonings)}>{p}</button>
                                ))}
                            </div>
                        </>
                    )}
                    <button
                        onClick={suggestSeasonings}
                        disabled={seasoningLoading || !tags.length}
                        className="btn-secondary"
                        style={{ marginTop: 10 }}
                    >
                        {seasoningLoading ? "⏳ 考え中…" : "✨ おまかせで調味料を提案"}
                    </button>
                </div>

                {/* ジャンル */}
                <div style={{ marginTop: 16 }}>
                    <div className="section-label">🍽️ ジャンル</div>
                    <div className="genre-row">
                        {GENRES.map(g => (
                            <button key={g.id} className={`genre-btn ${genre === g.id ? "active" : ""}`} onClick={() => setGenre(g.id)}>
                                {g.icon} {g.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* 人数 */}
                <div style={{ marginTop: 16 }}>
                    <div className="section-label">👥 人数</div>
                    <div className="serving-row">
                        {[1, 2, 3, 4].map(n => (
                            <button key={n} className={`serving-btn ${servings === n ? "active" : ""}`} onClick={() => setServings(n)}>
                                {n}人分
                            </button>
                        ))}
                    </div>
                </div>

                {/* フリーコメント */}
                <div style={{ marginTop: 16 }}>
                    <div className="section-label">💬 その他リクエスト（任意）</div>
                    <textarea
                        className="input-field"
                        placeholder="例：辛さ控えめにして、子供も食べられるように…など"
                        value={freeComment}
                        onChange={e => setFreeComment(e.target.value)}
                    />
                </div>

                <button className="btn-primary" onClick={generateRecipe} disabled={recipeLoading || !tags.length}>
                    {recipeLoading ? "レシピを考案中…" : "✨ スープレシピを提案"}
                </button>
            </div>

            {recipeLoading && <Loading text="AIがレシピを考案しています…" />}

            {recipe && (
                <>
                    <div className="result-box">{recipe}</div>

                    {/* 日記に反映カード */}
                    {!diarySaved ? (
                        <div className="diary-save-card">
                            <div className="diary-save-title">📔 このレシピを日記に記録する</div>
                            <div className="diary-save-name">🍲 {extractedName || "（スープ名）"}</div>
                            <div className="section-label" style={{ marginTop: 0 }}>メモ・感想（任意）</div>
                            <textarea
                                className="input-field"
                                placeholder="味の感想、実際に作った感想など…"
                                value={diaryMemo}
                                onChange={e => setDiaryMemo(e.target.value)}
                            />
                            <button
                                className="btn-diary"
                                onClick={() => {
                                    const today = new Date().toISOString().slice(0, 10);
                                    onSaveToDiary({
                                        id: Date.now(),
                                        date: today,
                                        name: extractedName || "スープ",
                                        genre: genre === "any" ? "" : genre,
                                        serving: `${servings}人分`,
                                        memo: diaryMemo.trim(),
                                        recipe: recipe,
                                    });
                                    setDiarySaved(true);
                                }}
                            >
                                📔 日記に反映する
                            </button>
                        </div>
                    ) : (
                        <div style={{ textAlign: "center", padding: "12px", color: "var(--forest)", fontSize: "0.85rem", fontWeight: 700 }}>
                            ✅ 日記に記録済み
                        </div>
                    )}

                    {nutriLoading && <Loading text="栄養価を自動計算中…" />}

                    {nutrition && (
                        <div className="nutrition-card">
                            <div className="nutrition-card-title">📊 推定栄養価（1人前）</div>
                            <NutritionBars data={nutrition} />
                            <p className="nutrition-note">※ AIによる推定値です。実際の食材・分量により変動します。</p>
                        </div>
                    )}

                    <div className="section-divider">アレンジ・味変</div>

                    <div className="card">
                        <div className="section-label">アレンジの方向性（複数選択OK）</div>
                        <div className="flavor-grid">
                            {FLAVORS.map(f => (
                                <button
                                    key={f.id}
                                    className={`flavor-btn ${selectedFlavors.includes(f.id) ? "selected" : ""}`}
                                    onClick={() => toggleFlavor(f.id)}
                                >
                                    <span className="flavor-icon">{f.icon}</span>
                                    <div className="flavor-label">{f.label}</div>
                                    <div className="flavor-desc">{f.desc}</div>
                                </button>
                            ))}
                        </div>
                        <button className="btn-secondary" onClick={generateArrange} disabled={arrangeLoading}>
                            {arrangeLoading ? "アイデア考案中…" : "🎨 アレンジアイデアを提案"}
                        </button>
                    </div>

                    {arrangeLoading && <Loading text="シェフAIがアレンジを考案中…" />}
                    {arrangeResult && <div className="result-box">{arrangeResult}</div>}
                </>
            )}
        </div>
    );
}

// ── TAB 2: マイ食材登録 ──
function MyPantryTab({ pantryIngredients, setPantryIngredients, pantrySeasonings, setPantrySeasonings }) {
    const [iInput, setIInput] = useState("");
    const [sInput, setSInput] = useState("");

    const save = async (key, val) => {
        try { await window.storage.set(key, JSON.stringify(val)); } catch { }
    };

    const addItem = (val, list, setList, key) => {
        const v = val.trim();
        if (!v || list.includes(v)) return;
        const next = [...list, v];
        setList(next);
        save(key, next);
    };
    const removeItem = (v, list, setList, key) => {
        const next = list.filter(x => x !== v);
        setList(next);
        save(key, next);
    };

    return (
        <div>
            <div className="card">
                <div className="card-title">🥬 マイ食材</div>
                <div className="pantry-section">
                    <div className="pantry-registered">
                        {pantryIngredients.length === 0
                            ? <span className="pantry-empty">まだ登録されていません</span>
                            : pantryIngredients.map(v => (
                                <span key={v} className="pantry-item ingredient">
                                    {v}
                                    <button onClick={() => removeItem(v, pantryIngredients, setPantryIngredients, "pantry-ingredients")}>×</button>
                                </span>
                            ))
                        }
                    </div>
                    <div className="pantry-add-row">
                        <input
                            className="pantry-add-input"
                            placeholder="食材名を入力…"
                            value={iInput}
                            onChange={e => setIInput(e.target.value)}
                            onKeyDown={e => { if (e.key === "Enter") { addItem(iInput, pantryIngredients, setPantryIngredients, "pantry-ingredients"); setIInput(""); } }}
                        />
                        <button className="pantry-add-btn" onClick={() => { addItem(iInput, pantryIngredients, setPantryIngredients, "pantry-ingredients"); setIInput(""); }}>
                            ＋ 追加
                        </button>
                    </div>
                </div>
            </div>

            <div className="card">
                <div className="card-title">🧂 マイ調味料</div>
                <div className="pantry-section">
                    <div className="pantry-registered">
                        {pantrySeasonings.length === 0
                            ? <span className="pantry-empty">まだ登録されていません</span>
                            : pantrySeasonings.map(v => (
                                <span key={v} className="pantry-item seasoning">
                                    {v}
                                    <button onClick={() => removeItem(v, pantrySeasonings, setPantrySeasonings, "pantry-seasonings")}>×</button>
                                </span>
                            ))
                        }
                    </div>
                    <div className="pantry-add-row">
                        <input
                            className="pantry-add-input"
                            placeholder="調味料名を入力…"
                            value={sInput}
                            onChange={e => setSInput(e.target.value)}
                            onKeyDown={e => { if (e.key === "Enter") { addItem(sInput, pantrySeasonings, setPantrySeasonings, "pantry-seasonings"); setSInput(""); } }}
                        />
                        <button className="pantry-add-btn" onClick={() => { addItem(sInput, pantrySeasonings, setPantrySeasonings, "pantry-seasonings"); setSInput(""); }}>
                            ＋ 追加
                        </button>
                    </div>
                </div>
            </div>

            <p style={{ fontSize: "0.75rem", color: "var(--text-soft)", textAlign: "center", marginTop: 4 }}>
                登録した食材・調味料はレシピタブのチップから素早く追加できます
            </p>
        </div>
    );
}

function RecipeAccordion({ recipe }) {
    const [open, setOpen] = useState(false);
    return (
        <div style={{ marginTop: 10 }}>
            <button
                onClick={() => setOpen(o => !o)}
                style={{
                    background: "none", border: "1px solid var(--border)",
                    borderRadius: 8, padding: "6px 12px",
                    fontSize: "0.78rem", color: "var(--text-mid)",
                    cursor: "pointer", fontFamily: "inherit",
                    display: "flex", alignItems: "center", gap: 6,
                    transition: "all 0.15s",
                }}
            >
                📋 {open ? "レシピを閉じる" : "レシピを確認する"} {open ? "▲" : "▼"}
            </button>
            {open && (
                <div style={{
                    marginTop: 8, padding: "14px 16px",
                    background: "linear-gradient(135deg, rgba(196,98,45,0.04), rgba(58,90,60,0.04))",
                    border: "1px solid var(--border)", borderRadius: 10,
                    fontSize: "0.82rem", lineHeight: 1.8,
                    color: "var(--text-dark)", whiteSpace: "pre-wrap",
                    animation: "fadeUp 0.2s ease",
                }}>
                    {recipe}
                </div>
            )}
        </div>
    );
}

// ── TAB 2: スープ日記 ──
function SoupDiaryTab({ entries, setEntries }) {
    const [loaded] = useState(true);
    const [openId, setOpenId] = useState(null);

    const today = new Date().toISOString().slice(0, 10);
    const [date, setDate] = useState(today);
    const [name, setName] = useState("");
    const [genre, setGenre] = useState("");
    const [serving, setServing] = useState("");
    const [memo, setMemo] = useState("");
    const [saving, setSaving] = useState(false);

    const saveAll = async (next) => {
        try { await window.storage.set("soup-diary", JSON.stringify(next)); } catch { }
    };

    const addEntry = async () => {
        if (!name.trim()) return;
        setSaving(true);
        const entry = { id: Date.now(), date, name: name.trim(), genre, serving, memo: memo.trim() };
        const next = [entry, ...entries].sort((a, b) => b.date.localeCompare(a.date));
        setEntries(next);
        await saveAll(next);
        setName(""); setMemo(""); setGenre(""); setServing("");
        setSaving(false);
    };

    const deleteEntry = async (id) => {
        const next = entries.filter(e => e.id !== id);
        setEntries(next);
        await saveAll(next);
        if (openId === id) setOpenId(null);
    };

    const fmt = (d) => {
        const [y, m, day] = d.split("-");
        const dow = ["日", "月", "火", "水", "木", "金", "土"][new Date(d).getDay()];
        return `${y}/${m}/${day}（${dow}）`;
    };

    return (
        <div>
            {/* 記録フォーム */}
            <div className="card">
                <div className="card-title">📝 今日のスープを記録</div>
                <div className="diary-form-date">
                    <input type="date" value={date} onChange={e => setDate(e.target.value)} />
                </div>
                <div style={{ marginBottom: 10 }}>
                    <div className="section-label">スープ名 *</div>
                    <input
                        className="pantry-add-input"
                        style={{ width: "100%" }}
                        placeholder="例：豚汁、ミネストローネ…"
                        value={name}
                        onChange={e => setName(e.target.value)}
                    />
                </div>
                <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
                    <div style={{ flex: 1 }}>
                        <div className="section-label">ジャンル</div>
                        <select
                            style={{ width: "100%", padding: "9px 10px", borderRadius: 10, border: "1.5px solid var(--border)", background: "var(--cream)", fontFamily: "inherit", fontSize: "0.84rem", outline: "none", color: "var(--text-dark)" }}
                            value={genre} onChange={e => setGenre(e.target.value)}
                        >
                            <option value="">未選択</option>
                            {["和食", "洋食", "中華", "韓国", "エスニック", "その他"].map(g => <option key={g} value={g}>{g}</option>)}
                        </select>
                    </div>
                    <div style={{ flex: 1 }}>
                        <div className="section-label">人数</div>
                        <select
                            style={{ width: "100%", padding: "9px 10px", borderRadius: 10, border: "1.5px solid var(--border)", background: "var(--cream)", fontFamily: "inherit", fontSize: "0.84rem", outline: "none", color: "var(--text-dark)" }}
                            value={serving} onChange={e => setServing(e.target.value)}
                        >
                            <option value="">未選択</option>
                            {["1人分", "2人分", "3人分", "4人分"].map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                    </div>
                </div>
                <div style={{ marginBottom: 4 }}>
                    <div className="section-label">メモ・感想</div>
                    <textarea
                        className="input-field"
                        placeholder="味の感想、アレンジした点、次回の改善点など…"
                        value={memo}
                        onChange={e => setMemo(e.target.value)}
                    />
                </div>
                <button className="btn-primary" onClick={addEntry} disabled={saving || !name.trim()}>
                    {saving ? "保存中…" : "🍲 記録する"}
                </button>
            </div>

            {/* 記録一覧 */}
            {loaded && (
                entries.length === 0 ? (
                    <div className="diary-empty">
                        <span className="diary-empty-icon">🫙</span>
                        まだ記録がありません。<br />今日のスープを記録しましょう！
                    </div>
                ) : (
                    <>
                        <p className="diary-count">全 {entries.length} 件</p>
                        {entries.map(e => (
                            <div key={e.id} className={`diary-entry ${openId === e.id ? "open" : ""}`}>
                                <div className="diary-entry-header" onClick={() => setOpenId(openId === e.id ? null : e.id)}>
                                    <span className="diary-date-badge">{fmt(e.date)}</span>
                                    <span className="diary-soup-name">🍲 {e.name}</span>
                                    <span style={{ color: "var(--text-soft)", fontSize: "0.75rem" }}>{openId === e.id ? "▲" : "▼"}</span>
                                </div>
                                <div className="diary-entry-body">
                                    <div className="diary-meta">
                                        {e.genre && <span className="diary-badge genre">{e.genre}</span>}
                                        {e.serving && <span className="diary-badge serving">{e.serving}</span>}
                                        {e.recipe && <span className="diary-badge" style={{ background: "var(--terracotta-pale)", color: "var(--brown-mid)" }}>レシピあり</span>}
                                    </div>
                                    {e.memo && <div className="diary-memo">{e.memo}</div>}
                                    {e.recipe && <RecipeAccordion recipe={e.recipe} />}
                                    <button className="diary-del-btn" onClick={() => deleteEntry(e.id)}>🗑 削除</button>
                                </div>
                            </div>
                        ))}
                    </>
                )
            )}
        </div>
    );
}

// ── MAIN ──
const TABS = [
    { id: "recipe", icon: "🥣", label: "レシピ＆アレンジ" },
    { id: "diary", icon: "📔", label: "スープ日記" },
    { id: "pantry", icon: "🗂️", label: "マイ食材登録" },
];

export default function App() {
    const [tab, setTab] = useState("recipe");
    const [pantryIngredients, setPantryIngredients] = useState([]);
    const [pantrySeasonings, setPantrySeasonings] = useState([]);
    const [diaryEntries, setDiaryEntries] = useState([]);
    const [toast, setToast] = useState("");

    const showToast = (msg) => {
        setToast(msg);
        setTimeout(() => setToast(""), 2500);
    };

    const saveDiaryEntry = async (entry) => {
        const next = [entry, ...diaryEntries].sort((a, b) => b.date.localeCompare(a.date));
        setDiaryEntries(next);
        try { await window.storage.set("soup-diary", JSON.stringify(next)); } catch { }
        showToast("📔 日記に記録しました！");
    };

    useEffect(() => {
        const load = async () => {
            try {
                const i = await window.storage.get("pantry-ingredients");
                if (i) setPantryIngredients(JSON.parse(i.value));
            } catch { }
            try {
                const s = await window.storage.get("pantry-seasonings");
                if (s) setPantrySeasonings(JSON.parse(s.value));
            } catch { }
            try {
                const d = await window.storage.get("soup-diary");
                if (d) setDiaryEntries(JSON.parse(d.value));
            } catch { }
        };
        load();
    }, []);

    return (
        <>
            <style>{STYLE}</style>
            <div className="app">
                <div className="header">
                    <span className="header-icon">🍲</span>
                    <h1>Soup Lab</h1>
                    <p>AI-powered soup kitchen</p>
                </div>
                <div className="tabs">
                    {TABS.map(t => (
                        <button
                            key={t.id}
                            className={`tab-btn ${tab === t.id ? "active" : ""}`}
                            onClick={() => setTab(t.id)}
                        >
                            <span className="ti">{t.icon}</span>
                            {t.label}
                        </button>
                    ))}
                </div>
                <div className="content">
                    {tab === "recipe" && (
                        <RecipeArrangeTab
                            pantryIngredients={pantryIngredients}
                            pantrySeasonings={pantrySeasonings}
                            onSaveToDiary={saveDiaryEntry}
                        />
                    )}
                    {tab === "diary" && (
                        <SoupDiaryTab
                            entries={diaryEntries}
                            setEntries={setDiaryEntries}
                        />
                    )}
                    {tab === "pantry" && (
                        <MyPantryTab
                            pantryIngredients={pantryIngredients}
                            setPantryIngredients={setPantryIngredients}
                            pantrySeasonings={pantrySeasonings}
                            setPantrySeasonings={setPantrySeasonings}
                        />
                    )}
                </div>
            </div>
            {toast && <div className="toast">{toast}</div>}
        </>
    );
}
