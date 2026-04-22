# Asset usage and DAM links

## Official asset collections

| Collection | URL | Notes |
|---|---|---|
| Brand Patterns | `https://dam.austintexas.gov/c/16m772nj` | Public preview title available; files not bundled. |
| Brand Fonts | `https://dam.austintexas.gov/c/mikri6my` | Public preview title available; font family names/files not exposed in extracted text. |
| City of Austin Logos | `https://dam.austintexas.gov/c/sk8xr1ne` | Public preview describes logo assets in RGB, CMYK, and PMS. |
| Department Logos | `https://dam.austintexas.gov/c/y5vytrzw` | Public preview describes department logo assets under the united brand identity. |

## Repository policy

- Do not check official logos, department logos, patterns, or font binaries into this repo unless brand/DAM administrators confirm redistribution is allowed.
- Do not generate lookalike marks.
- Do not modify the stylized “A” mark or any logo lockup.
- Do not use screenshots as production brand assets.
- Record DAM asset IDs, versions, and approval status when assets are added to a product repository.

## Recommended production asset manifest

When an approved asset is added to a downstream product repo, track it like this:

```json
{
  "assetName": "City of Austin logo - horizontal - RGB",
  "damCollection": "City of Austin Logos",
  "damUrl": "https://dam.austintexas.gov/c/sk8xr1ne",
  "damAssetId": "TBD",
  "approvedBy": "TBD",
  "approvedDate": "YYYY-MM-DD",
  "repoPath": "public/brand/austin-logo.svg",
  "usage": "Header logo on official City service pages"
}
```
