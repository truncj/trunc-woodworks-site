# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Families in North Jersey (around Mahwah, NJ) who need a custom piece for a specific spot in their home: kids' furniture, dog crates, entryway benches, shelves, built-ins, gates. They usually arrive from Instagram/TikTok or word of mouth, look at past work, and decide whether to email Joe about their own space.

## Product Purpose

Trunc Woodworks is Joe's side business: custom woodworking of all kinds, from furniture to built-ins, shop fixtures and one-off projects. The site shows finished pieces and their build photos, lists standard pieces with starting prices, and gets visitors to email Joe about a project. Success is a visitor emailing with a photo and rough measurements of their space.

## Positioning

One person who designs around awkward spaces and squeezes usable room out of them. Examples from real work: entryway benches with cutouts for baseboard radiators, a custom baby gate that mounts to a banister where there is no wall, a dog crate that doubles as an end table, kid-height wardrobes. Built to be climbed on by kids and dogs. Builds are posted as they happen.

## Operating Context

Visitors browse on phones (often coming from social links) and desktops. They compare the finished photo with the build photos, check rough prices, then email. Joe builds in a home shop and documents each build with photos.

## Capabilities and Constraints

- Static site: Vite + React + TypeScript, HashRouter, deployed to GitHub Pages (woodworks.truncale.dev).
- Pages: Home, Work (gallery with lightbox and build photos, plus TikTok embeds), Price list (catalog with starting prices), Contact.
- Contact is email only (joe@truncale.dev); no form backend.
- Content lives in `constants.ts`; photos live in `public/images` (gitignored, deployed with the build).
- Delivery and install radius: not stated; don't claim one.

## Brand Commitments

- Name: Trunc Woodworks. Log-ring logo (`images/catalog/logo.png`).
- Voice: first person, plain, a little dry ("Reviewed by the dog."). Joe likes the current copy and messaging; keep it.
- Social: @truncwoodworks on Instagram, TikTok, YouTube.
- Joe dislikes arbitrary italics and anything that reads as AI-generated design. He rejected a serif (Fraunces) look and a stencil + slate/mustard look.

## Evidence on Hand

- Real photos of 15 finished projects, most with build-progress photos (`public/images/portfolio/*`), plus catalog photos and a black-and-white shop photo.
- Four TikTok videos (IDs in `constants.ts`).
- Starting prices for 10 catalog items.
- No customer testimonials or reviews. Do not invent any.

## Product Principles

1. The work is the proof: real photos lead, and build photos show how it was made.
2. Fit is the story: every piece answers a specific awkward space.
3. Keep the path to emailing Joe obvious from every page.
4. Honest and personal: no invented claims, numbers, or quotes.
