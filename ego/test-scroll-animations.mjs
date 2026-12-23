const task = await createTaskSpace("test-scroll-animations");
const page = task.page("p1");

// Open the local index.html file
const filePath = "file:///C:/Users/nirmal/OneDrive/VS%20Code/HTML/Web%20Site/V8/NirmalHimansha/index.html";
await page.goto(filePath);
await page.waitForLoadState();

// Wait for initial animations to complete
await page.waitForTimeout(2000);

// Take initial screenshot
const initialShot = await page.screenshot({ path: "C:/Users/nirmal/OneDrive/VS Code/HTML/Web Site/V8/NirmalHimansha/ego/scroll-initial.png" });
console.log({ initialScreenshot: initialShot });

// Get page height to calculate scroll positions
const pageInfo = await page.evaluate(() => {
  return {
    scrollHeight: document.documentElement.scrollHeight,
    clientHeight: window.innerHeight,
    sections: Array.from(document.querySelectorAll('section[id]')).map(s => ({
      id: s.id,
      top: s.offsetTop,
      height: s.offsetHeight
    }))
  };
});
console.log({ pageInfo });

// Scroll through sections to trigger scroll animations
for (const section of pageInfo.sections) {
  // Scroll to section
  await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'smooth' }), section.top - 100);
  await page.waitForTimeout(1000);

  // Take screenshot at each section
  const shot = await page.screenshot({
    path: `C:/Users/nirmal/OneDrive/VS Code/HTML/Web Site/V8/NirmalHimansha/ego/scroll-${section.id}.png`
  });
  console.log({ section: section.id, screenshot: shot });
}

// Scroll to bottom
await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' }));
await page.waitForTimeout(1500);

const bottomShot = await page.screenshot({ path: "C:/Users/nirmal/OneDrive/VS Code/HTML/Web Site/V8/NirmalHimansha/ego/scroll-bottom.png" });
console.log({ bottomScreenshot: bottomShot });

// Check which elements have is-visible class
const visibleElements = await page.evaluate(() => {
  const selectors = [
    '.reveal-on-scroll',
    '.reveal-from-left',
    '.reveal-from-right',
    '.reveal-from-top',
    '.reveal-clip-top',
    '.reveal-clip-bottom',
    '.reveal-clip-left',
    '.reveal-clip-right',
    '.reveal-clip-center',
    '.reveal-scale-up',
    '.reveal-scale-down',
    '.reveal-parallax',
    '.reveal-blur',
    '.reveal-float',
    '.reveal-flip-x',
    '.reveal-flip-y',
    '.reveal-image-mask',
    '.reveal-image-mask-reverse',
    '.reveal-image-mask-vertical',
    '.reveal-stagger-children',
    '.reveal-text-lines',
    '.reveal-underline',
    '.reveal-counter'
  ];

  const results = {};
  selectors.forEach(selector => {
    const elements = document.querySelectorAll(selector);
    results[selector] = Array.from(elements).map(el => ({
      className: el.className,
      isVisible: el.classList.contains('is-visible'),
      boundingRect: el.getBoundingClientRect()
    }));
  });
  return results;
});

console.log({ visibleElements });

// Finish the task
await task.finish({ keep: [] });