---
# ─────────────────────────────────────────────────────────────
# 最新動態寫作範本（底線開頭的檔案不會上線）
# 新增一則：複製這個檔案，改名為 YYYY-MM-DD-英文短代號.md
#   例：2027-01-15-cio-taiwan-interview.md → 網址 /news/2027-01-15-cio-taiwan-interview/
# 不需要的欄位整行刪掉即可。
# ─────────────────────────────────────────────────────────────

title: 標題（必填）
date: 2027-01-15            # 發布日期（必填）；決定排序
category: media             # 必填：media 媒體報導 / event 活動 / release 版本更新 / announcement 公告
summary: 一到兩句摘要，會出現在卡片、搜尋結果與社群分享（必填）
draft: true                 # true = 只在本機預覽看得到；確認後改成 false 才會上線

# 選填
# cover: /images/news/檔名.jpg   # 封面圖，放在 public/images/news/
# cover_alt: 圖片說明
# cover_credit: 照片出處          # 用別人的照片時必填，例如「南投縣政府」
# link: https://...              # 外部網址或站內路徑（例如 /book/）
# link_label: 按鈕文字           # 預設：媒體「閱讀原報導」、其他「前往連結 / 了解更多」
# title_en: English title

# ── category: media 必填 ──
# source: 媒體名稱               # 例：CIO Taiwan、經濟日報
# link: 原報導網址
#   提醒：只放標題、媒體名與自己寫的摘要，不轉貼全文、不用對方照片；
#         原報導請另存 PDF 或截圖在內部，以防連結日後失效。

# ── category: event ──
# event_start: 2027-02-01        # 必填
# event_end: 2027-02-02          # 多日活動才填
# location: 台北・某某會議中心
# register_url: https://...      # 報名連結（活動結束後可刪掉）

# ── category: release ──
# product: g-rapx                # 必填；g-rapx 的更新會自動出現在 G-RapX 產品頁
#                                # 其他：grx-warroom / ai-interviewer / icoach360 / icoachgo / pptutor / systemaster / ipersonax / courstart
# version: v1.2.0
---

<!--
內文（選填）。
- 有內文：卡片點進去是站內文章頁（/news/檔名/）。
- 沒有內文：卡片直接連到 link；沒有 link 就不可點。
媒體報導通常不寫內文，讓卡片直接連到原報導即可。
-->
