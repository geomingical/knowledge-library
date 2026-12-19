# 知識書庫 Knowledge Library

[開啟知識書庫](https://geomingical.github.io/knowledge-library/) · 依主題、講者或關鍵字搜尋繁體中文的課程伴讀、演講筆記與研究整理。

## 百度世界 2026 進階選讀

**[每週百萬件「有效任務」，公司得到了什麼？](https://geomingical.github.io/knowledge-library/2026_baidu-world/)**

如果改成每章各算一次任務，任務數增加了，讀者仍只收到一份報告。要衡量 AI 的貢獻，可以先算一份通過驗收的報告花了多少模型費、覆核工時與重做成本。

這八個選段把同一個問題帶到不同現場。需求預測提早了，採購還來得及改單嗎？電網故障分析加快了，住戶能提早復電嗎？文末用一份山崩事件清單，練習逐筆核對來源。

> 本篇依 [TechNode 原片](https://www.youtube.com/watch?v=UShjn-ygM5E) 的預覽畫面、李彥宏開場講稿與案例報導整理。未取得音訊與語音字幕，19 個時間連結指向相關段落附近。成效數字由大會或案例方提供，未經獨立驗證。

## 更多閱讀

| 主題 | 內容 |
| --- | --- |
| [Orca 教學](https://geomingical.github.io/knowledge-library/2026_orca-guide/) | 安裝 stablyai/orca，以 Git worktree 讓多個代理平行工作，涵蓋 Bots、CLI、實測評價與 cmux 比較。 |
| [Microsoft Agent Factory Day](https://geomingical.github.io/knowledge-library/2026_ms-agent-factory-day/) | GitHub 平台數據、Git 架構重寫、開源維護與五位講者的工程實務座談。 |
| [臺大創新高峰論壇 2026](https://geomingical.github.io/knowledge-library/2026_ntu-innovation-summit/) | 上午場郭位、盧志遠、陳其宏、游直翰（Appier）、黃翠慧五場演講與綜合交流。 |
| [AI 實戰手冊](https://geomingical.github.io/knowledge-library/2026_ai-practice-handbook/) | 2026 年 10 月，18 位（組）實作者在 X 與 YouTube 分享的工作技巧，附原文提示詞與來源。 |
| [AI 前沿手冊](https://geomingical.github.io/knowledge-library/2026_ai-frontier-handbook/) | 以非研究者也能讀懂的方式整理 2026 年 10 月的 15 場學術演講與研究者訪談。 |
| [AI 新創如何拿下第一批客戶](https://geomingical.github.io/knowledge-library/2026_ai-startup-gtm/) | Harvey、Cursor、Sierra 等 13 家新創如何找到市場缺口、驗證需求並取得客戶。 |
| [Felix Rieseberg 的 Claude 工作方法](https://geomingical.github.io/knowledge-library/2026_felix-claude-workflows/) | 房屋規劃、個人儀表板與硬體核准按鈕。 |
| [讓 AI 代理值得信任](https://geomingical.github.io/knowledge-library/2026_poteto-agent-trust/) | lauren（@poteto）談如何判斷 AI 程式設計代理的工作是否可靠。 |
| [Grok Bot Galaxy](https://geomingical.github.io/knowledge-library/2026_grok-galaxy/) | 三天活動的 11 場演講與工作室紀錄，涵蓋工程、產品、銷售、客服與行銷。 |
| [深入理解大型語言模型](https://geomingical.github.io/knowledge-library/2025_karpathy/) | Andrej Karpathy〈Deep Dive into LLMs〉完整中文伴讀。 |

## 本機閱讀與新增筆記

用瀏覽器開啟根目錄的 `index.html` 即可閱讀，無須建置。首頁共用樣式與腳本放在 `assets/`，工具授權聲明放在 `licenses/`。

1. 在 `<年份>_<主題>/index.html` 建立閱讀頁，標明來源與資料限制。原始素材留在本機。
2. 在首頁加入 `reading-card`，填寫 `data-search` 關鍵字與 `data-type` 分類（`course`、`talk` 或 `research`）。更新 `#result-count` 的預設篇數與書庫介紹。分類數字由 `assets/home.js` 自動計算。
3. 更新這份 README 的閱讀連結，確認搜尋、分類、文章連結及返回書庫都能使用。
4. 從內容分支開啟 PR。合併至 `main` 後，GitHub Pages 會自動發布網站。

## 內容與權利

各頁為中文學習筆記與自製圖解，使用 [html-visualizer](https://github.com/chenjackle45/html-visualizer)（MIT）製作。原始演講、影片與畫面的權利屬於各自作者。本站不提供錄影下載。
