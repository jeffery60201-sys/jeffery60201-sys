[![Trade and manufacturing · Product development and workflow automation](https://raw.githubusercontent.com/jeffery60201-sys/hovlem-agent-os/main/art/profile.svg)](https://jeffery60201-sys.github.io/hovlem-agent-os/demo/)

# I build tools for trade and manufacturing teams

I worked on seasonal products for the U.S. market, coordinating samples, revisions and quotes with suppliers. I build tools to help people catch errors before they commit to a price or release an order.

我做過美國線季節性商品開發，現在把跟工廠核價、追樣和接單時遇到的問題，做成能直接操作的工具。

## [Try PO-782 · 總數都是 500 件，為什麼不能接單？ ↗](https://jeffery60201-sys.github.io/hovlem-agent-os/demo/)

Two parts are mixed up. The quantity still adds up to 500, but the draft costs $6 more. Fix the order, switch reviewers and send it to a simulated ERP twice. Does stock change twice?

**[免安裝體驗](https://jeffery60201-sys.github.io/hovlem-agent-os/demo/)**　·　[驗收方式與測試情境](https://github.com/jeffery60201-sys/hovlem-agent-os/tree/main/demo)　·　[中文作品說明](https://github.com/jeffery60201-sys/hovlem-agent-os/blob/main/README.zh-TW.md)

## More decisions to try

| Interactive case | What to check |
| --- | --- |
| [Drawing revision · 工程改版](https://jeffery60201-sys.github.io/hovlem-agent-os/industrial/#1-2) | A hole gets wider and the tolerance tightens. Can sourcing reuse the last price? |
| [Inspection · 尺寸品檢](https://jeffery60201-sys.github.io/hovlem-agent-os/industrial/#2-2) | Enter 12.05 mm, then 12.0501 mm. See why rounding before inspection matters. |
| [Revised RFQ · 外貿報價](https://jeffery60201-sys.github.io/hovlem-agent-os/case/#3-3) | A buyer changes the LED count on 1,200 lanterns. Compare [one revised quote](https://jeffery60201-sys.github.io/hovlem-agent-os/case/#3-3) with [all three](https://jeffery60201-sys.github.io/hovlem-agent-os/case/#4-3) at the same deadline. |
| [Plush Lab · 動態絨毛開發](https://github.com/jeffery60201-sys/hovlem-plush-lab) | Explore how a plush concept translates into a product discussion with a factory. |

## Local workbench

[Source and setup](https://github.com/jeffery60201-sys/hovlem-agent-os/tree/main/workbench) · [Sample PDF](https://github.com/jeffery60201-sys/hovlem-agent-os/blob/main/workbench/ocr/sample-po.pdf) · [Integration tests](https://github.com/jeffery60201-sys/hovlem-agent-os/blob/main/workbench/server.test.js) · [Download ZIP](https://github.com/jeffery60201-sys/hovlem-agent-os/archive/refs/heads/main.zip)

The browser walkthroughs use fictional records and simulated roles in Traditional Chinese. The local edition adds PDF recognition, separate users, SQLite and an HTTP ERP simulator. The sample workflow requires Node.js 24 or later and no paid API.
