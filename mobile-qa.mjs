export default async function run(page, ui) {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => {
    window.dispatchEvent(new Event("resize"));
  });
  await page.waitForTimeout(400);
  const scale = await page.evaluate(
    () => document.getElementById("cardScaler").style.transform,
  );
  await page.screenshot({
    path: "d:/Work space/shradha/mobile-check.png",
    fullPage: false,
  });
  // open sidebar drawer
  await page.click(".menu-fab");
  await page.waitForTimeout(400);
  await page.screenshot({ path: "d:/Work space/shradha/mobile-sidebar.png" });
  return { scale, fabVisible: await page.locator(".menu-fab").isVisible() };
}
