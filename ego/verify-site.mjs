const task = await taskSpace("verify portfolio site");
const page = task.page("p1");

const filePath = "file:///C:/Users/nirmal/OneDrive/VS%20Code/HTML/Web%20Site/V8/NirmalHimansha/index.html";
console.log(`Navigating to: ${filePath}`);
await page.goto(filePath);
await page.waitForLoadState("load");

console.log("=== Page loaded ===");
console.log({ title: await page.title(), url: await page.url() });

// Check key elements exist
const elements = await page.evaluate(() => {
  return {
    heroBadge: !!document.querySelector('.badge-status'),
    aboutTabs: !!document.querySelector('.about-tabs'),
    tabButtons: document.querySelectorAll('.about-tab').length,
    tabContents: document.querySelectorAll('.about-tab-content').length,
    revealElements: document.querySelectorAll('.reveal-on-scroll').length,
    projectCards: document.querySelectorAll('.project-card').length,
    blogReadTime: !!document.querySelector('.blog-read-time'),
    pulseDot: !!document.querySelector('.pulse-dot'),
  };
});
console.log({ elements });

// Test tab switching: click IT & Infrastructure tab
console.log("=== Testing tab switching ===");
const clickResult = await page.evaluate(() => {
  const tab = document.querySelector('.about-tab[data-tab="it-admin"]');
  if (!tab) return { error: "IT tab not found" };
  tab.click();
  return { clicked: "it-admin" };
});
console.log({ clickResult });

await page.waitForTimeout(500);

const tabState = await page.evaluate(() => {
  const activeTab = document.querySelector('.about-tab.active');
  const activeContent = document.querySelector('.about-tab-content.active');
  return {
    activeTabDataTab: activeTab?.dataset?.tab || null,
    activeContentId: activeContent?.id || null,
  };
});
console.log({ tabState });

// Click back to Web Development tab
await page.evaluate(() => {
  const tab = document.querySelector('.about-tab[data-tab="web-dev"]');
  if (tab) tab.click();
  return { clicked: "web-dev" };
});

await page.waitForTimeout(500);

const tabState2 = await page.evaluate(() => {
  const activeTab = document.querySelector('.about-tab.active');
  const activeContent = document.querySelector('.about-tab-content.active');
  return {
    activeTabDataTab: activeTab?.dataset?.tab || null,
    activeContentId: activeContent?.id || null,
  };
});
console.log({ tabState2 });

// Take a screenshot for visual verification
const screenshotPath = await page.screenshot({
  path: "C:/Users/nirmal/OneDrive/VS Code/HTML/Web Site/V8/NirmalHimansha/ego/verify-site.png",
});
console.log({ screenshot: screenshotPath });

console.log("=== Verification complete ===");
await task.finish({ keep: [] });
