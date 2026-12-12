"""One-time migration helper: turn the WordPress export into readable page outlines.

Usage: python3 -I scripts/migration/extract_wordpress.py reference/wordpress/<export>.xml reference/content

For each page we're keeping, it writes reference/content/<path>.md: an indented outline of the
Elementor layout (sections, columns, widgets) with the text, links and images each widget holds.
Elementor templates referenced by shortcode/template widgets are listed in _templates.md, and team
members in _team.md. The outlines are source material for building pages, not final content.
"""
import json, os, re, sys, html, xml.etree.ElementTree as ET

KEEP = ["/", "/about-us/", "/about-us/story-mission/", "/our-approach/", "/about-us/community/",
        "/about-us/leadership/", "/about-us/our-founder/", "/our-programs/", "/our-programs/youth-programs/",
        "/our-programs/youth-programs/devo-team/", "/our-programs/youth-programs/parkyds/",
        "/our-programs/youth-programs/homeschool-homies/", "/our-programs/adult-programs/", "/support/",
        "/support/donate/", "/support/sponsor/", "/about-us/volunteer/", "/support/contact/"]
NS = {"wp": "http://wordpress.org/export/1.2/", "content": "http://purl.org/rss/1.0/modules/content/"}
CONTENT_KEY = re.compile(r"(^|_)(title|text|editor|html|tagline|label|digit|number|shortcode|content|caption|subtitle|description|name|position|role|template_id|link|url|href)$")
STYLE_KEY = re.compile(r"(typography|color|margin|padding|size|width|height|align|font|border|shadow|animation|css|hover|gap|position_|_tag$|^_)")
SITE = "https://ncydevo.org"

def short(u):
    return u.replace(SITE + "/wp-content/uploads/", "uploads/").replace(SITE, "")

def collect(settings, out, prefix=""):
    for k, v in settings.items():
        key = prefix + k
        if isinstance(v, str) and v.strip():
            if CONTENT_KEY.search(k) and not STYLE_KEY.search(k):
                out.append((key, v.strip()))
        elif isinstance(v, dict):
            url = v.get("url")
            if url and not STYLE_KEY.search(k):
                out.append((key, short(url)))
            elif not url:
                collect(v, out, key + ".")
        elif isinstance(v, list):
            for i, item in enumerate(v):
                if isinstance(item, dict):
                    if item.get("url"):
                        out.append((f"{key}[{i}]", short(item["url"])))
                    else:
                        collect(item, out, f"{key}[{i}].")

def bg(settings):
    bits = []
    if settings.get("background_color"): bits.append("bg " + settings["background_color"])
    img = settings.get("background_image") or {}
    if isinstance(img, dict) and img.get("url"): bits.append("bg-image " + short(img["url"]))
    return (" [" + ", ".join(bits) + "]") if bits else ""

def clean(v):
    v = html.unescape(v)
    return v if len(v) < 4000 else v[:4000] + " …(truncated)"

def walk(els, lines, depth=0):
    for e in els:
        pad = "  " * depth
        s = e.get("settings", {}) or {}
        if e.get("elType") == "widget":
            fields = []
            collect(s, fields)
            if s.get("_element_id") or s.get("hide_desktop") or s.get("hide_mobile"):
                pass
            hidden = [h for h in ("hide_desktop", "hide_tablet", "hide_mobile") if s.get(h)]
            lines.append(f"{pad}- **{e['widgetType']}**" + (f" (hidden: {', '.join(hidden)})" if hidden else ""))
            for k, v in fields:
                v = clean(v)
                if "\n" in v or len(v) > 100:
                    lines.append(f"{pad}  - {k}:")
                    lines.extend(f"{pad}    > {ln}" for ln in v.splitlines() if ln.strip())
                else:
                    lines.append(f"{pad}  - {k}: {v}")
        else:
            lines.append(f"{pad}- _{e.get('elType')}_{bg(s)}")
        walk(e.get("elements", []), lines, depth + 1)

def main(xml_path, out_dir):
    root = ET.parse(xml_path).getroot()
    items = root.find("channel").findall("item")
    os.makedirs(out_dir, exist_ok=True)
    meta = lambda it, key: next((m.find("wp:meta_value", NS).text for m in it.findall("wp:postmeta", NS)
                                 if m.find("wp:meta_key", NS).text == key), None)
    attachments = {it.find("wp:post_id", NS).text: short(it.find("wp:attachment_url", NS).text)
                   for it in items if it.find("wp:post_type", NS).text == "attachment"}
    written = []
    for it in items:
        ptype = it.find("wp:post_type", NS).text
        path = it.find("link").text.replace(SITE, "")
        title = it.find("title").text or ""
        if ptype == "page" and path in KEEP:
            data = meta(it, "_elementor_data")
            lines = [f"# {title}", "", f"URL: `{path}` · WordPress ID {it.find('wp:post_id', NS).text}", ""]
            if data:
                walk(json.loads(data), lines)
            else:
                lines.append(clean(it.find("content:encoded", NS).text or ""))
            name = "home" if path == "/" else path.strip("/").replace("/", "__")
            open(os.path.join(out_dir, name + ".md"), "w").write("\n".join(lines) + "\n")
            written.append(path)
    # Elementor templates (shared sections) and team members
    tpl = ["# Elementor templates", ""]
    team = ["# Team members", ""]
    for it in items:
        ptype = it.find("wp:post_type", NS).text
        if ptype == "elementor_library" and it.find("wp:status", NS).text == "publish":
            tpl += [f"## {it.find('title').text} (ID {it.find('wp:post_id', NS).text})", ""]
            data = meta(it, "_elementor_data")
            if data: walk(json.loads(data), tpl)
            tpl.append("")
        if ptype == "team" and it.find("wp:status", NS).text == "publish":
            fields = {m.find("wp:meta_key", NS).text: m.find("wp:meta_value", NS).text for m in it.findall("wp:postmeta", NS)}
            role = next((v for k, v in fields.items() if k and "role" in k.lower() and v), "")
            cats = [c.text for c in it.findall("category")]
            team.append(f"- **{it.find('title').text}** · role: {role} · groups: {', '.join(cats)} · photo: {attachments.get(fields.get('_thumbnail_id'), 'none')} · menu_order: {it.find('wp:menu_order', NS).text}")
            body = (it.find("content:encoded", NS).text or "").strip()
            if body: team.append("  > " + clean(body).replace("\n", "\n  > "))
    open(os.path.join(out_dir, "_templates.md"), "w").write("\n".join(tpl) + "\n")
    open(os.path.join(out_dir, "_team.md"), "w").write("\n".join(team) + "\n")
    missing = sorted(set(KEEP) - set(written))
    print(f"wrote {len(written)} pages; missing: {missing}")

if __name__ == "__main__":
    main(*sys.argv[1:3])
