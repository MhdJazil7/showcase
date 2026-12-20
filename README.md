# Bespoke 4-Industry Client Portfolio Demo

Four genuinely distinct, high-craft industry flagship websites packaged inside a single GitHub Pages showcase—engineered so prospective clients can experience four radically different visual worlds, custom typographies, editorial photography, and domain-specific interactive UX.

## The 4 Client Websites

1. **Page `01 · Interior Design` (`#/` — *Kaira & Co. Architectural Interiors*)**
   - **Aesthetic:** *Quiet Luxury Architectural Digest* — Warm Limestone (`#F4EFE6`), Raw Umber (`#1A1714`), Travertine (`#EAE2D3`), Aged Bronze (`#8E6A45`), `Cormorant Garamond` + `Plus Jakarta Sans`.
   - **Interactive Features:** Touch/mouse **Before & After Structural Shell Slider**, clickable **Material & Quarry Finish Library**, filterable **Portfolio Dossiers** with detail modal, and **Turnkey Budget & Timeline Estimator** in INR (`₹`).

2. **Page `02 · Study Abroad` (`#/study-abroad` — *Meridian Scholars*)**
   - **Aesthetic:** *Oxford Heritage & Academic Authority* — Crisp Ivory (`#FAF7F0`), Oxford Navy (`#10213D`), Scholar Burgundy (`#7A242E`), Heritage Gold (`#B5822D`), `Playfair Display` + `DM Sans`.
   - **Interactive Features:** Live **University & Course Explorer** (filter by UK/USA/Germany/Canada/Australia, degree, INR tuition slider, search), working **University Shortlist Drawer**, interactive **Admission & Scholarship Predictor**, and 5-step Visa Roadmap.

3. **Page `03 · Dental Clinic` (`#/dental` — *Alba Dental Practice*)**
   - **Aesthetic:** *Serene Swiss Clinical Wellness* — Pure Porcelain (`#F7FAF8`), Botanical Eucalyptus (`#153B33`), Sage Mist (`#E4EFEA`), Champagne Brass (`#8C6D46`), `Fraunces` + `Plus Jakarta Sans`.
   - **Interactive Features:** **Smile Concern & Comfort Protocol Explorer**, **Interactive Visit Cost Estimator**, Specialist MDS doctor profiles, and **Online Chair Slot Scheduler** generating an appointment confirmation pass.

4. **Page `04 · Luxury Salon` (`#/salon` — *Solène House*)**
   - **Aesthetic:** *Parisian Runway Editorial Salon* — Deep Velvet Espresso (`#12100E`), Warm Silk (`#F4ECE4`), Burnt Terracotta (`#B65B43`), Champagne Gold (`#D5B386`), `Bodoni Moda` + `Outfit`.
   - **Interactive Features:** Runway lookbook split hero, kinetic marquee, **Ritual & Styling Menu** with category tabs, Creative Director profiles, Bridal Lounge package, and **Live Chair Session Bag Drawer** (calculates total duration in minutes + INR total + stylist & chair time reservation).

---

## Local Development & GitHub Pages Deploy

```bash
npm install
npm run dev
```

Push to your GitHub `main` branch (`git add .`, `git commit`, `git push -u origin main --force`) and set **Settings → Pages → Build and deployment → Source** to **GitHub Actions** ([.github/workflows/deploy.yml](.github/workflows/deploy.yml)).
