# Where State Lives Resources

## Knowledge

- [The book: *Where State Lives*](../content/)
  The author's own study notes, not the authority. Its Appendix B lists primary sources per module. Use for: the order of topics and the claim to check.
- [Lab 01 · Runtime lifetime](../labs/01-runtime-lifetime/README.md)
  Shows on screen whether the JavaScript runtime survives each interaction. Use for: the build sitting of topic 01.
- [WHATWG HTML Standard — Shared document creation infrastructure](https://html.spec.whatwg.org/multipage/document-lifecycle.html#shared-document-creation-infrastructure)
  The spec steps that create a new `Window` for a new document. Use for: proving a full navigation creates a new runtime.
- [MDN — History.pushState()](https://developer.mozilla.org/en-US/docs/Web/API/History/pushState)
  Changes the URL without loading it. Use for: how a SPA navigates.
- [MDN — Window: popstate event](https://developer.mozilla.org/en-US/docs/Web/API/Window/popstate_event)
  States that `pushState()` alone does not fire `popstate`. Use for: why a SPA router renders right after `pushState`.
- [MDN — Window](https://developer.mozilla.org/en-US/docs/Web/API/Window)
  The global object and its `document`. Use for: what "global object" means in a browser.
- [web.dev — Back/forward cache](https://web.dev/articles/bfcache)
  The browser keeps a snapshot of the page, JavaScript heap included. Use for: bfcache, `unload`, `pagehide`, `pageshow.persisted`, eviction.
- [Chrome for Developers — Page Lifecycle API](https://developer.chrome.com/docs/web-platform/page-lifecycle-api)
  Defines the frozen and discarded states; no event fires on discard. Use for: why a background tab loses its runtime, and when to save state.
