<img align="right" width="225" alt="Harbor No. 12 · AI concept rendering" src="https://raw.githubusercontent.com/jeffery60201-sys/hovlem-agent-os/main/studio/brass.jpg">

# Jerry Chang

**International Trade & Product Development | Applied AI**

I worked with U.S. buyers and factories on seasonal merchandise, from product briefs to sample revisions and quotes. I use AI-assisted development to build and test tools for the decisions that happen between a buyer's email and a shipment.

我做過美國線商品開發，把買家改款、工廠詢價和出貨核對做成可操作的外貿案例。

- [Sales & sourcing · 北美業務](https://jeffery60201-sys.github.io/hovlem-agent-os/studio/#sales) — Screen a distributor and review an English sales draft.
- [AI adoption · AI 導入](https://jeffery60201-sys.github.io/hovlem-trade-skills/) — Compare two buyer requests, then catch a wrong decision.
- [Product development · 商品開發](https://jeffery60201-sys.github.io/hovlem-plush-lab/?v=301#factory) — Check the cost and fit of a plush mechanism.

**[Run the five-agent trade team · 五個外貿 Agent 接力](https://jeffery60201-sys.github.io/hovlem-agent-os/team/)**　Compare two quotes and decide whether to release a shipment. 試試「短收 12 件」，看物流如何排除重複入庫。[How it works · 程式與測試](https://github.com/jeffery60201-sys/hovlem-agent-os/tree/main/team) · [Trade Desk · 查核 PO、PI 與裝箱單](https://jeffery60201-sys.github.io/hovlem-agent-os/team/desk/)

I defined the business rules and acceptance scenarios from my trade experience. The demos use fictional transactions. The email walkthrough replays saved AI responses and uses local rules for edits.

[Tests and limitations](https://github.com/jeffery60201-sys/hovlem-trade-skills/blob/main/VERIFICATION.md) · [All trade workflows](https://github.com/jeffery60201-sys/hovlem-agent-os)

<br clear="right">

## One order, four decisions · 1,200 盞提燈的四個判斷

| Try a case | What would you check? |
| --- | --- |
| [01 · Buyer email / 來信判讀](https://jeffery60201-sys.github.io/hovlem-trade-skills/lab/) | “If the store test passes” changes the request. Choose an action, then [inspect the AI miss](https://github.com/jeffery60201-sys/hovlem-trade-skills/tree/main/lab). 先判讀，再看 AI 和舊規則各自漏了什麼。 |
| [02 · Quote intake / 讀取報價](https://jeffery60201-sys.github.io/hovlem-agent-os/quote-lab/) | A factory quotes 35 days. Will the order reach the warehouse in 45? 查出運輸條文，再試一美分的差額。[OCR · RAG · MCP](https://github.com/jeffery60201-sys/hovlem-agent-os/tree/main/quote-lab) |
| [03 · Quote review / 報價覆核](https://jeffery60201-sys.github.io/hovlem-agent-os/studio/#review) | Once two LEDs are confirmed, which quotes still qualify? 切換「收到第一家 B 版」和「收到全部 B 版」，比較交期與到倉成本。 |
| [04 · Split receipts / 分批收貨](https://jeffery60201-sys.github.io/hovlem-agent-os/receipts/) | The warehouse records 688 and 500 units, then retries the second receipt. 重送後仍缺 12 件。多補 1 件時，英文草稿會怎麼變？ |

Each demo starts independently with fictional data. 四個案例可單獨操作，資料不會跨頁傳送。

### More cases by role · 依職能探索

In Australia I also worked in receiving, order picking and driver dispatch for an importer. That experience shaped the order review and inventory examples below.

我也曾在澳洲進口商參與收貨、揀貨和司機調度。下方的訂單覆核與庫存案例，取材自這些工作經驗。

| Explore by role / 職能 | Try this / 可操作案例 |
| --- | --- |
| International sales · 海外業務 | [Screen a distributor, draft an email and export a lead](https://jeffery60201-sys.github.io/hovlem-agent-os/studio/#sales) · 看代理資格與下一步 |
| Product development · 商品開發 | [Compare three retail references](https://jeffery60201-sys.github.io/hovlem-agent-os/studio/#evidence) · 把公開資料轉成規格與打樣要求 |
| Applied AI · AI 導入 | [Investigate a missed answer](https://jeffery60201-sys.github.io/hovlem-agent-os/eval/) · 從來源段落檢查同義詞漏答 |
| Operations · 供應鏈 | [Correct a PO and retry the ERP sync](https://jeffery60201-sys.github.io/hovlem-agent-os/demo/) · 確認重送不會重扣庫存 |
| Manufacturing · 製造 | [Check a drawing revision](https://jeffery60201-sys.github.io/hovlem-agent-os/industrial/#1-2) · 比較公差與舊報價 |
| Supplier development · 供應商協作 | [Review a plush prototype](https://jeffery60201-sys.github.io/hovlem-plush-lab/?v=301#factory) · 調整條件後重新覆核 |

## Source and walkthroughs

- [HOVLEM Trade Skills](https://github.com/jeffery60201-sys/hovlem-trade-skills) · [中文操作指南](https://github.com/jeffery60201-sys/hovlem-trade-skills/blob/main/README.zh-TW.md) · [Tests and limits](https://github.com/jeffery60201-sys/hovlem-trade-skills/blob/main/VERIFICATION.md)
  Review a buyer email, draft a factory RFQ, compare margins, match shipment documents and evaluate a saved AI trial.
- [HOVLEM Agent OS](https://github.com/jeffery60201-sys/hovlem-agent-os) · [測試與限制](https://github.com/jeffery60201-sys/hovlem-agent-os/blob/main/VERIFICATION.md) · [中文](https://github.com/jeffery60201-sys/hovlem-agent-os/blob/main/README.zh-TW.md) · [Local workbench](https://github.com/jeffery60201-sys/hovlem-agent-os/tree/main/workbench) · [Original quote exercise](https://jeffery60201-sys.github.io/hovlem-agent-os/case/#3-3)
- [HOVLEM Plush Lab](https://github.com/jeffery60201-sys/hovlem-plush-lab) · [中文](https://github.com/jeffery60201-sys/hovlem-plush-lab/blob/main/README.zh-TW.md)

The public exercises use synthetic transactions and an original AI-generated lantern concept. Retail references link to public listings. All decisions stay in the demo. No customer results or production savings are claimed.

公開作品中的買家、工廠、交易及效益皆為模擬，無任職公司內部資料。不會對外寄信、採購或付款。
