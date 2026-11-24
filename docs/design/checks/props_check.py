# kasa prop-value check: copy passed as props and script strings, which check.py misses.
# usage: python3 props_check.py file1.dc.html file2.dc.html ...
import re,sys,html,glob
banned = ["exclusive","elite","vip","lucky","chosen","five","two weeks","%","★","✓","explore","trusted member","responds fast","looking together","—"]
skip_attr={"name","theme","hint-size","style","src","href","rel","class","id","lang","charset","viewbox","d","fill","stroke","xmlns","type","data-props","from","dir","show","viewing","kind","variant","size","state","mode","for","width","height","points","transform","stroke-width","stroke-linecap","stroke-linejoin","cx","cy","r","x","y","x1","x2","y1","y2","rx","font-family","content","media","crossorigin","tabindex","role","aria-hidden","data-dc-script","focusable","opacity"}
for p in sorted(sys.argv[1:]):
    src=open(p,encoding="utf-8").read()
    nos=re.sub(r"(?s)<script.*?</script>|<style.*?</style>|<helmet>.*?</helmet>|<head>.*?</head>","",src)
    issues=[]
    # bracket placeholders anywhere outside script/style
    text=html.unescape(re.sub(r"<[^>]+>"," ",re.sub(r"\{\{.*?\}\}"," ",nos)))
    for m in re.findall(r"\[[^\]\n]{1,60}\]",text): issues.append("bracket in text: "+m)
    for tag in re.findall(r"<[a-z][^>]*>",nos):
        for a,v in re.findall(r'([\w:-]+)="([^"]*)"',tag):
            if a.lower() in skip_attr or "{{" in v: continue
            v2=html.unescape(v)
            if re.search(r"\[[^\]]{1,60}\]",v2): issues.append(f"bracket in {a}: {v2[:80]}")
            if any(c.isupper() for c in v2): issues.append(f"upper in {a}: {v2[:80]}")
            lo=v2.lower()
            for w in banned:
                if w in lo: issues.append(f"banned '{w}' in {a}: {v2[:80]}")
    # script string literals: brackets/upper in quoted copy-like strings
    for s in re.findall(r"(?s)<script[^>]*>(.*?)</script>",src):
        for lit in re.findall(r"'([^'\n]{12,})'|\"([^\"\n]{12,})\"",s):
            t=lit[0] or lit[1]
            if " " not in t: continue
            if re.search(r"\[[a-z][^\]]{1,40}\]",t): issues.append("bracket in script: "+t[:80])
            if "—" in t: issues.append("emdash in script")
            lo=t.lower()
            for w in ["lucky","exclusive","two weeks","explore","five "]:
                if w in lo: issues.append(f"banned '{w}' in script: {t[:80]}")
    if issues: print(p, *sorted(set(issues)), sep="\n  ")
