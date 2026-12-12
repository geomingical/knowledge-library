# 知識書庫 Knowledge Library

收藏值得反覆閱讀的演講與課程，整理成繁體中文的閱讀頁。

網站：https://geomingical.github.io/knowledge-library/

## 目前收錄

| 資料夾 | 內容 |
|---|---|
| `2025_karpathy/` | Andrej Karpathy〈Deep Dive into LLMs〉完整中文伴讀 |
| `2026_grok-galaxy/` | Grok Bot Galaxy 三天活動的演講筆記與工作室紀錄 |
| `2026_poteto-agent-trust/` | lauren（@poteto）談如何讓 AI 程式設計代理值得信任 |
| `2026_felix-claude-workflows/` | Felix Rieseberg 的 Claude 工作方法：房屋規劃、個人儀表板與硬體核准按鈕 |
| `2026_ai-practice-handbook/` | AI 實戰手冊：2026 年 10 月 18 位（組）高手在 X 與 YouTube 分享的 AI 工作技巧，附原文提示詞與來源 |
| `2026_ai-frontier-handbook/` | AI 前沿手冊：2026 年 10 月 15 場學術演講與研究者訪談，給非研究者讀的整理 |
| `2026_ai-startup-gtm/` | 13 家 AI 新創（Harvey、Cursor、Sierra 等）如何找到缺口、驗證需求、拿下第一批客戶 |
| `2026_ntu-innovation-summit/` | 2026 臺大創新高峰論壇上午場：郭位、盧志遠、陳其宏、游直翰（Appier）、黃翠慧五場演講與綜合交流筆記 |
| `2026_ms-agent-factory-day/` | Microsoft Agent Factory Day：GitHub 平台數字與 Git 架構重寫、代理時代的開源維護、五位講者的工程實務座談 |
| `2026_orca-guide/` | Orca（stablyai/orca）教學：安裝、多 agent 平行 worktree 流程、Bots 與 CLI、評測者的實用技巧與批評、與 cmux 等工具的比較 |

## 結構

- `index.html`：書庫首頁，列出所有內容，可搜尋與分類。
- `<年份>_<主題>/`：每個來源一個資料夾，頁面都是單一 HTML 檔，直接用瀏覽器開啟即可。
- `assets/`：首頁共用的樣式與腳本。
- `licenses/`：使用工具的授權聲明。

沒有建置步驟。網站由 GitHub Pages 直接發布 `main` 分支。

## 新增一篇

1. 建立 `<年份>_<主題>/index.html`。
2. 在首頁 `index.html` 加一張卡片，並更新篇數與分類數字。
3. 開 PR，合併後網站自動更新。

完整的字幕取得、來源核對、視覺化、瀏覽器驗證與發布流程，見 [AGENTS.md](AGENTS.md)。原始素材留在本機，不隨文章提交。

## 內容與權利

各頁是中文學習筆記與整理者自製圖解。原始演講、影片與畫面的權利屬於各自作者；本站不提供錄影下載。頁面以 [html-visualizer](https://github.com/chenjackle45/html-visualizer)（MIT）製作。
