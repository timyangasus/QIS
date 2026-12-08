# AI Work Log — QIS

QIS Prelink 互動原型（ASUS ZenWiFi 快速設定流程，HTML / CSS / JS，預計做成 PWA）的 AI 協作工作紀錄。
採追加方式記錄，不覆蓋歷史、不重複、不虛構數據；供每月、季度、半年及年度 OKR 績效分析使用。

- Repo：https://github.com/timyangasus/QIS
- 頁面規格：[SPEC.md](SPEC.md)

---

## 2026-12-02｜1_034 / 1_037 等待數據機頁改為不強迫等待

- **專案名稱**：QIS（ZenWiFi Prelink 快速設定原型）
- **需求與工作目的**：WAN 流程（1_120 判斷「沒有 WAN、要不到 IP、US SKU」）中，1_034 要求數據機拔電 3 分鐘、1_037 等數據機開機 3½ 分鐘，原本倒數結束前按鈕是灰色，強迫使用者在畫面上等完。實際上拔電從 1_033 就開始了，頁面倒數不一定準確，因此改成由使用者自行確認時間已到，不再擋住流程；同時保留倒數給想等滿的人參考。
- **完成項目**：
  - 1_034：倒數保留、只當參考；按鈕改為「It’s been off for 3 minutes」，一進頁即可按，直接到 1_036；卡片提示改為「Already off for 3 minutes? You can go on.」。
  - 1_037：倒數保留、只當參考；按鈕改為「I’ve waited 3½ minutes」，一進頁即可按，直接到 1_140。
  - 按鈕文字縮為 18px（其他頁按鈕維持 22px）。
  - 移除已無頁面使用的「倒數中按鈕變灰」樣式與程式碼。
  - SPEC.md 5.3b 與頁面總表同步更新。
- **UE Flow 與互動原型成果**：WAN 流程 1_033 → 1_034 → 1_036 → 1_037 → 1_140 的兩個等待頁從「強制等待」改為「使用者自行確認」，倒數降為輔助資訊；互動原型可在 `QIS_index.html#modem-wait-off`、`#modem-wait-start` 直接操作。
- **AI 協助的工作內容**：
  - 討論設計方向：提出拿掉倒數／倒數降級為參考／預設不倒數＋選擇性計時三種做法並分析優缺點，最後由使用者決定保留倒數、按鈕不擋。
  - 提供 1_037 按鈕命名選項（看燈號 vs. 看時間）及英文文案。
  - 修改程式（screens.js、style.css）、更新 SPEC.md。
  - 在瀏覽器預覽驗證：按鈕可直接按、會跳到正確頁面、倒數會跑完變綠、文字一行放得下、主控台無錯誤。
  - commit 並 push。
- **實際工作時間**：未紀錄
- **傳統作業預估工時**：約 2.5 小時（估算依據：方案討論與規格整理 0.5h、Figma 兩頁按鈕狀態與文案修改 0.5h、前端修改兩頁按鈕行為／文案／樣式並移除舊樣式 1h、測試兩條路徑與規格文件更新 0.5h；以一位設計師加一位前端工程師的一般作業流程估算）
- **相關連結**：
  - Issue：無
  - Commit：[aa21035](https://github.com/timyangasus/QIS/commit/aa21035)、[2ce02c0](https://github.com/timyangasus/QIS/commit/2ce02c0)、[948857b](https://github.com/timyangasus/QIS/commit/948857b)、[0633811](https://github.com/timyangasus/QIS/commit/0633811)、[6f10ace](https://github.com/timyangasus/QIS/commit/6f10ace)
  - Figma：無
- **完成狀態**：已完成（原型已更新並 push）
- **Release 狀態**：未 Release（互動原型階段）

---

## 2026-12-08｜設定流程改為一步一頁、未偵測到 WAN 合併為 E1 / E2

- **專案名稱**：QIS（ZenWiFi Prelink 快速設定原型）
- **需求與工作目的**：依使用者提供的原型檔《QIS pre-setup prototype》調整 Pre-setup 流程：設定流程從「兩頁輪播＋燈號確認頁」改為一步一頁的 4 個步驟，讓使用者一次只做一件事；未偵測到 WAN 的錯誤處理從 4 頁合併為 2 頁，縮短流程。等待頁維持不強迫等待（與原型的倒數鎖按鈕不同，依使用者決定）。
- **完成項目**：
  - 設定流程 1_033 → 1_035（新增）→ 1_036 → 1_040：Unplug modem / Connect cable / Plug modem back / Power on and check light，導覽列下加「n of 4」步驟指示，文字與按鈕照原型（Modem is unplugged、Cable connected、Modem is ready、The light is solid blue）。
  - 順序照原型改為「先插回數據機、等就緒，再開路由器」；1_040 拿掉勾選框與 Next，改單一按鈕＋ It is not solid blue light. 連結。
  - 插圖：原型為 placeholder，改用既有扁平 SVG 動畫風格，新畫「只插數據機、燈依序亮起後恆亮」與「路由器插電、呼吸綠燈轉恆亮藍燈」兩張；點插圖可重播。
  - 未偵測到 WAN：1_034 E1（No Internet from modem，Step 1 of 2，3:00）、1_037 E2（Plug your modem back in.，Step 2 of 2，3:30），1_120 判斷 2 直接到 E1；按鈕縮短為 Off for 3 minutes / Waited 3½ minutes，隨時可按，字級回到 22pt。
  - Setup Guide 改為 1_051 準備物品 → 1_052–1_055 同 4 個步驟 → 1_057 準備節點（新頁碼）→ Done 回 1_050。
  - 移除不再使用的程式與樣式：舊 WAN 版 1_033 / 1_036 畫面、MODEM_FLOW 流程切換、why 說明、燈號頁舊版、未使用的輪播圖。
  - SPEC.md 5.3a、5.3b、5.5a、流程判斷與頁碼表同步更新。
- **UE Flow 與互動原型成果**：
  - 設定流程：1_030 → 1_033 → 1_035 → 1_036 → 1_040 → 1_050（每頁一步、n of 4）。
  - 錯誤處理：1_120 → 1_034 E1 → 1_037 E2 → 1_140。
  - Setup Guide：1_051 → 1_052 → 1_053 → 1_054 → 1_055 → 1_057 → 1_050。
  - 可在 `QIS_index.html` 直接操作。
- **AI 協助的工作內容**：
  - 比對原型檔與現有流程的差異（頁面拆分、開機順序、按鈕寫法、倒數鎖定），整理成待決事項供使用者決定。
  - 提出等待頁按鈕縮短方案。
  - 重構程式（screens.js、style.css）、繪製兩張新 SVG 動畫、更新 SPEC.md。
  - 在瀏覽器預覽逐頁截圖並以腳本點完三條路徑，確認頁面順序、步驟指示、按鈕去向正確，主控台無錯誤。
  - commit 並 push。
- **實際工作時間**：未紀錄
- **傳統作業預估工時**：約 2 個工作天（16 小時）（估算依據：原型比對與流程討論 2h；Figma 重新拆分 4 個步驟頁、2 個錯誤頁、Setup Guide 6 頁並調整文案 4h；2 張新插圖動畫設計與製作 4h；前端重構頁面與移除舊流程程式 4h；三條路徑測試與規格文件更新 2h。以一位 UX 設計師加一位前端工程師的一般作業流程估算）
- **相關連結**：
  - Issue：無
  - Commit：[01a2e98](https://github.com/timyangasus/QIS/commit/01a2e98)
  - Figma：無（來源為使用者提供的 HTML 原型檔）
- **完成狀態**：已完成（原型已更新並 push）
- **Release 狀態**：未 Release（互動原型階段）

---

## 2026-12-08｜設定步驟與 E1 / E2 示意圖換成原型插圖

- **專案名稱**：QIS（ZenWiFi Prelink 快速設定原型）
- **需求與工作目的**：設定步驟 1–4 與錯誤處理 E1 / E2 的示意圖改用使用者提供的《QIS pre-setup prototype》插圖，讓原型與提案一致。
- **完成項目**：
  - 移植原型插圖（S1、S2、P2、S34、LIGHT）與其 CSS 循環動畫：插頭拉出／推入、網路線虛線流動、光環擴散；支援減少動態效果設定。
  - 1_033 = S1、1_035 = P2、1_036 = S34、1_040 = LIGHT；Setup Guide 1_052–1_055 同步。
  - E1（1_034）：S1 播 3.5 秒後換成 S2（POWER OFF）；E2（1_037）：S34。
  - E1 / E2 的倒數卡片改為插圖下方一行參考用倒數（數字＋細進度條），按鈕仍隨時可按。
  - 移除不再使用的舊插圖與小數據機圖程式、樣式。
  - SPEC.md 5.3a、5.3b、5.5a 同步更新。
- **UE Flow 與互動原型成果**：流程不變（1_030 → 1_033 → 1_035 → 1_036 → 1_040 → 1_050；1_120 → 1_034 → 1_037 → 1_140），6 頁示意圖改為原型插圖。
- **AI 協助的工作內容**：將原型 HTML 的 SVG 與動畫移植進專案（命名加前綴避免衝突）、調整等待頁版型、在瀏覽器預覽逐頁截圖確認、確認倒數仍正常、更新 SPEC 與本紀錄、commit 並 push。
- **實際工作時間**：未紀錄
- **傳統作業預估工時**：約 3 小時（估算依據：6 頁插圖替換與動畫移植 1.5h、等待頁倒數版型調整 0.5h、測試與規格文件更新 1h；以一位前端工程師的一般作業流程估算）
- **相關連結**：
  - Issue：無
  - Commit：[726ea89](https://github.com/timyangasus/QIS/commit/726ea89)、[1f322cb](https://github.com/timyangasus/QIS/commit/1f322cb)（SPEC）
  - Figma：無（來源為使用者提供的 HTML 原型檔）
- **完成狀態**：已完成（原型已更新並 push）
- **Release 狀態**：未 Release（互動原型階段）
