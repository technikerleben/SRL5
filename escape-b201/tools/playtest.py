# Automatischer Durchlauf des ganzen Spiels inkl. Easter Egg (Playwright + Chrome).
# Aufruf: python3 tools/playtest.py [--mobile]   (Screenshots landen in tools/shots/)
import asyncio, subprocess, time, sys, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'tools', 'shots'); os.makedirs(OUT, exist_ok=True)
CHROME = os.environ.get('CHROME', '/usr/bin/google-chrome')
MOBILE = '--mobile' in sys.argv
from playwright.async_api import async_playwright
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8766'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=['--autoplay-policy=no-user-gesture-required', '--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
        ctx = await (b.new_context(viewport={'width': 844, 'height': 390}, device_scale_factor=3, is_mobile=True, has_touch=True) if MOBILE
                     else b.new_context(viewport={'width': 1672, 'height': 941}))
        pg = await ctx.new_page()
        logs = []
        pg.on('console', lambda m: logs.append(f'{m.type}: {m.text}'))
        pg.on('pageerror', lambda e: logs.append(f'PAGEERROR: {e}'))
        await pg.add_init_script('delete window.speechSynthesis; localStorage.clear()')
        await pg.goto('http://localhost:8766/?debug')
        await pg.wait_for_timeout(1500)
        await pg.screenshot(path=f'{OUT}/01_titel.png')
        await pg.click('.startbtn')

        async def idle():
            for _ in range(200):
                st = await pg.evaluate("({say: getComputedStyle(document.querySelector('#say')).display !== 'none', ch: getComputedStyle(document.querySelector('#choices')).display !== 'none', busy: window.__S.busy})")
                if st['ch']: return
                if st['say']:
                    await pg.evaluate("document.querySelector('#say').dispatchEvent(new PointerEvent('pointerdown', {bubbles: true}))")
                    await pg.wait_for_timeout(500)
                elif not st['busy']:
                    await pg.wait_for_timeout(400); return
                else:
                    await pg.wait_for_timeout(200)
        async def tap(sel):
            await pg.wait_for_timeout(380)
            await pg.locator(sel).first.click(force=True)
            await pg.wait_for_timeout(250)
        async def verb(hs, v):
            await tap(f'#scene [data-id="{hs}"]'); await tap(f'#menu button[data-v="{v}"]'); await idle()
        async def use(item, hs):
            await tap(f'.item[data-id="{item}"]'); await tap(f'#scene [data-id="{hs}"]'); await idle()
        async def go(d):
            await tap(f'#btn{d}'); await idle()
        async def scene(): return await pg.evaluate('window.__S.scene')
        async def inv(): return await pg.evaluate('window.__S.inv')

        await idle()
        await pg.screenshot(path=f'{OUT}/02_fenster.png')
        await tap('#btnHint'); await idle()
        # Kette Ficus
        await verb('flasche', 'take')
        await go('Left'); assert await scene() == 'regal'
        await use('flasche_leer', 'waschbecken')
        # Otter zuerst tränken: Flasche muss zurückkommen
        await use('flasche_voll', 'otter'); assert 'flasche_leer' in await inv(), await inv()
        await use('flasche_leer', 'waschbecken')
        await pg.screenshot(path=f'{OUT}/03_regal.png')
        await go('Right'); assert await scene() == 'fenster'
        await use('flasche_voll', 'ficus')
        assert 'zettel_gruen' in await inv(), await inv()
        # Kette Stundenplan
        await go('Left'); await verb('papierspender', 'take')
        await go('Right'); await tap('#scene [data-id="stundenplan"]'); await idle()
        await pg.screenshot(path=f'{OUT}/04_plan.png')
        await use('karte_ferien', 'luecke')
        assert 'zettel_gelb' in await inv()
        await tap('#btnBack'); await idle()
        # Kette Smartboard
        await go('Right'); assert await scene() == 'tuer'
        await verb('papierkorb', 'take'); await use('stecker', 'smartboard')
        await pg.screenshot(path=f'{OUT}/05_tuer_board_an.png')
        await tap('.boardon'); await idle(); assert await scene() == 'board'
        await pg.screenshot(path=f'{OUT}/06_board.png')
        # falsche Karte zuerst
        await tap('[data-card="3"]'); await tap('[data-rung="0"]'); await idle()
        for i in range(4):
            await tap(f'[data-card="{i}"]'); await tap(f'[data-rung="{i}"]'); await idle()
        assert 'zettel_blau' in await inv(), await inv()
        await pg.screenshot(path=f'{OUT}/07_board_fertig.png')
        await tap('#btnBack'); await idle()
        # Kette Globus + Easter Egg
        await go('Right'); assert await scene() == 'regal'
        await verb('regal_rechts', 'take'); await verb('sitzecke', 'use')
        await verb('otter', 'talk')
        await tap('#scene [data-id="globus"]'); await idle(); assert await scene() == 'globus'
        await pg.wait_for_timeout(1200)
        await pg.screenshot(path=f'{OUT}/08_globus.png')
        await pg.evaluate('window.__globe._faceTarget()')
        await pg.wait_for_timeout(1500)
        print('facing', await pg.evaluate('window.__globe._facing()'))
        await idle()
        await pg.screenshot(path=f'{OUT}/09_globus_lappland.png')
        assert 'zettel_rot' in await inv(), await inv()
        await tap('#btnBack'); await idle()
        assert 'gloeckchen' in await inv()
        # Lichterkette
        await go('Right'); await use('gluehbirne', 'lichterkette')
        await pg.screenshot(path=f'{OUT}/10_lichter.png')
        # Pult
        await tap('#scene [data-id="pult"]'); await idle()
        await tap('.lock .open'); await idle()   # falscher Code
        for w, n in [(0, 2), (1, 1), (2, 5), (3, 3)]:
            for _ in range(n): await tap(f'[data-wheel="{w}"] b')
        await pg.screenshot(path=f'{OUT}/11_pult.png')
        await tap('.lock .open'); await idle()
        assert await scene() == 'fenster'
        await pg.screenshot(path=f'{OUT}/12_wichtel_schluessel.png')
        await use('gloeckchen', 'wichtel'); assert 'schluessel' in await inv()
        await go('Right'); await use('schluessel', 'tuer')
        await pg.wait_for_timeout(4000); await idle()
        await pg.screenshot(path=f'{OUT}/13_ende.png')
        end = await pg.evaluate("document.querySelector('.endcard')?.innerText")
        print('ENDE:', end)
        print('\n'.join(l for l in logs if 'error' in l.lower() or 'PAGEERROR' in l) or 'keine Fehler')
        await b.close()
try: asyncio.run(main())
finally: srv.terminate()
