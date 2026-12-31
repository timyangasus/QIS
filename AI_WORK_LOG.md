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

---

## 2026-12-08｜E1 / E2 移除倒數

- **專案名稱**：QIS（ZenWiFi Prelink 快速設定原型）
- **需求與工作目的**：未偵測到 WAN 的 E1 / E2 等待頁不再顯示倒數，等待時間只寫在說明文字中，由使用者自行確認後按按鈕繼續。
- **完成項目**：
  - 移除 E1（1_034）、E2（1_037）插圖下方的倒數數字與進度條。
  - 移除倒數程式（含 demo 加速）與對應樣式。
  - 按鈕 Off for 3 minutes / Waited 3½ minutes 維持隨時可按。
  - SPEC.md 5.3b 與頁碼表同步更新。
- **UE Flow 與互動原型成果**：1_120 → 1_034 E1 → 1_037 E2 → 1_140 流程不變，兩頁改為無倒數。
- **AI 協助的工作內容**：修改程式與樣式、在瀏覽器預覽確認兩頁已無倒數且無主控台錯誤、更新 SPEC 與本紀錄、commit 並 push。
- **實際工作時間**：未紀錄
- **傳統作業預估工時**：約 1 小時（估算依據：兩頁移除倒數元件與程式 0.5h、測試與規格文件更新 0.5h；以一位前端工程師的一般作業流程估算）
- **相關連結**：
  - Issue：無
  - Commit：[ec2171c](https://github.com/timyangasus/QIS/commit/ec2171c)
  - Figma：無
- **完成狀態**：已完成（原型已更新並 push）
- **Release 狀態**：未 Release（互動原型階段）

---

## 2026-12-08｜新增手機 IP mismatch 錯誤處理（QR Code 入口）

- **專案名稱**：QIS（ZenWiFi Prelink 快速設定原型）
- **需求與工作目的**：依《QIS 增加IP錯誤error handle》改版：手機連上路由器 Wi‑Fi 後 getinfo 失敗且手機 IP 與路由器不在同一網段時，原本單一頁訊息過於複雜，改為依落入次數分兩頁逐步提示，並不再顯示 SSID / IP。本次先做 QR Code 入口的整頁版。
- **完成項目**：
  - 1_070 Detecting 轉 2 秒後跳出 DEMO 判斷「正常／手機 IP mismatch」，累計落入次數。
  - 第 1 次 → 新增 1_071 Page A（手機 Wi‑Fi 關掉再開、重新連線）；第 2 次 → 新增 1_072 Page B（① 重插網路線 上層 LAN → 本機 WAN ② 手機 Wi‑Fi 重開）；第 3 次起直接進 1_080 接續流程。
  - 兩頁同 Setup Guide 淺色版型：Wi‑Fi 錯誤圖示、Something went wrong、Try Again（回 1_060 重新掃描，不自動重跑）、Report an Issue（接 1_345 → 1_350）。
  - 回到 1_010（含 RESET）次數歸零；DEMO 判斷編號順延。
  - SPEC.md 新增 5.7a，更新 5.7、流程判斷表與頁碼表。
- **UE Flow 與互動原型成果**：1_060 掃描 → 1_070 → 正常：1_080；IP mismatch：第 1 次 1_071 → Try Again 回 1_060 → 1_070 → 第 2 次 1_072 → 回 1_060 → 第 3 次起 1_080。可在 `QIS_index.html` 操作。
- **AI 協助的工作內容**：
  - 解讀錯誤處理文件，說明觸發條件（IP 不同網段，不是抓不到 IP）與兩種入口差異。
  - 提出在原型中的觸發位置、頁碼、風格與計數做法，供使用者決定（決定先做 QR 入口）。
  - 實作頁面、判斷與計數，繪製錯誤圖示。
  - 在瀏覽器預覽以腳本跑過第 1／2／3 次、歸零與正常路徑，確認按鈕去向與主控台無錯誤。
  - 更新 SPEC 與本紀錄，commit 並 push。
- **實際工作時間**：未紀錄
- **傳統作業預估工時**：約 6 小時（估算依據：需求文件解讀與流程討論 1h、Figma 兩頁設計與圖示 1.5h、前端新增兩頁與次數判斷 2h、多次落入情境測試 0.5h、規格文件更新 1h；以一位 UX 設計師加一位前端工程師的一般作業流程估算）
- **相關連結**：
  - Issue：無
  - Commit：[d1c5991](https://github.com/timyangasus/QIS/commit/d1c5991)
  - Figma：無（來源為使用者提供的 HTML 流程文件）
- **完成狀態**：已完成 QR Code 入口；手動連線入口彈窗版待手動連線頁完成後補上
- **Release 狀態**：未 Release（互動原型階段）

---

## 2026-12-08｜1_071 / 1_072 Report an Issue 發送後回到錯誤頁

- **專案名稱**：QIS（ZenWiFi Prelink 快速設定原型）
- **需求與工作目的**：從 IP 錯誤頁 1_071 / 1_072 點 Report an Issue，經 1_345 同意、1_350 發送後，原本會跳到 1_360 首頁，不符合情境；應回到原本的錯誤頁，讓使用者繼續處理。
- **完成項目**：
  - 1_350 發送：從 1_071 / 1_072 進來時回到該頁（取代方式換頁，該頁返回仍回 1_060）；從 1_340 等其他入口維持到 1_360。
  - 進入 1_010、1_340 時清除返回目標，避免其他入口被帶回錯誤頁。
  - SPEC.md 5.7a、5.18 與頁碼表同步更新。
- **UE Flow 與互動原型成果**：1_071 / 1_072 → Report an Issue → 1_345 同意 → 1_350 發送 → 回到 1_071 / 1_072。
- **AI 協助的工作內容**：修改程式；在瀏覽器預覽以腳本跑過 1_071、1_072、1_340 三個入口，確認發送後去向與返回鍵正確；更新 SPEC 與本紀錄，commit 並 push。
- **實際工作時間**：未紀錄
- **傳統作業預估工時**：約 1.5 小時（估算依據：釐清回報流程去向 0.25h、前端記錄來源頁並調整發送行為 0.75h、三個入口測試與規格更新 0.5h；以一位前端工程師的一般作業流程估算）
- **相關連結**：
  - Issue：無
  - Commit：[6cadc95](https://github.com/timyangasus/QIS/commit/6cadc95)
  - Figma：無
- **完成狀態**：已完成（原型已更新並 push）
- **Release 狀態**：未 Release（互動原型階段）

---

## 2026-12-08｜設定步驟 1–4 改成簡報《qis_1207》風格與動畫

- **專案名稱**：QIS（ZenWiFi Prelink 快速設定原型）
- **需求與工作目的**：使用者提供簡報《qis_1207》（4 張畫面，每張附 5 秒動畫影片），要求設定步驟改成簡報風格，直接用它的圖和文字，並模擬它的動畫。
- **完成項目**：
  - 從簡報取出圖片與影片，抽影格分析動畫時間軸並取色。
  - 用 inline SVG + SMIL 重畫 4 張動畫插圖（390 × 230）：拔插頭 + 3:00 計時圈、Modem LAN → Router WAN 網路線、插回 + 燈號亮起 + 勾勾 + 3:30 計時圈、ON 開關 + 呼吸綠變恆亮藍；點插圖可重播。
  - 套用到 1_033 / 1_035 / 1_036 / 1_040、Setup Guide 1_052–1_055，以及 E1 1_034 / E2 1_037。
  - 文字照簡報（Step 2 標題、說明改為 modem LAN → router WAN）；拿掉「n of 4」；1_040 燈號色塊改用簡報色、拿掉中間箭頭。
  - 修正簡報的兩處文字錯誤：1_033 說明開頭殘留的半句 AiMesh 文字、1_036 按鈕誤寫 Cable connected（沿用 Modem is ready）。
  - 移除舊的原型插圖程式與 CSS 動畫；SPEC.md 5.3a、5.3b、5.5a 與頁碼表同步更新。
- **UE Flow 與互動原型成果**：1_030 → 1_033 → 1_035 → 1_036 → 1_040 → 1_050 全部換成簡報畫面與動畫；E1 / E2 和 Setup Guide 共用同一套插圖。
- **AI 協助的工作內容**：解析 pptx 與影片影格、重畫 SVG 動畫、修改程式與樣式、瀏覽器預覽逐頁截圖比對簡報、更新 SPEC 與本紀錄，commit 並 push。
- **實際工作時間**：未紀錄
- **傳統作業預估工時**：約 10 小時（估算依據：簡報與影片動畫分析 1h、4 張插圖重繪與動畫製作 5h、前端套用 8 頁與版面調整 2h、逐頁比對測試 1h、規格文件更新 1h；以一位 UX/動態設計師加一位前端工程師的一般作業流程估算）
- **相關連結**：
  - Issue：無
  - Commit：[e836b68](https://github.com/timyangasus/QIS/commit/e836b68)
  - Figma：無（來源為使用者提供的簡報 qis＿1207 1.pptx）
- **完成狀態**：已完成（原型已更新並 push）
- **Release 狀態**：未 Release（互動原型階段）

---

## 2026-12-08｜IP mismatch 第 3 次起改為循環回 1_050

- **專案名稱**：QIS（ZenWiFi Prelink 快速設定原型）
- **需求與工作目的**：規格變更。QR Code 掃描後手機 IP mismatch，原本第 3 次起直接放行到 1_080，但放行後 getinfo 仍失敗、後續會出錯。和使用者討論後決定：不做最終錯誤頁，第 3 次起維持 1_072 的錯誤訊息，Try Again 改回 1_050，讓使用者循環重試，直到掃描成功。
- **完成項目**：
  - 第 3 次起不再放行到 1_080，一律顯示 1_072；Try Again 與 ‹ 返回改回 1_050（第 1、2 次仍回 1_060）。
  - 掃描成功時照常進 1_080，不受次數影響；Report an Issue 發送後仍回到錯誤頁。
  - DEMO 判斷選項文字、頁面說明、SPEC.md 5.7、5.7a、6.2 決策表與頁碼表同步更新。
- **UE Flow 與互動原型成果**：1_060 → 1_070 mismatch → 1_071 →（重掃）→ 1_072 →（重掃）→ 1_072 → Try Again → 1_050 → 1_060 → … 循環；任一次成功 → 1_080。
- **AI 協助的工作內容**：提出最終錯誤頁與循環兩種方案供討論；依決定修改程式；在瀏覽器預覽以腳本連續跑 5 次失敗與 1 次成功，確認每次的 Try Again、返回去向；更新 SPEC 與本紀錄，commit 並 push。
- **實際工作時間**：未紀錄
- **傳統作業預估工時**：約 2 小時（估算依據：規格變更討論與方案比較 0.5h、前端調整次數判斷與按鈕去向 0.75h、多次循環情境測試 0.25h、規格文件更新 0.5h；以一位 UX 設計師加一位前端工程師的一般作業流程估算）
- **相關連結**：
  - Issue：無
  - Commit：[8da6e28](https://github.com/timyangasus/QIS/commit/8da6e28)
  - Figma：無
- **完成狀態**：已完成（原型已更新並 push）
- **Release 狀態**：未 Release（互動原型階段）

---

## 2026-12-08｜新增 1_065 手動 WiFi 連線頁與 IP 錯誤彈窗

- **專案名稱**：QIS（ZenWiFi Prelink 快速設定原型）
- **需求與工作目的**：1_050 / 1_060 的「手動 WiFi 連線」原本未實作。使用者提供 App 截圖，並指出手動連線後自動搜尋仍可能遇到 IP mismatch，要求把頁面和 IP 錯誤彈窗版（Got it）一起加入。
- **完成項目**：
  - 新增 1_065 `manual-wifi`：照截圖排版（Be ready to search... 轉圈、三步驟與圖示、預設 SSID 清單、iOS Wi‑Fi 設定示意圖）。
  - 共用 1_070 的 DEMO 判斷：正常 → 1_080；IP mismatch → 在本頁跳出彈窗 A / B（第 1 次 / 第 2 次起），Got it 關閉後繼續搜尋。
  - 落入次數和 QR 入口合併計算（計數範圍仍待 RD 確認）。
  - 彈窗出現時隱藏背後的搜尋轉圈，按 Got it 後恢復（使用者回饋追加）。
  - 搜尋到出現判斷的時間從約 4 秒縮短為約 1.5 秒，有問題時更快跳出提示（使用者回饋追加）。
  - SPEC.md 新增 5.6a，5.5、5.6、5.7a、6.2 決策表與頁碼表同步更新。
- **UE Flow 與互動原型成果**：1_050 / 1_060 → 手動 WiFi 連線 1_065 →（搜尋）→ 正常 1_080；IP mismatch → 彈窗 → Got it → 留在 1_065 重連。
- **AI 協助的工作內容**：分析截圖並重畫頁面與圖示；評估手動連線能否解決 IP mismatch；修改程式與樣式；在瀏覽器預覽以腳本驗證彈窗 A / B 切換、Got it、成功去向及與 QR 入口的合併計數；更新 SPEC 與本紀錄，commit 並 push。
- **實際工作時間**：未紀錄
- **傳統作業預估工時**：約 4 小時（估算依據：截圖分析與流程討論 0.5h、頁面與圖示製作 1.5h、彈窗與判斷邏輯 1h、測試 0.5h、規格文件更新 0.5h；以一位 UX 設計師加一位前端工程師的一般作業流程估算）
- **相關連結**：
  - Issue：無
  - Commit：[271950a](https://github.com/timyangasus/QIS/commit/271950a)
  - Figma：無（來源為使用者提供的 App 截圖）
- **完成狀態**：已完成；手動頁先不加 Report an Issue（使用者決定）
- **Release 狀態**：未 Release（互動原型階段）

---

## 2026-12-08｜IP 錯誤頁 Try Again 統一回 1_050

- **專案名稱**：QIS（ZenWiFi Prelink 快速設定原型）
- **需求與工作目的**：IP mismatch 錯誤頁原本第 1、2 次回 1_060、第 3 次起才回 1_050。使用者提出要同時考慮 QR 掃描和手動連線兩種方式；討論後決定 Try Again 一律回 1_050，讓使用者重新選擇連線方式（1_060 一進頁就自動掃描，等於只能再用同一種方式重試）。
- **完成項目**：
  - 1_071 / 1_072 的 Try Again 與 ‹ 返回不分次數都回 1_050；移除依次數改變去向的判斷。
  - 1_065 手動頁維持 Got it 留在原頁，‹ 返回回 1_050，兩種方式都從 1_050 出發。
  - 落入次數改為 QR 入口與手動入口分開計算（使用者回饋：使用者不知道兩者是同一個問題），換入口後從 Page A 重新開始。
  - 使用者再調整：QR 前 2 次 Try Again／‹ 仍回 1_060 直接重掃，第 3 次起才回 1_050（本節「一律回 1_050」以此為準修正）。
  - DEMO 選項文字、頁面說明、SPEC.md 5.6a、5.7a、6.2 決策表與頁碼表同步更新，並記錄規格變更。
- **UE Flow 與互動原型成果**：1_060 → 1_070 mismatch → 1_071 / 1_072 → Try Again → 1_050 →（選 QR 或手動）→ … 循環；任一次成功 → 1_080。
- **AI 協助的工作內容**：比較回 1_050 與 1_060 的利弊並修正建議；修改程式；在瀏覽器預覽以腳本連續跑 4 次失敗，確認 Try Again、返回與 Report an Issue 去向；更新 SPEC 與本紀錄，commit 並 push。
- **實際工作時間**：未紀錄
- **傳統作業預估工時**：約 1.5 小時（估算依據：流程討論與方案比較 0.5h、前端調整去向 0.25h、測試 0.25h、規格文件更新 0.5h；以一位 UX 設計師加一位前端工程師的一般作業流程估算）
- **相關連結**：
  - Issue：無
  - Commit：[eca2822](https://github.com/timyangasus/QIS/commit/eca2822)
  - Figma：無
- **完成狀態**：已完成（原型已更新並 push）
- **Release 狀態**：未 Release（互動原型階段）

---

## 2026-12-08｜1_033 移除備用電池提示、E1／E2 文案調整、1_033／1_036 改版

- **專案名稱**：QIS（ZenWiFi Prelink 快速設定原型）
- **需求與工作目的**：使用者要求移除 Step 1（1_033）說明中的「Backup battery inside? Remove it too.」；之後再要求 E2（1_037）按鈕「Waited 3½ minutes」改為「Waited 3.5 minutes」；再要求移除 1_034 的「This takes about 7 minutes in total.」，並把「Your modem needs a longer break…」整句搬到 1_037、時間改 3.5 分鐘；再要求 1_037 按鈕改為「Modem is ready」，說明中的 unplugged 改為插回；最後參考歷史版本為 1_034 補上說明（使用者選 A 版），之後依使用者指示改寫為「拔電源 → 拔數據機網路線 → 等 3 分鐘」，1_037 對應改為「接回網路線 → 插回電源 → 等 3.5 分鐘」。
- **完成項目**：
  - screens.js 1_033 說明文字刪除該句；頁面描述同步拿掉「有備用電池也取出」。
  - SPEC.md 步驟表與頁碼表同步更新。
  - 1_037 按鈕改為「Waited 3.5 minutes」，頁面描述與 SPEC（5.5a 流程、E2 表格、頁碼表）的 3½ 一併改為 3.5。
  - 1_034 移除「This takes about 7 minutes in total.」與說明句，只留標題；1_037 說明改為「Your modem needs a longer break to recognize your new router. Keep it unplugged for 3.5 minutes.」（使用者選擇整句搬移）。waitPage 改為沒有說明時不輸出空段落。SPEC E1/E2 表格同步更新。
  - 1_037 按鈕由「Waited 3.5 minutes」改為「Modem is ready」（與 1_036 相同），頁面描述與 SPEC 同步。
  - 1_037 說明的「Keep it unplugged for 3.5 minutes.」改為「Plug it back in and wait 3.5 minutes.」，與標題「Plug your modem back in.」一致；SPEC 同步。
  - 從 git 歷史與 pre-setup prototype 整理 1_034 過去文案，提出 3 個版本；依使用者選擇，1_034 說明定為「Unplug your modem and keep it off for 3 minutes. It needs time without power to forget the old router.」，SPEC 同步。
  - 使用者指正 1_034 應說明先拔電源、再拔數據機上的網路線，然後等 3 分鐘；說明改為「Unplug your modem’s power cable, then remove the Ethernet cable from the modem. Wait 3 minutes.」，頁面描述與 SPEC 同步。
  - 1_037 說明對應改為「Your modem needs a longer break to recognize your new router. Reconnect the Ethernet cable to the modem, plug the power back in, and wait 3.5 minutes.」，頁面描述與 SPEC 同步。插圖未改（1_034 仍只畫拔電源）。
  - 1_033（與 1_052 共用）：標題改為「Unplug your modem’s power.」，說明改為「Unplug the power cable from your cable or DSL modem. Then disconnect your old router and any other devices from the modem.」；拔插頭動畫不再顯示 3:00 計時圈。E1 1_034 改用新增的 `unplugTimer`，保留計時圈。SPEC 5.3a、E1 表格、1_052 同步更新。依使用者指示
  - 1_036（與 1_054 共用）插回動畫同樣拿掉 3:30 計時圈；E2 1_037 改用新增的 `plugTimer` 保留計時圈。SPEC 5.3a、E2 表格同步。
  - 1_034 標題改為「No Internet from your modem」，說明改為「We couldn’t detect an Internet connection from your modem. Unplug its power cable, then disconnect the Ethernet cable between the modem and your router. Wait 3 minutes.」（使用者提供文案），SPEC 同步。
  - 1_037 說明「recognize your new router」拿掉 new（使用者考量：沿用舊路由器設定時寫 new 會很奇怪），SPEC 同步。
  - 1_034／1_037 移除「Step 1 of 2／Step 2 of 2」步驟指示（使用者指出 QIS 前面各頁都沒有標），一併刪除不再使用的 .step-count 樣式；頁面描述與 SPEC 5.5a 同步。
- **UE Flow 與互動原型成果**：流程不變，1_033 只剩拔除舊路由器、其他裝置與數據機電源的說明。
- **AI 協助的工作內容**：找出文字所在位置並修改；在瀏覽器預覽確認頁面已不顯示該句；更新 SPEC 與本紀錄，commit 並 push。
- **實際工作時間**：未紀錄
- **傳統作業預估工時**：約 1.25 小時（估算依據：多次文案修改與預覽確認 0.75h、歷史版本整理與提案 0.25h、規格文件更新 0.25h；以一位 UX 設計師的一般作業流程估算）
- **相關連結**：
  - Issue：無
  - Commit：[1409a59](https://github.com/timyangasus/QIS/commit/1409a59)、[595ff20](https://github.com/timyangasus/QIS/commit/595ff20)、[fb71fb6](https://github.com/timyangasus/QIS/commit/fb71fb6)、[d9fdc19](https://github.com/timyangasus/QIS/commit/d9fdc19)、[b06ced1](https://github.com/timyangasus/QIS/commit/b06ced1)、[fb19377](https://github.com/timyangasus/QIS/commit/fb19377)、[b1bd215](https://github.com/timyangasus/QIS/commit/b1bd215)、[5c116f7](https://github.com/timyangasus/QIS/commit/5c116f7)、[79073f7](https://github.com/timyangasus/QIS/commit/79073f7)、[2e5da31](https://github.com/timyangasus/QIS/commit/2e5da31)、[ad7e057](https://github.com/timyangasus/QIS/commit/ad7e057)、[aec96c7](https://github.com/timyangasus/QIS/commit/aec96c7)、[a27b214](https://github.com/timyangasus/QIS/commit/a27b214)
  - Figma：無
- **完成狀態**：已完成
- **Release 狀態**：未 Release（互動原型階段）

---

## 2026-12-17｜無線路由器入口藍底流程、移除未完成的 ? 說明按鈕

- **專案名稱**：QIS（ZenWiFi Prelink 快速設定原型）
- **需求與工作目的**：1_020「華碩無線路由器」卡片原本點了只顯示「畫面尚未加入」。使用者要求做成藍色版本：流程與 ZenWiFi 完全相同，只把白底頁改成藍底。另要求移除所有黑色線框的 ? 按鈕（說明頁尚未加入）。之後再要求藍底流程中的 ZenWiFi 名稱改成路由器，並把白底圖檔改為直接畫在藍底上（不要白色底塊）。
- **完成項目**：
  - 新增 1_031 選擇無線路由器（RT-AX86U、GT-BE98、RT-BE96U、TUF-AX5400、GT6），點型號進 1_033。
  - 入口記錄機制：1_030／1_031 記下 ZenWiFi 或路由器入口（sessionStorage，重新整理保留）；路由器入口時所有淺色頁改用深藍配色（底色 #0b192d、卡片 #142d52、白字）。
  - 以腳本掃描 style.css 中寫死的淺色並產生路由器入口專用覆寫；產品圖、LED 色塊、iOS 系統元件、QR 貼紙、白色膠囊按鈕維持原樣；網路診斷頁漸層改深色收尾。
  - 1_033 的 ‹ 返回依入口回 1_031 或 1_030。
  - 移除 10 處導覽列線框 ? 按鈕（data-go="help"）與不再使用的圖示、參數；1_050 已有內容的實心 ? 保留。
  - 路由器入口記下 1_031 點選的型號：1_050 標題改「華碩無線路由器」；LED Guide、Welcome、偵測、套用、Summary、完成頁、首頁路由器卡片與離線首頁的「ZenWiFi BT8」名稱與產品照片，改為所選型號名稱與暫代圖。AiMesh 示意圖與 SSID 範例維持；藍底下照片加圓角。
  - 新增 dark-art.js：15 張白底插圖（擺放指南 4、AiMesh 建立 3、AiMesh 拓撲、節點狀態 3、節點燈號排除 3、無網路地球）以 SVG 重畫成藍底版，路由器入口自動替換；以腳本確認路由器入口已無任何白底圖片，ZenWiFi 入口仍用原圖。
  - SPEC 新增 5.3b，更新 1_020 表格、Setup Guide／System Setup 導覽列說明與頁碼表。
- **UE Flow 與互動原型成果**：1_020 → 華碩無線路由器 → 1_031 → 1_033 …（與 ZenWiFi 相同流程，全程藍底）；1_020 → ZenWiFi → 1_030 → …（白底不變）。
- **AI 協助的工作內容**：確認需求範圍；設計入口記錄與主題切換；撰寫顏色轉換腳本產生覆寫 CSS；在瀏覽器預覽以腳本檢查全部淺色頁的文字與底色對比，並逐頁截圖確認；移除 ? 按鈕並以腳本確認 52 頁皆無殘留；更新 SPEC 與本紀錄，commit 並 push。
- **實際工作時間**：未紀錄
- **傳統作業預估工時**：約 19.5 小時（估算依據：深色版視覺稿 37 頁 4h、前端主題切換與覆寫 3h、型號名稱與產品圖替換 1.5h、15 張插圖重繪 8h、逐頁測試 2h、規格文件更新 1h；以一位 UX 設計師加一位前端工程師的一般作業流程估算）
- **相關連結**：
  - Issue：無
  - Commit：[372904c](https://github.com/timyangasus/QIS/commit/372904c)、[bceb2aa](https://github.com/timyangasus/QIS/commit/bceb2aa)、[1d59ccf](https://github.com/timyangasus/QIS/commit/1d59ccf)
  - Figma：無
- **完成狀態**：已完成（路由器尚無實拍圖，以暫代圖呈現）
- **Release 狀態**：未 Release（互動原型階段）

---

## 2026-12-17｜Report an Issue 改為 Feedback

- **專案名稱**：QIS（ZenWiFi Prelink 快速設定原型）
- **需求與工作目的**：使用者要求所有「Report an Issue」都改成「Feedback」。
- **完成項目**：
  - 1_071／1_072 IP 錯誤頁的連結文字改為「Feedback」（目的地不變：1_345 → 1_350 → 回原頁）。
  - SPEC 5.6a、5.7a、1_350 說明中的 Report an Issue 一併改為 Feedback，並註記原名稱。
- **UE Flow 與互動原型成果**：流程不變，只改連結文字。
- **AI 協助的工作內容**：搜尋全部出現位置並修改；預覽確認 1_071、1_072 顯示 Feedback；更新 SPEC 與本紀錄，commit 並 push。
- **實際工作時間**：未紀錄
- **傳統作業預估工時**：約 0.25 小時（估算依據：文案修改與預覽確認 0.1h、規格文件更新 0.15h；以一位 UX 設計師的一般作業流程估算）
- **相關連結**：
  - Issue：無
  - Commit：[f33b3a0](https://github.com/timyangasus/QIS/commit/f33b3a0)
  - Figma：無
- **完成狀態**：已完成
- **Release 狀態**：未 Release（互動原型階段）

---

## 2026-12-23｜1_050 移除「設定指南」連結、精簡 Setup Guide（移除 1_051、1_055、1_057）

- **專案名稱**：QIS（ZenWiFi Prelink 快速設定原型）
- **需求與工作目的**：使用者要求移除 1_050 掃描 QR Code 頁下方的「設定指南」文字連結；之後再要求移除 1_051（What we’ll need 準備物品頁），以及 Setup Guide 裡的 1_055、1_057。
- **完成項目**：
  - 1_050 拿掉「設定指南」小文字連結；Setup Guide 仍可從右上 ? 選單進入（1_051 起流程不變）。
  - SPEC 5.5 元件表標註此連結已移除。
  - 移除 1_051 What we’ll need 頁與其插圖、樣式；? 選單的 Setup Guide 改直接進 1_052，1_052 的 ‹ 返回改回 1_050；Setup Guide 頁名改為 1/5–5/5。SPEC 5.5a 與頁碼表同步。
  - 移除 1_055（開啟路由器、確認燈號）與 1_057（Prepare Another Node 準備節點，含節點動畫輪播與只有它使用的程式、樣式）；1_054 按 Modem is ready 改回 1_050；Setup Guide 頁名改為 1/3–3/3。
- **UE Flow 與互動原型成果**：1_050 只剩「啟用相機和掃描」與「手動 WiFi 連線」兩個選擇；Setup Guide 入口集中在 ? 選單，從拔電源步驟（1_052）開始，三頁走完回到 1_050。
- **AI 協助的工作內容**：同步遠端後修改；預覽確認連結已消失、? 選單仍有 Setup Guide；更新 SPEC 與本紀錄，commit 並 push。
- **實際工作時間**：未紀錄
- **傳統作業預估工時**：約 1.25 小時（估算依據：頁面修改、移除 3 頁與清理程式、預覽確認 0.8h、規格文件更新 0.45h；以一位 UX 設計師的一般作業流程估算）
- **相關連結**：
  - Issue：無
  - Commit：[a1743bc](https://github.com/timyangasus/QIS/commit/a1743bc)、[7cb7dd2](https://github.com/timyangasus/QIS/commit/7cb7dd2)、[cc81a6f](https://github.com/timyangasus/QIS/commit/cc81a6f)
  - Figma：無
- **完成狀態**：已完成
- **Release 狀態**：未 Release（互動原型階段）

---

## 2026-12-23｜GitHub Pages 根網址轉址、資源版本號

- **專案名稱**：QIS（ZenWiFi Prelink 快速設定原型）
- **需求與工作目的**：使用者開 https://timyangasus.github.io/QIS/ 出現 404（入口檔為 QIS_index.html，Pages 找不到 index.html），要求加轉址；之後又發現推送後線上仍顯示已移除的 1_057（瀏覽器暫存舊版 JS，Pages 快取 10 分鐘）。
- **完成項目**：新增只負責轉址的 index.html，自動導到 QIS_index.html（保留 # 頁面錨點）；原入口檔名不變。
  - QIS_index.html 的 CSS／JS 加上 ?v= 版本號，更新後瀏覽器會立即載入新版。
- **UE Flow 與互動原型成果**：PM 可直接開根網址進入原型。
- **AI 協助的工作內容**：測試各網址狀態找出 404 原因；新增轉址檔，push 後確認根網址可正常轉到原型。
- **實際工作時間**：未紀錄
- **傳統作業預估工時**：約 0.5 小時（估算依據：排查 404 原因 0.15h、新增轉址並確認 0.1h、排查快取問題並加版本號 0.25h；以一位前端工程師的一般作業流程估算）
- **相關連結**：
  - Issue：無
  - Commit：[5c9b400](https://github.com/timyangasus/QIS/commit/5c9b400)、[70c0c11](https://github.com/timyangasus/QIS/commit/70c0c11)
  - Figma：無
- **完成狀態**：已完成
- **Release 狀態**：未 Release（互動原型階段）

---

## 2026-12-24｜Get Started 拆成兩次判斷、補上 WAN 未偵測引導頁

- **專案名稱**：QIS（ZenWiFi Prelink 快速設定原型）
- **需求與工作目的**：使用者比對 Figma（⚙️ Prelink_renew）後指出：Get Started 之後應先判斷 WAN Detected，No 時有一段設定指南（接線、重啟數據機、設定節點、重新嘗試／進階設定）；Yes 才進 1_130，再判斷 Internet available（No 才到 E1/E2）。原型原本把兩次合成一次三選一，且 WAN 未偵測時直接跳 1_125。之後再指出 Internet available 有三個情境：正常、No Internet、US SKU。
- **完成項目**：
  - DEMO 判斷 `wan` 改為 WAN Detected? Yes／No；新增判斷 `wanInternet`（1_130 進度條跑完後跳出）：正常 → 1_140、No Internet → 1_125（照 Figma 往上接 WAN Type 頁）、US SKU → 1_034 E1。
  - 新增 1_121 接網路線、1_122 拔數據機電源、1_123 插回電源、1_124 設定節點（新畫路由器與節點「≥ 1 m」動畫插圖，含 See LED Guide 連結）、1_126 重新嘗試頁（Try Again 再判斷 WAN、Advanced Settings → 1_125）。版型沿用新版 Setup Guide；舊版「重啟數據機」一頁兩步拆成兩頁。
  - WAN Detected 判斷彈窗標題只寫「WAN Detected?」，選項只寫 Yes／No。
  - 1_125 改由 1_130 判斷 No Internet 或 1_126 Advanced Settings 進入。
  - SPEC 新增 5.9b，更新 5.3b、5.9a、判斷表與頁碼表；QIS_index.html 資源版本號更新。
- **UE Flow 與互動原型成果**：1_120 → WAN Detected（No → 1_121–1_124 → 1_126 → Try Again 迴圈或 1_125；Yes → 1_130）→ Internet available（正常 → 1_140；No Internet → 1_125；US SKU → 1_034 E1 → 1_037 E2 → 1_140）。ZenWiFi 與無線路由器（藍底）入口都適用。
- **AI 協助的工作內容**：讀取 Figma 頁面比對舊版截圖與流程；實作判斷拆分與 5 個新頁、繪製節點插圖；預覽實際走完兩條支線並截圖確認白底、藍底版面；更新 SPEC 與本紀錄，commit 並 push。
- **實際工作時間**：未紀錄
- **傳統作業預估工時**：約 6.5 小時（估算依據：Figma 流程比對與 No Internet 去向確認 1h、新版 5 頁 UI 與節點插圖 2.5h、前端判斷拆分與頁面實作 2h、規格文件更新 1h；以一位 UX 設計師加一位前端工程師的一般作業流程估算）
- **相關連結**：
  - Issue：無
  - Commit：[1aac8b0](https://github.com/timyangasus/QIS/commit/1aac8b0)、[380827d](https://github.com/timyangasus/QIS/commit/380827d)、[3028343](https://github.com/timyangasus/QIS/commit/3028343)
  - Figma：https://www.figma.com/design/pejDijDlBnLq4IXmC5ub71/QIS_Prelink?node-id=1867-416
- **完成狀態**：已完成
- **Release 狀態**：未 Release（互動原型階段）

---

## 2026-12-24｜補上韌體（FW）更新流程

- **專案名稱**：QIS（ZenWiFi Prelink 快速設定原型）
- **需求與工作目的**：使用者詢問 Figma 中的「需要 FW 更新」流程；比對後發現原型沒有韌體更新頁，使用者要求 Figma 上兩處都補上；之後討論確認：Figma 摘要之後那段「FW 更新 → 帳號綁定」是給非 Prelink 機種（沒經過 1_170）用的，Prelink 只需在 1_170 之後檢查一次，移除 1_230 之後的檢查。
- **完成項目**：
  - ① 1_170 套用設定跑完後新增判斷「需要 FW 更新？」：No → 1_175；Yes → 1_171 New Firmware Available。Update → 1_172 Firmware Update → 1_176；Maybe Later → 1_173 Setting up your network → 1_174 Reactivate Network → 1_176。1_176 Connect to your WiFi（轉圈）→ 1_175。
  - 1_230 之後不檢查 FW（中途曾加上單台檢查 1_231、1_232，討論後確認屬非 Prelink 流程，已移除），Finish 照原本去處；SPEC 註記原因。
  - 進度頁 DEMO 約 3 秒自動往下，頁面說明註記 Figma 標示的實際時間；更新期間不放返回鍵。
  - DEMO 判斷重新編號（fwApply 3、internet 4、nodeCount 5、mobile 6、diagnosis 7）。
  - SPEC 新增 5.11b，更新 1_170、1_230 說明、判斷表與頁碼表。
- **UE Flow 與互動原型成果**：設定流程在 1_170 之後補上韌體檢查點與 5 個新頁；ZenWiFi 與無線路由器（藍底）入口都適用。
- **AI 協助的工作內容**：讀取 Figma 節點座標與連線推出 FW 流程走向（Update／Maybe Later 兩條路徑）；實作頁面與判斷；預覽實際走完 Yes／No、Update／Maybe Later 各路徑並截圖確認白底、藍底版面；更新 SPEC 與本紀錄，commit 並 push。
- **實際工作時間**：未紀錄
- **傳統作業預估工時**：約 6 小時（估算依據：Figma 流程判讀與分支討論 1.5h、5 頁 UI 設計 1.5h、前端頁面與判斷實作 2h、規格文件更新 1h；以一位 UX 設計師加一位前端工程師的一般作業流程估算）
- **相關連結**：
  - Issue：無
  - Commit：[dd003db](https://github.com/timyangasus/QIS/commit/dd003db)、[a5c7b4d](https://github.com/timyangasus/QIS/commit/a5c7b4d)、[9ee1724](https://github.com/timyangasus/QIS/commit/9ee1724)、[f8ab0f0](https://github.com/timyangasus/QIS/commit/f8ab0f0)
  - Figma：https://www.figma.com/design/pejDijDlBnLq4IXmC5ub71/QIS_Prelink?node-id=1867-416
- **完成狀態**：已完成
- **Release 狀態**：未 Release（互動原型階段）

---

## 2026-12-24｜IP 判斷選項文字簡化

- **專案名稱**：QIS（ZenWiFi Prelink 快速設定原型）
- **需求與工作目的**：使用者以為手機 IP mismatch 流程沒加進原型；實測確認流程已存在且照規格運作，原因是判斷選項文字過長像說明。使用者要求簡化成「正常／IP mismatch」。
- **完成項目**：DEMO 判斷「1_070 / 1_065 偵測結果？」選項改為「正常」「IP mismatch」，次數規則留在 SPEC 判斷表。
- **UE Flow 與互動原型成果**：流程不變（QR：第 1 次 1_071、第 2 次起 1_072，Try Again 前 2 次回 1_060、第 3 次起回 1_050；手動 1_065：彈窗，Got it 留在原頁）。
- **AI 協助的工作內容**：在預覽連續觸發 4 次 IP mismatch 與手動入口，確認流程正確；修改選項文字、更新 SPEC 與本紀錄，commit 並 push。
- **實際工作時間**：未紀錄
- **傳統作業預估工時**：約 0.5 小時（估算依據：流程實測 0.3h、文字修改與規格更新 0.2h；以一位 UX 設計師的一般作業流程估算）
- **相關連結**：
  - Issue：無
  - Commit：[b228546](https://github.com/timyangasus/QIS/commit/b228546)
  - Figma：無
- **完成狀態**：已完成
- **Release 狀態**：未 Release（互動原型階段）

---

## 2026-12-24｜Figma 補上手機 IP mismatch 流程

- **專案名稱**：QIS（ZenWiFi Prelink 快速設定原型）
- **需求與工作目的**：手機 IP mismatch 流程只在原型與 SPEC 裡有，使用者的 Figma 流程圖（⚙️ Prelink_renew）還沒有，使用者要求補進 Figma。
- **完成項目**：
  - QR 入口：Detecting（1_070）下方新增判斷菱形「IP mismatch」，第 1 次 → 1_071 Page A、第 2 次起 → 1_072 Page B。
  - 手動入口：手動 WiFi 連線（1_065）下方新增彈窗 A（第 1 次）、彈窗 B（第 2 次起）兩張畫面。
  - 流程線、標籤、菱形沿用 Figma 既有的樣式（綠色箭頭線、「Yes」標籤、判斷菱形複製後改字）。
  - 加上文字註記：Try Again／‹ 前 2 次回 1_060、第 3 次起回 1_050；Feedback → 1_345 → 1_350 後回原頁；手動 Got it 留在原頁；QR 與手動的錯誤次數分開計算。
- **UE Flow 與互動原型成果**：Figma 流程圖補齊 IP mismatch 的 QR 與手動兩個入口，和原型、SPEC 一致。
- **AI 協助的工作內容**：讀取 Figma 節點座標找出空位；依原型 HTML／CSS 以可編輯圖層重建 1_071、1_072 頁面（文字、按鈕、SVG 圖示），1_065 彈窗以既有 1_065 畫面加上遮罩與可編輯彈窗卡片；截圖確認版面。Figma 內 SF Pro 因 Apple 字型授權尚未同意無法使用，英文改用 Inter、中文註記用 Noto Sans TC。
- **實際工作時間**：未紀錄
- **傳統作業預估工時**：約 2 小時（估算依據：4 張畫面繪製 1.2h、流程線與判斷註記 0.5h、檢查對齊 0.3h；以一位 UX 設計師的一般作業流程估算）
- **相關連結**：
  - Issue：無
  - Commit：本紀錄所在 commit（僅文件）
  - Figma：https://www.figma.com/design/pejDijDlBnLq4IXmC5ub71/QIS_Prelink?node-id=1950-181
- **完成狀態**：已完成
- **Release 狀態**：未 Release（互動原型階段）

---

## 2026-12-24｜Figma 流程 frame 名稱統一為頁碼

- **專案名稱**：QIS（ZenWiFi Prelink 快速設定原型）
- **需求與工作目的**：Figma ⚙️ Prelink_renew 的畫面 frame 名稱不一致（14 張都叫 summary_2、10 張 WAN Type_advanced4、錯字 accoun tbinding），使用者要求統一，格式定為原型頁碼；備註如因改名不一致一併修正。
- **完成項目**：
  - 80 張畫面 frame 改名為頁碼（例：setup_detecting → 1_070、QIS_qrcode → 1_050）。
  - 同一頁的不同狀態加流水號（例：1_125-2…1_125-6、1_230-2…1_230-5、1_300-2…1_300-4）；手動彈窗用 1_065-A／1_065-B。
  - 原型沒有的畫面標「非原型_」（config_transfer、mobile_network、mesh_activating、account_binding_1／2、FW_1／2）。
  - 檢查 Figma 畫布上的備註文字：都沒有引用舊 frame 名稱，不需修改；SPEC 5.11b 與 screens.js 註解中的舊名 setup_FW_1–5 改為 1_171–1_176。
- **UE Flow 與互動原型成果**：Figma 流程圖與原型、SPEC 使用同一套頁碼，方便對照。
- **AI 協助的工作內容**：盤點頁面上所有 frame，做出編號縮圖總表逐張比對原型頁面內容，批次改名，檢查重複與備註文字；更新 SPEC 與本紀錄。
- **實際工作時間**：未紀錄
- **傳統作業預估工時**：約 2 小時（估算依據：80 張畫面逐張對照頁碼 1.5h、改名與檢查備註 0.5h；以一位 UX 設計師的一般作業流程估算）
- **相關連結**：
  - Issue：無
  - Commit：本紀錄所在 commit
  - Figma：https://www.figma.com/design/pejDijDlBnLq4IXmC5ub71/QIS_Prelink?node-id=1867-416
- **完成狀態**：已完成
- **Release 狀態**：未 Release（互動原型階段）

---

## 2026-12-28｜FW 更新規則改為「1_170 沒跳出才在摘要後問」

- **專案名稱**：QIS（ZenWiFi Prelink 快速設定原型）
- **需求與工作目的**：使用者與 RD 確認 FW 更新規則：只在 1_170 之後執行一次；1_171 有跳出過（Update 或 Maybe Later）後面就不再問；1_170 後沒跳出時，才在設定摘要之後問，單台、多台都會問。原型原本摘要後不檢查，需依新規則補上。
- **完成項目**：
  - 原型記錄 1_171 是否跳出過；1_230 摘要（單台、多台）按 Finish 時，沒跳出過才跳判斷「需要 FW 更新？」。
  - 新增 1_231 New Firmware Available（摘要後）、1_232 Firmware Update（摘要後）：Update → 1_232 → 首頁／AiMesh 拓撲；Maybe Later、No → 直接到首頁／AiMesh 拓撲。
  - DEMO 判斷新增 fwFinish（index 7），diagnosis 改為 8。
  - Figma：非原型_FW_1／2 改名 1_231／1_232；在「FW 更新」判斷旁加上條件備註，多台摘要 1_230-2 下方加備註說明多台也會問。
  - SPEC 5.11b 改寫摘要後規則，更新判斷表與頁碼表。
- **UE Flow 與互動原型成果**：FW 更新流程與 RD 規則一致，單台與多台行為統一。
- **AI 協助的工作內容**：檢視 Figma 兩處 FW 流程並說明差異；實作條件判斷與 2 個新頁；在預覽走過 1_170 No／Yes × 單台／多台 × 摘要後 Yes（Update／Maybe Later）／No 各路徑；更新 Figma 備註、SPEC 與本紀錄，commit 並 push。
- **實際工作時間**：未紀錄
- **傳統作業預估工時**：約 3 小時（估算依據：規則釐清與流程判讀 0.5h、前端判斷與頁面實作 1.5h、Figma 備註與規格更新 1h；以一位 UX 設計師加一位前端工程師的一般作業流程估算）
- **相關連結**：
  - Issue：無
  - Commit：本紀錄所在 commit
  - Figma：https://www.figma.com/design/pejDijDlBnLq4IXmC5ub71/QIS_Prelink?node-id=1898-2427
- **完成狀態**：已完成
- **Release 狀態**：未 Release（互動原型階段）

---

## 2026-12-28｜判斷名稱改為 Cable Unplugged、No Internet 條件

- **專案名稱**：QIS（ZenWiFi Prelink 快速設定原型）
- **需求與工作目的**：使用者在 Figma 更新了判斷名稱，要求原型同步：1_120 Get Started 的判斷改名為「Cable Unplugged」；1_130 Internet available 的 No Internet 情境加上條件「Auto WAN Detect + Link_internet ≠ 2」。
- **完成項目**：DEMO 判斷 wan 標題 WAN Detected? → Cable Unplugged（選項 Yes／No、去處不變）；wanInternet 的 No Internet 選項加上條件文字；1_121–1_126 頁面說明與 SPEC（5.3b、5.9a、5.9b、5.10、判斷表、頁碼表）同步改名。
- **UE Flow 與互動原型成果**：判斷名稱與 Figma 一致，流程去處未變。
- **AI 協助的工作內容**：找出原型與 SPEC 中所有舊名稱並替換，預覽確認判斷標題顯示正確；更新本紀錄，commit 並 push。
- **實際工作時間**：未紀錄
- **傳統作業預估工時**：約 0.5 小時（估算依據：名稱替換與規格同步 0.3h、預覽確認 0.2h；以一位 UX 設計師的一般作業流程估算）
- **相關連結**：
  - Issue：無
  - Commit：本紀錄所在 commit
  - Figma：https://www.figma.com/design/pejDijDlBnLq4IXmC5ub71/QIS_Prelink?node-id=1867-416
- **完成狀態**：已完成
- **Release 狀態**：未 Release（互動原型階段）

---

## 2026-12-28｜Cable Unplugged = No 改接 1_033 → 1_035 → 1_036 → 1_126

- **專案名稱**：QIS（ZenWiFi Prelink 快速設定原型）
- **需求與工作目的**：使用者依 Figma 調整：Cable Unplugged 選 No 時，改走開頭的拔電、接線、插電三步（1_033、1_035、1_036），1_036 按 Modem is ready 接到 1_126 重新嘗試。
- **完成項目**：
  - 判斷 Cable Unplugged = No 改去 1_033；記錄這次是重新檢查網路線，1_036 的 Modem is ready 改接 1_126，從 1_030／1_031 正常進入時仍接 1_040。
  - 返回鍵：重新檢查時 1_033 ‹ 回 1_120；1_126 ‹ 回 1_036。
  - SPEC 5.9b 與判斷表更新；1_121–1_124 目前沒有入口（待使用者決定是否刪除）。
- **UE Flow 與互動原型成果**：Cable Unplugged = No 的引導與 Figma 一致，重用開頭三個設定步驟。
- **AI 協助的工作內容**：實作流程旗標與分支去處，在預覽走過 No → 1_033 → 1_035 → 1_036 → 1_126 → 返回 → Try Again → Yes → 1_130，並確認正常設定流程 1_036 仍接 1_040；更新 SPEC 與本紀錄，commit 並 push。
- **實際工作時間**：未紀錄
- **傳統作業預估工時**：約 1 小時（估算依據：分支與返回規則實作 0.5h、流程測試 0.3h、規格更新 0.2h；以一位前端工程師的一般作業流程估算）
- **相關連結**：
  - Issue：無
  - Commit：本紀錄所在 commit
  - Figma：https://www.figma.com/design/pejDijDlBnLq4IXmC5ub71/QIS_Prelink?node-id=1867-416
- **完成狀態**：已完成
- **Release 狀態**：未 Release（互動原型階段）

---

## 2026-12-28｜刪除 1_121–1_124

- **專案名稱**：QIS（ZenWiFi Prelink 快速設定原型）
- **需求與工作目的**：Cable Unplugged = No 改走 1_033 → 1_035 → 1_036 → 1_126 後，1_121–1_124 已沒有入口，使用者要求刪除。
- **完成項目**：刪除 1_121–1_124 四頁（wan-guide-1～4）與只給它們用的程式（wanGuidePage、節點擺放插圖 PPT_ART.nodes）和樣式；SPEC 5.9b 改寫為新流程，頁碼表移除這四頁。
- **UE Flow 與互動原型成果**：Cable Unplugged = No 的流程只剩共用的三個設定步驟加 1_126，沒有多餘頁面。
- **AI 協助的工作內容**：確認沒有其他頁面引用後刪除；預覽重走 No → 1_033 → 1_035 → 1_036 → 1_126，確認沒有錯誤訊息，舊網址會回到啟動頁；更新 SPEC 與本紀錄，commit 並 push。
- **實際工作時間**：未紀錄
- **傳統作業預估工時**：約 0.5 小時（估算依據：刪除與引用檢查 0.2h、流程測試與規格更新 0.3h；以一位前端工程師的一般作業流程估算）
- **相關連結**：
  - Issue：無
  - Commit：本紀錄所在 commit
  - Figma：無
- **完成狀態**：已完成
- **Release 狀態**：未 Release（互動原型階段）

---

## 2026-12-28｜判斷名稱改為 Cable Plugged?

- **專案名稱**：QIS（ZenWiFi Prelink 快速設定原型）
- **需求與工作目的**：使用者指出「Cable Unplugged」與分支意思相反（Yes 往下設定、No 引導接線），要求只在原型改為「Cable Plugged?」，Figma 不動。
- **完成項目**：DEMO 判斷 wan 標題改為 Cable Plugged?，去處不變；程式註解、1_126 說明與 SPEC 同步改名，SPEC 註明 Figma 菱形仍寫 Cable Unplugged。
- **UE Flow 與互動原型成果**：判斷名稱與分支意思一致。
- **AI 協助的工作內容**：替換原型與 SPEC 中的名稱並保留 Figma 對照說明；更新本紀錄，commit 並 push。
- **實際工作時間**：未紀錄
- **傳統作業預估工時**：約 0.2 小時（估算依據：名稱替換與規格同步；以一位 UX 設計師的一般作業流程估算）
- **相關連結**：
  - Issue：無
  - Commit：本紀錄所在 commit
  - Figma：無（未修改）
- **完成狀態**：已完成
- **Release 狀態**：未 Release（互動原型階段）

---

## 2026-12-28｜Setup Guide 按鈕改為 Next／I am ready

- **專案名稱**：QIS（ZenWiFi Prelink 快速設定原型）
- **需求與工作目的**：1_050 ? 選單進入的 Setup Guide 只是說明，使用者要求按鈕改為 Next，最後一頁為 I am ready。
- **完成項目**：1_052、1_053 按鈕改為 Next，1_054 改為 I am ready（回 1_050）；設定步驟 1_033／1_035／1_036 共用同一版型，按鈕文字維持原樣；SPEC 5.5a 同步。（中途曾把 1_033 按鈕也改為 Next〔59f03f0〕，使用者要求先恢復，已還原為 Modem is unplugged。）
- **UE Flow 與互動原型成果**：Setup Guide 的按鈕文字符合「說明」性質，流程去處不變。
- **AI 協助的工作內容**：修改共用版型的按鈕文字邏輯，預覽確認 Setup Guide 三頁與設定步驟 1_033 的按鈕；更新 SPEC 與本紀錄，commit 並 push。
- **實際工作時間**：未紀錄
- **傳統作業預估工時**：約 0.3 小時（估算依據：文字修改與共用版型確認 0.2h、規格更新 0.1h；以一位前端工程師的一般作業流程估算）
- **相關連結**：
  - Issue：無
  - Commit：本紀錄所在 commit
  - Figma：無
- **完成狀態**：已完成
- **Release 狀態**：未 Release（互動原型階段）

---

## 2026-12-28｜Cable Plugged? = No 的三步按鈕改為 Next／Next／I am ready

- **專案名稱**：QIS（ZenWiFi Prelink 快速設定原型）
- **需求與工作目的**：1_120 之後 Cable Plugged? 選 No 走的 1_033 → 1_035 → 1_036，使用者要求按鈕同 Setup Guide：Next、Next、I am ready。
- **完成項目**：從 Cable Plugged? = No 進入時，1_033、1_035 按鈕為 Next，1_036 為 I am ready（→ 1_126）；從 1_030／1_031 正常設定進入時維持 Modem is unplugged／Cable connected／Modem is ready；SPEC 5.9b 同步。
- **UE Flow 與互動原型成果**：重新檢查網路線的三步與 Setup Guide 用語一致，正常設定步驟不受影響。
- **AI 協助的工作內容**：調整共用版型的按鈕文字條件，預覽分別走過重新檢查與正常設定兩條路確認文字與去處；更新 SPEC 與本紀錄，commit 並 push。
- **實際工作時間**：未紀錄
- **傳統作業預估工時**：約 0.3 小時（估算依據：條件修改 0.1h、兩條流程測試與規格更新 0.2h；以一位前端工程師的一般作業流程估算）
- **相關連結**：
  - Issue：無
  - Commit：本紀錄所在 commit
  - Figma：無
- **完成狀態**：已完成
- **Release 狀態**：未 Release（互動原型階段）

---

## 2026-12-28｜需要 FW 更新？新增「無法檢查 · 沒有網路」

- **專案名稱**：QIS（ZenWiFi Prelink 快速設定原型）
- **需求與工作目的**：1_170 之後的「需要 FW 更新？」只有 Yes／No，沒有網路時跑不出 FW 提示的情況無法表達，也走不到摘要後的 FW 流程；使用者要求補一個選項。
- **完成項目**：
  - 判斷改為三個選項：Yes · 有新版本 → 1_171；No · 已是最新版本 → 1_175；無法檢查 · 沒有網路 → 1_175，摘要時再檢查。
  - 摘要（單台／多台）按 Finish 只在「無法檢查」時才問 FW（原本是 No 也會問）。
  - 1_231 說明與 SPEC 5.11b、判斷表、頁碼表同步；選項名稱註明待 RD 確認。
- **UE Flow 與互動原型成果**：摘要後的 FW 流程有明確的進入條件，DEMO 可以走到。
- **AI 協助的工作內容**：建議新增選項與名稱、實作狀態判斷，預覽走過三個選項各自的摘要行為與「無法檢查 → 摘要 → Yes → 1_231」；更新 SPEC 與本紀錄，commit 並 push。
- **實際工作時間**：未紀錄
- **傳統作業預估工時**：約 0.5 小時（估算依據：判斷邏輯修改 0.2h、流程測試 0.2h、規格更新 0.1h；以一位前端工程師的一般作業流程估算）
- **相關連結**：
  - Issue：無
  - Commit：本紀錄所在 commit
  - Figma：無
- **完成狀態**：已完成
- **Release 狀態**：未 Release（互動原型階段）

---

## 2026-12-31｜Figma Prelink_all frame 重新編號（相同內容同一編號）

- **專案名稱**：QIS（ZenWiFi Prelink 快速設定原型）
- **需求與工作目的**：Figma 新增多組畫面（淺色／深色首頁加裝置流程、各種複製頁）後，frame 名稱重複或錯誤（例如清單叫 1_020、步驟都叫 1_035、Frame 128–133、summary_2、Group 604900）。使用者要求重新編號：相同內容的頁面用同一個編號，內容不同才加 -N。
- **完成項目**：
  - 依畫面圖片與可見文字比對，內容相同的 frame 統一成同一名稱：1_140／1_150／1_160／1_080／1_231／1_232 的複製頁改回原頁碼；1_020、1_033、1_035、1_040、1_050、1_280、1_230-2 的相同複製頁合併成同名。
  - 內容不同的才加 -N：1_033-2／1_035-2／1_036-2（按鈕 Next）、1_036-3（I am ready）；深藍插圖 1_033-3、1_035-3、1_036-4，另一組插圖 1_033-4、1_036-5；路由器燈號 1_040-2；路由器 QR 1_050-3；裝置清單 1_020-2；首頁 1_280-2（淺色加裝置）、1_280-3（深色加裝置）；1_230-4／-5 補號成 -3／-4。
  - summary_2 → 1_345；Group 604900 → 1_360-2。
- **UE Flow 與互動原型成果**：同一張畫面在不同流程出現時編號一致，方便對照原型與 SPEC。
- **AI 協助的工作內容**：盤點 frame、比對圖片 hash 與可見文字、截圖確認有疑義的頁面、批次改名；第一次用 -N 逐張編號，依使用者修正改為「相同內容同一編號」；更新本紀錄，commit 並 push。原型程式未改。
- **實際工作時間**：未紀錄
- **傳統作業預估工時**：約 1 小時（估算依據：逐張比對約 50 張畫面 0.6h、改名與檢查 0.4h；以一位 UI 設計師手動整理 Figma 估算）
- **相關連結**：
  - Issue：無
  - Commit：本紀錄所在 commit
  - Figma：QIS_Prelink／⚙️ Prelink_all（fileKey pejDijDlBnLq4IXmC5ub71）
- **完成狀態**：已完成
- **Release 狀態**：未 Release（互動原型階段）
