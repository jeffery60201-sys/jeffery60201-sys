[![Trade and manufacturing · Product development and workflow automation](https://raw.githubusercontent.com/jeffery60201-sys/hovlem-agent-os/main/art/profile.svg)](https://github.com/jeffery60201-sys/hovlem-agent-os)

# I build tools for trade and manufacturing teams

I worked on seasonal products for the U.S. market, coordinating samples, revisions and quotes with suppliers. **When a buyer changes a spec, which quotes and delivery dates can we still use?**

我做過美國線季節性商品開發，現在把跟工廠核價、追樣和接單時遇到的問題，做成可以親手操作的工具。

**[Try the factory cases · 工業案例](https://jeffery60201-sys.github.io/hovlem-agent-os/industrial/)**　·　[Try a buyer revision · 客戶改規格](https://jeffery60201-sys.github.io/hovlem-agent-os/case/)　·　[中文作品說明](https://github.com/jeffery60201-sys/hovlem-agent-os/blob/main/README.zh-TW.md)

## Start with a decision

| Project | Try this |
| --- | --- |
| [Manufacturing checks · 製造現場](https://github.com/jeffery60201-sys/hovlem-agent-os/tree/main/industrial) | Change a hole tolerance. See why 12.05 mm passes and 12.0501 mm triggers a review. |
| [Quote revision · 外貿報價](https://github.com/jeffery60201-sys/hovlem-agent-os/tree/main/case) | A buyer wants two LEDs instead of one on 1,200 lanterns. Find the cheapest quote that still fits the new spec and deadline. |
| [HOVLEM Workbench · 訂單工作台](https://github.com/jeffery60201-sys/hovlem-agent-os/tree/main/workbench) | Read a PDF, trace an SOP back to its source, estimate a price and hand the order to a second reviewer before a simulated ERP updates inventory. |
| [Plush Lab · 動態絨毛開發](https://github.com/jeffery60201-sys/hovlem-plush-lab) | Explore how an animated plush concept translates into a product discussion with a factory. |

## Run the workbench locally

[Download the project](https://github.com/jeffery60201-sys/hovlem-agent-os/archive/refs/heads/main.zip) · [Walk through PO-782](https://github.com/jeffery60201-sys/hovlem-agent-os/blob/main/workbench/README.md) · [Read the integration tests](https://github.com/jeffery60201-sys/hovlem-agent-os/blob/main/workbench/server.test.js)

Use Node.js 24 or later. The sample workflow runs locally with fictional orders and no paid API. The browser demos and the workbench use Traditional Chinese.

```sh
node workbench/server.js
```
