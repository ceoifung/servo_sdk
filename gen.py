import os

ROOT = os.getcwd()
SKIP_SUFFIX = (".html", ".py")


def rel_url(path):
    return os.path.relpath(path, ROOT).replace("\\", "/")


def render_dir(path, depth):
    name = os.path.basename(path)
    if name.startswith("."):
        return ""

    indent = "  " * depth
    label = "./" if os.path.abspath(path) == os.path.abspath(ROOT) else rel_url(path) + "/"
    files = []
    folders = []
    for entry in sorted(os.listdir(path), key=str.lower):
        if entry.startswith("."):
            continue
        full = os.path.join(path, entry)
        if os.path.isdir(full):
            folders.append(full)
        elif not entry.endswith(SKIP_SUFFIX):
            files.append(full)

    html = f'{indent}<li class="folder">{label}\n'
    if files or folders:
        html += f'{indent}  <ul>\n'
        for full in files:
            url = rel_url(full)
            html += f'{indent}    <li><a href="{url}">{os.path.basename(full)}</a></li>\n'
        for full in folders:
            html += render_dir(full, depth + 2)
        html += f'{indent}  </ul>\n'
    html += f'{indent}</li>\n'
    return html


html_content = """<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>XiaoRGEEK Servo SDK repo</title>
    <style>
        :root { color-scheme: light; }
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
            background: #ffffff;
            color: #1a1a1a;
        }
        h1 { color: #1a1a1a; }
        p { color: #1a1a1a; }
        ul { list-style-type: none; padding-left: 20px; }
        li { margin: 5px 0; }
        a { color: #0A59F7; text-decoration: none; }
        a:hover { text-decoration: underline; }
        .folder { font-weight: bold; }
    </style>
</head>
<body>
    <h1>XiaoRGEEK Servo SDK</h1>
""" + (
    '    <p>舵机扩展目录：<a href="extensions/catalog.json">extensions/catalog.json</a></p>\n'
    if os.path.isfile(os.path.join(ROOT, "extensions", "catalog.json"))
    else ""
) + """    <ul>
""" + render_dir(ROOT, 2) + """    </ul>
</body>
</html>
"""

with open("index.html", "w", encoding="utf-8") as html_file:
    html_file.write(html_content)

print("index.html 文件已生成！")
