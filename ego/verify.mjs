const task = await createTaskSpace('verify portfolio site');
const page = task.page('p1');

const filePath = 'file:///C:/Users/nirmal/OneDrive/VS%20Code/HTML/Web%20Site/V8/NirmalHimansha/index.html';
console.log('Navigating to: ' + filePath);
await page.goto(filePath);
await page.waitForLoadState('load');

console.log('Page title: ' + await page.title());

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
console.log('Elements: ' + JSON.stringify(elements));

// Test tab switching
await page.evaluate(() => {
  const tab = document.querySelector('.about-tab[data-tab="it-admin"]');
  if (tab) tab.click();
});

await page.waitForTimeout(500);

const tabState = await page.evaluate(() => {
  const activeTab = document.querySelector('.about-tab.active');
  const activeContent = document.querySelector('.about-tab-content.active');
  return {
    activeTabDataTab: activeTab?.dataset?.tab || null,
    activeContentId: activeContent?.id || null,
  };
});
console.log('Tab state after it-admin: ' + JSON.stringify(tabState));

await page.evaluate(() => {
  const tab = document.querySelector('.about-tab[data-tab="web-dev"]');
  if (tab) tab.click();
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
console.log('Tab state after web-dev: ' + JSON.stringify(tabState2));

// Screenshot
await page.screenshot({ path: 'C:/Users/nirmal/OneDrive/VS Code/HTML/Web Site/V8/NirmalHimansha/ego/verify-site.png' });
console.log('Screenshot saved');

await task.finish({ keep: [] });