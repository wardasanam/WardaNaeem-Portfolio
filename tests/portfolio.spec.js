import process from "node:process";
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { translations } from "../src/data/translations";
import { projects } from "../src/data/projects";

const pagesCanonical = "https://wardasanam.github.io/WardaNaeem-Portfolio/";
const testCanonical = new URL(process.env.PORTFOLIO_SITE_URL || pagesCanonical)
  .href;
const themeIds = {
  TikTok: "tiktok",
  Instagram: "instagram",
  Facebook: "facebook",
  "X / Twitter": "twitter",
};

const errors = new WeakMap();
test.beforeEach(async ({ page }) => {
  errors.set(page, []);
  page.on("pageerror", (error) => errors.get(page).push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.get(page).push(message.text());
  });
});
test.afterEach(async ({ page }) => {
  expect(errors.get(page)).toEqual([]);
});

async function checkLayout(page) {
  await expect
    .poll(() =>
      page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    )
    .toBe(true);
  for (const image of await page.locator("img").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        image.evaluate(
          (element) => element.complete && element.naturalWidth > 0,
        ),
      )
      .toBe(true);
  }
}
async function language(page, lang) {
  await page
    .getByRole("button", {
      name: lang === "de" ? "DE — Deutsch" : "EN — English",
      exact: true,
    })
    .click();
  await expect(page.locator("html")).toHaveAttribute("lang", lang);
}
async function enterCreative(page, t) {
  await page.getByRole("button", { name: t.creative, exact: true }).click();
  await expect(page.getByRole("heading", { name: t.playground })).toBeVisible();
}

for (const width of [1440, 1920, 1280, 768, 390, 360]) {
  for (const lang of ["en", "de"]) {
    const t = translations[lang];
    test(`Recruiter ${width}px ${lang}: navigation, projects, images`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto("./");
      await language(page, lang);
      await expect(page.getByRole("heading", { level: 1 })).toContainText(
        t.hero1,
      );
      await expect(page.locator(".project-card")).toHaveCount(4);
      for (const project of projects) {
        const article = page.locator(".project-card").filter({
          has: page.getByRole("heading", {
            name: project.title,
            exact: true,
          }),
        });
        await expect(
          article.getByRole("link", { name: t.source }),
        ).toHaveAttribute("href", project.source);
        const demo = article.getByRole("link", { name: t.demo, exact: true });
        if (project.demo)
          await expect(demo).toHaveAttribute("href", project.demo);
        else await expect(demo).toHaveCount(0);
      }
      await expect(
        page.getByRole("button", { name: t.cv, exact: true }),
      ).toBeDisabled();
      await expect(
        page.locator('a[href="mailto:wardanaeem2@gmail.com"]'),
      ).toHaveCount(2);
      await page
        .getByRole("navigation")
        .getByRole("link", { name: t.projects, exact: true })
        .click();
      await expect(page).toHaveURL(/#projects$/);
      await checkLayout(page);
      if ([1440, 390].includes(width)) {
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.screenshot({
          path: test.info().outputPath(`after-${width}-${lang}.png`),
          fullPage: true,
        });
      }
    });

    test(`Creative ${width}px ${lang}: all four themes`, async ({ page }) => {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto("./");
      await language(page, lang);
      await enterCreative(page, t);
      await expect(page.getByText(t.demoBanner, { exact: true })).toBeVisible();
      for (const theme of ["TikTok", "Instagram", "Facebook", "X / Twitter"]) {
        await selectTheme(page, theme);
        await expect(page.locator(".creative-post")).toHaveCount(4);
        await checkLayout(page);
        if (width === 1440 && lang === "en") {
          await page.evaluate(() => window.scrollTo(0, 0));
          await page.screenshot({
            path: test.info().outputPath(`creative-${themeIds[theme]}.png`),
          });
        }
      }
      await page
        .getByRole("button", { name: t.recruiter, exact: true })
        .click();
      await expect(page.getByRole("heading", { level: 1 })).toContainText(
        t.hero1,
      );
    });
  }
}

test("Language survives reload and mode changes; browser Back returns to recruiter", async ({
  page,
}) => {
  await page.goto("./");
  await language(page, "de");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "de");
  await enterCreative(page, translations.de);
  await expect(page).toHaveURL(/mode=creative/);
  await page.goBack();
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    translations.de.hero1,
  );
  await page.goto("./?mode=creative");
  await expect(
    page.getByRole("heading", { name: translations.de.playground }),
  ).toBeVisible();
});

test("Creative bundle is lazy and homepage makes no external requests", async ({
  page,
}) => {
  const requests = [];
  page.on("request", (request) => requests.push(request.url()));
  await page.goto("./");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  expect(requests.some((url) => /CreativeView.*\.js/.test(url))).toBe(false);
  expect(
    requests.filter((url) => !url.startsWith("http://127.0.0.1:4173/")),
  ).toEqual([]);
  await enterCreative(page, translations.en);
  expect(requests.some((url) => /CreativeView.*\.js/.test(url))).toBe(true);
});

test("Demonstration reactions, saved posts, comments, hub and developer view", async ({
  page,
}) => {
  const t = translations.en;
  await page.goto("./?mode=creative");
  await page
    .getByRole("button", { name: "Like · demo: TaskDrops · 0", exact: true })
    .click();
  await expect(page.getByText(t.localReaction, { exact: true })).toBeVisible();
  await page
    .getByRole("button", { name: "Save · demo: TaskDrops", exact: true })
    .click();
  await expect(page.getByText(t.localSave, { exact: true })).toBeVisible();
  await page
    .getByRole("button", { name: "Demo comment: TaskDrops", exact: true })
    .click();
  await page
    .getByLabel(t.commentLabel, { exact: true })
    .fill("Useful interaction study");
  await page.getByRole("button", { name: t.addComment, exact: true }).click();
  await expect(page.getByRole("listitem")).toContainText(
    "Useful interaction study",
  );
  await page.getByRole("button", { name: t.hub, exact: true }).click();
  await expect(page.locator(".orbit-project")).toHaveCount(4);
  const before = await page
    .locator(".orbit-project")
    .first()
    .getAttribute("style");
  await page.getByRole("button", { name: t.rotate }).click();
  expect(
    await page.locator(".orbit-project").first().getAttribute("style"),
  ).not.toBe(before);
  await page.getByRole("button", { name: t.developer, exact: true }).click();
  await expect(page.locator("pre")).toContainText("TaskDrops");
  await expect(page.locator("pre")).not.toContainText("SYSTEM_ROOT_ACCESS");
});

test("Keyboard skip, focus visibility, modal focus trap and Escape", async ({
  page,
}) => {
  const t = translations.en;
  await page.goto("./");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: t.skip })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  await enterCreative(page, t);
  await expect(page.locator("main")).toBeFocused();
  const canvasButton = page.getByRole("button", {
    name: t.graffiti,
    exact: true,
  });
  await canvasButton.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.getByRole("button", { name: t.stamp }).click();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  expect(
    await page.evaluate(() =>
      document.querySelector("dialog").contains(document.activeElement),
    ),
  ).toBe(true);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(canvasButton).toBeFocused();
});

test("Audio starts actual oscillators and closes context on mode exit", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const Native = window.AudioContext;
    window.audioEvidence = { starts: 0, closed: 0 };
    window.AudioContext = class extends Native {
      createOscillator() {
        const oscillator = super.createOscillator();
        const start = oscillator.start.bind(oscillator);
        oscillator.start = (...args) => {
          window.audioEvidence.starts += 1;
          return start(...args);
        };
        return oscillator;
      }
      close() {
        window.audioEvidence.closed += 1;
        return super.close();
      }
    };
  });
  await page.goto("./?mode=creative");
  await page
    .getByRole("button", { name: translations.en.audio, exact: true })
    .click();
  await expect(
    page.getByRole("button", { name: translations.en.stopAudio, exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  expect(await page.evaluate(() => window.audioEvidence.starts)).toBe(3);
  await page
    .getByRole("button", { name: translations.en.recruiter, exact: true })
    .click();
  expect(await page.evaluate(() => window.audioEvidence.closed)).toBe(1);
});

test("Reduced motion disables transitions in both modes and the hub", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./");
  expect(
    await page
      .locator("html")
      .evaluate((element) => getComputedStyle(element).scrollBehavior),
  ).toBe("auto");
  await enterCreative(page, translations.en);
  await page
    .getByRole("button", { name: translations.en.hub, exact: true })
    .click();
  expect(
    await page
      .locator(".orbit-project")
      .first()
      .evaluate((element) => getComputedStyle(element).transitionDuration),
  ).toBe("0s");
});

for (const lang of ["en", "de"]) {
  for (const mode of [
    "recruiter",
    "tiktok",
    "instagram",
    "facebook",
    "twitter",
  ]) {
    test(`WCAG 2.2 AA automated checks: ${mode}, ${lang}`, async ({ page }) => {
      await page.goto(mode === "recruiter" ? "./" : "./?mode=creative");
      await language(page, lang);
      if (mode !== "recruiter")
        await selectTheme(
          page,
          Object.keys(themeIds).find((label) => themeIds[label] === mode),
        );
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(results.violations).toEqual([]);
    });
  }
}

test("@startup deployment base, metadata, favicon and share image resolve", async ({
  page,
  request,
  baseURL,
}) => {
  await page.goto("./");
  await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
    "href",
    new URL(baseURL).pathname === "/" ? testCanonical : pagesCanonical,
  );
  await expect(page).toHaveTitle(
    `Warda Naeem — ${translations.en.role} | ${translations.en.location}`,
  );
  for (const path of [
    "favicon.svg",
    "social-card.png",
    "sitemap.xml",
    "robots.txt",
    ...projects.map((project) => project.image),
  ]) {
    const result = await request.get(path);
    expect(result.status()).toBe(200);
    expect(result.headers()["content-type"]).not.toContain("text/html");
  }
  const canonical =
    new URL(baseURL).pathname === "/" ? testCanonical : pagesCanonical;
  expect(await (await request.get("robots.txt")).text()).toContain(
    `Sitemap: ${canonical}sitemap.xml`,
  );
  expect(await (await request.get("sitemap.xml")).text()).toContain(
    `<loc>${canonical}</loc>`,
  );
  const srcs = await page
    .locator("script[src]")
    .evaluateAll((nodes) => nodes.map((node) => node.getAttribute("src")));
  expect(
    srcs.every((src) => src.startsWith(`${new URL(baseURL).pathname}assets/`)),
  ).toBe(true);
  expect(
    JSON.parse(
      await page.locator('script[type="application/ld+json"]').textContent(),
    ),
  ).toMatchObject({ "@type": "Person", name: "Warda Naeem" });
});

test("Language and modes work when browser storage is unavailable", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new Error("Storage disabled");
      },
    });
  });
  await page.goto("./");
  await language(page, "de");
  await enterCreative(page, translations.de);
  await page
    .getByRole("button", { name: translations.de.recruiter, exact: true })
    .click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    translations.de.hero1,
  );
});

test("Audio failure is reported without showing a false playing state", async ({
  page,
}) => {
  await page.addInitScript(() => {
    window.AudioContext = undefined;
    window.webkitAudioContext = undefined;
  });
  await page.goto("./?mode=creative");
  await page
    .getByRole("button", { name: translations.en.audio, exact: true })
    .click();
  await expect(page.getByText(translations.en.audioError)).toHaveAttribute(
    "role",
    "status",
  );
  await expect(
    page.getByRole("button", { name: translations.en.audio, exact: true }),
  ).toHaveAttribute("aria-pressed", "false");
});

for (const lang of ["en", "de"]) {
  for (const view of ["hub", "developer", "graffiti"]) {
    test(`WCAG dynamic view: ${view}, ${lang}, mobile`, async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto("./?mode=creative");
      await language(page, lang);
      await page
        .getByRole("button", { name: translations[lang][view], exact: true })
        .click();
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(results.violations).toEqual([]);
    });
  }
}

async function selectTheme(page, label) {
  const button = page.getByRole("button", { name: label, exact: true });
  await button.click();
  await expect(button).toHaveAttribute("aria-pressed", "true");
  const theme = themeIds[label];
  await expect(page.locator(`.creative-world.theme-${theme}`)).toBeVisible();
  const post = page.locator(".creative-post").first();
  const identity = {
    tiktok: [".post-visual-label", "position", "absolute"],
    instagram: [".post-visual", "background-image", /linear-gradient/],
    facebook: [".post-actions", "border-top-width", "1px"],
    twitter: [".post-visual", "border-top-left-radius", "12px"],
  }[theme];
  await expect(post.locator(identity[0])).toHaveCSS(identity[1], identity[2]);
  await expect(post.getByRole("heading", { name: "TaskDrops" })).toBeVisible();
}

for (const [width, initial] of [
  [1440, null],
  [320, "invalid"],
  [601, "de"],
]) {
  test(`@startup fresh production context ${width}px, storage ${initial}`, async ({
    page,
  }, info) => {
    const issues = [];
    const fonts = [];
    page.on("dialog", (dialog) => {
      issues.push(dialog.message());
      void dialog.dismiss();
    });
    page.on("requestfailed", (request) => issues.push(request.url()));
    page.on("response", (response) => {
      if (response.status() >= 400) issues.push(response.url());
      if (response.request().resourceType() === "font")
        fonts.push(response.url());
    });
    await page.addInitScript((value) => {
      if (value) localStorage.setItem("portfolio-language", value);
      const Native = window.AudioContext;
      window.startupAudio = 0;
      if (Native)
        window.AudioContext = class extends Native {
          constructor(...args) {
            super(...args);
            window.startupAudio += 1;
          }
        };
    }, initial);
    await page.setViewportSize({ width, height: 900 });
    await page.goto("./");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      translations[initial === "de" ? "de" : "en"].hero1,
    );
    await page.evaluate(() => document.fonts.ready);
    expect(fonts.length).toBeGreaterThan(0);
    expect(await page.evaluate(() => window.startupAudio)).toBe(0);
    for (const lang of ["en", "de"]) {
      await language(page, lang);
      for (const size of [320, 321, 599, 600, 601, 602, 640, 641, width]) {
        await page.setViewportSize({ width: size, height: 900 });
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
        ).toBeLessThanOrEqual(size);
      }
    }
    await page.screenshot({ path: info.outputPath("startup.png") });
    await enterCreative(page, translations.de);
    await checkLayout(page);
    expect(issues).toEqual([]);
  });
}

test("Creative activity persists across tabs and themes for a visit", async ({
  page,
}) => {
  const t = translations.en;
  await page.goto("./?mode=creative");
  const post = page.locator(".creative-post").first();
  await post.getByRole("button", { name: /Like · demo/ }).click();
  await post.getByRole("button", { name: /Save · demo/ }).click();
  await post.getByRole("button", { name: /Demo comment/ }).click();
  await post.getByRole("textbox").fill("A shared comment");
  await post.getByRole("button", { name: t.addComment }).click();
  await selectTheme(page, "Instagram");
  await page.getByRole("button", { name: t.grid }).click();
  await expect(page.locator(".creative-feed")).toHaveClass(
    /creative-feed-grid/,
  );
  await page.getByRole("button", { name: t.hub, exact: true }).click();
  await page.getByRole("button", { name: t.feed, exact: true }).click();
  await selectTheme(page, "X / Twitter");
  await expect(
    post.getByRole("button", { name: /Unlike · demo/ }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(
    post.getByRole("button", { name: /Unsave · demo/ }),
  ).toHaveAttribute("aria-pressed", "true");
  await post.getByRole("button", { name: /Demo comment/ }).click();
  await expect(post.getByText("A shared comment")).toBeVisible();
  await page.reload();
  await expect(
    post.getByRole("button", { name: /Like · demo/ }),
  ).toHaveAttribute("aria-pressed", "false");
});

test("unsafe external destinations are absent from both modes and the hub fits at 320px", async ({
  page,
}) => {
  const t = translations.en;
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto("./");
  const unsafe = page.locator(
    'a[href*="wardasanam.github.io/TaskDrops"], a[href*="wardasanam.github.io/shoes-shop"]',
  );
  await expect(unsafe).toHaveCount(0);
  await enterCreative(page, t);
  await expect(unsafe).toHaveCount(0);
  await page.getByRole("button", { name: t.hub, exact: true }).click();
  for (let turn = 0; turn < 2; turn++) {
    if (turn) {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.getByRole("button", { name: t.rotate }).click();
    }
    for (const link of await page.locator(".orbit-project").all()) {
      await link.focus();
      expect(
        await link.evaluate((element) => {
          const card = element.getBoundingClientRect();
          const hub = element.closest(".project-hub").getBoundingClientRect();
          return card.left >= hub.left + 4 && card.right <= hub.right - 4;
        }),
      ).toBe(true);
    }
  }
  await expect(unsafe).toHaveCount(0);
});

for (const label of Object.keys(themeIds)) {
  test(`Drawing and sticker accessibility in ${label}`, async ({ page }) => {
    const t = translations.de;
    await page.goto("./?mode=creative");
    await language(page, "de");
    await selectTheme(page, label);
    const add = page.getByRole("button", { name: t.stickers, exact: true });
    const clear = page.getByRole("button", {
      name: t.removeStickers,
      exact: true,
    });
    await add.focus();
    for (let count = 0; count < 7; count += 1)
      await page.keyboard.press("Enter");
    await expect(add).toHaveAttribute("aria-disabled", "true");
    await expect(add).toBeFocused();
    await expect(page.getByRole("status")).toHaveText(t.stickerStatus(6));
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    await page.keyboard.press("Tab");
    await expect(clear).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(add).toBeFocused();
    await expect(add).toBeEnabled();
    await expect(page.getByRole("status")).toHaveText(t.stickerStatus(0));
    await page.getByRole("button", { name: t.graffiti, exact: true }).click();
    const dialog = page.getByRole("dialog");
    const eraser = dialog.getByRole("button", { name: t.eraser, exact: true });
    await eraser.hover();
    const hover = await eraser.evaluate(
      (element) => getComputedStyle(element).backgroundColor,
    );
    await eraser.click();
    await expect(eraser).toHaveAttribute("aria-pressed", "true");
    await expect(eraser.locator("svg")).toBeVisible();
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("Tab");
    await expect(eraser).toBeFocused();
    const ratios = await eraser.evaluate((element, hoverColor) => {
      const button = getComputedStyle(element);
      const dialog = element.closest("dialog");
      const surrounding = getComputedStyle(dialog).backgroundColor;
      const canvas = getComputedStyle(dialog.querySelector("canvas"));
      const luminance = (color) =>
        color
          .match(/\d+/g)
          .slice(0, 3)
          .map(Number)
          .map((n) => n / 255)
          .map((n) => (n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4))
          .reduce((sum, n, i) => sum + n * [0.2126, 0.7152, 0.0722][i], 0);
      const contrast = (a, b) => {
        const values = [luminance(a), luminance(b)].sort((x, y) => y - x);
        return (values[0] + 0.05) / (values[1] + 0.05);
      };
      return {
        hoverToSelected: contrast(hoverColor, button.backgroundColor),
        text: contrast(button.color, button.backgroundColor),
        boundary: Math.min(
          contrast(canvas.borderTopColor, surrounding),
          contrast(canvas.borderTopColor, canvas.backgroundColor),
        ),
        focus:
          button.outlineStyle === "solid"
            ? contrast(button.outlineColor, surrounding)
            : 0,
      };
    }, hover);
    expect(ratios.text).toBeGreaterThanOrEqual(4.5);
    for (const ratio of [
      ratios.hoverToSelected,
      ratios.boundary,
      ratios.focus,
    ]) {
      expect(ratio).toBeGreaterThanOrEqual(3);
    }
    expect(
      (await new AxeBuilder({ page }).include("dialog").analyze()).violations,
    ).toEqual([]);
  });
}

for (const [lang, wording] of Object.entries({
  en: [
    "Saved until you leave Creative Mode or reload",
    "Comments disappear when you leave Creative Mode or reload.",
  ],
  de: [
    "Gespeichert bis zum Verlassen des Kreativmodus oder Neuladen der Seite",
    "Kommentare verschwinden, wenn du den Kreativmodus verlässt oder die Seite neu lädst.",
  ],
})) {
  test(`Creative visit lifetime is explained in ${lang}`, async ({ page }) => {
    const t = translations[lang];
    await page.goto("./?mode=creative");
    await language(page, lang);
    const post = page.locator(".creative-post").first();
    await post.getByRole("button", { name: `${t.save}: TaskDrops` }).click();
    await post
      .getByRole("button", { name: `${t.commentLabel}: TaskDrops` })
      .click();
    await expect(post.getByText(wording[0], { exact: true })).toBeVisible();
    await expect(post.getByText(wording[1], { exact: false })).toBeVisible();
    await page.getByRole("button", { name: t.recruiter, exact: true }).click();
    await enterCreative(page, t);
    await expect(
      post.getByRole("button", { name: `${t.save}: TaskDrops` }),
    ).toHaveAttribute("aria-pressed", "false");
  });
}
