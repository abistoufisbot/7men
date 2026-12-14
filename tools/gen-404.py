import json
# Rebuilds 404.html from the Visit pages (EN, FR, ES) so its header, menu and footer match the site.
# Run after changing the site chrome: python3 tools/gen-404.py .
import re, sys
R = sys.argv[1]
def rd(p): return open(f"{R}/{p}", encoding="utf-8").read()
AR = '<span class="ar"><svg fill="none" stroke="currentColor" stroke-width="1.8" viewbox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4"></path></svg></span>'
L = {
 "en": dict(src="visit/index.html", up="../", home="/", visit="/visit/", stu="/studios/", res="/residence/",
   title="Page not found | SEVENMEN Studio", h1="This page does not exist",
   p="The link may be old, or the page has moved. Start again from the home page, or pick up from one of these.",
   homeb="Home", quote="Request a quote",
   cards=[("studioa2","Studios","Studio A for tracking, mixing and mastering. Studio B for writing and production.","See the studios"),
          ("pool","Residence","Suites, a pool and a rooftop terrace, a few steps from the studios.","See the residence"),
          ("garden-lounge","Visit","Find us about 20 km from Marrakech, or call and write to us.","Plan your visit")]),
 "fr": dict(src="fr/contact/index.html", up="../../", home="/fr/", visit="/fr/contact/", stu="/fr/studios/", res="/fr/residence/",
   title="Page introuvable | SEVENMEN Studio", h1="Cette page n’existe pas",
   p="Le lien est peut-être ancien, ou la page a changé d’adresse. Repartez de l’accueil, ou reprenez par l’une de ces pages.",
   homeb="Accueil", quote="Demander un devis",
   cards=[("studioa2","Studios","Le Studio A pour l’enregistrement, le mixage et le mastering. Le Studio B pour l’écriture et la production.","Voir les studios"),
          ("pool","Résidence","Des suites, une piscine et une terrasse sur le toit, à quelques pas des studios.","Voir la résidence"),
          ("garden-lounge","Venir","Retrouvez-nous à environ 20 km de Marrakech, ou appelez-nous et écrivez-nous.","Préparer votre venue")]),
 "es": dict(src="es/contacto/index.html", up="../../", home="/es/", visit="/es/contacto/", stu="/es/estudios/", res="/es/residencia/",
   title="Página no encontrada | SEVENMEN Studio", h1="Esta página no existe",
   p="Puede que el enlace sea antiguo o que la página haya cambiado de dirección. Vuelve al inicio o sigue por una de estas páginas.",
   homeb="Inicio", quote="Pedir presupuesto",
   cards=[("studioa2","Estudios","El Studio A para grabación, mezcla y mastering. El Studio B para composición y producción.","Ver los estudios"),
          ("pool","Residencia","Suites, una piscina y una terraza en la azotea, a pocos pasos de los estudios.","Ver la residencia"),
          ("garden-lounge","Visítanos","Encuéntranos a unos 20 km de Marrakech, o llámanos y escríbenos.","Planificar tu visita")]),
}
def body(k):
    c = L[k]; s = rd(c["src"])
    pre = s[s.index('<div aria-hidden="true" class="pt"'):s.index('<main>')]
    fin = s[s.index('<div class="fin" id="fin">'):s.index('</footer>\n</div>')+len('</footer>\n</div>')]
    chrome = pre + "\n@@MAIN@@\n" + fin
    chrome = chrome.replace('href="'+c["up"], 'href="/').replace('src="'+c["up"], 'src="/')
    chrome = re.sub(r'\s*aria-current="page"', '', chrome).replace(' class="cur-on"', '')
    chrome = chrome.replace(' data-go=""', '').replace('href="#book"', f'href="{c["visit"]}#book"')
    chrome = chrome.replace('href="#faq"', f'href="{c["visit"]}#faq"')
    # language switcher: go to each language's home page
    chrome = re.sub(r'(<div aria-label="[^"]*" class="lng".*?</div>)',
        lambda m: re.sub(r'href="[^"]*" hreflang="(en|fr|es)"', lambda h: f'href="{L[h.group(1)]["home"]}" hreflang="{h.group(1)}"', m.group(1)).replace('<a href', '<a href', 1),
        chrome, flags=re.S)
    cur = {"en":"EN","fr":"FR","es":"ES"}[k]
    chrome = chrome.replace(f'hreflang="{k}" lang="{k}"', f'hreflang="{k}" lang="{k}" aria-current="page"')
    hrefs = [c["stu"], c["res"], c["visit"]]
    cards = "".join(f'<article><div class="im"><img alt="" decoding="async" loading="lazy" src="/img/v/{im}.webp"/></div><div class="tx"><h3>{t}</h3><p>{d}</p><a class="btn" href="{h}">{b} {AR}</a></div></article>'
                    for (im,t,d,b),h in zip(c["cards"],hrefs))
    main = f'''<main>
<section class="gut phd nf" data-bg="var(--bg)" id="top">
<h1>{c["h1"]}</h1>
<div class="pi"><p>{c["p"]}</p><div class="bts"><a class="btn bl" href="{c["home"]}">{c["homeb"]} {AR}</a><a class="btn ol" href="{c["visit"]}#book">{c["quote"]}</a></div></div>
</section>
<section class="gut sec nfl"><div class="cards3">{cards}</div></section>
</main>'''
    return chrome.replace("@@MAIN@@", main)

v = rd("visit/index.html")
head_scripts = v[v.index('<meta name="robots"'):v.index('</head>')]
pin = v[v.index('<div id="pin">'):v.index('<div aria-hidden="true" class="pt"')]
tail = re.sub(r'site\.js\?v=[0-9a-z]+', 'site.js?v=20261214a', v[v.index('<script src="../lang.js">'):v.index('</body>')].replace('src="../', 'src="/'))
en = L["en"]
out = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{en["title"]}</title>
<meta name="description" content="The page may have moved. Start again from the home page.">
<meta property="og:type" content="website">
<meta property="og:site_name" content="SEVENMEN Studio">
<meta property="og:title" content="{en["title"]}">
<meta property="og:image" content="https://sevenmenstudio.com/img/wide.webp">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/site.css?v=20261214a">
{head_scripts}</head>
<body class="no-js">
{pin}{body("en")}
<template id="nf-fr">{body("fr")}</template>
<template id="nf-es">{body("es")}</template>
<script>/* 404: GitHub Pages serves this page at any missing URL, so show it in the language of that URL */
(function(){{var m=location.pathname.match(/^\\/(fr|es)(\\/|$)/);if(!m)return;var l=m[1],t=document.getElementById('nf-'+l);if(!t)return;
var T={{fr:{json.dumps(L["fr"]["title"])},es:{json.dumps(L["es"]["title"])}}};
[].slice.call(document.body.children).forEach(function(e){{if(e.id!=='pin'&&e.tagName!=='SCRIPT'&&e.tagName!=='TEMPLATE')e.remove()}});
document.body.insertBefore(t.content.cloneNode(true),document.getElementById('nf-fr'));
document.documentElement.lang=l;document.title=T[l];}})();
</script>
{tail}</body>
</html>
'''
open(f"{R}/404.html","w",encoding="utf-8").write(out)
