import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { translations } from "../src/data/translations";
import { projects } from "../src/data/projects";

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
        await expect(
          article.getByRole("link", {
            name: t.demo.replace(" ↗", ""),
            exact: true,
          }),
        ).toHaveAttribute("href", project.demo);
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
          path: `docs/screenshots/after-${width}-${lang}.png`,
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
        await page.getByRole("button", { name: theme, exact: true }).click();
        await expect(page.locator(".creative-post")).toHaveCount(4);
        await checkLayout(page);
        if (width === 1440 && lang === "en") {
          await page.evaluate(() => window.scrollTo(0, 0));
          await page.screenshot({
            path: `docs/screenshots/creative-${theme.replaceAll(/[^a-z]/gi, "").toLowerCase()}.png`,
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
        await page
          .getByRole("button", {
            name: {
              tiktok: "TikTok",
              instagram: "Instagram",
              facebook: "Facebook",
              twitter: "X / Twitter",
            }[mode],
            exact: true,
          })
          .click();
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(results.violations).toEqual([]);
    });
  }
}

test("GitHub Pages base, metadata, favicon and share image resolve", async ({
  page,
  request,
}) => {
  await page.goto("./");
  await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
    "href",
    "https://wardasanam.github.io/WardaNaeem-Portfolio/",
  );
  await expect(page).toHaveTitle(
    "Warda Naeem — Frontend Developer | Cologne, Germany",
  );
  for (const path of [
    "favicon.svg",
    "social-card.png",
    "sitemap.xml",
    ...projects.map((project) => project.image),
  ]) {
    const result = await request.get(path);
    expect(result.status()).toBe(200);
    expect(result.headers()["content-type"]).not.toContain("text/html");
  }
  const srcs = await page
    .locator("script[src]")
    .evaluateAll((nodes) => nodes.map((node) => node.getAttribute("src")));
  expect(
    srcs.every((src) => src.startsWith("/WardaNaeem-Portfolio/assets/")),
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
  await expect(page.getByRole("status")).toHaveText(translations.en.audioError);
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
