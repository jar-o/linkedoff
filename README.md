![logo](sources/logo.png)

A small Chrome extension that stops LinkedIn from probing to see the extensions you have installed (fingerprinting).

**>>> [The full list of probed extensions](https://gist.github.com/jar-o/c605e5a513efb238116ab05bf6b559e8)**

## Background

- [Why is no one talking about LinkedIn exfiling your Chrome extensions?](https://jason-j-lane.medium.com/why-is-no-one-talking-about-linkedin-exfiling-your-chrome-extensions-755ee9f0a69f) (Jason J. Lane, Medium)
- [What is BrowserGate?](https://browsergate.eu/what-is-browsergate/) (browsergate.eu)

## What LinkedIn does

A script on linkedin.com checks your browser for installed extensions on each page load. It does not ask for consent, and it shows nothing on screen. BrowserGate reports that the list grew from 38 extensions in 2017 to about 5,500 in December 2025.

(If you look in your Dev Console, you are getting spammed with error messages non-stop, doing great things for page performance, I'm sure.)

## What LinkedOff does

LinkedOff runs before LinkedIn's scripts (`document_start`) in the page's own JavaScript (`"world": "MAIN"`), in all frames. It replaces `window.fetch`. A request to a `chrome-extension://` URL fails with the same `TypeError: Failed to fetch` that a missing extension gives. All other requests go through without change.

To LinkedIn, each extension it probes this way looks the same as one that is not installed.

## Limits

LinkedOff blocks only only through `fetch()`. It does not block:

- `XMLHttpRequest`, or `<img>`/`<script>`/`<link>` tags that point to `chrome-extension://` URLs
- the messaging method (`externally_connectable`)
- the DOM detection method
- a script that checks whether `window.fetch` was replaced

## Install

You won't find this on the Chrome extensions store. We don't roll that way.

1. Open `chrome://extensions`.
2. Turn on **Developer mode**.
3. Click **Load unpacked**, then select this `linkedoff/` folder.

## Verify yourself

Install LinkedOff but disable it. Refresh linkedin.com. Check Developer Tools -> Console. You'll see something like this non-stop:

```
cub1r2m0leeq39spj64ukrqm:2214  GET chrome-extension://invalid/ net::ERR_FAILED
```

Re-enable LinkedOff, and refresh again. They should stop. Report any issues you find and I'll try to deal with them. Thanks.
