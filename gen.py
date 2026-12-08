"""Build the GitHub Pages site from Markdown files in doc/.

The site is the documentation, not a listing of repository files.
Each doc/*.md becomes doc/*.html. doc/index.md is also written to index.html.
"""

import html
import os
import re

ROOT = os.path.dirname(os.path.abspath(__file__))
DOC = os.path.join(ROOT, "doc")

PAGE = """<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{title}</title>
  <style>
    :root {{
      color-scheme: light;
      --bg: #fff;
      --divider: #e2e2e3;
      --text: #3c3c43;
      --muted: #67676c;
      --brand: #3451b2;
      --nav-h: 64px;
      --side: 272px;
    }}
    * {{ box-sizing: border-box; }}
    body {{
      margin: 0;
      background: var(--bg);
      color: var(--text);
      font: 16px/1.7 "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
    }}
    .nav {{
      position: sticky;
      top: 0;
      z-index: 20;
      height: var(--nav-h);
      background: rgba(255, 255, 255, .9);
      border-bottom: 1px solid var(--divider);
      backdrop-filter: saturate(180%) blur(8px);
    }}
    .nav-bar {{
      height: 100%;
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 0 24px 0 32px;
    }}
    .title {{
      color: var(--text);
      font-weight: 600;
      font-size: 16px;
      text-decoration: none;
      margin-right: auto;
    }}
    .nav-links {{ display: flex; gap: 20px; }}
    .nav-links a {{ color: var(--muted); font-size: 14px; font-weight: 500; text-decoration: none; }}
    .nav-links a:hover {{ color: var(--brand); }}
    .menu {{
      display: none;
      border: 1px solid var(--divider);
      background: #fff;
      border-radius: 6px;
      padding: 4px 10px;
      font-size: 13px;
      color: var(--text);
      cursor: pointer;
    }}
    #menu {{ position: absolute; opacity: 0; pointer-events: none; }}
    .layout.protocol {{ min-height: calc(100vh - var(--nav-h)); }}
    .sidebar {{
      position: fixed;
      top: var(--nav-h);
      bottom: 0;
      left: 0;
      width: var(--side);
      overflow: auto;
      padding: 24px 24px 48px 32px;
      border-right: 1px solid var(--divider);
      background: var(--bg);
    }}
    .group-title {{
      margin: 16px 0 4px;
      font-size: 13px;
      font-weight: 700;
      line-height: 24px;
      color: var(--text);
    }}
    .sidebar a {{
      display: block;
      padding: 3px 0 3px 12px;
      color: #476582;
      font-size: 14px;
      line-height: 24px;
      text-decoration: none;
    }}
    .sidebar a.rail-all {{ padding-left: 0; font-weight: 600; color: var(--text); }}
    .sidebar a:hover {{ color: var(--brand); }}
    .sidebar a.on {{ color: var(--brand); font-weight: 600; }}
    .layout.protocol main {{
      margin-left: var(--side);
      max-width: 860px;
      padding: 32px 48px 96px;
    }}
    .layout.doc main {{
      max-width: 752px;
      margin: 0 auto;
      padding: 32px 24px 96px;
    }}
    h1 {{ margin: 0 0 16px; font-size: 32px; line-height: 1.3; letter-spacing: -.02em; }}
    h2 {{
      margin: 40px 0 12px;
      padding-top: 20px;
      border-top: 1px solid var(--divider);
      font-size: 22px;
      line-height: 1.4;
    }}
    h3 {{ margin: 24px 0 8px; font-size: 17px; }}
    p, ul, ol {{ margin: 12px 0; }}
    li {{ margin: 4px 0; }}
    a {{ color: var(--brand); }}
    a:focus-visible {{ outline: 2px solid var(--brand); outline-offset: 2px; }}
    code {{
      font-family: Consolas, "Sarasa Mono SC", monospace;
      font-size: .9em;
      background: #f6f6f7;
      padding: 2px 5px;
      border-radius: 4px;
    }}
    pre {{
      overflow: auto;
      background: #f6f6f7;
      border-radius: 8px;
      padding: 14px 16px;
    }}
    pre code {{ background: transparent; padding: 0; }}
    .sheet {{ overflow-x: auto; margin: 16px 0 24px; }}
    table {{
      width: 100%;
      border-collapse: collapse;
      font-size: 14px;
      line-height: 1.6;
    }}
    th, td {{
      border-bottom: 1px solid var(--divider);
      padding: 10px 12px;
      text-align: left;
      vertical-align: top;
    }}
    th {{ font-weight: 600; color: var(--text); background: #f6f6f7; }}
    blockquote {{
      margin: 16px 0;
      padding: 4px 16px;
      border-left: 2px solid var(--brand);
      color: var(--muted);
    }}
    blockquote p {{ margin: 8px 0; }}
    @media (max-width: 960px) {{
      .menu {{ display: inline-flex; }}
      .nav-bar {{ padding: 0 16px; }}
      .sidebar {{
        transform: translateX(-100%);
        transition: transform .2s ease;
        z-index: 30;
        box-shadow: 8px 0 24px rgba(0, 0, 0, .06);
      }}
      #menu:checked ~ .layout .sidebar {{ transform: none; }}
      .layout.protocol main {{ margin-left: 0; padding: 24px 20px 64px; }}
    }}
  </style>
</head>
<body>
  <header class="nav">
    <div class="nav-bar">
      <label class="menu" for="menu">目录</label>
      <a class="title" href="{home}">小R 舵机扩展</a>
      <div class="nav-links">
        <a href="{protocols}">协议</a>
        <a href="{catalog}">订阅目录</a>
      </div>
    </div>
  </header>
  <input id="menu" type="checkbox" aria-label="打开目录">
  <div class="layout {kind}">
{nav}
<main>
{body}
</main>
  </div>
</body>
</html>
"""


def escape(text):
    return html.escape(text, quote=False)


def inline(text):
    parts = []
    pattern = re.compile(r"(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))")
    cursor = 0
    for match in pattern.finditer(text):
        parts.append(escape(text[cursor:match.start()]))
        token = match.group(0)
        if token.startswith("`"):
            parts.append(f"<code>{escape(token[1:-1])}</code>")
        elif token.startswith("**"):
            parts.append(f"<strong>{escape(token[2:-2])}</strong>")
        else:
            label, url = token[1:-1].split("](", 1)
            safe = url.strip()
            if safe.startswith(("http://", "https://", "/", "#")) or re.fullmatch(r"[A-Za-z0-9_./-]+", safe):
                parts.append(f'<a href="{html.escape(safe, quote=True)}">{escape(label)}</a>')
            else:
                parts.append(escape(token))
        cursor = match.end()
    parts.append(escape(text[cursor:]))
    return "".join(parts)


def rewrite_links(text, prefix):
    def replace(match):
        url = match.group(1)
        if url.endswith(".md"):
            url = prefix + url[:-3] + ".html"
        return f"]({url})"

    return re.sub(r"\]\(([^)]+)\)", replace, text)


def render_markdown(source):
    lines = source.replace("\r\n", "\n").split("\n")
    blocks = []
    index = 0
    while index < len(lines):
        line = lines[index]
        if not line.strip():
            index += 1
            continue
        if line.startswith("```"):
            code = []
            index += 1
            while index < len(lines) and not lines[index].startswith("```"):
                code.append(lines[index])
                index += 1
            index += 1
            blocks.append(f"<pre><code>{escape(chr(10).join(code))}</code></pre>")
            continue
        if line.startswith("|") and index + 1 < len(lines) and re.match(r"^\|\s*-+", lines[index + 1]):
            rows = []
            while index < len(lines) and lines[index].startswith("|"):
                rows.append([cell.strip() for cell in lines[index].strip().strip("|").split("|")])
                index += 1
            head, body = rows[0], rows[2:]
            table = ["<table>", "<thead><tr>", *[f"<th>{inline(cell)}</th>" for cell in head], "</tr></thead>", "<tbody>"]
            for row in body:
                table.append("<tr>" + "".join(f"<td>{inline(cell)}</td>" for cell in row) + "</tr>")
            table.append("</tbody></table>")
            blocks.append(f'<div class="sheet">{"".join(table)}</div>')
            continue
        if line.startswith("#"):
            level = len(line) - len(line.lstrip("#"))
            level = min(max(level, 1), 3)
            blocks.append(f"<h{level}>{inline(line[level:].strip())}</h{level}>")
            index += 1
            continue
        if line.startswith(">"):
            quoted = []
            while index < len(lines) and lines[index].startswith(">"):
                quoted.append(lines[index][1:].strip())
                index += 1
            blocks.append("<blockquote>" + "".join(f"<p>{inline(item)}</p>" for item in quoted if item) + "</blockquote>")
            continue
        if re.match(r"^[-*] ", line):
            items = []
            while index < len(lines) and re.match(r"^[-*] ", lines[index]):
                items.append(lines[index][2:].strip())
                index += 1
            blocks.append("<ul>" + "".join(f"<li>{inline(item)}</li>" for item in items) + "</ul>")
            continue
        if re.match(r"^\d+\. ", line):
            items = []
            while index < len(lines) and re.match(r"^\d+\. ", lines[index]):
                items.append(re.sub(r"^\d+\. ", "", lines[index]).strip())
                index += 1
            blocks.append("<ol>" + "".join(f"<li>{inline(item)}</li>" for item in items) + "</ol>")
            continue
        paragraph = [line.strip()]
        index += 1
        while index < len(lines) and lines[index].strip() and not re.match(r"^(#|```|\||> |[-*] |\d+\. )", lines[index]):
            paragraph.append(lines[index].strip())
            index += 1
        blocks.append(f"<p>{inline(' '.join(paragraph))}</p>")
    return "\n".join(f"    {block}" for block in blocks)


def title_of(source, fallback):
    for line in source.splitlines():
        if line.startswith("# "):
            return line[2:].strip()
    return fallback


def write_page(path, title, body, home, catalog, protocols, nav=""):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    kind = "protocol" if nav else "doc"
    with open(path, "w", encoding="utf-8", newline="\n") as handle:
        handle.write(PAGE.format(
            title=html.escape(title), body=body, home=home, catalog=catalog,
            protocols=protocols, nav=nav, kind=kind,
        ))


def protocol_nav(index_source, current_html):
    groups = []
    row = re.compile(r"\|\s*\[([^\]]+)\]\(([^)]+\.md)\)\s*\|\s*([^|]+?)\s*\|")
    for line in index_source.splitlines():
        match = row.match(line)
        if not match:
            continue
        name, href, family = (part.strip() for part in match.groups())
        family_name = family
        if not groups or groups[-1][0] != family_name:
            groups.append((family_name, []))
        groups[-1][1].append((name, href[:-3] + ".html"))
    if not groups:
        return ""
    home = ' class="rail-all on"' if current_html == "index.html" else ' class="rail-all"'
    parts = ['<aside class="sidebar">', f'<a{home} href="index.html">全部型号</a>']
    for family_name, items in groups:
        parts.append(f'<div class="group-title">{html.escape(family_name)}</div>')
        for name, href in items:
            mark = ' class="on"' if href == current_html else ""
            parts.append(f'<a{mark} href="{html.escape(href)}">{html.escape(name)}</a>')
    parts.append("</aside>")
    return "\n".join(parts)


def render_dir(directory, home, catalog, protocols, label, nav_for=None):
    pages = []
    for name in sorted(os.listdir(directory)):
        if not name.endswith(".md"):
            continue
        with open(os.path.join(directory, name), encoding="utf-8") as handle:
            source = handle.read()
        stem = name[:-3]
        title = title_of(source, stem)
        body = render_markdown(rewrite_links(source, ""))
        nav = nav_for(f"{stem}.html") if nav_for else ""
        write_page(os.path.join(directory, f"{stem}.html"), title, body, home, catalog, protocols, nav)
        pages.append(stem)
        print(f"{label}{stem}.html")
    return pages


def main():
    pages = render_dir(DOC, "index.html", "../extensions/catalog.json", "protocols/index.html", "doc/")
    if "index" not in pages:
        raise SystemExit("doc/index.md is required")
    protocols = os.path.join(DOC, "protocols")
    if os.path.isdir(protocols):
        with open(os.path.join(protocols, "index.md"), encoding="utf-8") as handle:
            protocol_index = handle.read()
        protocol_pages = render_dir(
            protocols, "../index.html", "../../extensions/catalog.json", "index.html", "doc/protocols/",
            nav_for=lambda current: protocol_nav(protocol_index, current),
        )
        if "index" not in protocol_pages:
            raise SystemExit("doc/protocols/index.md is required")

    with open(os.path.join(DOC, "index.md"), encoding="utf-8") as handle:
        index_source = handle.read()
    index_body = render_markdown(rewrite_links(index_source, "doc/"))
    write_page(
        os.path.join(ROOT, "index.html"), title_of(index_source, "小R 舵机扩展"), index_body,
        "index.html", "extensions/catalog.json", "doc/protocols/index.html",
    )
    print("index.html")


if __name__ == "__main__":
    main()
