"""Build Instagram carousel slides (1080x1350) for the #KambingBukanMusuh series.

Brand: Brand Guidelines v1.0 (css/style.css)
  Crimson #7E1516 (primary) · Dark Oxblood #4E0C0D · Marigold #DF7E14 (accent, small areas)
  Ground #F7F4EC · Ink #211A19 · Tallow #CAB479
  Type: Barlow Condensed (display) + Barlow (text)

Usage:  python3 social/instagram/build.py
Output: social/instagram/<post>/<post>-<n>.png
"""
import asyncio
import sys
import html
import pathlib

from playwright.async_api import async_playwright

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / "social" / "instagram"
IMG = (ROOT / "images" / "products").as_uri()
LOGO_W = (ROOT / "logo-white.svg").as_uri()
LOGO_D = (ROOT / "logo.svg").as_uri()

CSS = """
@import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Barlow:wght@400;500;600;700&display=swap');
:root{--crimson:#7E1516;--oxblood:#4E0C0D;--marigold:#DF7E14;--tallow:#CAB479;--ink:#211A19;--ground:#F7F4EC;--muted:#5E5450;--accent-text:#9A560B;--tint:#FAE9D6}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1350px;overflow:hidden}
body{font-family:'Barlow',Arial,sans-serif;color:var(--ink);background:var(--ground)}
.slide{position:relative;width:1080px;height:1350px;padding:96px 88px 0;display:flex;flex-direction:column;overflow:hidden}
.dark{background:var(--crimson);color:#fff}
.deep{background:var(--oxblood);color:#fff}
.light{background:var(--ground);color:var(--ink)}
.photo-bg{position:absolute;inset:0;background-size:cover;background-position:center}
.photo-bg::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(78,12,13,.35) 0%,rgba(78,12,13,.80) 45%,rgba(78,12,13,.97) 100%)}
.z{position:relative;z-index:2}
.kicker{font-family:'Barlow Condensed';font-weight:700;font-size:34px;letter-spacing:4px;text-transform:uppercase;color:var(--marigold)}
.dark .kicker,.deep .kicker{color:var(--tallow)}
.rule{width:96px;height:10px;background:var(--marigold);margin:30px 0 36px}
h1{font-family:'Barlow Condensed';font-weight:800;text-transform:uppercase;line-height:.92;letter-spacing:-1px}
.xl{font-size:150px}.l{font-size:120px}.m{font-size:96px}.s{font-size:76px}
.accent{color:var(--marigold)}
.light .accent{color:var(--crimson)}
p.sub{font-size:46px;line-height:1.25;font-weight:500;margin-top:36px;max-width:880px}
.dark p.sub,.deep p.sub{color:#F3E9E4}
.light p.sub{color:var(--muted)}
.grow{flex:1}
.center{justify-content:center}
.footer{position:absolute;left:0;right:0;bottom:0;height:120px;padding:0 88px;display:flex;align-items:center;justify-content:space-between;z-index:3}
.footer img{height:64px}
.footer .site{font-family:'Barlow Condensed';font-weight:600;font-size:30px;letter-spacing:2px;text-transform:uppercase;opacity:.85}
.footer .pg{font-family:'Barlow Condensed';font-weight:700;font-size:32px;letter-spacing:2px}
.dark .footer,.deep .footer{color:#fff;border-top:2px solid rgba(255,255,255,.18)}
.light .footer{color:var(--ink);border-top:2px solid #E5DED3}
.swipe{position:absolute;right:88px;bottom:150px;font-family:'Barlow Condensed';font-weight:700;font-size:34px;letter-spacing:3px;text-transform:uppercase;z-index:3}
.dark .swipe,.deep .swipe{color:var(--tallow)}
.light .swipe{color:var(--accent-text)}
.note{font-size:28px;line-height:1.35;margin-top:auto;margin-bottom:150px;max-width:900px}
.dark .note,.deep .note{color:rgba(255,255,255,.75)}
.light .note{color:var(--muted)}
/* list */
ul.qs{list-style:none;margin-top:10px}
ul.qs li{font-family:'Barlow Condensed';font-weight:800;font-size:112px;text-transform:uppercase;line-height:1.08}
ul.qs li span{color:var(--marigold)}
ul.check{list-style:none;margin-top:10px}
ul.check li{display:flex;align-items:flex-start;gap:30px;font-size:52px;font-weight:600;line-height:1.25;margin-bottom:34px}
ul.check li i{flex:none;width:62px;height:62px;border-radius:50%;background:var(--crimson);color:#fff;font-style:normal;font-family:'DejaVu Sans';font-size:36px;display:flex;align-items:center;justify-content:center;margin-top:-2px}
.dark ul.check li i,.deep ul.check li i{background:var(--marigold)}
/* big number */
.bignum{font-family:'Barlow Condensed';font-weight:800;font-size:270px;line-height:.85;color:var(--crimson);letter-spacing:-6px}
.dark .bignum{color:#fff}
.vs{display:flex;align-items:flex-end;gap:40px}
.vs .lbl{font-family:'Barlow Condensed';font-weight:700;font-size:38px;letter-spacing:2px;text-transform:uppercase;margin-top:56px;white-space:nowrap}
.vs .sep{font-family:'Barlow Condensed';font-weight:700;font-size:90px;color:var(--marigold);padding-bottom:70px}
/* meter */
.meter{margin-top:56px}
.meter .lab{display:flex;justify-content:space-between;font-family:'Barlow Condensed';font-weight:700;font-size:40px;letter-spacing:2px;text-transform:uppercase;margin-bottom:16px}
.meter .bar{height:44px;border-radius:22px;background:#E5DED3;overflow:hidden}
.meter .fill{height:100%;border-radius:22px;background:linear-gradient(90deg,var(--marigold),var(--crimson))}
/* product */
.prod{padding:0}
.prod .pic{height:930px;background-size:cover;background-position:center}
.prod .band{flex:1;background:var(--crimson);color:#fff;padding:52px 88px 0}
.prod .band h1{font-size:104px}
.prod .band p{font-size:40px;margin-top:16px;color:#F3E9E4;font-weight:500}
.stars{font-family:'DejaVu Sans';color:var(--marigold);font-size:54px;letter-spacing:6px}
.stars .off{color:rgba(255,255,255,.28)}
.tag{display:inline-block;background:var(--marigold);color:#fff;font-family:'Barlow Condensed';font-weight:700;font-size:34px;letter-spacing:2px;text-transform:uppercase;padding:10px 22px;border-radius:8px}
/* split */
.split{display:flex;padding:0;height:1230px}
.split > div{flex:1;padding:96px 56px 0;display:flex;flex-direction:column}
.split .a{background:var(--ink);color:#fff}
.split .b{background:var(--crimson);color:#fff}
.split h1{font-size:96px}
.split p{font-size:38px;line-height:1.3;margin-top:28px;color:#F3E9E4}
.split .mini{height:420px;border-radius:18px;background-size:cover;background-position:center;margin-top:auto;margin-bottom:60px}
/* cta */
.pill{display:inline-block;background:var(--marigold);color:#fff;font-family:'Barlow Condensed';font-weight:800;font-size:56px;letter-spacing:2px;text-transform:uppercase;padding:22px 44px;border-radius:14px;margin-top:48px}
.biglogo{height:150px;margin-bottom:56px}
.badges{display:grid;grid-template-columns:1fr 1fr;gap:26px;margin-top:40px}
.badge{background:#fff;border-left:12px solid var(--marigold);border-radius:12px;padding:26px 30px}
.badge b{display:block;font-family:'Barlow Condensed';font-weight:800;font-size:54px;text-transform:uppercase;color:var(--crimson);line-height:1}
.badge span{font-size:30px;color:var(--muted);font-weight:500}
"""


def e(t):
    return html.escape(t)


def footer(theme, n, total, swipe=True):
    logo = LOGO_D if theme == "light" else LOGO_W
    s = f'<div class="swipe">Swipe &rarr;</div>' if swipe and n < total else ""
    return (f'{s}<div class="footer"><img src="{logo}"><span class="site">baniibrahimfarms.com</span>'
            f'<span class="pg">{f"{n}/{total}" if total > 1 else ""}</span></div>')


# ---------- slide builders ----------

def cover(n, t, kicker, title, sub="", size="l", photo=None, theme="dark"):
    bg = f'<div class="photo-bg" style="background-image:url({IMG}/{photo})"></div>' if photo else ""
    just = "justify-content:flex-end;padding-bottom:230px" if photo else "justify-content:center;padding-bottom:120px"
    sub_html = f'<p class="sub">{sub}</p>' if sub else ""
    return (f'<div class="slide {theme}">{bg}<div class="z grow" style="display:flex;flex-direction:column;{just}">'
            f'<div class="kicker">{e(kicker)}</div><div class="rule"></div>'
            f'<h1 class="{size}">{title}</h1>{sub_html}</div>{footer(theme, n, t)}</div>')


def statement(n, t, kicker, title, sub="", size="m", theme="light", note=""):
    note_html = f'<div class="note z">{note}</div>' if note else '<div style="margin-bottom:150px"></div>'
    sub_html = f'<p class="sub">{sub}</p>' if sub else ""
    return (f'<div class="slide {theme}"><div class="z grow" style="display:flex;flex-direction:column;justify-content:center">'
            f'<div class="kicker">{e(kicker)}</div><div class="rule"></div>'
            f'<h1 class="{size}">{title}</h1>{sub_html}</div>{note_html}{footer(theme, n, t)}</div>')


def meter(n, t, kicker, title, label, level, sub=""):
    sub_html = f'<p class="sub">{sub}</p>' if sub else ""
    return (f'<div class="slide light"><div class="z grow" style="display:flex;flex-direction:column;justify-content:center;padding-bottom:150px">'
            f'<div class="kicker">{e(kicker)}</div><div class="rule"></div><h1 class="l">{title}</h1>{sub_html}'
            f'<div class="meter"><div class="lab"><span>{e(label)}</span><span>Tinggi</span></div>'
            f'<div class="bar"><div class="fill" style="width:{level}%"></div></div></div></div>{footer("light", n, t)}</div>')


def checklist(n, t, kicker, title, items, theme="light", note="", size="s"):
    lis = "".join(f'<li><i>&#10003;</i><span>{it}</span></li>' for it in items)
    note_html = f'<div class="note z">{note}</div>' if note else '<div style="margin-bottom:150px"></div>'
    return (f'<div class="slide {theme}"><div class="z grow" style="display:flex;flex-direction:column;justify-content:center">'
            f'<div class="kicker">{e(kicker)}</div><div class="rule"></div><h1 class="{size}" style="margin-bottom:44px">{title}</h1>'
            f'<ul class="check">{lis}</ul></div>{note_html}{footer(theme, n, t)}</div>')


def product(n, t, photo, name, desc, stars=None, tag=None):
    st = ""
    if stars is not None:
        st = '<div class="stars">' + "&#9733;" * stars + f'<span class="off">{"&#9733;" * (3 - stars)}</span></div>'
    tg = f'<div class="tag" style="margin-bottom:18px">{e(tag)}</div>' if tag else ""
    return (f'<div class="slide prod"><div class="pic" style="background-image:url({IMG}/{photo});{"background-position:right bottom" if photo.startswith("real/") else ""}"></div>'
            f'<div class="band">{tg}<div style="display:flex;justify-content:space-between;align-items:center">'
            f'<h1>{e(name)}</h1>{st}</div><p>{desc}</p></div>'
            f'<div class="footer" style="color:#fff;background:var(--oxblood)"><img src="{LOGO_W}"><span class="site">baniibrahimfarms.com</span><span class="pg">{n}/{t}</span></div></div>')


def end(n, t, kicker, title, cta, sub="", theme="dark", note=""):
    sub_html = f'<p class="sub">{sub}</p>' if sub else ""
    note_html = f'<div class="note z">{note}</div>' if note else '<div style="margin-bottom:150px"></div>'
    return (f'<div class="slide {theme}"><div class="z grow" style="display:flex;flex-direction:column;justify-content:center">'
            f'<img class="biglogo" src="{LOGO_W}" style="align-self:flex-start">'
            f'<div class="kicker">{e(kicker)}</div><div class="rule"></div><h1 class="m">{title}</h1>{sub_html}'
            f'<div><span class="pill">{cta}</span></div></div>{note_html}{footer(theme, n, t, swipe=False)}</div>')


DOC = "Kalau ada darah tinggi, ikut nasihat doktor ya."
TAG = "#KambingBukanMusuh"

POSTS = {}

# P00 — Series launch (3)
POSTS["P00-series-launch"] = lambda: [
    cover(1, 3, "Siri baru · " + TAG, 'Kambing<br><span class="accent">bukan musuh.</span>', "Kami nak buktikan.", "xl"),
    statement(2, 3, "Satu-satu kami jawab",
              "", theme="light", size="m").replace('<h1 class="m"></h1>',
              '<ul class="qs"><li>Darah tinggi<span>?</span></li><li>Kolesterol<span>?</span></li>'
              '<li>&ldquo;Panas&rdquo;<span>?</span></li><li>Bau hamis<span>?</span></li></ul>'),
    end(3, 3, "Mulai esok", 'Satu post,<br>satu mitos.', "Follow kami",
        "Terus dari ladang keluarga kami kat Gunung Pulai, Johor."),
]

# P01 — Darah tinggi (6)
POSTS["P01-darah-tinggi"] = lambda: [
    cover(1, 6, "Mitos #1 · Darah tinggi", 'Bukan kambing yang naikkan darah tinggi.', "", "l", photo="lamb-cuts-promo.jpg"),
    statement(2, 6, "Habis tu, apa puncanya?", 'Ni<br><span class="accent">puncanya.</span>', size="xl"),
    statement(3, 6, "Punca 1", '<span class="accent">Garam.</span>',
              "Rakyat Malaysia makan hampir <b>8g</b> sehari.<br>WHO cadangkan <b>bawah 5g</b>, lebih kurang 1 sudu teh.",
              size="xl", note="Sumber: MyCoSS 2017 (KKM); garis panduan natrium WHO."),
    statement(4, 6, "Punca 2", 'Gorengan &amp;<br><span class="accent">air manis.</span>',
              "Lauk goreng dalam minyak yang dipanaskan berulang kali.<br>Sirap manis segelas demi segelas.", size="l"),
    statement(5, 6, "Punca 3", 'Makan <span class="accent">2&ndash;3x</span> lebih banyak dari biasa.', size="l"),
    end(6, 6, "Bukan salah kambing", 'Kambing panggang + lada hitam + ulam = <span class="accent">lain cerita.</span>',
        "Save &amp; share", note=DOC),
]

# P02 — Zat besi (single)
POSTS["P02-zat-besi"] = lambda: [
    '<div class="slide light"><div class="z grow" style="display:flex;flex-direction:column;justify-content:center;padding-bottom:150px">'
    f'<div class="kicker">Khasiat · {TAG}</div><div class="rule"></div>'
    '<h1 class="m">Nak zat besi yang paling senang diserap?<br><span class="accent">Bukan dari bayam.</span></h1>'
    '<p class="sub">Zat besi heme dari daging merah ni jenis yang paling senang diserap badan. Sehidang sebesar tapak tangan je dah dapat:</p>'
    '<div class="badges">'
    '<div class="badge"><b>Protein</b><span>berkualiti tinggi</span></div>'
    '<div class="badge"><b>Vitamin B12</b><span>saraf &amp; tenaga</span></div>'
    '<div class="badge"><b>Zink</b><span>daya tahan badan</span></div>'
    '<div class="badge"><b>Zat besi heme</b><span>paling senang diserap</span></div>'
    '</div></div>' + footer("light", 1, 1, swipe=False) + '</div>'
]

# P04 — 8g vs 5g (6)
POSTS["P04-garam-kenduri"] = lambda: [
    '<div class="slide dark"><div class="z grow" style="display:flex;flex-direction:column;justify-content:center;padding-bottom:120px">'
    f'<div class="kicker">Kuiz kenduri · {TAG}</div><div class="rule"></div>'
    '<div class="vs"><div><div class="bignum">8g</div><div class="lbl">Purata Malaysia</div></div>'
    '<div class="sep">vs</div><div><div class="bignum" style="color:var(--marigold)">5g</div><div class="lbl">Had WHO</div></div></div>'
    '<p class="sub" style="font-size:50px">Apa punca sebenar atas pinggan kenduri? Teka dulu, lepas tu baru swipe.</p></div>'
    + footer("dark", 1, 6) + '</div>',
    meter(2, 6, "Suspek #1", "Kicap &amp;<br>sambal", "Garam", 88),
    meter(3, 6, "Suspek #2", "Acar &amp;<br>keropok", "Garam", 80),
    meter(4, 6, "Suspek #3", "Gulai yang<br>masin", "Garam", 92),
    meter(5, 6, "Suspek #4", "Sirap<br>manis", "Gula", 90),
    end(6, 6, "Jawapan: semua sekali", 'Kurangkan garam,<br><span class="accent">bukan kambing.</span>',
        "Save &amp; share", note=DOC + " Sumber: MyCoSS 2017 (KKM); WHO."),
]

# P05 — PROMO local lamb (8)
POSTS["P05-promo-daging-tempatan"] = lambda: [
    '<div class="slide" style="padding:0"><div class="split">'
    '<div class="a"><div class="kicker" style="color:var(--tallow)">Kebanyakan di pasaran</div>'
    '<h1 style="margin-top:28px">Berbulan-bulan<br>atas kapal.</h1><p>Diimport, dibekukan, disimpan dalam gudang. Lepas tu baru sampai ke dapur korang.</p></div>'
    '<div class="b"><div class="kicker" style="color:var(--tallow)">Daging kami</div>'
    '<h1 style="margin-top:28px">Kurang<br><span class="accent">1 bulan</span><br>dari sembelihan.</h1>'
    '<p>Dari rangkaian ladang kami di Desaru, Johor. Tak bau hamis.</p>'
    f'<div class="mini" style="background-image:url({IMG}/lamb-cuts-promo.jpg)"></div></div></div>'
    f'<div class="footer" style="color:#fff;background:var(--oxblood)"><img src="{LOGO_W}"><span class="site">baniibrahimfarms.com</span><span class="pg">1/8</span></div></div>',
    product(2, 8, "real/loin.jpg", "Loin", "Panggang, goreng lada hitam. 150g sepeket.", tag="Biri-biri tempatan"),
    product(3, 8, "real/shoulder.jpg", "Bahu", "Kurma, masak lemak, masak perlahan.", tag="Biri-biri tempatan"),
    product(4, 8, "real/leg.jpg", "Kaki", "Stik kaki. Bakar, sup. 125g sepeket.", tag="Biri-biri tempatan"),
    product(5, 8, "real/rack.jpg", "Rack", "Rusuk premium untuk majlis. 100g sepeket.", tag="Biri-biri tempatan"),
    product(6, 8, "real/cube.jpg", "Kiub", "Potong dadu. Kari, sup. 320g sepeket.", tag="Biri-biri tempatan"),
    product(7, 8, "real/chump.jpg", "Pinggul (chump)", "Antara loin dan kaki. Bakar, goreng, panggang.", tag="Biri-biri tempatan"),
    end(8, 8, "Halal · Dari rangkaian ladang kami", 'Nak senarai<br>harga penuh?', "DM &ldquo;KAMBING&rdquo;",
        "Atau WhatsApp +60 13-248 1071"),
]

# P07 — Kambing panas (5)
POSTS["P07-kambing-panas"] = lambda: [
    cover(1, 5, "Mitos #3 · " + TAG, '&ldquo;Kambing<br><span class="accent">panas.&rdquo;</span>',
          "Sebenarnya bukan kambing yang buat korang rasa macam tu.", "xl"),
    statement(2, 5, "Punca 1", 'Makan<br><span class="accent">berlebihan.</span>', size="xl"),
    statement(3, 5, "Punca 2", 'Gorengan &amp;<br><span class="accent">air manis.</span>', size="xl"),
    statement(4, 5, "Punca 3", 'Makan lewat malam,<br>kurang minum <span class="accent">air.</span>', size="l"),
    checklist(5, 5, "Petua ladang", 'Lain kali, <span class="accent">cuba ni:</span>',
              ["Makan berpada-pada", "Banyakkan ulam &amp; sayur", "Minum air cukup-cukup", "Jalan-jalan pagi esoknya"],
              theme="dark", size="m",
              note="Kami hormat petua orang tua. &ldquo;Panas&rdquo; ni kepercayaan tradisional. Sains pemakanan tak ada ukuran untuk &ldquo;panas&rdquo; makanan."),
]

# P08 — Kolesterol (single)
POSTS["P08-kolesterol"] = lambda: [
    checklist(1, 1, "Mitos #2 · " + TAG,
              'Kolesterol makanan <span class="accent">&ne;</span> kolesterol darah.',
              ["Lemak kambing bawa vitamin A, D, E &amp; K", "Makan berpada-pada, tambah sayur", "Tumis guna lemak kambing, bukan minyak biji"],
              size="m", note="Had harian kolesterol makanan dibuang dalam Garis Panduan Pemakanan AS 2015. Kambing ada lemak tepu dan garis panduan masih suruh kawal, jadi makan berpada-pada. "
              "Kalau ada masalah kolesterol, ikut nasihat doktor ya.").replace('<div class="swipe">Swipe &rarr;</div>', ""),
]

# P10 — Panduan potongan (7)
POSTS["P10-panduan-potongan"] = lambda: [
    cover(1, 7, "Panduan · " + TAG, 'Save ni sebelum beli kambing <span class="accent">lagi.</span>',
          "Setiap potongan ada tempat dia. Ni panduan ringkas dari kami.", "l", photo="lamb-mix.jpg"),
    product(2, 7, "real/loin.jpg", "Loin", "Panggang, goreng lada hitam.", tag="Kurang lemak"),
    product(3, 7, "real/leg.jpg", "Kaki", "Bakar, sup, masak perlahan.", tag="Kurang lemak"),
    product(4, 7, "real/shoulder.jpg", "Bahu", "Kurma, masak lemak.", tag="Lemak sederhana"),
    product(5, 7, "real/rack.jpg", "Rack", "Paling sedap dibakar. Untuk majlis istimewa.", tag="Paling berlemak"),
    product(6, 7, "real/cube.jpg", "Kiub", "Bergantung pada bahagian. Kari, sup.", tag="Lemak: bergantung"),
    checklist(7, 7, "Lemak kambing bukan musuh", 'Lepas dah pilih potongan:',
              ["Simpan lemak kambing, guna untuk tumis", "Elak minyak biji: soya, jagung, kanola, bunga matahari", "Kawal garam, tambah sayur &amp; ulam"],
              theme="dark", size="m", note="Lemak haiwan bawa vitamin A, D, E &amp; K yang larut lemak, dan lebih stabil bila dimasak."),
]

# P12 — Lean Lamb cover (single)
POSTS["P12-pakej-lean-lamb-cover"] = lambda: [
    '<div class="slide" style="padding:0"><div class="split" style="height:640px">'
    f'<div style="background:url({IMG}/real/loin.jpg) right bottom/cover"></div>'
    f'<div style="background:url({IMG}/real/leg.jpg) right bottom/cover"></div></div>'
    '<div class="dark" style="height:710px;padding:48px 88px 0;display:flex;flex-direction:column">'
    '<div class="kicker">Azam 2027 · ' + TAG + '</div><div class="rule" style="margin:24px 0 28px"></div>'
    '<h1 class="m">Pakej<br><span class="accent">Lean Lamb.</span></h1>'
    '<p class="sub" style="margin-top:24px">Loin + kaki + tallow biri-biri + 3 resepi kurang garam.</p>'
    '<div><span class="pill" style="margin-top:20px;font-size:48px;padding:16px 36px">Tamat 31 Jan</span></div></div>'
    f'<div class="footer" style="color:#fff;background:var(--oxblood)"><img src="{LOGO_W}"><span class="site">baniibrahimfarms.com</span><span class="pg">DM &ldquo;LEAN&rdquo;</span></div></div>'
]


async def main():
    async with async_playwright() as pw:
        browser = await pw.chromium.launch(executable_path="/opt/pw-browsers/chromium" if pathlib.Path("/opt/pw-browsers/chromium").is_file() else None)
        page = await browser.new_page(viewport={"width": 1080, "height": 1350}, device_scale_factor=1)
        only = set(sys.argv[1:])
        for name, build in POSTS.items():
            if only and name not in only:
                continue
            folder = OUT / name
            folder.mkdir(parents=True, exist_ok=True)
            for old in folder.glob("*.png"):
                old.unlink()
            for i, body in enumerate(build(), 1):
                doc = f"<!DOCTYPE html><html><head><meta charset='utf-8'><style>{CSS}</style></head><body>{body}</body></html>"
                tmp = folder / "_tmp.html"
                tmp.write_text(doc, encoding="utf-8")
                await page.goto(tmp.as_uri())
                await page.evaluate("document.fonts.ready")
                await page.wait_for_timeout(150)
                await page.screenshot(path=str(folder / f"{name.split('-')[0]}-{i}.png"),
                                      clip={"x": 0, "y": 0, "width": 1080, "height": 1350})
                tmp.unlink()
            print(name, i)
        await browser.close()


if __name__ == "__main__":
    asyncio.run(main())
