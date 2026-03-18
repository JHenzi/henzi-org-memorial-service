This document serves as the technical specification for the **Henzi Memorial Resilience Layer**. It outlines a "Lifeboat" architecture designed to ensure memorial pages remain accessible even if the primary `henzi.org` domain or database ever goes offline.

````markdown
# Technical Spec: The Henzi "Lifeboat" Archive Component

## 1. Objective: Permanent Multi-Point Mirroring

The goal is to decouple the memorial content from the primary hosting infrastructure. Every child’s story is treated as a "portable container" (standalone HTML) with a dynamic, self-healing footer that lists all globally preserved mirrors of that specific record.

## 2. Infrastructure Architecture

- **Primary Host:** `henzi.org/memorials/[slug]` (Fast, dynamic, interactive)
- **Static Mirror:** `henzi-foundation.github.io/archive/[slug].html` (Passive, free, stable)
- **Permaweb:** `arweave.net/[gateway_id]/[slug]` (Decentralized, paid once, 200-year storage)
- **The Registry:** A global `registry.json` file hosted on GitHub/CDN acting as a "sidecar" database.

## 3. The Publishing Pipeline (State Machine)

To avoid race conditions and ensure URLs are accurate, the "Approve" action triggers an asynchronous worker:

1.  **Stage:** Generate a self-contained `[slug].html` from the database.
2.  **ID Reservation:** Use a deterministic `slug` (e.g., `first-last-nanoid`) so URLs are known before they are live.
3.  **Deploy Mirror:** Push the HTML to the GitHub `archive/` folder.
4.  **Archive:** Submit the `henzi.org` URL to the Wayback Machine and/or Arweave.
5.  **Fetch & Map:** Capture the resulting URLs from the archive services.
6.  **Update Registry:** Append/Update the `registry.json` entry for this `slug`.
7.  **Finalize:** Flip the `is_live` bit in the SQL database and notify the user.

## 4. The HTML "Footer Hack" Implementation

Every generated memorial HTML file must include a hidden container and a script that "hydrates" the page with mirror links after load.

### The Component Shell

```html
<div
  id="resilience-footer"
  style="display:none; border-top:1px solid #eaeaea; margin-top:50px; padding:20px 0;"
>
  <p style="font-size:0.85rem; color:#888;">Permanent Archive Registry:</p>
  <ul id="mirror-list" style="font-size:0.9rem;"></ul>
</div>
```
````

### The Logic (Iterative Lookup)

The script iterates over an object of mirrors. This allows for new archival services to be added in the future without editing old HTML files.

```javascript
(function () {
  const SLUG = "child-name-82AF82"; // Injected during static generation
  const REGISTRY_URL =
    "[https://henzi-foundation.github.io/registry.json](https://henzi-foundation.github.io/registry.json)";

  fetch(REGISTRY_URL)
    .then((res) => res.json())
    .then((data) => {
      const entry = data[SLUG];
      if (entry && entry.mirrors) {
        const list = document.getElementById("mirror-list");
        const container = document.getElementById("resilience-footer");

        Object.entries(entry.mirrors).forEach(([label, url]) => {
          const li = document.createElement("li");
          li.innerHTML = `<a href="${url}" target="_blank" rel="noopener">${label}</a>`;
          list.appendChild(li);
        });

        if (list.children.length > 0) container.style.display = "block";
      }
    })
    .catch(() =>
      console.log("Archive registry offline; falling back to primary record."),
    );
})();
```

## 5. Key Resilience Insights

- **No Hardcoding:** Do not hardcode specific keys like `arweave`. Iterate over `entry.mirrors` to allow for future-proofing.
- **Silent Failure:** If the JSON is missing or the slug isn't found, the footer remains hidden. The user experience is never "broken."
- **Asset Portability:** All CSS should be inlined in the `<head>`, and images should ideally reference the GitHub mirror or be Base64 encoded to prevent broken links if the main server fails.
- **The "Dead Man's Switch":** The `registry.json` on GitHub is the "Source of Truth" if the SQL database ever expires.

---

**Status:** Ready for Implementation.
**Next Steps:** Finalize the publishing pipeline and begin development of the static HTML generator and registry management scripts.
