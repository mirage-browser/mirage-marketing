---
slug: "what-is-a-har-file"
title: "What is a HAR file, and how do you create and open one?"
description: "How to save a HAR file in Chrome, Edge, Firefox and Safari, how to open it, what is inside, and what to remove before you send it to support."
answer: "A HAR file (HTTP Archive, extension .har) is a JSON log of every network request a page made: address, method, headers, status, timings and often the response body. To get one, open the Network tab in the browser's DevTools, repeat the problem and export the log. It can hold cookies and tokens that open accounts, so clean it before sharing."
updated: "2026-12-26"
published: "2026-12-05"
tags: ["basics", "debugging", "recordings"]
author: "Mirage Browser"
---

## How do I create a HAR file in my browser?

Open the developer tools before you repeat the problem: the browser records requests only while they are open.

### Chrome and Edge

1. Open the page and press `F12`, or `Option+Command+I` on a Mac.
2. Go to the **Network** tab. Tick **Preserve log** if the problem spans several pages.
3. Reload the page and repeat the problem.
4. Click **Export HAR (sanitized)** in the bar at the top of the tab.

This export leaves out the `Cookie`, `Set-Cookie` and `Authorization` headers. If support needs them, first turn on **Settings > Preferences > Network > Allow to generate HAR with sensitive data**. Then click the export button again and choose **Export HAR (with sensitive data)**.

### Firefox

1. Press `F12` and go to the **Network** tab.
2. In the settings menu of the tab turn on **Persist Logs**, so that a new page does not clear the list.
3. Reload the page and repeat the problem.
4. In the same menu choose **Save All as HAR**.

### Safari

1. Open **Safari > Settings > Advanced** and tick **Show features for web developers**. The **Develop** menu appears.
2. Choose **Develop > Show Web Inspector** and go to the **Network** tab.
3. Tick **Preserve Log**, reload the page and repeat the problem.
4. Click **Export**.

## How do I open a HAR file?

- **In the browser.** Open the **Network** tab again. In Chrome and Edge click **Import HAR** or drag the file onto the list of requests. Firefox has **Import HAR** in the settings menu of the tab, and Safari has **Import**.
- **In a text editor.** The file is JSON, so any editor shows it. Search for `status` and look for codes of 400 and above: those requests failed.
- **In an online viewer.** Our free [HAR file viewer](/tools/har-viewer/) opens the file in your browser and uploads nothing. Google has its HAR Analyzer. Give a site that uploads files only what you would show to a stranger.

## What does the HAR format look like?

A JSON object with a `log` that lists the pages and the requests, called entries:

```json
{
  "log": {
    "version": "1.2",
    "entries": [
      {
        "startedDateTime": "2026-12-05T10:15:02.120Z",
        "time": 182,
        "request": { "method": "GET", "url": "https://shop.example/api/orders/10045", "headers": [] },
        "response": { "status": 200, "content": { "mimeType": "application/json" } }
      }
    ]
  }
}
```

Version 1.2 is the one browsers and tools exchange today: Chrome, Edge, Firefox and Safari can save and open it.

## What is a HAR file used for?

| Question | Where to look |
|---|---|
| Why is the page slow? | `time` and `timings` of each entry |
| Which request failed? | `response.status` of 4xx and 5xx |
| What does the site's API return? | Request URL and response content |
| Did a request go where it should? | The host of every URL |

## Why is a HAR file risky to share?

A full export records headers, and headers carry `Cookie` and `Authorization`. Anyone with those values can act as you on the site until the session ends. Chrome and Edge leave these headers out by default. The documentation of Firefox and Safari promises nothing like that, so treat their files as full. Tokens can also sit in addresses and request bodies, and responses can contain personal data. Before sending a file:

1. Remove the `Cookie`, `Set-Cookie`, `Authorization` and `Proxy-Authorization` headers, keys such as `X-Api-Key`, and the `cookies` lists, which repeat the same values.
2. Remove tokens and passwords from URLs, `queryString`, and request and response bodies.
3. Keep only the entries the question is about.

The [HAR file viewer](/tools/har-viewer/) does the first two steps for the names and keys it recognizes and saves a clean copy. Check the result yourself: a token in a field with an unusual name can stay.

How to read a trace of a failed script: [debugging automation with HAR](/blog/debug-browser-automation-with-har-and-recordings/).

## How do I get a HAR file from a browser profile?

The steps above work in any browser profile. In Mirage you do not have to repeat the problem: if the profile was recorded, open the recording, go to the **API** tab and press **Save HAR**. Cookies and tokens are hidden unless you tick them in, and credentials appear by name and kind, never by value.

## What is an API map?

A HAR file is a flat list. Grouping it by method, host and path, with ids replaced by placeholders such as `{id}`, turns hundreds of entries into a short list of endpoints with their parameters and fields. Comparing two such maps shows what changed on a site between yesterday and today. Mirage builds this map from every recording and can save it as Markdown for an AI agent.

More: [session recordings](/features/session-recordings/).

## Where do these facts come from?

- [Network features reference, Chrome DevTools](https://developer.chrome.com/docs/devtools/network/reference)
- [Network features reference, Microsoft Edge DevTools](https://learn.microsoft.com/en-us/microsoft-edge/devtools/network/reference)
- [Network monitor toolbar, Firefox source docs](https://source.firefox.dev/docs/devtools-user/network_monitor/toolbar/index.html)
- [Network tab, WebKit Web Inspector](https://webkit.org/web-inspector/network-tab/)
- [Enabling Web Inspector, WebKit](https://webkit.org/web-inspector/enabling-web-inspector/)
- [HAR Analyzer, Google Admin Toolbox](https://toolbox.googleapps.com/apps/har_analyzer/)
- [HTTP Archive (HAR) format, W3C draft](https://w3c.github.io/web-performance/specs/HAR/Overview.html)
- [HAR (file format), Wikipedia](https://en.wikipedia.org/wiki/HAR_(file_format))
