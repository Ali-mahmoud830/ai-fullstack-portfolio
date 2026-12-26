"""Async Playwright Scraper Starter with structured JSON/CSV export."""
import asyncio
import csv
import json
from pathlib import Path
from playwright.async_api import async_playwright


async def scrape_listings(target_url: str, max_items: int = 25) -> list[dict]:
    """Scrape dynamic JS-rendered cards cleanly with headless Chromium."""
    results: list[dict] = []
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={"width": 1280, "height": 800})
        await page.goto(target_url, wait_until="networkidle", timeout=30000)

        cards = await page.query_selector_all("article, .listing-card")
        for card in cards[:max_items]:
            title_el = await card.query_selector("h2, h3, .title")
            link_el = await card.query_selector("a")
            results.append({
                "title": (await title_el.inner_text()).strip() if title_el else "",
                "url": await link_el.get_attribute("href") if link_el else "",
            })
        await browser.close()
    return results


def export_results(rows: list[dict], out_dir: Path) -> None:
    """Save scraped rows to both JSON and CSV."""
    out_dir.mkdir(parents=True, exist_ok=True)
    (out_dir / "results.json").write_text(json.dumps(rows, indent=2), encoding="utf-8")
    if rows:
        with (out_dir / "results.csv").open("w", newline="", encoding="utf-8") as f:
            writer = csv.DictWriter(f, fieldnames=rows[0].keys())
            writer.writeheader()
            writer.writerows(rows)


if __name__ == "__main__":
    data = asyncio.run(scrape_listings("https://example.com"))
    export_results(data, Path("output"))
    print(f"Exported {len(data)} items.")
