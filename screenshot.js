import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
  });
  
  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080 });
  
  console.log('Taking screenshots...');
  
  // Splash screen
  await page.goto('http://localhost:5173', { waitUntil: 'networkidle2', timeout: 10000 });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: '/tmp/01-splash.png', fullPage: false });
  console.log('✓ Splash screen');
  
  // Login page (should auto-redirect)
  await page.waitForTimeout(3000);
  await page.screenshot({ path: '/tmp/02-login.png', fullPage: false });
  console.log('✓ Login page');
  
  // Login
  await page.type('input[type="text"]', '2024123456');
  await page.type('input[type="password"]', 'password');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(1000);
  
  // Home page
  await page.screenshot({ path: '/tmp/03-home.png', fullPage: true });
  console.log('✓ Home page');
  
  // Browse page
  await page.click('a[href="/app/browse"]');
  await page.waitForTimeout(500);
  await page.screenshot({ path: '/tmp/04-browse.png', fullPage: true });
  console.log('✓ Browse page');
  
  // Item details
  await page.click('a[href^="/app/item/"]');
  await page.waitForTimeout(500);
  await page.screenshot({ path: '/tmp/05-item-details.png', fullPage: true });
  console.log('✓ Item details');
  
  // Request board
  await page.goto('http://localhost:5173/app/requests', { waitUntil: 'networkidle2' });
  await page.screenshot({ path: '/tmp/06-requests.png', fullPage: true });
  console.log('✓ Requests');
  
  // Nearby map
  await page.goto('http://localhost:5173/app/nearby', { waitUntil: 'networkidle2' });
  await page.screenshot({ path: '/tmp/07-nearby.png', fullPage: true });
  console.log('✓ Nearby map');
  
  // Profile
  await page.goto('http://localhost:5173/app/profile', { waitUntil: 'networkidle2' });
  await page.screenshot({ path: '/tmp/08-profile.png', fullPage: true });
  console.log('✓ Profile');
  
  // Upload item
  await page.goto('http://localhost:5173/app/upload', { waitUntil: 'networkidle2' });
  await page.screenshot({ path: '/tmp/09-upload.png', fullPage: true });
  console.log('✓ Upload page');
  
  await browser.close();
  console.log('\n✅ All screenshots saved to /tmp/');
})().catch(console.error);
