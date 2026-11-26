# Smoke plan after publishing

Run on the published HTTPS address right after each deployment (about 5 minutes, no real data).

1. Open the address. The home page loads, the offers list is visible, and the browser console has no red errors.
2. Open `/#/oferty/ai-product-manager` directly (copied link). The offer loads without a 404.
3. Choose "Anna Kowalska". Open the offer, fill the 5 application fields, save a draft, reload. The draft values are still there.
4. Tick the consent box and send the application. The record shows the structured answer.
5. Choose "Marek Nowak" in a private window. Confirm data from the other browser is not shared (expected: it is not).
6. Check that the address uses HTTPS and the page makes no requests outside the app and the analytics host (browser Network tab).

Any failed step blocks announcing the link. Recovery: see [recovery plan](recovery-plan.md).
