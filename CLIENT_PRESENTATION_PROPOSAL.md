# 🌾 VYOM AGRI VENTURES (OPC) PRIVATE LIMITED
## React Web Platform MVP & Strategic Go-To-Market Pitch Proposal

**Prepared For:** Executive Leadership, Vyom Agri Ventures (OPC) Private Limited  
**Prepared By:** Digital Strategy & Web Engineering Team  
**Deliverable Status:** Production-Ready React + Vite + Tailwind CSS MVP  
**Local Preview:** Run `npm run dev` (opens `http://localhost:5173`) or `npm run build && npm run preview`

---

## 1. Executive Summary & Brand Positioning

**Vyom Agri Ventures (OPC) Private Limited** is positioned to become a premier agritech leader bridging commercial cultivation science, organic agricultural inputs, and government-assisted agribusiness consultancy in India.

### The Brand Persona: *"Scientific, Lucrative, Sustainable"*
* **Primary Pillar:** Commercial Mushroom Cultivation & Professional Training (Turnkey setup, high-purity spawn, buyback support).
* **Secondary Pillar:** Sustainable Bio-Inputs (Lab-grade Vermicompost, Neem-based bio-pesticides, Trichoderma, Neem Cake).
* **Tertiary Pillar:** Financial & Agribusiness Consultancy (Bankable DPRs, 35%–50% NABARD / NHB / MIDH subsidies).

---

## 2. React SPA Architecture & Multi-Route Platform

The MVP is engineered as a modern **React 18 + React Router + Tailwind CSS** Single-Page Application (`src/`):

```
src/
├── App.jsx                      # Client-side router across all 8 views
├── context/AppContext.jsx       # Global Quotation Basket (localStorage), Modals, Toast, WhatsApp CRM
├── data/siteData.js             # Structured catalog, training courses, services, FAQs & ROI presets
├── components/
│   ├── Layout.jsx               # Shared page shell + auto scroll-to-top
│   ├── Navbar.jsx               # Sticky header with live Quote Basket badge & mobile menu
│   ├── Footer.jsx               # Corporate footer with navigation links
│   ├── QuoteDrawer.jsx          # Interactive B2B/B2C quotation basket & WhatsApp dispatch
│   ├── ActionModal.jsx          # Reusable modal dialog for course booking & DPR requests
│   ├── BookingModals.jsx        # Reusable enrollment and DPR PDF request forms
│   └── FloatingWhatsApp.jsx     # Proactive WhatsApp Business chat widget
└── pages/
    ├── Home.jsx                 # Flagship landing page with 15-min callback lead funnel
    ├── About.jsx                # Company profile, mission/vision & 4 excellence pillars
    ├── MushroomTraining.jsx     # Mushroom Academy, varieties, courses & buyback model
    ├── Products.jsx             # Filterable & searchable Organic Khad, Bio-Pesticides & Spawn catalog
    ├── Services.jsx             # Turnkey sheds, polyhouses, DPR & soil testing + inquiry form
    ├── Calculator.jsx           # Interactive Mushroom ROI & NABARD/NHB Subsidy Feasibility Modeler
    ├── Blog.jsx                 # Agritech Knowledge Hub & Farmer Case Studies
    └── Contact.jsx              # Consultation form, campus details & interactive FAQ accordion
```

---

## 3. End-to-End Digital Marketing Strategy (Phase 2 Roadmap)

1. **Website Deployment & CRM:** Deploy React build to custom domain (`vyomagri.com`), integrate Razorpay for training seats, and connect lead forms to CRM/WhatsApp Business API.
2. **LinkedIn Corporate Setup (B2B Authority):** Target agri-investors, FPOs, agro-dealers, and bank credit officers.
3. **Instagram & Facebook Setup:** Reels of mushroom flushes, training batch graduations, and regional farmer income testimonials.
4. **WhatsApp Business CRM:** Automated product catalog and PDF DPR delivery.
5. **Meta Ads & Google Ads:** High-intent search campaigns (*"mushroom farming training"*, *"vermicompost bulk"*) and regional Meta lead forms.
6. **Content & Creatives:** Standardized green/earth visual identity across social media and print brochures.
