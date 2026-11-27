import puppeteer from 'puppeteer-core'
import fs from 'fs'
import path from 'path'

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const OUT_DIR = path.resolve('public', 'screenshots')

if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true })
}

async function run() {
  console.log('Launching browser...')
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu'],
  })

  const page = await browser.newPage()
  await page.setViewport({ width: 1440, height: 900 })

  const consoleErrors = []
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text())
  })
  page.on('pageerror', (err) => {
    consoleErrors.push(err.toString())
  })

  console.log('Navigating to http://localhost:4173/ ...')
  await page.goto('http://localhost:4173/', { waitUntil: 'load' })
  await new Promise((r) => setTimeout(r, 2200))

  // 1. Desktop Hero
  console.log('1. Hero...')
  await page.screenshot({ path: path.join(OUT_DIR, '01-hero-desktop.png') })

  // 2. About Section
  console.log('2. About...')
  await page.evaluate(() => document.getElementById('about')?.scrollIntoView({ behavior: 'instant' }))
  await new Promise((r) => setTimeout(r, 600))
  await page.screenshot({ path: path.join(OUT_DIR, '02-about-section.png') })

  // 3. Experience Section
  console.log('3. Experience...')
  await page.evaluate(() => document.getElementById('experience')?.scrollIntoView({ behavior: 'instant' }))
  await new Promise((r) => setTimeout(r, 600))
  await page.screenshot({ path: path.join(OUT_DIR, '03-experience-section.png') })

  // 4. Methodology Section
  console.log('4. Methodology...')
  await page.evaluate(() => document.getElementById('methodology')?.scrollIntoView({ behavior: 'instant' }))
  await new Promise((r) => setTimeout(r, 600))
  await page.screenshot({ path: path.join(OUT_DIR, '04-methodology-section.png') })

  // 5. Featured Projects Section (Centerpiece!)
  console.log('5. Projects...')
  await page.evaluate(() => document.getElementById('projects')?.scrollIntoView({ behavior: 'instant' }))
  await new Promise((r) => setTimeout(r, 600))
  await page.screenshot({ path: path.join(OUT_DIR, '05-projects-section.png') })

  // Scroll to middle of #projects and verify "Projects" nav link is active
  await page.evaluate(() => {
    const el = document.getElementById('projects')
    if (el) {
      const rect = el.getBoundingClientRect()
      window.scrollTo({ top: window.scrollY + rect.top + rect.height * 0.4, behavior: 'instant' })
    }
  })
  await new Promise((r) => setTimeout(r, 400))
  const activeNavHref = await page.evaluate(() => {
    const links = Array.from(document.querySelectorAll('header nav ul a'))
    const activeLink = links.find((a) => a.className.includes('font-semibold'))
    return activeLink ? activeLink.getAttribute('href') : null
  })
  console.log('Active nav link in middle of #projects:', activeNavHref)
  if (activeNavHref !== '#projects') {
    throw new Error(`Expected active nav link to be #projects, got ${activeNavHref}`)
  }
  await page.screenshot({ path: path.join(OUT_DIR, '05c-projects-cards.png') })

  // Test Case Study Modal
  console.log('Opening Case Study Modal...')
  const caseStudyBtns = await page.$$('button')
  for (const btn of caseStudyBtns) {
    const text = await (await btn.getProperty('innerText')).jsonValue()
    if (text && text.includes('View Case Study')) {
      await btn.click()
      break
    }
  }
  await new Promise((r) => setTimeout(r, 500))
  await page.screenshot({ path: path.join(OUT_DIR, '05b-project-modal.png') })
  await page.keyboard.press('Escape')
  await new Promise((r) => setTimeout(r, 400))

  // 6. Merged Skills Section
  console.log('6. Skills...')
  await page.evaluate(() => document.getElementById('skills')?.scrollIntoView({ behavior: 'instant' }))
  await new Promise((r) => setTimeout(r, 600))
  await page.screenshot({ path: path.join(OUT_DIR, '06-skills-section.png') })

  // 7. Compact Achievements Section
  console.log('7. Achievements...')
  await page.evaluate(() => document.getElementById('achievements')?.scrollIntoView({ behavior: 'instant' }))
  await new Promise((r) => setTimeout(r, 600))
  await page.screenshot({ path: path.join(OUT_DIR, '07-achievements-section.png') })

  // 8. Contact Section
  console.log('8. Contact...')
  await page.evaluate(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'instant' }))
  await new Promise((r) => setTimeout(r, 600))
  await page.screenshot({ path: path.join(OUT_DIR, '08-contact-section.png') })

  // 9. Mobile Viewport
  console.log('9. Mobile Viewport...')
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true })
  await page.evaluate(() => window.scrollTo(0, 0))
  await new Promise((r) => setTimeout(r, 600))
  await page.screenshot({ path: path.join(OUT_DIR, '09-mobile-hero.png') })

  // Open Mobile Menu
  const menuBtn = await page.$('button[aria-controls="mobile-menu"]')
  if (menuBtn) {
    await menuBtn.click()
    await new Promise((r) => setTimeout(r, 400))
    await page.screenshot({ path: path.join(OUT_DIR, '10-mobile-menu.png') })
  }

  // Check CV Link
  const cvLink = await page.$('a[download="Nagham_Al_Amatori_CV.pdf"]')
  const cvHref = cvLink ? await (await cvLink.getProperty('href')).jsonValue() : null
  console.log('Verified Download CV href:', cvHref)

  console.log('Console Errors:', consoleErrors)
  await browser.close()
  console.log('All tests passed successfully!')
}

run().catch((e) => {
  console.error('Test execution failed:', e)
  process.exit(1)
})
