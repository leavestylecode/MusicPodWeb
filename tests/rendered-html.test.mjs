import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";
import { buildIndexNowPayload, INDEXNOW_KEY, INDEXNOW_KEY_LOCATION } from "../lib/indexnow.mjs";

let workerPromise;

async function getWorker() {
  workerPromise ??= import(new URL(`../dist/server/index.js?test=${process.pid}-${Date.now()}`, import.meta.url)).then(
    ({ default: worker }) => worker,
  );
  return workerPromise;
}

async function render(pathname = "/en", requestHeaders = {}) {
  const worker = await getWorker();

  return worker.fetch(
    new Request(`https://musicpod.example${pathname}`, {
      headers: { accept: "text/html", ...requestHeaders },
      redirect: "manual",
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the international English product page", async () => {
  const response = await render("/en");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<html lang="en">/);
  assert.match(html, /<title>MusicPod — Retro iPod Music Player for iPhone<\/title>/);
  assert.match(html, /id="hero-title"><span>Your music<\/span>.*?<span>In your hands<\/span><\/h1>/);
  assert.match(html, /class="site-shell product-page"/);
  assert.match(html, /Sunset Radio playing above the black click wheel/);
  assert.doesNotMatch(html, /mp-phone|mp-demo-link|Try the wheel/);
  assert.match(html, /No account or subscription required/);
  assert.match(html, /optional in-app purchases/);
  assert.match(html, /Turn to browse. Press to choose./);
  assert.match(html, /Download MusicPod\./);
  assert.match(html, /Download on the/);
  assert.match(html, /app-store-badge-artwork/);
  assert.match(html, /href="https:\/\/apps\.apple\.com\/us\/app\/musicpod-classic-music-player\/id6784645886"/);
  assert.doesNotMatch(html, /href="\/en\/reward"|Lifetime reward/);
  assert.deepEqual(
    [...html.matchAll(/<section\b[^>]*\bid="([^"]+)"/g)].map((match) => match[1]),
    ["top", "music-sources", "experience", "personalize", "faq", "availability"],
  );
  assert.match(html, /id="library-title">Music sources<\/h2>/);
  assert.match(html, /Apple Music <span[^>]*>Recommended<\/span>/);
  assert.match(html, /best listening experience in MusicPod/);
  assert.match(html, /Development Mode.*full API access/);
  assert.match(html, /Playback requires the Spotify app and Spotify Premium/);
  assert.match(html, /offline listening, with synced lyrics from LRC files/);
  assert.doesNotMatch(html, /hero-reward-button|mp-hero-meta|mp-gestures/);
  assert.doesNotMatch(html, /reward-promo/);
  assert.match(html, /class="theme-menu"/);
  assert.match(html, /id="musicpod-theme"/);
  assert.match(html, /app-icon-dark\.png/);
  assert.match(html, /data-musicpod-theme-icon/);
  assert.match(html, /rel="icon" type="image\/png"/);
  assert.match(html, /rel="shortcut icon" type="image\/png"/);
  assert.match(html, /brand-icon-dark/);
  assert.match(html, /Skip to content/);
  assert.doesNotMatch(html, /wheel-demo|cover-flow-showcase|strands-showcase|personalization-showcase/);
  assert.match(html, /application\/ld\+json/);
  assert.match(html, /href="https:\/\/www\.leavestyle\.com\/(?:en)?"/);
  assert.match(html, /Leavestylecode/);
  assert.match(html, /href="\/en\/privacy"/);
  assert.match(html, /href="\/en\/ipod-music"/);
  assert.match(html, /href="\/en\/apple-music-ipod"/);
  assert.match(html, /href="\/en\/offline-music-player"/);
  assert.match(html, /href="\/en\/cover-flow"/);
  assert.match(html, /href="\/zh-cn"/);
  assert.match(html, /hreflang="fr"/i);
  assert.match(html, /name="robots" content="index, follow"/i);
  assert.match(html, /name="apple-itunes-app" content="app-id=6784645886"/i);
  assert.match(html, /name="googlebot" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"/i);
  assert.match(html, /rel="manifest" href="https:\/\/www\.musicpod\.app\/manifest\.webmanifest"/i);
  assert.match(html, /https?:\/\/[^\"]+\/og\.png/);
  assert.match(html, /"@type":"WebSite"/);
  assert.match(html, /"@type":"WebPage"/);
  assert.match(html, /"@type":"SoftwareApplication"/);
  assert.match(html, /"@type":"SpeakableSpecification"/);
  assert.match(html, /"@type":"FAQPage"/);
  assert.match(html, /"featureList"/);
  assert.match(html, /"offers":\{"@type":"Offer","price":"0"/);
  assert.doesNotMatch(html, /"aggregateRating"|"ratingValue"|"ratingCount"/);
  assert.match(html, /"downloadUrl":"https:\/\/apps\.apple\.com\/us\/app\/[^"]+"/);
  assert.match(html, /"sameAs":"https:\/\/apps\.apple\.com\/us\/app\/[^"]+"/);
  assert.match(response.headers.get("link") ?? "", /https:\/\/www\.musicpod\.app\/llms\.txt>; rel="describedby"; type="text\/markdown"/);
  assert.match(html, /id="faq"/);
  assert.match(html, /<h2 id="faq-title">FAQ<\/h2>/);
  assert.equal((html.match(/<details class="faq-item"/g) ?? []).length, 6);
  assert.doesNotMatch(html, /What is MusicPod\?|Is there an iPod app for iPhone\?/);
  assert.match(html, /Is MusicPod free\?/);
  assert.match(html, /Does MusicPod need an account\?/);
  assert.match(html, /Which local audio formats are supported\?/);
  assert.match(html, /Which iPhones are supported\?/);
  assert.match(html, /Does MusicPod work with Apple Music and Spotify\?/);
  assert.match(html, /Can I import local music to iPhone without a computer\?/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton|\/_vinext\/image/i);
});

test("provides appearance and language controls in the shared navigation", async () => {
  for (const path of ["/zh-cn", "/zh-cn/ipod-music", "/zh-cn/privacy", "/zh-cn/reward"]) {
    const html = await (await render(path)).text();
    const header = html.match(/<header\b[^>]*>([\s\S]*?)<\/header>/)?.[1] ?? "";
    const footer = html.match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/)?.[1] ?? "";
    const nav = header.match(/<nav\b[^>]*>([\s\S]*?)<\/nav>/)?.[1] ?? "";
    const links = [...nav.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map((match) => match[1]);
    const locales = ["en", "zh-cn", "zh-tw", "ja", "ko", "es", "fr", "de", "pt-br"];
    const suffix = path.slice("/zh-cn".length);

    assert.deepEqual(links, ["/zh-cn", ...locales.map((locale) => `/${locale}${suffix}`)], path);
    assert.equal((nav.match(/class="theme-menu"/g) ?? []).length, 1, path);
    assert.equal((nav.match(/class="language-menu"/g) ?? []).length, 1, path);
    assert.equal((nav.match(/<button\b/g) ?? []).length, 3, path);
    assert.doesNotMatch(footer, /site-preferences/, path);
    if (path === "/zh-cn" || path === "/zh-cn/privacy") {
      assert.match(footer, /href="\/zh-cn\/ipod-music"[^>]*>使用指南<\/a>/, path);
    }
  }
});

test("server-renders the localized share reward page", async () => {
  const response = await render("/zh-cn/reward");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /<title>分享送终身会员 — MusicPod<\/title>/);
  assert.match(html, /在小红书或 X/);
  assert.match(html, /分享体验/);
  assert.match(html, /终身/);
  assert.match(html, /会员/);
  assert.match(html, /reward-title-accent share/);
  assert.match(html, /reward-title-accent lifetime/);
  assert.match(html, /粘贴分享文案或链接/);
  assert.match(html, /class="reward-share-textarea"/);
  assert.match(html, /https:\/\/xhslink\.com/);
  assert.match(html, /验证并领取/);
  assert.doesNotMatch(html, /五星好评|拖入截图|直接领取|action=write-review/);
  assert.match(html, /href="https:\/\/apps\.apple\.com\/cn\/app\/musicpod-[^"]+\/id6784645886"/);
  assert.match(html, /rel="canonical" href="https:\/\/www\.musicpod\.app\/zh-cn\/reward"/);
  assert.match(html, /name="robots" content="noindex, nofollow"/i);
  assert.match(html, /property="og:image" content="https:\/\/www\.musicpod\.app\/og\.png"/i);
});

test("server-renders the localized iPod music guide", async () => {
  const enResponse = await render("/en/ipod-music");
  assert.equal(enResponse.status, 200);

  const html = await enResponse.text();
  assert.match(html, /<html lang="en">/);
  assert.match(html, /<title>MusicPod Guide — Import Music, Apple Music &amp; Click Wheel<\/title>/);
  assert.match(html, /id="ipod-music-title">MusicPod guide<\/h1>/);
  assert.match(html, /rel="canonical" href="https:\/\/www\.musicpod\.app\/en\/ipod-music"/);
  assert.match(html, /hreflang="fr"/i);
  assert.match(html, /"@type":"WebPage"/);
  assert.match(html, /"@type":"TechArticle"/);
  assert.match(html, /"@type":"HowTo"/);
  assert.match(html, /"@type":"HowToStep"/);
  assert.match(html, /"@type":"BreadcrumbList"/);
  assert.match(html, /property="og:type" content="article"/i);
  assert.match(html, /property="article:published_time" content="2026-09-17T00:00:00Z"/i);
  assert.match(html, /property="article:modified_time" content="2026-11-30T00:00:00Z"/i);
  assert.match(html, /<time dateTime="2026-11-30">/i);
  assert.match(html, /href="\/en\/apple-music-ipod"/);
  assert.match(html, /href="\/en\/offline-music-player"/);
  assert.match(html, /href="\/en\/cover-flow"/);
  assert.match(html, /class="privacy-intro"/);
  assert.match(html, /class="privacy-toc guide-toc"/);
  assert.match(html, /href="#import-local-music"/);
  assert.match(html, /app-store-badge-artwork/);
  assert.doesNotMatch(html, /"@type":"FAQPage"/);
  assert.match(html, /How to import local music/);
  assert.match(html, /Choose Files/);
  assert.match(html, /FLAC/);
  assert.match(html, /class="guide-steps"/);
  assert.match(html, /href="https:\/\/apps\.apple\.com\/us\/app\/[^"]+"/);
  assert.match(html, /<a\b(?=[^>]*aria-label="MusicPod home")(?=[^>]*href="\/en")[^>]*>/);

  const zhResponse = await render("/zh-cn/ipod-music");
  assert.equal(zhResponse.status, 200);

  const zhHtml = await zhResponse.text();
  assert.match(zhHtml, /<title>MusicPod 使用指南：导入音乐、Apple Music 与转盘操作<\/title>/);
  assert.match(zhHtml, /id="ipod-music-title">使用指南<\/h1>/);
  assert.match(zhHtml, /rel="canonical" href="https:\/\/www\.musicpod\.app\/zh-cn\/ipod-music"/);
});

test("renders a branded 404 page for unknown routes", async () => {
  const expectations = ["/xyz", "/en/unknown", "/en/privacy/extra"];

  await Promise.all(expectations.map(async (pathname) => {
    const response = await render(pathname);
    assert.equal(response.status, 404, pathname);

    const html = await response.text();
    assert.match(html, /This page could not be found\./, pathname);
    assert.match(html, /Back to MusicPod/, pathname);
    assert.match(html, /not-found-shell/, pathname);
  }));
});

test("submits the pasted share text to the reward API", async () => {
  const source = await readFile(new URL("../app/ShareReward.tsx", import.meta.url), "utf8");
  assert.match(source, /fetch\("\/api\/reward\/claim"/);
  assert.match(source, /JSON\.stringify\(\{ shareText \}\)/);
  assert.match(source, /className="reward-share-textarea"/);
  assert.match(source, /role="alert"/);
  assert.match(source, /alreadyClaimed/);
  assert.match(source, /\{reward\.redemptionUrl\}<span aria-hidden="true">↗<\/span>/);
  assert.doesNotMatch(source, /type="file"|onDrop|dataTransfer|detectSelectedStars|claimDirectly/i);
});

test("ships localized HTML and metadata for every supported market", async () => {
  const expectations = [
    ["/zh-cn", "zh-CN", "回到手中"],
    ["/zh-tw", "zh-TW", "回到手中"],
    ["/ja", "ja", "その手に"],
    ["/ko", "ko", "내 손안에"],
    ["/es", "es", "En tus manos"],
    ["/fr", "fr", "À portée de main"],
    ["/de", "de", "In deiner Hand"],
    ["/pt-br", "pt-BR", "Nas suas mãos"],
  ];

  await Promise.all(expectations.map(async ([pathname, htmlLang, phrase]) => {
    const response = await render(pathname);
    assert.equal(response.status, 200, pathname);
    const html = await response.text();
    assert.match(html, new RegExp(`<html lang="${htmlLang}">`), pathname);
    assert.match(html, new RegExp(phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), pathname);
    assert.match(html, new RegExp(`rel="canonical" href="https://www\\.musicpod\\.app${pathname}"`), pathname);
  }));
});

test("publishes a localized, launch-ready privacy policy", async () => {
  const expectations = [
    ["/en/privacy", "Privacy Policy — MusicPod", "Your music stays yours."],
    ["/zh-cn/privacy", "隐私政策 — MusicPod", "你的音乐 始终属于你"],
    ["/zh-tw/privacy", "隱私權政策 — MusicPod", "你的音樂 始終屬於你"],
    ["/ja/privacy", "プライバシーポリシー — MusicPod", "あなたの音楽は、あなたのもの。"],
    ["/ko/privacy", "개인정보 처리방침 — MusicPod", "내 음악은 언제나 나의 것."],
    ["/es/privacy", "Política de privacidad — MusicPod", "Tu música sigue siendo tuya."],
    ["/fr/privacy", "Politique de confidentialité — MusicPod", "Votre musique reste la vôtre."],
    ["/de/privacy", "Datenschutzerklärung — MusicPod", "Deine Musik bleibt deine."],
    ["/pt-br/privacy", "Política de Privacidade — MusicPod", "Sua música continua sendo sua."],
  ];

  await Promise.all(expectations.map(async ([pathname, title, heading]) => {
    const response = await render(pathname);
    assert.equal(response.status, 200, pathname);
    const html = await response.text();
    assert.match(html, new RegExp(`<title>${title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}</title>`), pathname);
    assert.match(html, new RegExp(heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), pathname);
    assert.match(html, new RegExp(`rel="canonical" href="https://www\\.musicpod\\.app${pathname}"`), pathname);
    assert.match(html, /leavestyle101@gmail\.com/, pathname);
    assert.match(html, /application\/ld\+json/, pathname);
    assert.match(html, /href="https:\/\/www\.leavestyle\.com\/(?:en)?"/, pathname);
  }));

  const english = await (await render("/en/privacy")).text();
  assert.match(english, /No MusicPod account/);
  assert.match(english, /MusicPod does not sell or rent personal information/);
  assert.match(english, /Apple Music &amp; Privacy/);
  assert.match(english, /Spotify Privacy Policy/);
  assert.match(english, /Vercel Privacy Notice/);
  assert.match(english, /hosted directly on musicpod\.app/);
  assert.doesNotMatch(english, /loaded from an Apple domain/);
  assert.match(english, /href="\/en\/ipod-music"/);
  assert.match(english, /href="\/zh-cn\/privacy"/);
  assert.match(english, /musicpod_locale/);
  assert.match(english, /musicpod-theme/);
});

test("keeps product and guide SEO consistent across all nine languages", async () => {
  const languages = [
    ["en", "en"], ["zh-cn", "zh-CN"], ["zh-tw", "zh-TW"],
    ["ja", "ja"], ["ko", "ko"], ["es", "es"], ["fr", "fr"],
    ["de", "de"], ["pt-br", "pt-BR"],
  ];
  const sectionIds = ["get-started", "import-local-music", "apple-music", "spotify", "click-wheel", "cover-flow"];
  const titles = new Set();
  const descriptions = new Set();

  await Promise.all(languages.map(async ([locale, language]) => {
    const home = `/${locale}`;
    const guide = `${home}/ipod-music`;
    const [homeResponse, guideResponse] = await Promise.all([render(home), render(guide)]);
    assert.equal(homeResponse.status, 200, home);
    assert.equal(guideResponse.status, 200, guide);
    const [homeHtml, guideHtml] = await Promise.all([homeResponse.text(), guideResponse.text()]);

    for (const [pathname, html] of [[home, homeHtml], [guide, guideHtml]]) {
      assert.equal((html.match(/<h1\b/g) ?? []).length, 1, pathname);
      assert.ok(html.includes(`<html lang="${language}">`), pathname);
      assert.ok(html.includes(`rel="canonical" href="https://www.musicpod.app${pathname}"`), pathname);
      assert.match(html, /name="robots" content="index, follow"/i, pathname);
      assert.doesNotMatch(html, /name="robots" content="[^"]*noindex/i, pathname);
      assert.equal((html.match(/<link rel="alternate"/gi) ?? []).length, 10, pathname);
      const title = html.match(/<title>(.*?)<\/title>/)?.[1];
      const description = html.match(/name="description" content="([^"]+)"/)?.[1];
      assert.ok(title && description, pathname);
      assert.ok(!titles.has(title), `Unique title: ${pathname}`);
      assert.ok(!descriptions.has(description), `Unique description: ${pathname}`);
      titles.add(title);
      descriptions.add(description);
      const graphs = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
        .flatMap((match) => JSON.parse(match[1])["@graph"]);
      assert.ok(graphs.length > 0, pathname);
      for (const [otherLocale, otherLanguage] of [...languages, ["en", "x-default"]]) {
        const suffix = pathname === guide ? "/ipod-music" : "";
        assert.ok(html.toLowerCase().includes(`hreflang="${otherLanguage}" href="https://www.musicpod.app/${otherLocale}${suffix}"`.toLowerCase()), pathname);
      }
      if (pathname === home) {
        const app = graphs.find((entry) => entry["@type"] === "SoftwareApplication");
        const faq = graphs.find((entry) => entry["@type"] === "FAQPage");
        assert.equal(app?.url, `https://www.musicpod.app${home}`, home);
        assert.equal(app?.inLanguage, language, home);
        assert.equal(app?.dateModified, "2026-11-30T00:00:00Z", home);
        assert.equal(app?.screenshot, `https://www.musicpod.app/product/captures/${locale}/classic.webp`, home);
        assert.equal(app?.offers.price, "0", home);
        assert.equal(app?.isAccessibleForFree, true, home);
        assert.equal(app?.applicationSubCategory, "MusicPlayer", home);
        assert.ok(app.featureList.includes("Apple Music"), home);
        assert.ok(app.featureList.includes("Spotify"), home);
        assert.ok(app.featureList.some((item) => item.includes("FLAC")), home);
        assert.equal(app.aggregateRating, undefined, home);
        assert.equal(faq?.inLanguage, language, home);
        assert.equal(faq?.mainEntity?.length, 6, home);
      } else {
        const article = graphs.find((entry) => entry["@type"] === "TechArticle");
        const howTos = graphs.filter((entry) => entry["@type"] === "HowTo");
        assert.ok(graphs.every((entry) => entry["@type"] !== "FAQPage"), guide);
        assert.equal(article?.inLanguage, language, guide);
        assert.equal(article?.datePublished, "2026-09-17T00:00:00Z", guide);
        assert.equal(article?.dateModified, "2026-11-30T00:00:00Z", guide);
        assert.equal(howTos.length, 3, guide);
      }
    }

    const sources = homeHtml.match(/<section\b[^>]*id="music-sources"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? "";
    assert.match(sources, /<\/h2>\s*<div class="mp-sources">/, home);
    assert.equal((homeHtml.match(/class="mp-source"/g) ?? []).length, 3, home);
    assert.match(sources, /Apple Music <span[^>]*>[^<]+<\/span>/, home);
    assert.match(sources, /Spotify <span[^>]*>Beta<\/span>/, home);
    const limit = sources.match(/id="spotify-limit"[^>]*>(.*?)<\/p>/s)?.[1].replace(/<[^>]+>/g, "").trim() ?? "";
    assert.match(limit, /Spotify/, home);
    assert.match(limit, /API/, home);
    assert.ok(guideHtml.includes(limit), guide);
    if (locale === "zh-cn") {
      assert.match(sources, /Apple Music <span[^>]*>推荐<\/span>/);
      assert.match(sources, /聆听体验最佳/);
      assert.match(limit, /开发者模式.*尚未获得完整的 API 授权.*暂时无法解除/);
    }
    const footer = homeHtml.match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/)?.[1] ?? "";
    assert.ok(footer.includes('<a href="https://ipip.fyi/apps/musicpod?ref=badge"><img src="https://ipip.fyi/badge/musicpod.svg" alt="MusicPod on iPip" width="220" height="56"></a>'), home);
    assert.equal((footer.match(/href="https:\/\/saascity\.io"/g) ?? []).length, 1, home);
    const saasCity = footer.match(/<a href="https:\/\/saascity\.io" target="_blank" rel="noopener">([\s\S]*?)<\/a>/)?.[1] ?? "";
    for (const theme of ["light", "dark"]) {
      assert.ok(saasCity.includes(`src="https://saascity.io/badges/featured-${theme}.svg" alt="Featured on SaaSCity" width="150" height="54"`), home);
    }
    assert.ok(!homeHtml.includes(`href="${home}/reward"`), home);
    assert.ok(homeHtml.includes(`href="${guide}"`), home);
    assert.deepEqual([...guideHtml.matchAll(/class="privacy-section" id="([^"]+)"/g)].map((match) => match[1]), sectionIds, guide);
    assert.equal((guideHtml.match(/class="guide-steps"/g) ?? []).length, 3, guide);
    const hero = homeHtml.match(/<section[^>]+class="mp-hero"[^>]*>([\s\S]*?)<\/section>/)?.[1];
    assert.ok(hero, home);
    assert.equal((hero.match(/<a\b/g) ?? []).length, 1, home);
    assert.match(hero, /href="https:\/\/apps\.apple\.com\//, home);
    for (const appearance of ["black", "white"]) {
      const badge = `/product/app-store/${locale}-${appearance}.svg`;
      assert.ok(homeHtml.includes(badge), badge);
      await access(new URL(`../public${badge}`, import.meta.url));
    }
    for (const asset of ["player-in-hand.webp", "player-in-hand-mobile.webp"]) {
      assert.ok(hero.includes(`/product/studio/${asset}`), asset);
      await access(new URL(`../public/product/studio/${asset}`, import.meta.url));
    }
    for (const scene of ["home", "cover-flow", "immersive", "theme"]) {
      const src = `/product/captures/${locale}/${scene}.webp`;
      assert.ok(homeHtml.includes(`src="${src}"`), src);
      await access(new URL(`../public${src}`, import.meta.url));
    }
    assert.ok(guideHtml.includes(`src="/product/captures/${locale}/home.webp"`), guide);
  }));
});

test("selects a locale from browser preferences and remembers an explicit choice", async () => {
  const french = await render("/", { "accept-language": "fr-FR,fr;q=0.9,en;q=0.8" });
  assert.equal(french.status, 307);
  assert.equal(french.headers.get("location"), "https://musicpod.example/fr");

  const remembered = await render("/", {
    "accept-language": "fr-FR,fr;q=0.9",
    cookie: "musicpod_locale=de",
  });
  assert.equal(remembered.status, 307);
  assert.equal(remembered.headers.get("location"), "https://musicpod.example/de");

  const privacyFrench = await render("/privacy", {
    "accept-language": "fr-FR,fr;q=0.9,en;q=0.8",
  });
  assert.equal(privacyFrench.status, 307);
  assert.equal(privacyFrench.headers.get("location"), "https://musicpod.example/fr/privacy");

  const guideJapanese = await render("/ipod-music", {
    "accept-language": "ja-JP,ja;q=0.9,en;q=0.8",
  });
  assert.equal(guideJapanese.status, 307);
  assert.equal(guideJapanese.headers.get("location"), "https://musicpod.example/ja/ipod-music");

  for (const [route, acceptLanguage, expectedLocale] of [
    ["/apple-music-ipod", "zh-CN,zh;q=0.9", "zh-cn"],
    ["/offline-music-player", "ko-KR,ko;q=0.9", "ko"],
    ["/cover-flow", "de-DE,de;q=0.9", "de"],
  ]) {
    const redirected = await render(route, { "accept-language": acceptLanguage });
    assert.equal(redirected.status, 307, route);
    assert.equal(redirected.headers.get("location"), `https://musicpod.example/${expectedLocale}${route}`, route);
  }
});

test("server-renders all high-intent SEO topic pages across all nine languages", async () => {
  const languages = [
    ["en", "en"], ["zh-cn", "zh-CN"], ["zh-tw", "zh-TW"],
    ["ja", "ja"], ["ko", "ko"], ["es", "es"], ["fr", "fr"],
    ["de", "de"], ["pt-br", "pt-BR"],
  ];
  const slugs = ["apple-music-ipod", "offline-music-player", "cover-flow"];
  const titles = new Set();
  const descriptions = new Set();

  await Promise.all(
    slugs.flatMap((slug) =>
      languages.map(async ([locale, language]) => {
        const pathname = `/${locale}/${slug}`;
        const response = await render(pathname);
        assert.equal(response.status, 200, pathname);
        const html = await response.text();

        assert.equal((html.match(/<h1\b/g) ?? []).length, 1, pathname);
        assert.ok(html.includes(`<html lang="${language}">`), pathname);
        assert.ok(html.includes(`rel="canonical" href="https://www.musicpod.app${pathname}"`), pathname);
        assert.match(html, /name="robots" content="index, follow"/i, pathname);
        assert.equal((html.match(/<link rel="alternate"/gi) ?? []).length, 10, pathname);
        assert.match(html, /property="article:published_time" content="2026-11-30T00:00:00Z"/i, pathname);
        assert.match(html, /property="article:modified_time" content="2026-11-30T00:00:00Z"/i, pathname);
        assert.match(html, /class="guide-comparison"/, pathname);
        if (slug === "apple-music-ipod") {
          const spotify = html.match(/<section[^>]*id="spotify">([\s\S]*?)<\/section>/)?.[1] ?? "";
          assert.match(spotify, /Beta<\/span>/, pathname);
          assert.match(spotify, /API/, pathname);
        }
        assert.match(html, /class="guide-related-grid"/, pathname);
        assert.equal((html.match(/<details class="faq-item"/g) ?? []).length, 3, pathname);

        const title = html.match(/<title>(.*?)<\/title>/)?.[1];
        const description = html.match(/name="description" content="([^"]+)"/)?.[1];
        assert.ok(title && description, pathname);
        assert.ok(!titles.has(title), `Unique topic title: ${pathname}`);
        assert.ok(!descriptions.has(description), `Unique topic description: ${pathname}`);
        titles.add(title);
        descriptions.add(description);

        const graphs = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
          .flatMap((match) => JSON.parse(match[1])["@graph"]);
        const webPage = graphs.find((entry) => entry["@type"] === "WebPage");
        const article = graphs.find((entry) => entry["@type"] === "TechArticle");
        const faq = graphs.find((entry) => entry["@type"] === "FAQPage");
        const howTos = graphs.filter((entry) => entry["@type"] === "HowTo");

        assert.equal(article?.inLanguage, language, pathname);
        assert.equal(article?.datePublished, "2026-11-30T00:00:00Z", pathname);
        assert.equal(article?.dateModified, "2026-11-30T00:00:00Z", pathname);
        assert.equal(webPage?.breadcrumb?.itemListElement?.length, 3, pathname);
        assert.equal(faq?.mainEntity?.length, 3, pathname);
        assert.ok(howTos.length >= 1, pathname);
      }),
    ),
  );
});

test("publishes GEO discovery endpoints for AI search engines", async () => {
  const [llmsResponse, llmsFullResponse] = await Promise.all([
    render("/llms.txt", { accept: "text/markdown" }),
    render("/llms-full.txt", { accept: "text/markdown" }),
  ]);

  assert.equal(llmsResponse.status, 200);
  assert.equal(llmsFullResponse.status, 200);
  assert.match(llmsResponse.headers.get("content-type") ?? "", /^text\/markdown\b/i);
  assert.match(llmsFullResponse.headers.get("content-type") ?? "", /^text\/markdown\b/i);

  const [llms, llmsFull] = await Promise.all([llmsResponse.text(), llmsFullResponse.text()]);
  assert.match(llms, /^# MusicPod/m);
  assert.match(llms, /6784645886/);
  assert.match(llms, /Leavestylecode/);
  assert.match(llms, /FLAC/);
  assert.match(llms, /LRC/);
  assert.match(llms, /https:\/\/www\.musicpod\.app\/en\/ipod-music/);
  assert.match(llms, /https:\/\/www\.musicpod\.app\/en\/apple-music-ipod/);
  assert.match(llms, /https:\/\/www\.musicpod\.app\/en\/offline-music-player/);
  assert.match(llms, /https:\/\/www\.musicpod\.app\/en\/cover-flow/);
  assert.match(llms, /https:\/\/www\.musicpod\.app\/zh-cn/);
  assert.match(llms, /https:\/\/www\.musicpod\.app\/llms-full\.txt/);
  assert.doesNotMatch(llms, /\/reward\b/);

  assert.match(llmsFull, /## 2\. Music Sources & Compatibility Matrix/);
  assert.match(llmsFull, /Apple Music/);
  assert.match(llmsFull, /Spotify/);
  assert.match(llmsFull, /NCM, QMC, KGM/);
  assert.match(llmsFull, /中文核心信息与使用指南/);
  assert.match(llmsFull, /https:\/\/www\.musicpod\.app\/pt-br\/ipod-music/);
  assert.match(llmsFull, /https:\/\/www\.musicpod\.app\/zh-cn\/offline-music-player/);
  assert.doesNotMatch(llmsFull, /\/reward\b/);

  const keyFile = (await readFile(new URL(`../public/${INDEXNOW_KEY}.txt`, import.meta.url), "utf8")).trim();
  assert.equal(keyFile, INDEXNOW_KEY);
  const indexNow = buildIndexNowPayload();
  assert.equal(indexNow.keyLocation, INDEXNOW_KEY_LOCATION);
  assert.equal(indexNow.urlList.length, 54);
  assert.ok(indexNow.urlList.every((url) => !url.includes("/reward")));
});

test("publishes international discovery metadata", async () => {
  const [sitemapResponse, robotsResponse, manifestResponse] = await Promise.all([
    render("/sitemap.xml"),
    render("/robots.txt"),
    render("/manifest.webmanifest"),
  ]);
  assert.equal(sitemapResponse.status, 200);
  assert.equal(robotsResponse.status, 200);
  assert.equal(manifestResponse.status, 200);

  const [sitemap, robots, manifest] = await Promise.all([
    sitemapResponse.text(),
    robotsResponse.text(),
    manifestResponse.text(),
  ]);
  assert.match(sitemap, /https:\/\/www\.musicpod\.app\/en/);
  assert.match(sitemap, /https:\/\/www\.musicpod\.app\/en\/privacy/);
  assert.match(sitemap, /https:\/\/www\.musicpod\.app\/en\/ipod-music/);
  assert.match(sitemap, /https:\/\/www\.musicpod\.app\/en\/apple-music-ipod/);
  assert.match(sitemap, /https:\/\/www\.musicpod\.app\/en\/offline-music-player/);
  assert.match(sitemap, /https:\/\/www\.musicpod\.app\/en\/cover-flow/);
  assert.match(sitemap, /https:\/\/www\.musicpod\.app\/pt-br\/ipod-music/);
  assert.match(sitemap, /https:\/\/www\.musicpod\.app\/pt-br\/cover-flow/);
  assert.match(sitemap, /https:\/\/www\.musicpod\.app\/pt-br/);
  assert.match(sitemap, /https:\/\/www\.musicpod\.app\/pt-br\/privacy/);
  assert.match(sitemap, /https:\/\/www\.musicpod\.app\/zh-cn\/privacy/);
  assert.equal((sitemap.match(/<loc>/g) ?? []).length, 54);
  assert.doesNotMatch(sitemap, /reward/);
  assert.match(sitemap, /hreflang="ja"/);
  assert.match(sitemap, /hreflang="x-default"/);
  assert.match(sitemap, /<lastmod>2026-11-30T00:00:00\.000Z<\/lastmod>/);
  assert.match(robots, /Sitemap: https:\/\/www\.musicpod\.app\/sitemap\.xml/i);
  assert.match(robots, /Host: https:\/\/www\.musicpod\.app\//i);
  assert.match(robots, /User-Agent: OAI-SearchBot/i);
  assert.match(robots, /User-Agent: PerplexityBot/i);
  assert.match(robots, /User-Agent: ClaudeBot/i);
  assert.match(robots, /User-Agent: Google-Extended/i);
  assert.match(robots, /Disallow: \/api\//i);
  assert.match(manifestResponse.headers.get("content-type") ?? "", /^application\/manifest\+json\b/i);
  const parsedManifest = JSON.parse(manifest);
  assert.equal(parsedManifest.short_name, "MusicPod");
  assert.equal(parsedManifest.start_url, "/");
});

test("ships the product media, internationalization source, and image sizing guard", async () => {
  const assets = [
    "../public/app-icon.png",
    "../public/app-icon-dark.png",
    "../public/og.png",
    "../public/product/sources/apple-music.png",
    "../public/product/sources/spotify.svg",
  ];

  await Promise.all(assets.map((asset) => access(new URL(asset, import.meta.url))));

  const [page, privacyPage, structuredDataModule, styles, appStoreBadge, brandIcon, themeToggle, themeScript, dictionaries, privacyDictionaries, packageJson] = await Promise.all([
    readFile(new URL("../app/[locale]/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/[locale]/privacy/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../lib/structured-data.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../app/AppStoreBadge.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/BrandIcon.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/ThemeToggle.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/ThemeScript.tsx", import.meta.url), "utf8"),
    readFile(new URL("../lib/dictionaries.ts", import.meta.url), "utf8"),
    readFile(new URL("../lib/privacy-dictionaries.ts", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(page, /footer\.privacy/);
  assert.match(privacyPage, /privacyPolicyConfig/);
  assert.doesNotMatch(privacyPage, /pathSuffix/);
  assert.match(privacyPage, /application\/ld\+json/);
  assert.match(styles, /img\s*{[^}]*height:\s*auto;/);
  assert.match(styles, /prefers-reduced-motion/);
  assert.match(styles, /:root\[data-theme="dark"\]/);
  assert.match(styles, /prefers-color-scheme:\s*dark/);
  assert.match(styles, /\.app-store-badge-image/);
  assert.match(appStoreBadge, /\/product\/app-store\//);

  assert.match(appStoreBadge, /badgeUrl\("white"\)/);
  assert.match(brandIcon, /src="\/app-icon-dark\.png"/);
  assert.match(styles, /html\[data-theme="dark"\] \.brand-icon-dark/);
  assert.doesNotMatch(styles, /\.mantra|\.wheel-section|\.story-grid|\.spotlight-card/);
  assert.match(themeToggle, /matchMedia\("\(prefers-color-scheme: dark\)"\)/);
  assert.match(themeToggle, /link\[data-musicpod-theme-icon\]/);
  assert.match(themeToggle, /resolved === "dark" \? "\/app-icon-dark\.png" : "\/app-icon\.png"/);
  assert.match(themeToggle, /localStorage\.(setItem|removeItem)/);
  assert.match(themeToggle, /"system" \| "light" \| "dark"/);
  assert.match(themeScript, /dataset\.theme/);
  assert.match(themeScript, /syncThemeIcons/);
  assert.match(themeScript, /DOMContentLoaded/);
  assert.match(themeScript, /musicpod-theme/);
  assert.match(structuredDataModule, /iOS 17 or later/);
  assert.match(dictionaries, /iOS 17/);
  assert.match(dictionaries, /Choose a color/);
  assert.match(dictionaries, /"pt-br": ptBR/);
  assert.match(privacyDictionaries, /No MusicPod account/);
  assert.match(privacyDictionaries, /Privacy email/);
  assert.match(privacyDictionaries, /"pt-br": ptBR/);
  assert.match(packageJson, /@formatjs\/intl-localematcher/);
  assert.doesNotMatch(packageJson, /react-icons/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
});
