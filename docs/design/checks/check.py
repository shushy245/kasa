# kasa page check. usage: python3 check.py file1.dc.html file2.dc.html ...
import re, sys, html
tokens = {"#fdf8f0","#262624","#f2e9dc","#32302d","#ffffff","#3b3833","#ede7dc",
          "#8a8378","#9c968a","#e07a5f","#7a8450","#8c9663","#e5dccb","#454138"}
banned = ["exclusive","elite","vip","lucky","chosen","five","two weeks","%","★","✓",
          "explore","trusted member","responds fast","looking together"]
for path in sys.argv[1:]:
    src = open(path, encoding="utf-8").read()
    body = re.sub(r"(?s)<script.*?</script>|<style.*?</style>", "", src)
    body = re.sub(r"\{\{.*?\}\}", " ", body)
    text = html.unescape(re.sub(r"<[^>]+>", " ", body))
    problems = []
    if any(ch.isupper() for ch in text): problems.append("uppercase in visible text")
    if "—" in src: problems.append("em dash")
    for hx in set(h.lower() for h in re.findall(r"(?i)#[0-9a-f]{6}\b", src)):
        if hx not in tokens: problems.append("off-token color " + hx)
    low = text.lower()
    for w in banned:
        if w in low: problems.append("banned: " + w)
    if "you're in" in low and "acceptance" not in path and "stayer" not in path:
        problems.append("you're in outside acceptance")
    if "theme" not in src: problems.append("no theme prop")
    print(path, "ok" if not problems else problems)
