"""Build a local, presentation-safe DNSC content snapshot from public WP exports."""

from __future__ import annotations

import html
from html.parser import HTMLParser
import json
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"

BLOCKED_TAGS = {"script", "style", "noscript", "svg", "form", "button", "input", "textarea", "select"}
ALLOWED_TAGS = {
    "p", "h1", "h2", "h3", "h4", "h5", "h6", "ul", "ol", "li", "table", "thead",
    "tbody", "tfoot", "tr", "th", "td", "blockquote", "strong", "b", "em", "i",
    "figure", "figcaption", "a", "img", "br", "time", "hr", "sup", "sub", "details",
    "summary", "span", "div", "section", "article", "header", "footer", "iframe"
}
VOID = {"img", "br", "hr", "input"}
TRUSTED_LINK_HOSTS = {
    "dnsc.edu.ph", "www.dnsc.edu.ph", "drive.google.com", "docs.google.com",
    "gateway.dnsc.edu.ph", "iaims.dnsc.edu.ph", "lms.dnsc.edu.ph",
    "ictrequest.dnsc.edu.ph", "www.foi.gov.ph", "foi.gov.ph",
    "www.facebook.com", "facebook.com", "youtube.com", "www.youtube.com"
}


class Node:
    def __init__(self, tag="", attrs=None, parent=None, text=""):
        self.tag = tag
        self.attrs = dict(attrs or [])
        self.parent = parent
        self.children = []
        self.text = text


class TreeParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node("root")
        self.stack = [self.root]

    def handle_starttag(self, tag, attrs):
        node = Node(tag, attrs, self.stack[-1])
        self.stack[-1].children.append(node)
        if tag not in VOID:
            self.stack.append(node)

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag not in VOID:
            self.handle_endtag(tag)

    def handle_endtag(self, tag):
        for pos in range(len(self.stack) - 1, 0, -1):
            if self.stack[pos].tag == tag:
                self.stack = self.stack[:pos]
                return

    def handle_data(self, data):
        self.stack[-1].children.append(Node(text=data, parent=self.stack[-1]))


def safe_url(url, image=False):
    if not url:
        return ""
    if url.startswith("//"):
        url = "https:" + url
    parsed = urlparse(url)
    if parsed.scheme not in {"https", "http"}:
        return ""
    host = (parsed.hostname or "").lower()
    if image:
        return url if host in {"dnsc.edu.ph", "www.dnsc.edu.ph"} else ""
    return url if host in TRUSTED_LINK_HOSTS else ""


def plain(node):
    return node.text if not node.tag else "".join(plain(c) for c in node.children)


def render(node):
    if not node.tag:
        return html.escape(node.text, quote=False)
    if node.tag in BLOCKED_TAGS:
        return ""
    if node.tag not in ALLOWED_TAGS:
        return "".join(render(c) for c in node.children)
    tag = node.tag
    classes = node.attrs.get("class", "")
    if tag == "div" and "program-card" in classes.split():
        heading = next((c for c in node.children if "program-header" in c.attrs.get("class", "").split()), None)
        body = next((c for c in node.children if "program-content" in c.attrs.get("class", "").split()), None)
        if heading:
            label = html.escape(" ".join(plain(heading).replace("▼", "").split()))
            content = "".join(render(c) for c in body.children) if body else ""
            return f'<details class="source-details"><summary>{label}</summary><div>{content}</div></details>'
    if tag == "div" and any(x in classes.split() for x in ("institute-title", "title", "group-title")):
        value = " ".join(plain(node).split())
        if value:
            return f"<h2>{html.escape(value)}</h2>"
    if tag in {"h1", "h2", "h3", "h4", "h5", "h6"}:
        # The redesigned page heading supplies the H1.
        tag = "h2" if tag == "h1" else tag
    if tag in {"div", "section", "article", "header", "footer", "span"}:
        return "".join(render(c) for c in node.children)
    if tag == "iframe":
        src = safe_url(node.attrs.get("src", ""))
        if src.startswith("https://docs.google.com/forms/"):
            return f'<iframe class="source-frame" src="{html.escape(src, quote=True)}" title="DNSC client satisfaction survey" loading="lazy"></iframe>'
        return ""
    if tag == "img":
        src = safe_url(node.attrs.get("src", ""), image=True)
        if not src:
            return ""
        alt = html.escape(node.attrs.get("alt", ""), quote=True)
        return f'<img src="{html.escape(src, quote=True)}" alt="{alt}" loading="lazy">'
    if tag == "a":
        href = safe_url(node.attrs.get("href", ""))
        body = "".join(render(c) for c in node.children)
        return f'<a href="{html.escape(href, quote=True)}" target="_blank" rel="noopener">{body}</a>' if href else body
    attrs = ""
    if tag in {"th", "td"}:
        for key in ("scope", "colspan", "rowspan"):
            value = node.attrs.get(key)
            if value and (key == "scope" or value.isdigit()):
                attrs += f' {key}="{html.escape(value, quote=True)}"'
    body = "".join(render(c) for c in node.children)
    if tag in VOID:
        return f"<{tag}{attrs}>"
    return f"<{tag}{attrs}>{body}</{tag}>"


def first_image(node):
    if node.tag == "img":
        src = safe_url(node.attrs.get("src", ""), image=True)
        if src:
            return src
    for child in node.children:
        value = first_image(child)
        if value:
            return value
    return ""


def convert(record, kind):
    tree = TreeParser()
    tree.feed(record.get("content", {}).get("rendered", ""))
    title_tree = TreeParser()
    title_tree.feed(record.get("title", {}).get("rendered", ""))
    title = " ".join(plain(title_tree.root).split())
    output = "".join(render(c) for c in tree.root.children)
    output = output.replace("<p></p>", "")
    image = first_image(tree.root)
    clean_tree = TreeParser()
    clean_tree.feed(output)
    full_summary = " ".join(plain(clean_tree.root).split())
    summary = (full_summary[:237].rsplit(" ", 1)[0] + "…") if len(full_summary) > 240 else full_summary
    return {
        "slug": record["slug"],
        "title": title,
        "url": record["link"],
        "date": record.get("date", "")[:10],
        "category": kind,
        "image": image,
        "summary": summary,
        "html": output,
    }


def main():
    pages = json.loads((DATA / "pages-full-1.json").read_text(encoding="utf-8"))
    pages += json.loads((DATA / "pages-full-2.json").read_text(encoding="utf-8"))
    excluded = {
        "sample-page", "sample", "samplehahaha", "samplehaha", "home", "home-4", "home-6",
        "main-new", "elementor-20", "elementor-9", "academic-calendar-2-temp", "view-post",
        "photo-frame", "game-updates"
    }
    page_items = [convert(p, "page") for p in pages if p["slug"] not in excluded and p.get("content", {}).get("rendered", "").strip()]
    posts = []
    for number in range(1, 8):
        posts += json.loads((DATA / f"news-full-{number}.json").read_text(encoding="utf-8"))
    posts += json.loads((DATA / "other-posts-full.json").read_text(encoding="utf-8"))
    by_id = {p["id"]: p for p in posts}
    post_items = []
    for post in by_id.values():
        categories = post.get("categories", [])
        kind = "announcement" if 14 in categories else "feature" if 163 in categories else "alumni" if 122 in categories else "news"
        if not post.get("date", "").startswith(("2026", "2025", "2024", "2023", "2022", "2021", "2020", "2019")):
            continue
        post_items.append(convert(post, kind))
    post_items.sort(key=lambda p: p["date"], reverse=True)
    content = {"snapshot": "2026-11-25", "pages": page_items, "posts": post_items}
    destination = ROOT / "content-data.js"
    destination.write_text("window.DNSC_CONTENT = " + json.dumps(content, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    print(f"Built {len(page_items)} pages and {len(post_items)} posts -> {destination.name} ({destination.stat().st_size:,} bytes)")
    print(f"Pages with photos: {sum(bool(p['image']) for p in page_items)}; posts with photos: {sum(bool(p['image']) for p in post_items)}")


if __name__ == "__main__":
    main()
