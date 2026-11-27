"""Extract the published college profile and program details for compact cards."""

from __future__ import annotations

import json
from pathlib import Path

from build_content import TreeParser, plain, render, safe_url

ROOT = Path(__file__).resolve().parents[1]


def descendants(node, class_name):
    found = []
    for child in node.children:
        if class_name in child.attrs.get("class", "").split():
            found.append(child)
        found.extend(descendants(child, class_name))
    return found


def first(node, class_name):
    return next(iter(descendants(node, class_name)), None)


def tidy(node):
    return " ".join(plain(node).split()) if node else ""


def inner(node):
    return "".join(render(child) for child in node.children) if node else ""


def text_nodes(node):
    return " ".join(" ".join(child.text.split()) for child in node.children if not child.tag).strip()


def image(node):
    def walk(current):
        if current.tag == "img":
            return safe_url(current.attrs.get("src", ""), image=True)
        return next((url for child in current.children if (url := walk(child))), "")
    return walk(node)


def main():
    records = []
    for number in (1, 2):
        records.extend(json.loads((ROOT / "data" / f"pages-full-{number}.json").read_text(encoding="utf-8")))
    items = {item["slug"]: item for item in records}

    profile_tree = TreeParser()
    profile_tree.feed(items["college-profile"]["content"]["rendered"])
    profile = profile_tree.root
    campus_items = []
    for block in descendants(profile, "campus-image-block"):
        campus_items.append({
            "name": tidy(first(block, "campus-caption")),
            "image": image(block),
            "address": text_nodes(block),
        })
    video_frame = first(profile, "video-frame")
    video = next((child.attrs.get("src", "") for child in video_frame.children if child.tag == "iframe"), "") if video_frame else ""
    profile_data = {
        "intro": tidy(first(profile, "lead")),
        "established": [],
        "presidents": [],
        "campuses": campus_items,
        "video": video if video.startswith("https://www.youtube.com/embed/") else "",
    }
    established = first(profile, "meta-list")
    presidents = first(profile, "presidents-list")
    profile_data["established"] = [inner(child) for child in established.children if child.tag == "li"]
    profile_data["presidents"] = [inner(child) for child in presidents.children if child.tag == "li"]

    program_tree = TreeParser()
    program_tree.feed(items["program-offerings"]["content"]["rendered"])
    program = program_tree.root
    institutes = []
    for section in descendants(program, "institute-section"):
        cards = []
        for card in descendants(section, "program-card"):
            cards.append({
                "name": tidy(first(card, "program-header")).replace("▼", "").strip(),
                "html": inner(first(card, "program-content")),
            })
        institutes.append({"name": tidy(first(section, "institute-title")), "image": image(first(section, "institute-image")), "programs": cards})
    lists = []
    for group in descendants(program, "program-group"):
        list_node = first(group, "program-list")
        if list_node:
            lists.append({"title": tidy(first(group, "group-title")), "items": [inner(child) for child in list_node.children if child.tag == "li"]})
    result = {"profile": profile_data, "programs": {"institutes": institutes, "graduate": lists[0], "foreign": lists[1:]}}
    (ROOT / "profile-program-data.js").write_text("window.DNSC_CARD_DATA = " + json.dumps(result, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    print(f"Profile: {len(campus_items)} photographed campuses; programs: {len(institutes)} institutes, {sum(len(i['programs']) for i in institutes)} undergraduate cards")


if __name__ == "__main__":
    main()
