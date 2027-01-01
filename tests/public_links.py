"""Scheduled public checks for the deployed sitemap and the owner's GitHub projects."""
from xml.etree import ElementTree
from pathlib import Path
from urllib.parse import urlsplit
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError
import re
import time

site="https://www.nanthishvaran.me"
owner="https://github.com/nanthishvaran17/"
urls=set()
with urlopen(site+"/sitemap.xml",timeout=25) as response:
    for loc in ElementTree.fromstring(response.read()).iterfind(".//{*}loc"):
        assert loc.text.startswith(site+"/")
        urls.add(loc.text)
assert len(urls)>=21
urls.update(site+x for x in ("/feed.xml","/resume.pdf","/nanthish-kit.pdf","/profile-qr.svg"))
repos=re.findall(r'\[\s*"([a-zA-Z0-9_.-]+)",\s*"',Path("src/data/projects.ts").read_text())
assert len(repos)>=19
urls.update(owner+r for r in repos)
broken=[]
for url in sorted(urls):
    for attempt in range(2):
        try:
            with urlopen(Request(url,method="HEAD",headers={"User-Agent":"Nanthish-Portfolio-Link-Check/1.0"}),timeout=20) as response:
                print(response.status,url)
            break
        except (URLError,TimeoutError) as error:
            if isinstance(error, HTTPError) and error.code in (403,429):
                print("::warning::Unavailable for automated checking",url,error.code)
                break
            if attempt:
                broken.append((url,str(error)))
            else:
                time.sleep(2)
    if urlsplit(url).hostname=="github.com":
        time.sleep(1)
assert not broken,broken
