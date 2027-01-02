---
slug: "har-viewer"
title: "HAR file viewer and cleaner"
seoTitle: "HAR file viewer: open, search and clean a .har online"
description: "Open a HAR file in your browser, search and filter its requests, then remove cookies and tokens before you share it. Free, no sign-up, nothing is uploaded."
answer: "Choose a .har file to see every request in it with its status, type, size and time. Click one for headers, cookies and bodies. Before you send the file to anyone, remove the secrets and save a clean copy. The file never leaves your browser."
updated: "2027-01-02"
---

## How do I open a HAR file?

1. Press **Choose a HAR file** or drop the file on the box above.
2. Look at the list. Each line is one request the page made, in the order it was recorded.
3. Click an address to see its headers, cookies, query parameters, bodies and timings.

No file yet? [What is a HAR file](/blog/what-is-a-har-file/) shows how to save one in Chrome, Edge, Firefox and Safari.

## How do I find the problem in it?

| What you look for | What to do here |
|---|---|
| A request that failed | Set **Status** to 4xx, 5xx or No answer |
| A slow page | Look at the **Time** column, then open the request and read its timings |
| An error message | Type a part of it in the search: it looks inside bodies too |
| One service among many | Search for its domain |
| A call to an API | Set **Type** to API |

A status of 4xx means that the server refused the request, and 5xx that the server itself failed. No answer usually means a cancelled, blocked or lost request.

## What does "Remove secrets" take out?

- All cookies: the whole `Cookie` and `Set-Cookie` headers, and the values in cookie lists, where the names stay.
- `Authorization` and other headers whose name speaks of a token, key, session, password or signature.
- Values with such names in addresses, forms, JSON, HTML and scripts.
- Keys that can be told by their shape, such as JSON Web Tokens, private keys, and keys of AWS, Google, GitHub, GitLab and Slack.
- Other copies of the long values it has already removed, wherever they appear.

Each of them is replaced with `[removed]`, so the file still opens in other tools and a reader can see that something was there.

## Can cleaning miss something?

Yes. A program cannot know that a field called `x1` holds your token. It also does not look for personal data: names, emails, addresses and messages stay. Nor can it read pictures and other binary data.

If the person who asked for the file does not need the bodies, tick the option that removes all of them. Then search the clean list for your own email, login and account number. If a secret has already been sent to someone, sign out of that account or replace the key: cleaning a copy does not take the first one back.

## Is the file uploaded anywhere?

No. The page opens it in your browser, and there is no upload in its code. To make this more than a promise, the page sets a browser rule (a Content Security Policy) that forbids it to load or send anything: no background requests, images, scripts or forms. It does so before it reads the file, and the rule holds until you reload or leave the page. Links still open when you click them. You can watch this yourself in the **Network** tab of the developer tools.

The file is not stored either: close the tab and it is gone. Our statistics may count that the page was opened, before you choose a file. They never get the file, its name or what is in it.

## Which files does it open?

Files in the HAR 1.2 format, which Chrome, Edge, Firefox, Safari and most debugging tools save. The limit is 100 MB, because the whole file has to fit in the memory of the tab. If yours is larger, record again with only the step that fails.

## Where do these facts come from?

- [HTTP Archive (HAR) format, W3C draft](https://w3c.github.io/web-performance/specs/HAR/Overview.html)
- [Content-Security-Policy in a meta element, HTML standard](https://html.spec.whatwg.org/multipage/semantics.html#attr-meta-http-equiv-content-security-policy)
- [HTTP response status codes, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
