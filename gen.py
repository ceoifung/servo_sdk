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
    :root {{ color-scheme: light; }}
    body {{
      margin: 0;
      background: #f6f7f9;
      color: #1c1f24;
      font: 16px/1.7 "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
    }}
    header {{
      background: #fff;
      border-bottom: 1px solid #e4e7ec;
    }}
    header .wrap, main {{
      width: min(880px, 100%);
      padding: 0 20px;
      box-sizing: border-box;
      margin: 0 auto;
    }}
    header .wrap {{
      display: flex;
      justify-content: space-between;
      gap: 16px;
      align-items: center;
      padding: 16px 20px;
    }}
    header a {{ color: #0a59f7; text-decoration: none; }}
    header strong {{ font-size: 16px; }}
    main {{
      background: #fff;
      margin-top: 24px;
      margin-bottom: 40px;
      padding: 28px 32px 40px;
      border: 1px solid #e4e7ec;
      border-radius: 12px;
    }}
    h1 {{ margin: 0 0 12px; font-size: 28px; line-height: 1.3; }}
    h2 {{ margin: 32px 0 8px; font-size: 20px; }}
    h3 {{ margin: 22px 0 6px; font-size: 16px; }}
    p, ul, ol {{ margin: 8px 0 12px; }}
    li {{ margin: 4px 0; }}
    a {{ color: #0a59f7; }}
    code {{
      font-family: Consolas, "Sarasa Mono SC", monospace;
      font-size: 0.92em;
      background: #f2f4f7;
      padding: 0 4px;
      border-radius: 4px;
    }}
    pre {{
      overflow: auto;
      background: #f6f8fa;
      border: 1px solid #e4e7ec;
      border-radius: 8px;
      padding: 12px 14px;
    }}
    pre code {{ background: transparent; padding: 0; }}
    table {{
      width: 100%;
      border-collapse: collapse;
      margin: 12px 0 18px;
      font-size: 14px;
    }}
    th, td {{
      border: 1px solid #e4e7ec;
      padding: 8px 10px;
      text-align: left;
      vertical-align: top;
    }}
    th {{ background: #f6f8fa; }}
    blockquote {{
      margin: 12px 0;
      padding: 8px 14px;
      background: #f7f9fc;
      border-left: 3px solid #0a59f7;
    }}
    blockquote p {{ margin: 4px 0; }}
  </style>
</head>
<body>
  <header>
    <div class="wrap">
      <a href="{home}"><strong>小R 舵机扩展</strong></a>
      <a href="{catalog}">订阅目录</a>
    </div>
  </header>
  <main>
{body}
  </main>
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
            blocks.append("".join(table))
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


def write_page(path, title, body, home, catalog):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8", newline="\n") as handle:
        handle.write(PAGE.format(title=html.escape(title), body=body, home=home, catalog=catalog))


def render_dir(directory, home, catalog, label):
    pages = []
    for name in sorted(os.listdir(directory)):
        if not name.endswith(".md"):
            continue
        with open(os.path.join(directory, name), encoding="utf-8") as handle:
            source = handle.read()
        stem = name[:-3]
        title = title_of(source, stem)
        body = render_markdown(rewrite_links(source, ""))
        write_page(os.path.join(directory, f"{stem}.html"), title, body, home, catalog)
        pages.append(stem)
        print(f"{label}{stem}.html")
    return pages


def main():
    pages = render_dir(DOC, "index.html", "../extensions/catalog.json", "doc/")
    if "index" not in pages:
        raise SystemExit("doc/index.md is required")
    protocols = os.path.join(DOC, "protocols")
    if os.path.isdir(protocols):
        protocol_pages = render_dir(protocols, "../index.html", "../../extensions/catalog.json", "doc/protocols/")
        if "index" not in protocol_pages:
            raise SystemExit("doc/protocols/index.md is required")

    with open(os.path.join(DOC, "index.md"), encoding="utf-8") as handle:
        index_source = handle.read()
    index_body = render_markdown(rewrite_links(index_source, "doc/"))
    write_page(os.path.join(ROOT, "index.html"), title_of(index_source, "小R 舵机扩展"), index_body, "index.html", "extensions/catalog.json")
    print("index.html")


if __name__ == "__main__":
    main()
