# QIS Prelink 規格

Figma：[QIS_Prelink](https://www.figma.com/design/pejDijDlBnLq4IXmC5ub71/QIS_Prelink)
目標：做成可安裝到手機主畫面的 PWA App。

## 0. 製作原則

- **圖檔原則**：插圖、說明圖**可以用小的 JPG / WebP / PNG**（每張大約 100 KB 以內），以和原稿一致為優先。**不可以用整頁截圖**（一張 3–4 MB）。簡單的圖示和暫代圖用 SVG / CSS 畫。

- **以正式 App 的做法製作**：畫面全部用 HTML/CSS 做，**不使用 Figma 截圖**。
- **背景**：不用圖檔，**一律用實色，不加漸層**。
- **產品圖**：先用 CSS 畫的暫代圖。這個階段重點是看流程，之後再換成正式的產品去背圖。
- **版面**：以 Figma 截圖為視覺參考，量出位置和尺寸後換算成 440 × 956 pt。
- 之後新增的頁面都照這個方式製作。

## 1. 畫布尺寸

| 項目 | 規格 |
|---|---|
| 基準機型 | iPhone 16 Pro Max |
| 邏輯尺寸 | **440 × 956 pt**（CSS 1px = 1pt） |
| 上方安全區（狀態列 + 動態島） | 62 pt |
| 下方安全區（Home 指示條） | 34 pt |
| 可放內容的高度 | 956 − 62 − 34 = 860 pt |
| 方向 | 只支援直式 |

- **不加手機外框、不加圓角**。
- **瀏覽器預覽**：畫布固定 440 × 956，空間不夠時整個畫布等比縮小（`transform: scale`）；在電腦上最大顯示為原尺寸 440 px 寬。
- **安裝成 PWA**：畫面就是手機的實際螢幕大小，不縮放；版面用 flex 排列，會自動適應其他尺寸的 iPhone。

## 2. 狀態列（時間、訊號、電量）

**規則：狀態列底色 = 該頁背景色；白底頁面用黑字，深色頁面用白字。**

| 頁面 | 狀態列底色 | 時間、訊號顏色 |
|---|---|---|
| 深色頁面（例如 1_010、1_020） | `#0b192d` | 白色 |
| 淺色頁面（例如 1_030、1_040、1_050） | `#ffffff` | 黑色 |

**瀏覽器預覽**
- 畫一條模擬的 iOS 狀態列（`#fake-statusbar`）：左邊是目前時間，右邊是訊號、Wi-Fi、電量。**不畫動態島。**
- 高度 = 上方安全區 62 pt；底色就是頁面背景，文字顏色由 `--statusbar-text` 決定（淺色頁面 `#000`、深色頁面 `#fff`）。
- 只是展示用，數值都是假的，只有時間會照電腦的時間更新。

**安裝成 PWA**
- 模擬狀態列自動隱藏，改顯示系統真的狀態列。
- `apple-mobile-web-app-status-bar-style: default`，換頁時把 `theme-color` 改成該頁背景色；系統依底色深淺自動用黑字或白字。
- 內容從系統狀態列下方開始排；上下安全區用 `env(safe-area-inset-top / bottom)`。
- ⚠️ 不同 iOS 版本對換頁時改 `theme-color` 的支援程度可能不同，**需要在 iPhone 實機確認**。

**下方安全區**：34 pt（Home 指示條），預覽時留白，不另外畫。

## 3. 顏色與字級

| Token | 值 | 用途 |
|---|---|---|
| `--bg` | `#0b192d` | App 背景、theme-color（取自啟動頁主視覺圖的底色） |
| `--card` | `#142d52` | 卡片底色 |
| `--card-pressed` | `#1f4275` | 卡片按下時的顏色 |
| `--accent` | `#3fa2f5` | 卡片標題（藍字） |
| `--text` | `#ffffff` | 主要文字 |
| `--text-sub` | `#c9d1dc` | 次要文字、箭頭 |
| `--icon-circle` | `#0c1a30` | 啟動頁卡片左側的圓形圖示底 |
| `--panel` | `#000c19` | 資訊區塊底色 |
| `--btn` | `#0293f8` | 主要按鈕、勾選框 |
| `--btn-pressed` | `#0279cc` | 主要按鈕按下時 |
| `--btn-disabled` | `#2a4a6e` | 主要按鈕不能按時 |

**淺色頁面**（`theme: 'light'`，例如 1_030）會換掉以下 token：

| Token | 值 | 用途 |
|---|---|---|
| `--bg` | `#ffffff` | 背景 |
| `--card` | `#c9dcf3` | 型號方塊底色（淺藍） |
| `--card-pressed` | `#aecbee` | 按下時 |
| `--accent` | `#3a8ee6` | 導覽列標題、返回箭頭 |
| `--text` | `#333333` | 型號名稱 |
| `--text-sub` | `#666666` | 次要文字 |
| `--panel` | `transparent` | 資訊區塊不加底色，直接是白底 |
| `--illust-bg` | `#d4e8fb` | 插圖後方的淺藍圓形 |
| `--divider` | `#b5b5b5` | 分隔線 |
| `--pill-text` | `#1d4f91` | 白色膠囊按鈕的文字 |
| `--camera-bg` | `#4a4d52` | 相機畫面暫代底色 |
| `--scan-green` | `#5ec43c` | 掃描框四角、掃描線 |
| `--spinner` | `#6e6e73` | 載入中轉圈圖示 |
| `--brand` | `#006ce1` | 設定指南的品牌藍：標題、Next 按鈕、連結 |
| `--guide-title` | `#55a5f4` | 設定指南導覽列標題 |
| `--guide-ink` | `#0e1329` | 設定指南右上角 ? 圖示 |
| `--guide-desc` | `#828282` | 設定指南說明文字 |
| `--field-label` | `#555555` | 表單欄位標籤 |
| `--field-line` | `#c8c8c8` | 表單欄位底線、密碼強度空格 |
| `--btn-disabled` | `#b9d6f2` | 主要按鈕不能按時 |

淺色頁面的狀態列是白底黑字（見第 2 節）。

所有頁面的背景都是實色 `--bg`，不加漸層和光暈（原設計的地球也拿掉）。

| 用途 | 字級 |
|---|---|
| 導覽列標題 | 17 pt，semibold |
| 啟動頁卡片標題 | 31 pt |
| 系列卡片標題 | 21 pt |
| 系列卡片型號列表 | 16 pt |
| 副標、說明 | 15 pt |
| 文字連結 | 17 pt，加底線 |

## 4. 共用元件

| 元件 | 規格 |
|---|---|
| 導覽列 `.navbar` | 高 44 pt，標題置中，左側 44 × 44 的返回 ‹；淺色頁面標題和按鈕用 `--accent` 藍色 |
| **返回規則** | **除了 1_010 啟動頁，每一頁左上都有 ‹ 返回**（`data-go="back"`）。有 App 內的瀏覽紀錄時退回實際的上一頁；沒有紀錄時（直接開網址、從 DEMO 列跳頁、或剛經過自動跳頁），回到該頁設定的流程上一頁（screen 的 `back` 欄位）。退到 1_010 就停住，不會跳出 App。 |
| 捲動區 `.scroll-body` | 導覽列固定不動，下方內容可以捲動，並延伸到下方安全區底下 |
| 右箭頭 `.chevron` | 22 pt，`--text-sub` 色 |
| 卡片 | `--card` 底色，按下時變成 `--card-pressed` |
| 主要按鈕 `.btn-primary` | 寬滿版、高 62、膠囊形圓角，`--btn` 藍底白字 18 pt |
| 白色膠囊按鈕 `.pill-btn` | 246 × 66，圓角 33，白底加柔和陰影；左側藍色圖示 + `--pill-text` 文字 16 pt |
| 小文字連結 `.text-link-small` | 15 pt，藍色，加底線 |
| 導覽列右側按鈕 `.navbar-btn-right` | 44 × 44，淺色頁面用 `--btn` 藍色（例如 ? 說明） |
| iOS 系統對話框 `.ios-alert` | 模擬 iOS 原生 alert：寬 270、圓角 14、淺灰半透明毛玻璃；標題 17 pt semibold；按鈕列高 44、藍字 `#007aff`；背後整頁蓋一層 20% 黑 |
| 品牌按鈕 `.btn-brand` | 271 × 54，膠囊形，`--brand` 藍底白字 22 pt（設定指南用） |
| 表單欄位 `field()` | 標籤 13 pt 灰色 + 輸入框 16 pt，下方一條底線；文字欄位右邊可加 ⊗ 清除，密碼欄位右邊是 👁 顯示／隱藏 |
| 密碼強度 `.strength` | 4 格（每格 66 × 3）＋文字：Weak 紅 / Fair 橘 / Good 黃 / Strong 綠，輸入時即時更新 |
| 進度條 `.progress` | 寬 306、高 4，灰底，藍色填滿動畫 |
| 載入轉圈 `.ios-spinner` | iOS 樣式 8 支輻條，36 × 36，`--spinner` 灰色，0.8 秒轉一圈 |
| 勾選框 `.checkbox` | 22 × 22，圓角 5；勾選後變 `--btn` 藍底白勾 |
| 產品暫代圖 `.dev-*` | 用 CSS 畫，高 40–62 pt，底部對齊 |

## 5. 頁面

座標單位都是 pt，以 440 × 956 畫布為準。

### 5.1 `1_010` 啟動頁 `opening`
- Figma node：`711:109`
- 主視覺：`assets/opening-hero.webp`（722 × 902，61 KB），各種裝置圖示透過線路連到路由器。
  - 顯示寬度 380 pt，水平置中，底部距離「設定」卡片 16 pt。
  - 圖的底色和 `--bg` 相同，所以跟背景融為一體，看不出圖片邊界。

| 元件 | 位置 (x, y, w, h) | 動作 |
|---|---|---|
| 設定 — 設定新網路（＋ 圖示） | 21, 614, 397, 106 | → `series` 1_020 |
| 管理 — 管理已連接的路由器（登入圖示） | 21, 734, 397, 106 | → `manage`（待提供） |
| 問題回報（左下文字連結） | 14, 862 | → `feedback`（待提供） |
| 帳號登入（右下文字連結） | 右側 14, 862 | → `login`（待提供） |

### 5.2 `1_020` 選擇系列裝置 `series`
- Figma node：`711:111`
- 導覽列：左邊 ‹ 返回（原稿是 ✕，依返回規則改成 ‹），標題「選擇設定裝置」
- 截圖左上角的「◂ App Store」是 iOS 系統的返回連結，不用做。
- Figma 畫面外的綠色箭頭是原型的流程線，不屬於 UI。目前箭頭從 ZenWiFi 拉出，表示主要流程走 ZenWiFi。
- 系列卡片：寬 414、高 169、間距 11，圓角 7；內容依序是藍色標題、型號列表（最多 2 行）、一排產品暫代圖，右側中間有箭頭。

| 元件 | 產品暫代圖 | 動作 |
|---|---|---|
| ‹ 返回 | — | → `opening` 1_010 |
| 華碩無線路由器 | 黑色天線路由器、電競路由器、寬版路由器、電競方塊 | → `series-router` 1_031（藍底流程，見 5.3b） |
| 華碩 ZenWiFi 系列 | 4 台白色機種、1 台黑色機種 | → `series-zenwifi` 1_030 |
| 華碩 Lyra 系列 | 圓盤、三角、長條 | → `series-lyra`（待提供） |

### 5.3b `1_031` 選擇無線路由器 `series-router`（藍底流程）
- 從 1_020「華碩無線路由器」進入。版型同 1_030（3 欄型號方塊），標題「華碩無線路由器」。
- 型號：RT-AX86U（天線路由器）、GT-BE98（電競）、RT-BE96U（寬版）、TUF-AX5400（天線路由器）、GT6（電競方塊）；點任一型號 → 1_033。
- **流程完全同 ZenWiFi**（1_033 起所有頁面、決策與文案都不變），只是原本白底的頁面全部改用深藍底（同 1_010／1_020 的 `#0b192d`、卡片 `#142d52`、白字）。
- 實作：1_030／1_031 記下入口（`flow: 'zenwifi' | 'router'`，存在 sessionStorage，重新整理仍保留）；`#device[data-flow="router"]` 下的淺色頁改用深藍 token，並覆寫各頁寫死的淺色。產品圖、LED 色塊、iOS 系統元件（Alert、設定頁示意、相機標籤）、QR 貼紙與白色膠囊按鈕維持原樣。
- 1_033 的 ‹ 返回依入口回 1_031 或 1_030。從 1_030 進入則恢復白底。
- **名稱與產品圖跟著選的型號走**：1_031 點的型號（存在 sessionStorage）取代「ZenWiFi BT8」— 1_050 標題改「華碩無線路由器」，1_050／1_056 LED Guide／1_120 Welcome／1_130／1_170／1_175／1_230 Summary／完成頁／首頁路由器卡片／首頁離線的機型名稱與產品圖，改用該型號名稱和暫代圖（尚無路由器實拍圖）。
- **白底插圖改為藍底 SVG 重畫**（`dark-art.js` 的 `QIS_DARK_ART`，依原圖檔名對應，由 `sceneImg()` 在路由器入口改用）：直接畫在頁面深藍底上，沒有白色底板。共 15 張：1_080–1_110 擺放指南 4 張、1_180–1_200 AiMesh 建立 3 張、首頁 AiMesh 拓撲（中央節點名稱用所選型號，兩側標「AiMesh 節點」）、1_300 節點狀態 3 種、1_310–1_330 節點燈號排除 3 張、1_340 無網路地球。配色：地板 `#1d3a63`、家具 `#16325a`／`#1f416d`、裝置白色立方體、藍色光暈 `#3fa2f5`、連線綠／藍／黃／灰同原圖語意。
- 路由器入口下已沒有任何白底 `<img>`；SSID 範例（ASUS_14_BT8）維持。ZenWiFi 入口仍用原本照片。

### 5.3 `1_030` 選擇 ZenWiFi 裝置 `series-zenwifi`
- Figma node：`711:115`
- **淺色頁面**：白色背景；狀態列白底黑字
- 導覽列：左邊藍色 ‹ 返回（→ `series` 1_020），標題「華碩 ZenWiFi 系列」（藍色）
- 型號方塊：3 欄，方塊大小約 122 × 128，欄距 14、列距 24，圓角 16，淺藍底；上方是產品暫代圖，下方是型號名稱（15 pt）。
- 清單可以捲動。

| 型號 | 暫代圖 |
|---|---|
| BD5 Outdoor、BD4 Outdoor | 細長白色 |
| BE5000、BE3600、BD5、BD4、ET9/AXE7800 | 白色方塊 |
| BE14000、BT8P、BT6/BT8、BT10、BQ16 Pro/BE30000、BQ16 | 白色直立 |
| Pro ET12、Pro XT12 | 黑色直立 |

- 點任一型號 → `modem-unplug` 1_033（設定步驟 1，見 5.3a）。所有型號都接到同一頁。
- **待確認**：Figma 截圖最下面還有第 6 排，被畫面切掉了，看不到型號名稱。

### 5.3a 設定步驟 `1_033` / `1_035` / `1_036` / `1_040`：一步一頁 `modem-unplug` / `modem-connect` / `modem-plug` / `led-check`
- 來源：使用者提供的簡報《qis_1207》（4 張，每張附 5 秒動畫影片）。**插圖和文字照簡報**：插圖用 inline SVG 重畫（`PPT_ART`，390 × 230，白色線稿數據機／ZenWiFi 方塊、灰色地板、牆上插座），用 SMIL 照影片的時間軸播放一次（計時圈之後持續轉），點插圖可從頭重播。
- 流程：1_030 點型號 → **1_033 → 1_035 → 1_036 → 1_040** → 1_050。一步一頁，不倒數、不擋。
- 共用版型（`setupStep()`）：導覽列 ‹ 返回、標題「Setup Guide」；**右邊不放 ? 說明**（說明頁尚未提供，先移除）；插圖（寬 390 pt）；藍色標題；分隔線；灰色說明；藍色膠囊按鈕。**簡報沒有步驟指示，所以拿掉原本的「n of 4」**。按鈕文字是完成後的狀態。

| 頁碼 | 步驟 | 標題 | 說明 | 插圖動畫（照簡報影片） | 按鈕 |
|---|---|---|---|---|---|
| 1_033 | 1 | Unplug your modem’s power. | Unplug the power cable from your cable or DSL modem. Then disconnect your old router and any other devices from the modem. | `unplug`：數據機背面（藍色 WAN + 3 個黃色 LAN 孔、電源孔），插頭從牆上插座拔出、往下掉（0.5–1.8 秒）；**不顯示計時圈**（此步不需等待） | Modem is unplugged → 1_035 |
| 1_035 | 2 | Connect modem to your router. | Use a network cable from the modem’s LAN port to your router’s WAN port. | `cable`：左邊路由器背面、右邊數據機背面；網路頭插在數據機 LAN 孔，跳出黃色「Modem LAN」標籤（0.9 秒）→ 網路線從架子下方畫到路由器（1.4–2.7 秒）→ 跳出藍色「Router WAN」標籤 | Cable connected → 1_036 |
| 1_036 | 3 | Plug the modem back in. | Reconnect the power cable and wait until the modem is ready. | `plug`：數據機正面（燈條 5 顆燈），插頭推進插座（0.4–1.2 秒）→ 上方小轉圈、燈號依序亮綠 → 綠色勾勾（2.7 秒）；**不顯示計時圈** | Modem is ready → 1_040 |
| 1_040 | 4 | Power on your router and check the LED light. | 燈號說明（照簡報，色塊之間沒有箭頭）：綠色呼吸色塊 `#01feaf` **Breathing Green** / Your router is starting up. Please wait until the light becomes solid. → 藍色色塊 `#006cdf` **Solid Blue** / Ready for setup. | `power`：ZenWiFi 方塊正面（ASUS 字樣）、電源已插上，藍色對話泡泡跳出 ON 開關，燈號呼吸綠 → 2.6 秒變恆亮藍 | The light is solid blue → 1_050；下方文字連結 It is not solid blue light. → `led-not-blue`（待提供） |

- **簡報文字修正**（和使用者說明過）：
  - 1_033 說明開頭殘留半句「Ensure AiMesh devices are in an open area and on a flat hard」（像是貼錯），拿掉；結尾「too..」改成一個句點。
  - 1_036 簡報按鈕寫「Cable connected」（和 1_035 重複，應為複製錯誤），沿用「Modem is ready」。
- 原本 1_040 的勾選框「I confirm it is solid blue light on the router.」和 Next 拿掉，改成照原型的單一按鈕。
- 「先插回數據機、等它就緒，再開路由器」：照原型的順序，取代原本「兩台同時開電」。

### 5.3b 未偵測到 WAN：`1_034` E1 / `1_037` E2 `modem-wait-off` / `modem-wait-start`
- 來源：使用者提供的原型《QIS pre-setup prototype》（Error handle），從原本 4 頁（1_033 → 1_034 → 1_036 → 1_037）**合併成 2 頁**；拔電、插回的說明直接寫在等待頁上。
- 流程：1_120 Get Started → 判斷 Cable Unplugged 選 **Yes** → 1_130 偵測網路 → 判斷 Internet available 選 **US SKU（沒有偵測到 WAN、要不到 IP）** → **1_034 E1（拔電等 3 分鐘）** → **1_037 E2（插回等 3.5 分鐘）** → 1_140（不再判斷重啟後是否偵測到 WAN），接著照常走 1_150 → 1_160 → 1_170 → AiMesh 1_180–1_200，1_200 之後照常問「Internet Connected?」（見 5.13）。
- 版型（`waitPage()`）：導覽列同 Setup Guide；**不顯示步驟指示**（原「Step 1 of 2 / Step 2 of 2」已移除，和 QIS 其他頁一致）；**簡報插圖**（同 5.3a 的 `PPT_ART`）；下面是標題、說明和按鈕。**沒有倒數**（插圖裡的計時圈只是示意，不會倒數）。

| 頁碼 | 步驟 | 標題 | 說明 | 插圖（簡報） | 按鈕 |
|---|---|---|---|---|---|
| 1_034 E1 | —（不顯示） | No Internet from your modem | We couldn’t detect an Internet connection from your modem. Unplug its power cable, then disconnect the Ethernet cable between the modem and your router. Wait 3 minutes. | `unplugTimer`：同 1_033 拔插頭動畫，之後跳出「3:00 min」計時圈（藍色弧線持續轉） | **Off for 3 minutes** → 1_037 |
| 1_037 E2 | —（不顯示） | Plug your modem back in. | Your modem needs a longer break to recognize your router. Reconnect the Ethernet cable to the modem, plug the power back in, and wait 3.5 minutes. | `plugTimer`：同 1_036 插回動畫（燈號亮 → 綠勾），之後跳出「3:30 min」計時圈 | **Modem is ready** → 1_140 |

- **不倒數、不擋**：原型的按鈕是「Continue in 2:59」倒數完才能按，這裡**不照做**——頁面上沒有倒數，等待時間寫在說明文字裡，由使用者自己確認；按鈕一進頁就是藍色、隨時可按。按鈕字級同其他頁（22 pt）。

### 5.5 `1_050` QR Code 找裝置 `qr-intro`
- Figma node：`711:117`
- **淺色頁面**
- 導覽列：左邊 ‹ 返回（→ `led-check` 1_040），標題「華碩 ZenWiFi 系列」，右邊藍色 ? 說明（→ 跳出 iOS 選單，見 5.5a）

| 元件 | 規格 | 動作 |
|---|---|---|
| 副標 | 「掃描 ASUS Router 上的 QR Code。」17 pt，藍色，置中 | — |
| 插圖 | 249 pt 的淺藍圓形，中間放裝置圖（`assets/zenwifi-device.png`），正面貼一張 QR Code 暫代圖（不能掃） | — |
| 分隔線 | 寬 341，`--divider` | — |
| 說明 | 「在您的 ASUS 路由器上可以找到 QR Code。」＋ 1. 在可拆除的透明塑膠環上。 2. 在背面/底部的標籤上。（16 pt） | — |
| 啟用相機和掃描 | 白色膠囊按鈕 + QR 圖示 | → `qr-scan` 1_060（主要流程） |
| 手動 WiFi 連線 | 白色膠囊按鈕 + WiFi 圖示 | → `manual-wifi` 1_065（見 5.6a） |
| ~~設定指南~~ | 已移除（2026-12-23）；Setup Guide 改由右上 ? 選單進入（見 5.5a） | — |

### 5.5a `1_050` 的 ? 說明：選單、Setup Guide `1_052`–`1_054`、LED Guide `1_056`
- Figma node：`1867:942`（選單）、`1891:1333`（Setup Guide 5 頁 + LED Guide；原稿是 App 截圖）。LED Guide 插圖從原稿裁成小 JPG（`led-guide-device.jpg`）；Setup Guide 插圖已改成和設定步驟同風格的 inline SVG（原本的 `sg-*.jpg` 已刪除）。
- **? 選單**：iOS action sheet，畫面（含狀態列）變暗，從下往上滑出。上方一組：Setup Guide → 1_052、LED Guide → 1_056；下方獨立的 Cancel（粗體）。按 Cancel 或暗色區域關閉。
- **Setup Guide**：和設定步驟 1_033 / 1_035 / 1_036 同一套版型和簡報插圖（`setupStep(n, next, true)`），導覽列 ‹ 返回 + Setup Guide，沒有 ?；和設定步驟一樣沒有步驟指示。步驟圖寬 390 pt。
- **1_051 What we’ll need（準備物品）已移除（2026-12-23）**：? 選單的 Setup Guide 直接進 1_052，1_052 的 ‹ 返回回 1_050；頁名改為 Setup Guide 1/3–3/3。
- **1_055（開啟路由器、確認燈號）與 1_057（Prepare Another Node 準備節點）已移除（2026-12-23）**：Setup Guide 只剩 1_052–1_054 三頁，1_054 按 Modem is ready 回到 1_050。燈號說明改由 ? 選單的 LED Guide 查看。

| 頁碼 | 標題 | 內容 | 按鈕 |
|---|---|---|---|
| 1_052 | Unplug your modem’s power. | **同 1_033** | Modem is unplugged → 1_053 |
| 1_053 | Connect modem to your router. | **同 1_035** | Cable connected → 1_054 |
| 1_054 | Plug the modem back in. | **同 1_036** | Modem is ready → 回 1_050 |

- **LED Guide 1_056**：導覽列只有標題 LED Guide；裝置圖；說明文字；7 列燈號（色塊 + 說明，列與列之間有分隔線）；白色膠囊 OK → 回上一頁。
  - 綠：starting up／藍：ready for setup／**藍色閃爍**：node syncing（原稿這格是空的，推測是截到閃爍熄滅的瞬間）／白：online／黃：連線弱／紅：沒有網路或節點斷線／**綠色呼吸**：mesh 最佳化中（含 DFS 雷達說明）。
  - 原稿文字是 ZenWiFi XT9，這裡統一改成本原型的 ZenWiFi BT8。

### 5.6 `1_060` 啟用相機掃描 `qr-scan`
- Figma node：`711:155`
- **淺色頁面**
- 導覽列：左邊 ‹ 返回（→ `qr-intro` 1_050），標題「連線到ASUS Router」
  - Figma 截圖標題上方多了一個「Router」字樣，看起來是截圖時標題正在切換，不做。

| 元件 | 規格 | 動作 |
|---|---|---|
| 副標 | 「將相機對準 QR Code。」17 pt，藍色 | — |
| 相機畫面 | 331 × 331 方形，用 HTML/CSS 模擬相機畫面：近拍白色路由器機身，上面貼著白色 QR Code 標籤（25 × 25 仿真 QR，不能掃，下方寫 SSID: ASUS_14_BT8）；畫面略為模糊並輕微晃動，像手拿手機在對焦；四角綠色框，綠色掃描線上下移動。掃到時畫面停止晃動、變清楚，掃描線消失，黃色偵測框縮放框住 QR Code | 點一下 → 立刻模擬掃到 |
| 說明 | 置中 15 pt：QR Code 位置（同 1_050）＋「確定您在光線充足的環境下進行掃描。」 | — |
| 手動 WiFi 連線 | 白色膠囊按鈕，寬 277 | → `manual-wifi` 1_065（見 5.6a） |

**互動流程（模擬）**
1. 進入頁面後，掃描線開始移動。
2. 2.5 秒後（或點相機畫面）視為掃到 QR Code，跳出 iOS 系統對話框：「『華碩路由器』想要加入 Wi-Fi 網路『ASUS_14_BT8』嗎？」
3. **取消** → 關閉對話框，重新掃描（2.5 秒後再跳一次）。
4. **加入** → `detecting` 1_070。

**⚠️ PWA 技術限制**
- **相機掃 QR Code**：PWA 可以做到（`getUserMedia` 開相機 + 解析 QR Code），但第一次要使用者允許相機權限。
- **加入 Wi-Fi**：這個對話框是 iOS 原生 App 才能叫出來的（`NEHotspotConfiguration`），**網頁／PWA 沒有辦法自動連 Wi-Fi**。正式做成 PWA 時，這一步要改成「請使用者到 iPhone 設定 → Wi-Fi 手動連線到 ASUS_xx」的引導頁。原型階段先照 Figma 模擬。

### 5.6a `1_065` 手動 WiFi 連線 `manual-wifi`
- 來源：使用者提供的 App 截圖（Connect to ASUS Router）。從 1_050、1_060 的「手動 WiFi 連線」進來；‹ 返回 → 1_050。
- 版面（照截圖，英文）：導覽列 ‹ 返回 + 藍色標題 **Connect to ASUS Router**；藍字 **Be ready to search...** + iOS 轉圈（一直在搜尋）；三個步驟，左邊圖示：
  1. 齒輪（設定）圖示：Open your mobile device's wireless settings.
  2. Wi‑Fi 圖示：Find the default ASUS network name(SSID) and connect. 下面藍字 **Default Network Name(SSID)**、ASUS / ASUS_XX / ASUS_XX_2G / RT_XX；接著是 iOS 設定 → Wi‑Fi 的示意圖（灰底，Wi‑Fi 開關開啟，已勾選 ASUS_XX，My Networks 下另一個 ASUS_XX；網路名稱後半和分類標題模糊處理，同截圖）。
  3. 路由器圖示：After a successful connection to the SSID, return to ASUS Router App.
- 流程：App 在背景持續搜尋路由器；使用者到 iOS 設定連上 SSID 後回 App，搜尋到就做和 1_070 一樣的檢查。**原型**：進頁約 1.5 秒跳出 DEMO 判斷 `ip`（和 1_070 共用）：
  - 正常 → `guide-1` 1_080（取代的方式換頁）。
  - 手機 IP mismatch → **停在本頁，跳出彈窗**（沿用 1_125 的 iOS 彈窗樣式）：標題 **Something went wrong**；第 1 次是 Page A 文字，第 2 次起是 Page B 的兩點條列（文字同 5.7a）；灰色按鈕 **Got it** → 關閉彈窗、留在本頁讓使用者重新連 Wi‑Fi，搜尋繼續（原型約 1.5 秒後再問一次）。彈窗出現時搜尋暫停，**背後的轉圈隱藏**（保留位置，版面不跳動），按 Got it 後才重新出現。
- 手動入口本身就是「留在原頁重連」，彈窗會一直出現到成功為止；想改用 QR 掃描就按 ‹ 返回到 1_050。
- 彈窗沒有 Feedback（原彈窗也沒有）；來源文件說連結在手動連線頁底下，但截圖裡沒有看到；**決定先不加**（本頁和彈窗都沒有 Feedback）。

### 5.7 `1_070` 偵測路由器 `detecting`
- Figma node：`711:107`
- **淺色頁面**；導覽列：‹ 返回（→ 1_060）+ 標題「Detecting」（藍色）
- 畫面中間：「Searching for ASUS router...」17 pt 藍色（`--btn`），下方 40 pt 是轉圈圖示。
- **約 2 秒後跳出 DEMO 判斷 `ip`「1_070 偵測結果？」**：正常 → `guide-1` 1_080；手機 IP mismatch → 依落入次數到 1_071 / 1_072（見 5.7a）。都用「取代」的方式換頁，所以下一頁按返回不會再回到這頁（避免又跳出判斷）。

### 5.7a `1_071` / `1_072` 手機 IP mismatch（QR 入口）`ip-error-1` / `ip-error-2`
- 來源：使用者提供的《QIS 增加IP錯誤error handle》（Phone IP Mismatch 錯誤處理改版）：原本單一頁訊息太複雜，拆成兩頁、依落入次數逐步提示，畫面上不顯示 SSID、IP。
- 情境：手機已連上路由器 Wi‑Fi、偵測到 infoserver，但 HTTP getinfo API 失敗，檢查手機 IP 和路由器不在同一網段（mismatch）。
- QR Code 入口用**整頁版**（本節）；手動連線入口用**彈窗版**（疊在 1_065 上，見 5.6a）。
- 落入次數（`IP_MISMATCH.qr` / `.manual`）：每選一次 IP mismatch 加 1，**QR 入口和手動入口分開計算**——對使用者來說是兩種不同的連線方式，不知道背後是同一個問題，所以換入口後從 Page A 重新開始。例：手動錯 3 次後改用 QR，QR 第 1 次錯 → 1_071 Page A。

| 落入次數 | 結果 |
|---|---|
| 第 1 次 | **1_071 Page A**：Turn your phone’s Wi‑Fi off, then turn it back on and reconnect to your router. |
| 第 2 次以上 | **1_072 Page B**：編號條列 ① Re-plug the cable from your upstream device’s LAN port to this router’s WAN port. ② Turn your phone’s Wi‑Fi off and on. |

- 版型（`ipErrorPage()`，淺色、同 Setup Guide）：導覽列 ‹ 返回 + 「Setup Guide」（沒有 ?）；圖示（淺藍圓底＋藍色 Wi‑Fi 線條＋紅色 ! 小圓章，原稿是 emoji 示意）；藍色標題 **Something went wrong**；說明或條列；藍色膠囊 **Try Again**；下方文字連結 **Feedback**。
- **Try Again 和 ‹ 返回**（用取代的方式，**不會自動重跑檢查**）：
  - QR 第 1、2 次失敗 → `qr-scan` 1_060，直接重新掃描。
  - **QR 第 3 次起** → `qr-intro` 1_050。1_050 同時有「啟用相機和掃描」和「手動 WiFi 連線」，多次失敗後讓使用者自己選要再掃一次還是改用手動。
- 一直失敗就一直循環，**不會放行到 1_080**；任何一次成功（判斷「正常」）就照常進 1_080，不受次數影響。
- **規格變更紀錄**：① 原本第 3 次起直接放行到 1_080，但放行後 getinfo 仍會失敗、後面步驟會出錯，改成循環、不放行。② 曾改成一律回 1_050，後來決定**前 2 次仍回 1_060**（先讓使用者直接重掃），**第 3 次起才回 1_050**（給使用者改用手動的機會）。
- Feedback → `feedback-consent` 1_345 → 同意 → 1_350 → **發送後回到原本的 1_071 / 1_072**（用取代的方式；該頁的 ‹ 返回依上面的次數規則）。（連結文字原為 Report an Issue，2026-12-17 改為 Feedback）
- 手動與 QR **分開計數**（使用者決定）。兩者回到 1_010（含 RESET）都歸零；計數的生命週期（單次 QIS session 或 App 生命週期、重新進入是否歸零）**待 RD 確認**。

### 5.8 `1_080`–`1_110` 設定指南 `guide-1`～`guide-4`
- Figma node：`802:285`、`802:266`、`802:246`、`802:221`
- **淺色頁面**；4 頁共用同一個版型
- 導覽列：左邊 ‹ 返回，標題「Setup Guide」（`--guide-title`，一般字重），右邊不放 ? 說明（說明頁尚未提供，先移除）
  - 第 1 頁的返回 → `qr-scan` 1_060；第 2～4 頁回上一頁
- 版面（由上而下）：

| 元件 | 規格 |
|---|---|
| 插圖 | 固定 369 pt 高的區域；插圖寬 406～422，讓每一頁的標題都在同一個高度 |
| 標題 | 22 pt，`--brand` 藍色，置中；下方 20 pt 是分隔線（寬 354） |
| 說明 | 寬 327，17 pt，`--guide-desc` 灰色，靠左 |
| Next | `.btn-brand`，貼齊下方（離下方安全區 58 pt） |

| 頁碼 | 標題 | 說明 | Next → |
|---|---|---|---|
| 1_080 | Position AiMesh devices Properly | Ensure AiMesh devices are in an open area and on a flat hard surface. | 1_090 |
| 1_090 | Maintain Proper Distance | Place AiMesh devices within 3 meters of each other. | 1_100 |
| 1_100 | Avoid Signal Interference | Keep the AiMesh devices away from appliances and devices that use the 2.4GHz band to avoid interference. | 1_110 |
| 1_110 | Power on AiMesh Node | Turn on the node. It will automatically look for the AiMesh router, and the light will blink blue while connecting. | `welcome` 1_120 |

- 1_110 另外有：
  - 燈號說明：綠色小色塊「AiMesh node is starting up.」、藍色小色塊「AiMesh node is syncing with the AiMesh router.」
  - 「LED Color Not Matching Above?」藍色底線連結（→ `led-not-match`，待提供），在 Next 上方 15 pt
  - Figma 上的粉紅虛線框和往下的線是設計師的標註，不做。
- 插圖：從 Figma 匯出後裁切，存成 `assets/guide-1.jpg`～`guide-4.jpg`（每張 20～28 KB，四張共約 92 KB），和原稿一致。
- ⚠️ 設定指南的藍色（`#006ce1`）和前面頁面的按鈕藍（`#0293f8`）不同，原稿如此，之後可以考慮統一。

### 5.9 `1_120` 安裝歡迎頁 `welcome`
- Figma node：`757:192`
- **淺色頁面**
- 導覽列：左邊 ‹ 返回（回上一頁），標題「System Setup」（`--guide-title`，semibold），右邊不放 ? 說明（說明頁尚未提供，先移除）

| 元件 | 規格 | 動作 |
|---|---|---|
| 產品圖 | `assets/bt8-3pack.jpg`（ZenWiFi BT8 三入組，828 × 529，31 KB），顯示 276 × 176，置中 | — |
| 機型名稱 | 「ZenWiFi BT8」31 pt，`--brand` 藍色，置中 | — |
| Get Started | `.btn-brand`，258 × 47，21 pt | → 跳出 **DEMO 流程判斷：WAN**（見 6.2） |
| Advanced Settings | 15 pt 藍色底線連結，在按鈕下方 24 pt | → `advanced-settings`（待提供） |

- 機型名稱和產品圖目前是固定的 BT8；之後如果要依掃到的機型變化，再改成變數。

### 5.9a `1_125` 選擇網路連線類型 `wan-type`（沒有偵測到 WAN）
- Figma node：`1867:563`（預設）、`1867:600`（展開 Special options）、`1867:774`（Detecting...）。三張是同一頁的不同狀態。
- 進入：① 1_130 判斷 Internet available 選 **No Internet**；② Cable Unplugged = No 引導結束頁 1_126 按 **Advanced Settings**（見 5.9b）。2026-12-24 起不再從 1_120 直接進入。
- 導覽列：‹ 返回（→ 1_120）+ System Setup（粗體）+ ?。
- 「請選擇您的網路連線類型（WAN Type）」；藍色小標 Wan Type；三個單選（有分隔線）：DHCP（Default，預設選取）／PPPoE／Static IP，每個下方有一行灰色說明。
- **Special options**：點一下展開／收合（箭頭翻轉），展開後是 Phone Modem：iPhone／Android 單選（和上面同一組），下方灰字 No wired internet service, but mobile hotspot is available.
- **Next**（藍色）→ 1_140。
- **Auto Detect**（藍色粗體文字）→ 畫面中央跳出黑色圓角方塊（轉圈 + Detecting...），約 1.8 秒後跳出 **DEMO 流程判斷：Auto Detect**（見 6.2）：Yes → 1_140；No → 留在 1_125，跳出 iOS 提示（Figma `1867:771`）。
- **No 的提示**：畫面變暗，中央白色圓角卡片：標題「連線無線路由器」；灰字「無法偵測到您的 WAN 狀態。請檢查網路線是否已插入路由器的 WAN 連接埠和數據機的連接埠。若皆已插入，請將網路線拔下然後重新插入，或使用其他網路線嘗試連線。」；灰色膠囊按鈕「確定」→ 關閉提示，留在 1_125 讓使用者手動選 WAN Type。

### 5.9b `1_121`–`1_124`、`1_126` Cable Unplugged = No 引導 `wan-guide-1`～`wan-guide-4`、`wan-retry`
- 來源：Figma ⚙️ Prelink_renew「Cable Unplugged → No」那一排（舊版 App 截圖：連線無線路由器、重啟數據機、設定節點、ZenWiFi BT8 重新嘗試／進階設定）。改用新版 Setup Guide 版型與簡報插圖（`wanGuidePage()`，同 1_052–1_054）；舊版「重啟數據機」一頁兩步拆成拔電、插回兩頁。
- **2026-12-28 改接**（照 Figma）：Cable Unplugged = No 改走開頭的設定步驟 **1_033 → 1_035 → 1_036**，1_036 按 Modem is ready → **1_126**（不再進 1_121–1_124）。從這裡進來時 1_033 的 ‹ 回 1_120、1_126 的 ‹ 回 1_036；從 1_030／1_031 正常進入時照舊（1_036 → 1_040）。1_121–1_124 目前沒有入口。
- **Get Started 判斷兩次**（照 Figma 的先後）：① 1_120 按 Get Started → **Cable Unplugged** Yes → 1_130；No → 1_033。② 1_130 進度條跑完 → **Internet available?** 三個情境：正常 → 1_140；**No Internet（Auto WAN Detect + Link_internet ≠ 2）** → 1_125 選 WAN Type；**US SKU**（沒有偵測到 WAN、要不到 IP）→ 1_034 E1（見 5.3b）。

| 頁碼 | 標題 | 內容 | 按鈕 |
|---|---|---|---|
| 1_121 | Connect modem to your router. | 插圖同 1_035；We couldn’t detect a cable in your router’s WAN port. Use a network cable from the modem’s LAN port to your router’s WAN port. | Cable connected → 1_122 |
| 1_122 | Restart your modem. | 插圖同 1_033（拔插頭）；Unplug the power cable from your modem. | Modem is unplugged → 1_123 |
| 1_123 | Plug the modem back in. | 插圖同 1_036；Reconnect the power cable and wait until the modem is ready. | Modem is ready → 1_124 |
| 1_124 | Set up your node(s). | 新畫插圖：左邊路由器（藍燈），節點從右邊滑進來，中間出現「≥ 1 m」標示；1. During setup, place your ZenWiFi BT8 router and node(s) in the same room, at least 1 m apart. 2. Make sure all devices are powered on and ready for setup. Your node(s) will connect to the router automatically.；See LED Guide 連結 → 1_056 | Next → 1_126 |
| 1_126 | System Setup（版面同 1_120） | 產品圖＋機型名稱 | **Try Again** → 再判斷一次 Cable Unplugged；**Advanced Settings** → 1_125 |

- 導覽列：‹ 返回 + Setup Guide（1_126 是 System Setup）；1_121 的 ‹ 回 1_120。
- 無線路由器入口（藍底）同樣適用，機型名稱換成所選型號。

### 5.10 `1_130` 偵測網路連線 `wan-detecting`（Cable Unplugged = Yes）
- Figma node：`757:189`
- 和 1_120 同一個版面（產品圖、機型名稱），差別：
  - 返回箭頭是深色 `--guide-ink`
  - 機型名稱下方加一條進度條（寬 306、高 4，灰底，`--guide-title` 藍色填滿，2 秒跑完）
  - 進度條下方：「Detecting your Internet connection status...」17 pt `--brand` 藍色，兩行置中
  - Get Started 變成**不能按**：深灰底 `#5a5a5a`、淺灰字
  - Advanced Settings 變成灰色，不能按
- **進度跑完（約 2 秒）自動跳到 `setup-ssid` 1_140**（用取代方式換頁，返回不會再回到這頁）

### 5.11 `1_140`–`1_170` 設定頁

共用版型（淺色頁面）：導覽列「System Setup」+ 右邊 ?；上方 112 pt 的淺藍圓形圖示（帶斜向長陰影）；標題 20 pt `--guide-title`；說明 15 pt 置中；表單欄位寬 402；下方 Next（`.btn-brand` 258 × 47）。

**預先填好的值**（展示用，可以直接一路按 Next；值存在 `screens.js` 的 `FORM`，換頁後保留）

| 欄位 | 預設值 |
|---|---|
| WiFi 名稱（SSID） | `timmmbt8`（照 Figma） |
| WiFi 密碼 | `Asus2026@BT8!` |
| IoT WiFi 名稱 | 主網路名稱 + `_IoT` → `timmmbt8_IoT` |
| IoT WiFi 密碼 | `Asus2026@IoT!` |
| 管理帳號 | `timmmbt8`（照 Figma） |
| 管理密碼 / 確認密碼 | `Admin2026@BT8!` |

密碼欄位預設顯示成圓點，按 👁 可以看到內容。這些只是原型的示範值。

| 頁碼 | 頁面 | Figma | 內容 | 按鈕 |
|---|---|---|---|---|
| 1_140 | 建立 WiFi 網路 `setup-ssid` | `757:185` | WiFi 圖示；Create WiFi Network；SSID（可清除）、密碼（強度）、□ Separate WiFi network | Next → 1_150（SSID 空白或密碼太弱時不能按）；返回 → 1_120 |
| 1_150 | 建立 IoT 網路 `setup-iot` | `757:182` | 房子+齒輪圖示；Create Iot Network；說明 IoT／舊裝置可能和 WiFi 7 不相容；IoT SSID、密碼 | Next → 1_160；Set Up Later（淺藍文字，佔 Next 下方 62px，讓 Next 和 1_140 同高）→ 1_160 |
| 1_160 | 設定登入帳號 `setup-account` | `757:179` | 人像圖示；Set up Local Login Account；Username、Password（強度）、Confirm Password | Next → 1_170；兩次密碼不一致時顯示紅字「Passwords do not match.」且不能按 |
| 1_170 | 套用設定 `setup-apply` | `757:176` | ‹ 返回（→ 1_160）；裝置圖（`assets/zenwifi-device.png`，166 × 202）；Setting up your network（`--brand`）；進度條 3 秒；Now applying your settings. | 約 3 秒後跳出判斷「需要 FW 更新？」（見 5.11b）：No → 1_175；Yes → 1_171 |

### 5.11a `1_175` 加入新的 Wi-Fi `join-wifi`
- Figma node：`1867:1018`（原稿是截圖）。
- 1_170 套用設定後，路由器的 WiFi 換成 1_140 設定的名稱，手機要重新加入。
- 導覽列：‹ 返回（→ 1_160；原稿沒有，依返回規則加上。不回 1_170，因為 1_170 會自動跳回這頁）+ 標題 System Setup（粗體，沒有 ?）；下方是三入組產品圖（同 1_120）。返回鍵被提示的暗色遮罩蓋住，系統提示是強制回應，要先關掉提示才按得到。
- 畫面變暗，跳出模擬的 iOS 系統提示（沿用 1_060 的 `.ios-alert`）：“ASUS Router” Wants to Join Wi-Fi Network “<1_140 的 SSID>”?（原稿的範例是 asus1234）
  - **Join** → 1_180 AiMesh 建立中
  - **Cancel** → 待提供

### 5.11b 韌體更新 `1_171`–`1_176`、`1_231`–`1_232`
- 來源：Figma ⚙️ Prelink_renew 的 1_171–1_176（原 setup_FW_1–5，App 截圖）與判斷「需要FW 更新」。改用原型現有版面（同 1_170：產品圖、標題、進度條／說明），按鈕用藍色 Update＋文字連結 Maybe Later（同 1_120 Get Started／Advanced Settings 位置）。
- 更新、套用期間**沒有 ‹ 返回**（Figma 也沒有）；說明頁原本的 ? 不放。
- 進度頁 DEMO 都約 3 秒跑完自動往下；Figma 標的實際時間寫在頁面說明（2 分 20 秒、1 分 25 秒、1–3 秒）。

**套用設定之後**（1_170 跑完 → 判斷「需要 FW 更新？」）
- No → 1_175 加入新的 Wi-Fi（原本的流程）。
- Yes → **1_171 New Firmware Available**：說明 We strongly recommend updating to the latest firmware now for a better and more secure experience, including the newest features and stability enhancements.
  - **Update** → **1_172 Firmware Update**（Keep your router powered on and do not remove your WAN cable during the update process.）→ **1_176**
  - **Maybe Later** → **1_173 Setting up your network**（Now applying your settings.）→ **1_174 Reactivate Network**（It takes a few minutes to complete the process.）→ **1_176**
- **1_176 Connect to your WiFi**（導覽列 Setup Guide）：Connect to your new WiFi network: ＋ 1_140 設的 WiFi 名稱＋轉圈 → 1_175。

**摘要之後**（2026-12-28 與 RD 確認，取代 12-24 的「摘要後不檢查」）
- FW 更新只在 1_170 之後執行一次。只要 1_171 有跳出過（按 Update 或 Maybe Later 都算），後面不會再問。
- 1_170 之後**沒有**跳出 1_171 時，1_230 設定摘要按 **Finish** 才問「需要 FW 更新？」，單台、多台都會問（尚未連網的 Next／Finish 不問）。
  - No → 原本的去處（單台 1_280 首頁；多台 1_290 AiMesh 拓撲）。
  - Yes → **1_231 New Firmware Available**（同 1_171 版面）：**Update** → **1_232 Firmware Update**（DEMO 約 3 秒）→ 原本的去處；**Maybe Later** → 直接到原本的去處。
- Figma：1_231、1_232（原 非原型_FW_1／2）。Figma 在這之後接帳號綁定（非原型_account_binding），原型沒有做帳號綁定，直接到首頁／AiMesh 拓撲。

### 5.12 `1_180`–`1_200` AiMesh 建立中 `mesh-1`～`mesh-3`
- Figma node：`803:414`、`803:400`、`803:383`
- 版型同設定指南（5.8）：插圖區 369 pt、標題同位置；**分隔線換成進度條**（寬 294、高 5，`#e9e9e9` 底、`--guide-title` 填滿）；導覽列只有 ‹ 和「Setup Guide」，沒有 ?
- **自動前進**：每頁約 1.7 秒（進度條動畫 1.6 秒）。進度條是連續的：1_180 跑 0→33%、1_190 跑 33→66%、1_200 跑 66→100%，看起來像同一條進度條一路跑完。

| 頁碼 | 標題 | 說明 | 插圖 |
|---|---|---|---|
| 1_180 | Establishing AiMesh Network | Keep the AiMesh devices away from appliances and devices that use the 2.4GHz band to avoid interference. | 兩台節點連線、時鐘（`mesh-1.jpg` 28 KB） |
| 1_190 | AiMesh Network optimization | The AiMesh node(s) are now automatically joining the network, no manual setup is needed. | 一台節點、窗戶、花瓶（`mesh-2.jpg` 21 KB） |
| 1_200 | AiMesh Network optimization | We could run the optimization in the background so you can start browsing instantly. | 節點在櫃子上、沙發、立燈（`mesh-3.jpg` 23 KB） |

- 1_200 下方有「Run in background」藍色底線連結（`#007bfe`），效果和等 1_200 自動跑完一樣：留在 1_200 並跳出 DEMO 判斷「Internet Connected?」，見 5.13。

### 5.13 1_200 之後的流程（Internet Connected?）
- 來源：Figma `b6i9sXOWaZ4TQnSlif6iu7`（Untitled）Page 1 的流程圖；下面各頁的 Figma node 指這個檔案（1_210、1_230、1_280 沿用原本 QIS_Prelink 的頁面）。
- 1_200 跑完（或按 Run in background）→ DEMO 判斷，全部判斷見 6.2：

```
1_200 ─ Internet Connected?（link internet = 2 & ping 通 internet）
 ├ Yes ─ node 台數？
 │   ├ 0 台 ─ 1_210 → 1_230 Finish → 1_280 首頁
 │   └ ≥ 1 台（優化中／品質待優化／沒有回應）─ 1_220 ─ Next → 1_230 Finish → 1_290 AiMesh 拓撲
 │                                   └ Trouble shooting → 1_300 → 對應的燈號頁 → 1_230
 └ No ─ node 台數？
     ├ ≥ 1 台（優化中 1_310／品質待優化 1_320／沒有回應 1_330）─ 1_300 → … ─┐
     └ 0 台 ──────────────────────────────────────────────────────┤
                                                Mobile 行動網路？ ┘
                                                 ├ Yes ─ 1_230 Next → 1_340 ─ 完成設定 → 1_360
                                                 │                         └ Feedback → 1_345 同意 → 1_350 發送 → 1_360
                                                 └ No ── 1_230 Finish → 1_360
```

- 1_230 設定摘要是同一頁，**按鈕和去向跟著分支變**：單台 Finish → 1_280；多台 Finish → 1_290；行動網路 Yes：Next → 1_340；行動網路 No：Finish → 1_360。單台以外標題列下方多一行「Setup complete」（照 Figma）。
- 1_300 的節點狀態依「node 台數」選的狀態（節點優化中／連線品質待優化／節點沒有回應）顯示不同圖文；有網路時從 1_220 Trouble shooting 進來，也是看「node 台數」選的狀態。
- 「node 台數？」在 Internet Connected? 選 Yes 或 No 後都會問，選項一樣（0 台／≥ 1 台三種狀態）。原本 Yes 後的「node Prelink 台數？」已併進來：0 台 = 原本的單台，≥ 1 台 = 原本的單台／多台（>1 台未連回）。
- Figma 上的線狀態／燈號狀態說明（洋紅色註解）：綠線／白燈 = good connection（AiMesh Node is ready）；動態藍線／藍燈 = 節點正在優化（AiMesh Node is optimising）；黃線／黃燈 = 連線品質需要優化（weak，connection quality can be improved）；灰線 = 節點 offline（no response，沒有 MAC address）。

### 5.13a `1_210` / `1_220` 網路已連線 `internet-live` / `internet-live-mesh`
- Figma node：`1867:2040`（Figma 是靜態圖，**這頁完全用程式自己畫，加上完成的動態效果**）；1_220 對應新 Figma `0:377`，沿用 1_210 的畫面
- 導覽列：‹ 返回（沒有紀錄時 → 1_200）+「Setup Guide」
- **1_210（單台）**和 **1_220（單台／多台，>1 台未連回）**畫面相同；1_220 在標題下多一段「Let’s keep checking your AiMesh node(s) status in following steps.」（16 pt `#555`，置中），Next 下方多一個「Trouble shooting」藍色底線連結 → 1_300
- 動畫順序：
  1. 0 秒：路由器（`zenwifi-device.png`）從下方彈出來，下面有一條層架
  2. 0.35 秒起：15 個彩色紙花（三角形、圓環、長條、圓點、齒輪、地球、星星）從路由器後面**往外炸開**，接著稍微往下飄並**淡出消失**（約 2 秒內全部消失，只出現一次）
  3. 0.5 秒起：路由器後方**一圈圈圓形藍色波紋**往外擴散、淡出，**一直重複**，表示持續在傳送訊號；最後畫面只剩路由器、勾勾和圓形波紋
  4. 1.1 秒：路由器右上角**綠色勾勾彈出**，0.35 秒後畫出勾號
  5. 1.3 秒：標題「Internet Connection is Live!」（22 pt semibold `#2f86e0`）淡入往上
  6. 1.6 秒：白色膠囊按鈕 Next 淡入 → `summary` 1_230
- 使用者有開「減少動態效果」時，直接顯示最後的畫面（不顯示紙花和波紋）。

### 5.14 `1_230` 設定摘要 `summary`
- Figma node：`819:320`
- **淺色頁面**；導覽列：‹ 返回（單台 → 1_210；多台 → 1_220；沒網路 → 1_200）+「System Setup」
- 由上而下：產品圖（只有路由器一台時 → 一台 BT8 `home-offline-device.jpg`，139 × 169：node 台數選「0 台」（有網路，或沒網路後的行動網路 Yes／No）；有節點的分支 → 三入組 `bt8-3pack.jpg`，264 × 169，兩張同高）→ 分隔線 → **Summary** → 分隔線 → **Guest Network** → Finish

| 區塊 | 圖示 | 內容（**帶入 1_140～1_160 填的值**） |
|---|---|---|
| Summary | 藍色 Wi-Fi + 2G | WiFi Name：SSID；WiFi Password：WiFi 密碼 |
| Summary | 藍色 Wi-Fi + 5G | WiFi Name：SSID + `_5G`；密碼同上 |
| Summary | 藍色 Wi-Fi + 6G | WiFi Name：SSID + `_6G`；密碼同上 |
| Summary | 藍色人像（空心） | Username；Password：管理密碼 |
| Guest Network | 綠色 Wi-Fi + IOT | WiFi Name：IoT SSID；WiFi Password：IoT 密碼 |

- 文字 16 pt `#555`，每列兩行；區塊標題 17 pt `#222`；分隔線寬 386。
- Figma 原稿的密碼都是 `12345678`，原型改成顯示實際填的值。
- 5G / 6G 名稱照 Figma 加上後綴（即使沒勾 Separate WiFi network）；之後可以依勾選狀態決定要不要分開顯示。
- 按鈕依分支變化（見 5.13）：單台 **Finish** → 1_280；多台 **Finish** → 1_290；行動網路 Yes **Next** → 1_340；行動網路 No **Finish** → 1_360
- 單台以外，三入組圖下方多一行「Setup complete」（20 pt `--brand`）

### 5.15 `1_280` 首頁 `home`
- Figma node：`1728:569`（原稿是 ASUS Router App 首頁截圖，**盡量照原畫面重做**）
- 白底；沒有導覽列，改用自己的頂部列

| 區塊 | 規格 |
|---|---|
| 頂部列 | 左：‹ 返回（→ 1_230，依返回規則加上）＋ 52 pt 圓形頭像（Google G，白邊＋陰影）＋「首頁」21 pt `#5b9be6`；右：白色膠囊（174 × 52，陰影）內有 ⓘ、🔔、＋（`#4a90e2`） |
| 路由器卡片 | 411 × 85，白底，藍色光暈陰影 `rgba(74,144,226,.35)`；左：裝置小圖＋「ZenWiFi BT8」；中：區域網路 IP »（灰）/ 192.168.50.1（藍）/ 無線網路名稱（灰）/ **SSID（帶入 1_140 的值）**；右：直線分隔＋灰色測速儀圖示 |
| 即時流量 | 標題 21 pt `#2a62d6`；下方 416 × 253 的**即時流量圖** |
| 下載 / 上傳 | 淺藍圓圈↓「下載」、綠色圓圈↑「上傳」；數值 21 pt `#555`，**跟著流量圖即時更新**（超過 1000 Kbps 自動換成 Mbps） |
| 分頁點 | 4 個點，第 1 個 `#4a7fd6`，其他 `#b8cff0` |
| 功能圖示 | www 地球（深藍，目前選中）、房子＋Wi-Fi、Wi-Fi 圓圈（淺藍 `#a8c4ef`） |
| 底部分頁列 | 浮動膠囊（左右 25、高 71），淺灰底＋陰影；首頁（選中：灰色膠囊底、藍字）、裝置（藍色角標 2）、提示、家庭、設定 |

**即時流量圖**（`<canvas>`，`startTrafficChart()`）
- 下載：淺藍填色 `rgba(120,200,245,.75)` + 藍線；上傳：淺綠填色 + 綠線；底部一條綠色基準線。
- 圖會**一直往左平滑捲動**，每 0.6 秒從右邊進來一個新數值；偶爾出現一段流量高峰（模擬下載）。
- 進入頁面時的初始畫面照原稿：左邊幾乎沒流量，右邊有一個大高峰。
- 縱軸會自動依畫面中最高的值慢慢縮放。
- 離開頁面時停止動畫。

- 右上角 **＋（新增裝置）→ `opening` 1_010**，回到 QIS 第一頁重新設定（和實際 ASUS Router App 用「＋」新增路由器的習慣一致）。
- 其他按鈕（頭像、ⓘ、🔔、卡片、測速、功能圖示、分頁列）目前都是「頁面尚未加入」。

### 5.16 `1_290` AiMesh 拓撲 `aimesh-topology`
- Figma node：`0:81`；多台流程按 1_230 Finish 進入
- 頂部列、路由器卡片、功能圖示、底部分頁列沿用 1_280；中間是「AiMesh WiFi 系統」標題、拓撲圖（`aimesh-topology.jpg`：網際網路 → 主路由器 → 兩台節點，MLO 連線）、白色膠囊「新增節點｜最佳化」；功能圖示中 AiMesh 為選中
- 拓撲圖是 Figma 的截圖，裝置名稱顯示 ZenWiFi BT6（原稿如此）

### 5.17 `1_300`–`1_330` AiMesh 節點連線狀態與燈號排除 `node-status`、`node-guide-1`～`node-guide-3`
- Figma node：`0:182`（沒有回應）、`0:252`（優化中）；連線品質待優化原稿沒有，圖用沒有回應的圖把灰線改成黃線（`node-status-weak.jpg`）、`0:85`、`0:97`、`0:109`
- **1_300**：導覽列 ‹ 返回（有網路 → 1_220；沒網路 → 1_200；原稿沒有，依返回規則加上）+ 粗體「System Setup」+ ?；三台節點連線圖 →「AiMesh Node(s) Connection Status」→ 編號清單：① AiMesh Node is ready.（綠線，可連網且品質 OK）；② 依狀態：

  | 狀態 | 線 | ② 文字 | 圓圈 | 圖 | Next → |
  |---|---|---|---|---|---|
  | 優化中 | 動態藍線（正常提示） | AiMesh Node is optimising. | 白 | `node-status-optimising.jpg` | 1_310 |
  | 連線品質待優化（weak） | 黃線（黃色提示） | AiMesh Node connection quality can be improved. | 黃 | `node-status-weak.jpg` | 1_320 |
  | 沒有回應（offline，沒有 MAC address） | 灰線（黃色提示） | AiMesh Node is not responding. (No MAC address) | 黃 | `node-status-offline.jpg` | 1_330 |

  - Figma 原文「is no respondse. (No mac adress)」修正拼字
- **1_310–1_330**：版型同設定指南（‹ 返回、Setup Guide、?；插圖區 340 pt），標題 19 pt semibold `#2f86e0`、沒有分隔線；說明 15 pt `#666`

| 頁碼 | 標題 | 插圖 |
|---|---|---|
| 1_310 | Stand by the blinking blue light turns white | 打勾的節點（`node-guide-white.jpg`） |
| 1_320 | Improve connection quality when the light is yellow | 兩台節點黃線（`node-guide-yellow.jpg`） |
| 1_330 | Power on the node if indicator remains off | 開電源的節點（`node-guide-power.jpg`），說明下方有綠色／藍色燈號圖例 |

- **每個節點狀態只顯示對應的一頁燈號頁**：優化中 → 1_310（藍燈閃爍）；連線品質待優化 → 1_320（黃燈）；沒有回應 → 1_330（打開電源）。返回都 → 1_300。從 1_220 Trouble shooting 進來時一樣看「node 台數」選的狀態。
- 燈號頁的 Next：沒網路時 → DEMO 判斷「Mobile 行動網路？」；從 1_220 Trouble shooting 進來（有網路）→ 1_230
- Figma 原文「please enure」修正為「please ensure」

### 5.18 `1_340`–`1_360` 尚未連上網際網路 `no-internet`、`feedback-consent`、`feedback`、`home-offline`
- Figma node：`0:150`、`0:169`、`0:398`
- **1_340**：導覽列 ‹ 返回（→ 1_230；原稿沒有，依返回規則加上）+ 粗體「System Setup」；地球加驚嘆號圖（`no-internet-globe.jpg`）、「裝置設定已完成」（19 pt semibold `#1b74e4`）、「您的環境目前尚未連上網際網路」；最下方淺藍 **Feedback** 卡片（提供問題資訊，協助我們了解您的連線狀況）→ 1_345，深藍 **完成設定** → 1_360
- **1_345 協助改善使用體驗** `feedback-consent`：回報前的同意頁，導覽列 ‹ 返回（回上一頁）+ 置中藍色標題，內文為華碩隱私權聲明與歐盟數據法聲明（1–4 項，子項目用 (1)(2)(3)），「華碩隱私權保護政策」「個人資料客戶申請」為藍色底線連結（目前不可點）；內文可捲動，下方固定兩顆藍色膠囊按鈕：**拒絕** → 返回上一頁、**同意** → 1_350（1_350 一進來先在畫面中央顯示 2 秒黑底轉圈 Loading...，樣式同 1_125 Auto Detect 的 Detecting... 方塊）。所有進入問題回報的入口（1_340 Feedback 卡片、1_010 問題回報連結）都先經過這頁，同意後才能回報
- **1_350 問題回報**：× 關閉（返回 → 1_345）、「問題回報」、發送 → 1_360（從 1_071 / 1_072 的 Feedback 進來時，發送後回到該頁）；欄位：您所在的地區（台灣）、您的電子郵件地址（必要的）、問題回報類型（設定問題 ›）、問題回報描述（網路設定精靈 ›）、評論／建議（字數 0/2000，輸入時更新）、附加圖片 ›；選單類欄位淺灰底 `#efeff4`，可輸入的欄位（電子郵件、評論）改成白底 + 1px `#c7c7cc` 外框、圓角 8，聚焦時藍框 `#4a90e2`。電子郵件標籤後加紅色「* 必填」，預設帶入 `asus1234@asus.com`，placeholder「例如 name@example.com」（清空後才看得到），有內容才顯示清除鈕；按發送時格式不對會擋下、外框變紅並顯示「請輸入有效的電子郵件地址」，填對才 → 1_360（原稿是淺灰底 + 「(必要的)」，太不明顯所以改）。選單類欄位目前是「頁面尚未加入」
- **1_360**：1_280 的首頁版型，路由器卡片顯示「狀態：正在連線…」，中間「歡迎使用」「ZenWiFi BT8」和路由器圖（`home-offline-device.jpg`）；分頁列上方一條橘色 `#ff8a00`「網路連線可能異常」＋白框按鈕「詳細診斷」→ 1_370
- **1_370 網路診斷**（從 Network-Diagnostic 原型移植，393 寬 ×1.12）：頂部漸層 hero 延伸到狀態列下（狀態列白字），‹ 返回 → 1_360、「Network Diagnostic」；圓形圖示 + 標題／副標 + 白色膠囊按鈕。從「詳細診斷」進來直接開始「診斷中...」：第一列（您的裝置）轉 4 秒，之後每 1 秒揭曉下一列（華碩路由器 → 上游網路設備 → 網際網路）；任一列 ❌ 就停止。整頁狀態取最差的一列：異常（紅 `#e47867`）＞ 不穩（橘 `#f6ab63`）＞ 正常（綠 `#40b9af`），按鈕變「重新診斷」。不穩列下方橘框「此段連線不穩定」，Ping／DNS 異常列下方紅框排除建議（同一列多則訊息依 Ping → DNS 疊在同一框）。點「連線檢查」開 `diagnosis` 判斷（都正常／不穩／有錯誤／錯誤＋不穩／DNS 異常／Ping 不穩＋DNS 異常／Ping 異常＋DNS 異常），選完重新跑一次；預設「有錯誤」（路由器 ❌）

## 6. 原型實作

| 檔案 | 內容 |
|---|---|
| `screens.js` | 每一頁的頁碼、說明和 `render()` HTML。新增頁面時加一筆資料 |
| `style.css` | 顏色 token、共用元件、各頁樣式、產品暫代圖 |
| `app.js` | 換頁、縮放、demo bar |

- 需要互動的頁面可以加 `mount(el)`，在頁面出現時執行，回傳的函式會在離開頁面時執行（用來清掉計時器等）。
- 任何元素加上 `data-go="頁面id"` 就能跳頁；`data-go="back"` 回上一頁。目標頁還沒做時，會顯示「頁面尚未加入」。
- 網址用 `#頁面id` 切換頁面，瀏覽器的上一頁可以用。
- 網址加上 `?debug`，會標出可點擊的範圍（粉紅色）和安全區（藍色）。

### 6.1 Demo bar（流程控制列）

沿用 site-manager 的 `FLOW://` 列，屬於**展示用的外層，不是產品 UI**。

| 項目 | 規格 |
|---|---|
| 位置 | 畫面最上方，高 32 px。App 畫布放在它**下方**，不會被蓋住 |
| 頁碼 | `<流程>_<序號>`，例如 `1_010`。序號每次加 10，方便中間插入新頁 |
| 頁碼下拉選單 | 列出所有頁面的頁碼和說明，點一下直接跳到那頁 |
| 說明 | 用一般人看得懂的一句話，說明這頁的用途 |
| RESET | 回到流程起點 |

| 情境 | Demo bar |
|---|---|
| 電腦或手機瀏覽器預覽 | 顯示 |
| 安裝成 PWA（`display-mode: standalone`） | **隱藏** |
| 網址加 `?demo=0` | 隱藏 |

### 6.2 流程判斷（DEMO 流程判斷）

沿用 site-manager 的做法：流程中需要「看情況走不同路線」的地方，按下按鈕時會跳出一個**展示用的判斷面板**，讓展示的人選要走哪條路。

| 項目 | 規格 |
|---|---|
| 面板位置 | 瀏覽器視窗右下角（不在 App 畫面裡），深色底，左上角有會呼吸閃爍的「DEMO 流程判斷」標籤，右上角 × 可以關掉 |
| 選擇後 | 依選項跳到對應頁面；同時在 demo bar 加一個**下拉選單**（例如「WAN: Yes」），之後隨時可以改選，直接跳到另一條路線 |
| 改選前面的判斷 | 後面的判斷會清掉（因為那些是舊答案帶出來的） |
| RESET | 清掉所有判斷 |
| 實作 | 按鈕加 `data-decide="判斷名稱"`；判斷內容寫在 `screens.js` 的 `QIS_DECISIONS`。選項可以用 `to` 跳頁，或用 `action` 在原頁執行（例如跳出提示）；頁面也可以自己呼叫 `window.QIS_decide(名稱)` 打開判斷 |

**目前的判斷**

| # | 名稱 | 在哪一頁觸發 | 問題 | 選項 → 頁面 |
|---|---|---|---|---|
| 0 | `ip` | 1_070 Detecting 轉約 2 秒後跳出；1_065 進頁約 1.5 秒後（彈窗 Got it 後再 1.5 秒） | 1_070 / 1_065 偵測結果？（選項只寫「正常」「IP mismatch」，次數規則不寫在按鈕上） | 正常 → `guide-1` 1_080；IP mismatch → 第 1 次 `ip-error-1` 1_071、第 2 次起 `ip-error-2` 1_072（Try Again／‹ 前 2 次回 1_060、第 3 次起回 1_050 循環，見 5.7a）；在 1_065 上是彈窗 A / B（見 5.6a） |
| 1 | `wan` | 1_120 按 Get Started；1_126 按 Try Again | Cable Unplugged（選項只寫 Yes／No；2026-12-28 由 WAN Detected? 改名） | Yes → `wan-detecting` 1_130；No → `modem-unplug` 1_033 → 1_035 → 1_036 → 1_126（見 5.9b） |
| 2 | `wanInternet` | 1_130 進度條跑完（約 2.2 秒） | Internet available? | 正常 → `setup-ssid` 1_140；No Internet → `wan-type` 1_125（手動選 WAN Type）；US SKU（沒有偵測到 WAN、要不到 IP）→ `modem-wait-off` 1_034 E1（見 5.3b） |
| 2b | `wanDetect`（和 `wanInternet` 在不同支線，不會同時出現） | 1_125 按 Auto Detect（Detecting... 轉約 1.8 秒後跳出） | Auto Detect：這次有偵測到 WAN 嗎？ | Yes → `setup-ssid` 1_140；No → 留在 1_125，跳出「連線無線路由器」提示，按確定關閉 |
| 3 | `fwApply` | 1_170 進度條跑完（約 3.2 秒） | 需要 FW 更新？ | Yes → `fw-available` 1_171；No → `join-wifi` 1_175（見 5.11b） |
| 4 | `internet` | 1_200 跑完或按 Run in background | Internet Connected?（link internet = 2 & ping 通 internet） | Yes、No 都接判斷 `nodeCount` |
| 5 | `nodeCount` | 接在 `internet` 後面（Yes、No 都會問） | node 台數？ | 有網路：0 台 → `internet-live` 1_210；≥ 1 台 · 節點優化中（藍線）/ 連線品質待優化（黃線）/ 節點沒有回應（灰線）→ `internet-live-mesh` 1_220（Trouble shooting 看這個狀態）。沒網路：0 台 → 判斷 `mobile`；≥ 1 台 → `node-status` 1_300 |
| 6 | `mobile` | 燈號頁 1_310／1_320／1_330 按 Next（沒網路），或 node 台數選 0 台 | Mobile 行動網路？ | Yes → `summary` 1_230（Next → 1_340）；No → `summary` 1_230（Finish → 1_360） |
| 7 | `fwFinish` | 1_230 按 Finish（單台／多台），且 1_170 後沒跳出 1_171 | 需要 FW 更新？（1_170 後沒跳出過） | Yes → 1_231；No → 首頁／AiMesh 拓撲（見 5.11b） |
| 8 | `diagnosis` | 1_370 點「連線檢查」 | 網路診斷結果？ | 7 種情境（都正常／不穩／有錯誤／錯誤＋不穩／DNS 異常／Ping 不穩＋DNS 異常／Ping 異常＋DNS 異常），選完在 1_370 重新診斷 |

- 正式 App 會自動偵測，不會有這個面板；它只是讓展示時可以切換不同情況。

### 6.3 頁碼表

| 頁碼 | 頁面 | 說明 |
|---|---|---|
| 1_010 | 啟動頁 `opening` | 打開 App 的第一個畫面，選擇「設定新網路」或「管理已連接的路由器」 |
| 1_020 | 選擇系列裝置 `series` | 選要設定的產品系列（無線路由器 / ZenWiFi / Lyra） |
| 1_030 | 選擇 ZenWiFi 裝置 `series-zenwifi` | 從清單中點選要設定的 ZenWiFi 型號 |
| 1_031 | 選擇無線路由器 `series-router` | 從清單中點選路由器型號；之後流程同 ZenWiFi，全部頁面深藍底 |
| 1_033 | Step 1 拔下數據機電源 `modem-unplug` | 設定步驟 1：拔掉舊路由器和其他裝置，再拔數據機電源 |
| 1_034 | E1 拔電等 3 分鐘 `modem-wait-off` | 未偵測到 WAN 第 1 步：拔掉數據機電源、再拔數據機上的網路線，等 3 分鐘，不倒數，按鈕 Off for 3 minutes 隨時可按 |
| 1_035 | Step 2 連接網路線 `modem-connect` | 設定步驟 2：用網路線從數據機的 LAN 埠接到路由器的 WAN 埠 |
| 1_036 | Step 3 插回數據機電源 `modem-plug` | 設定步驟 3：插回數據機電源，等數據機就緒 |
| 1_037 | E2 插回等 3 分半 `modem-wait-start` | 未偵測到 WAN 第 2 步：接回數據機網路線、插回電源，等 3.5 分鐘，不倒數，按鈕 Modem is ready 隨時可按，到 1_140 |
| 1_040 | Step 4 開啟路由器、確認燈號 `led-check` | 設定步驟 4：打開路由器電源，看燈號從呼吸綠燈變成恆亮藍燈 |
| 1_050 | QR Code 找裝置 `qr-intro` | 說明路由器上的 QR Code 在哪裡，選擇用相機掃描或手動連 WiFi |
| 1_052 | Setup Guide 1/3 `setup-guide-2` | 同 1_033：拔下數據機電源 |
| 1_053 | Setup Guide 2/3 `setup-guide-3` | 同 1_035：連接網路線 |
| 1_054 | Setup Guide 3/3 `setup-guide-4` | 同 1_036：插回數據機電源 |
| 1_056 | LED Guide `led-guide` | 1_050 的 ? → LED Guide：路由器正面燈號顏色代表的狀態 |
| 1_060 | 啟用相機掃描 `qr-scan` | 把相機對準路由器上的 QR Code，掃到後系統詢問是否加入路由器的 Wi-Fi |
| 1_065 | 手動 WiFi 連線 `manual-wifi` | 請使用者到手機 Wi‑Fi 設定連上路由器預設 SSID 後回 App；App 持續搜尋，IP mismatch 時跳出彈窗 A / B（Got it 留在本頁） |
| 1_070 | 偵測路由器 `detecting` | 加入路由器的 Wi-Fi 後，App 正在搜尋 ASUS 路由器（約 2 秒後跳出判斷：正常／手機 IP mismatch） |
| 1_071 | IP 錯誤 Page A `ip-error-1` | 手機 IP mismatch 第 1 次（QR 入口整頁）：手機 Wi‑Fi 關掉再開、重新連上路由器；Try Again／‹ 回 1_060 |
| 1_072 | IP 錯誤 Page B `ip-error-2` | 手機 IP mismatch 第 2 次起（QR 入口整頁）：重插網路線（上層 LAN → 本機 WAN）＋手機 Wi‑Fi 重開；第 2 次 Try Again／‹ 回 1_060，第 3 次起回 1_050 循環 |
| 1_080 | 設定指南 1/4 `guide-1` | 擺放位置：AiMesh 裝置要放在空曠處、平坦堅硬的表面上 |
| 1_090 | 設定指南 2/4 `guide-2` | 保持距離：AiMesh 裝置之間距離 3 公尺以內 |
| 1_100 | 設定指南 3/4 `guide-3` | 避免干擾：遠離使用 2.4GHz 頻段的家電和裝置 |
| 1_110 | 設定指南 4/4 `guide-4` | 開啟節點電源：節點會自動尋找 AiMesh 路由器，連線時燈號閃藍燈 |
| 1_120 | 安裝歡迎頁 `welcome` | 顯示偵測到的機型 ZenWiFi BT8，按 Get Started → 判斷 Cable Unplugged |
| 1_121 | WAN 未偵測 1/4 `wan-guide-1` | 接網路線（數據機 LAN → 路由器 WAN） |
| 1_122 | WAN 未偵測 2/4 `wan-guide-2` | 重啟數據機：拔電源 |
| 1_123 | WAN 未偵測 3/4 `wan-guide-3` | 重啟數據機：插回電源 |
| 1_124 | WAN 未偵測 4/4 `wan-guide-4` | 設定節點：同一房間、至少相距 1 公尺；See LED Guide |
| 1_125 | 選擇網路連線類型 `wan-type` | 1_130 判斷 No Internet，或 1_126 Advanced Settings 進入：選擇 WAN Type，或按 Auto Detect 再偵測一次（偵測到就到 1_140） |
| 1_126 | WAN 未偵測 重新嘗試 `wan-retry` | Try Again 再判斷 Cable Unplugged；Advanced Settings → 1_125 |
| 1_130 | 偵測網路連線 `wan-detecting` | 已偵測到 WAN（網路線已接），正在檢查網際網路連線狀態（約 2 秒後跳出判斷 Internet available） |
| 1_140 | 建立 WiFi 網路 `setup-ssid` | 設定主要 WiFi 的名稱（SSID）和密碼 |
| 1_150 | 建立 IoT 網路 `setup-iot` | 為 IoT／舊裝置另建一個 WiFi，可稍後再設 |
| 1_160 | 設定登入帳號 `setup-account` | 設定路由器管理介面的帳號和密碼 |
| 1_170 | 套用設定 `setup-apply` | 路由器正在套用剛才的 WiFi 和帳號設定（約 3 秒後自動跳下一頁） |
| 1_171 | FW 有新版本 `fw-available` | 需要 FW 更新 = Yes：Update → 1_172，Maybe Later → 1_173 |
| 1_172 | FW 更新中 `fw-updating` | Firmware Update 進度條，跑完 → 1_176 |
| 1_173 | FW 稍後：套用設定 `fw-applying` | Setting up your network 進度條，跑完 → 1_174 |
| 1_174 | FW 稍後：重新啟用網路 `fw-reactivate` | Reactivate Network 進度條，跑完 → 1_176 |
| 1_176 | FW 後連回 WiFi `fw-connect` | Connect to your WiFi＋轉圈，接著 → 1_175 |
| 1_231 | FW 有新版本（摘要後）`fw-available-finish` | 1_170 後沒跳出 FW 時，摘要 Finish 才檢查；Update → 1_232，Maybe Later → 首頁／拓撲 |
| 1_232 | FW 更新中（摘要後）`fw-updating-finish` | Firmware Update 進度條，跑完 → 首頁／AiMesh 拓撲 |
| 1_175 | 加入新的 Wi-Fi `join-wifi` | 設定套用後路由器換成新的 WiFi 名稱，系統詢問是否加入，按 Join 繼續建立 AiMesh |
| 1_180 | AiMesh 建立中 1/3 `mesh-1` | 建立 AiMesh 網路：路由器和節點開始連線 |
| 1_190 | AiMesh 建立中 2/3 `mesh-2` | AiMesh 最佳化：節點自動加入網路 |
| 1_200 | AiMesh 建立中 3/3 `mesh-3` | AiMesh 最佳化：可以改到背景執行，先開始上網 |
| 1_210 | 完成：網路已連線 `internet-live` | 有網路、node 0 台：網際網路已連線（有完成動畫），按 Next 看設定摘要 |
| 1_220 | 網路已連線：繼續檢查節點 `internet-live-mesh` | 有網路、node ≥ 1 台：網路已連線，接著檢查節點；Trouble shooting 看節點狀態 |
| 1_230 | 設定摘要 `summary` | 列出剛設定好的 WiFi 名稱／密碼、登入帳號和 IoT 訪客網路；按鈕依分支接到不同頁 |
| 1_280 | 首頁 `home` | 設定完成後進入 App 首頁，顯示路由器資訊和即時上傳／下載流量 |
| 1_290 | AiMesh 拓撲 `aimesh-topology` | 多台：設定完成後進入 App 的 AiMesh 頁，顯示路由器和節點的連線 |
| 1_300 | AiMesh 節點連線狀態 `node-status` | 每台節點的狀況（已就緒／優化中／連線品質待優化／沒有回應） |
| 1_310 | 節點燈號排除：優化中 `node-guide-1` | 藍燈閃爍代表正在優化，完成後變白燈 |
| 1_320 | 節點燈號排除：連線品質待優化 `node-guide-2` | 黃燈代表連線品質不佳，調整擺放位置 |
| 1_330 | 節點燈號排除：沒有回應 `node-guide-3` | 燈不亮就打開節點電源 |
| 1_340 | 尚未連上網際網路 `no-internet` | 裝置設定已完成但還沒連上網，可以回報問題或完成設定 |
| 1_345 | 協助改善使用體驗 `feedback-consent` | 問題回報前的資料使用同意，同意才進 1_350，拒絕回上一頁 |
| 1_350 | 問題回報 `feedback` | 填寫地區、電子郵件和問題描述，發送後到首頁（從 1_071 / 1_072 進來則回到該頁） |
| 1_360 | 首頁：網路異常 `home-offline` | 路由器還在連線中，顯示「網路連線可能異常」提示 |
| 1_370 | 網路診斷 `diagnosis` | 依序檢查裝置 → 路由器 → 上游設備 → 網際網路，顯示結果和排除建議 |

## 7. 待辦

- [ ] PWA manifest 和 App icon（需要 icon 圖檔）
- [ ] Service worker（離線快取）
- [ ] 產品去背圖（取代 CSS 暫代圖）
- [ ] 其餘頁面和跳轉關係
- [ ] 決定 PWA 版「加入路由器 Wi-Fi」的替代流程（網頁無法自動連 Wi-Fi，見 5.6）
- [ ] 1_030 第 6 排的型號名稱
- [ ] 在 iPhone 實機裝成 PWA，確認換頁時狀態列底色和文字顏色會跟著變
