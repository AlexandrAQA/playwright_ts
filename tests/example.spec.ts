import { test, expect } from '@playwright/test'

test("simple basic test", async ({ page }) => {
 await page.goto('https://www.example.com')
})