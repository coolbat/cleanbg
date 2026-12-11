# Localized keywords

Each locale's copy is written from how people in that market search for this
tool, not translated from English. This file records what the copy targets
and why, so later edits keep the same terms. Research done in December 2026
by reading the top-ranking tool pages (Canva, Adobe, Fotor, Pixelcut,
Photoroom, Krea) and local guides for each phrase.

| Locale | URL | Main term (title / H1) | Secondary terms used in copy | Voice |
| --- | --- | --- | --- | --- |
| es | `/es` | quitar fondo de imagen | quitar el fondo a una foto, eliminar fondo, fondo transparente, PNG transparente, fondo blanco | tú (neutral Latin American; no voseo) |
| pt | `/pt` | remover fundo de imagem | tirar fundo de foto, removedor de fundo, fundo transparente, fundo branco, foto 3x4 | você (Brazilian Portuguese) |
| de | `/de` | Hintergrund entfernen | Bild freistellen, Freisteller, transparenter Hintergrund, weißer Hintergrund | du (as Canva and Adobe do) |
| fr | `/fr` | supprimer l’arrière-plan d’une image | détourer une image, enlever le fond, fond transparent, fond blanc | vous |
| ja | `/ja` | 背景透過 | 背景削除、切り抜き、透過PNG、白背景、証明写真 | です・ます |
| id | `/id` | hapus background foto | hapus bg, penghapus background, background transparan, background putih, pas foto merah/biru | Anda |

## Market notes that changed the copy

- **Canva is the incumbent everywhere.** Its localized pages offer one free
  try, then Canva Pro (es, pt, id say this outright; the Japanese help page
  calls 背景透過 a Pro feature). Copy in every locale leads with "free, no
  limit, no account" and contrasts that directly.
- **Indonesia:** people say "background", rarely "latar belakang", and many
  still type "remove bg". Pas foto backgrounds are usually **red or blue**
  (KTP, SKCK, ijazah, job applications), so the portrait page offers red and
  blue swatches and does not default to the "passport" framing.
- **Brazil:** "tirar fundo" sits beside "remover fundo". Document photos are
  "foto 3x4" on a white background (RG, CNH), so the portrait page uses that
  phrase, with the same "not an official photo service" caution.
- **Japan:** 背景透過 is the dominant phrase; 背景削除 and 切り抜き are
  secondary. 証明写真 commonly uses white, light blue, or grey backgrounds,
  so those swatches are offered.
- **Germany:** "freistellen" is the craft word for cutouts and appears in
  titles next to "Hintergrund entfernen". Biometric Passbild rules are strict,
  so the portrait page stays "Hintergrund für Porträts", never "Passbild".
- **France:** "détourer" is the established verb; "supprimer l’arrière-plan"
  is what tool pages title themselves with. Both appear.
- **remove.bg page:** each locale names remove.bg in Latin script (the brand
  is searched as-is) plus the local word for "alternative".

## Rules for editing

1. Keep the main term in the `<title>`, H1, and first sentence of each page.
2. Do not translate brand names, file formats, or model names.
3. Legal pages and blog posts stay English-only in new locales; their
   canonical points at the English URL and they are left out of hreflang and
   the sitemap until a real translation exists.
