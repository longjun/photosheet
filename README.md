# 评价手册照片模板 MVP

## Product Overview

Build a privacy-first web application that allows users to upload photos, arrange them into predefined A4 layouts, and export a print-ready PDF.

All image processing must happen entirely inside the browser.

No image should ever be uploaded to any server.

Target deployment platform:

* Cloudflare Pages

Target users:

* Parents preparing school admission materials
* Students creating portfolios
* Teachers preparing printed materials
* Anyone needing precise photo layouts on A4 paper

---

## Core Principles

### Privacy First

All processing is local.

Requirements:

* No backend
* No database
* No analytics that collect image data
* No image uploads
* No cloud storage

Display a privacy statement:

"All photos are processed locally in your browser and never leave your device."

---

## Tech Stack

### Frontend

* React
* TypeScript
* Vite
* TailwindCSS

### Image Processing

* react-easy-crop

### PDF Generation

* pdf-lib

### Deployment

* Cloudflare Pages

---

## MVP Scope

Implement only one template.

Template Name:

评价手册照片模板

Paper Size:

A4 Portrait

210mm × 297mm

---

## Layout Specification

### Slot 1

Name:

Life Photo

Shape:

Circle

Size:

110mm diameter

Quantity:

1

---

### Slot 2

Name:

Art Photo 1

Shape:

Rectangle

Size:

65mm × 51mm

Quantity:

1

---

### Slot 3

Name:

Art Photo 2

Shape:

Rectangle

Size:

65mm × 51mm

Quantity:

1

---

### Slot 4

Name:

Music Photo 1

Shape:

Rectangle

Size:

65mm × 51mm

Quantity:

1

---

### Slot 5

Name:

Music Photo 2

Shape:

Rectangle

Size:

65mm × 51mm

Quantity:

1

---

### Slot 6

Name:

Project Photo

Shape:

Rectangle

Size:

90mm × 80mm

Quantity:

1

---

### Slot 7

Name:

Labor Education Photo

Shape:

Rectangle

Size:

50mm × 45mm

Quantity:

1

---

## User Flow

### Step 1

Select Template

Only one template is available in MVP.

---

### Step 2

Upload Images

Each slot displays:

* Upload button
* Preview area

Supported formats:

* JPG
* JPEG
* PNG

---

### Step 3

Crop Images

Features:

* Drag image
* Zoom image
* Rotate image

Circle slot:

* Circular crop area

Rectangle slot:

* Fixed aspect ratio crop area

---

### Step 4

Generate PDF

Button:

Export A4 PDF

Output:

* Standard A4 PDF
* True physical dimensions
* Print ready

---

## Unit Conversion

PDF uses points.

Use:

1 mm = 2.834645669 pt

All layout calculations must use millimeters internally.

Never use pixel-based sizing for final PDF output.

---

## PDF Requirements

Output:

* Single page PDF
* A4 portrait
* 300 DPI equivalent quality when possible

Requirements:

* Accurate physical dimensions
* No stretching
* No distortion
* Embedded images only

---

## Layout Engine

Implement a fixed coordinate template.

Do NOT build an automatic layout algorithm in MVP.

All slots should have predefined coordinates.

Create a dedicated file:

src/templates/schoolPortfolio.ts

The file should contain:

* slot positions
* slot dimensions
* shape metadata

Future templates can reuse the same schema.

---

## Project Structure

src/

components/

* PhotoUploader
* CropDialog
* PhotoSlot
* PdfExporter

templates/

* schoolPortfolio.ts

utils/

* pdf.ts
* mm.ts

pages/

* Home.tsx

types/

* layout.ts

---

## Future Roadmap

Not part of MVP.

Potential future features:

* Multiple templates
* Custom layouts
* Batch export
* Letter paper support
* Passport photo templates
* Sticker sheet templates
* Portfolio templates
* Drag-and-drop layout editor

Focus only on delivering a polished MVP first.

---

## Development

```bash
bun install
bun run dev
```

Production build and tests:

```bash
bun run test
bun run build
```

The generated `dist/` directory can be deployed directly to Cloudflare Pages.
