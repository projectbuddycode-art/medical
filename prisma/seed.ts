import { PrismaClient, Classification, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const legalPages = [
  {
    slug: "privacy",
    title: "Privacy Policy",
    body: `This privacy notice is a demonstration draft for Project Buddy's pharmacy website. It must be reviewed by the client and legal counsel before public use.

Medicart collects only the information needed to respond to healthcare product enquiries and to receive prescriptions for pharmacist review. We do not sell personal data.

Prescription images and identity details are stored with restricted access and are available only to authorised pharmacy personnel. Purpose-specific consent is collected before an upload is accepted.

The Digital Personal Data Protection Act, 2023 and the DPDP Rules, 2025 apply on a phased basis. This implementation provides a configurable foundation: purpose limitation, consent records, access control, audit logs, and retention fields. A production deployment must complete a formal data-protection assessment, appoint a data protection contact, and confirm retention and deletion schedules with the client.

Contact for privacy requests is configurable in pharmacy settings and is unpublished until verified.`,
  },
  {
    slug: "terms",
    title: "Terms and Conditions",
    body: `These terms are a demonstration draft and are not a substitute for client-specific legal terms.

Medicart is presented as a retail pharmacy storefront. Online medicine dispensing is disabled until the client's licensing conditions and applicable online-sale requirements have been reviewed.

Catalogue prices for wellness and device products are labelled demonstration data until live inventory is connected. Prescription medicines cannot be purchased through an unrestricted checkout.

Uploading a prescription creates an enquiry for pharmacist review. It is not an order, a diagnosis, or an approved supply.`,
  },
  {
    slug: "refund",
    title: "Refund and Cancellation Policy",
    body: `Refund and cancellation terms will apply only where the pharmacy is legally permitted to complete a supply, and only after the client has approved the commercial policy.

In the current enquiry-first mode, no payment is collected through this website. Enquiries may be withdrawn by contacting the pharmacy using the published support details once those details are verified.`,
  },
  {
    slug: "shipping",
    title: "Shipping and Delivery Policy",
    body: `Doorstep delivery claims must be verified against the client's licensed premises, serviceable geography and applicable conditions for sale of drugs.

This demonstration website does not activate medicine delivery. Delivery information in the announcement bar is a placeholder until the client confirms coverage, timelines and any restrictions on temperature-sensitive or prescription items.`,
  },
  {
    slug: "prescription-policy",
    title: "Prescription Policy",
    body: `Prescription-only medicines classified as Schedule H, Schedule H1 or Schedule X cannot enter an unrestricted online purchase flow.

A valid prescription must be reviewed by a registered pharmacist. This website never auto-approves or dispenses medicines from an uploaded image.

Schedule H1 supplies, if ever authorised, require the legally specified record of patient, prescriber, medicine and quantity, retained for three years, with access limited to authorised personnel.

Schedule X medicines, if ever authorised, require the applicable duplicate prescription process and two-year record retention. They cannot be purchased through this website's open catalogue.

The 2018 draft e-pharmacy rules are not treated as enacted legislation.`,
  },
  {
    slug: "grievance",
    title: "Grievance Redressal",
    body: `A grievance officer, email and phone will be published after the client provides verified contacts.

Until then, this page explains the intended path: write to the grievance contact with your enquiry or prescription reference. Escalations relating to personal data may also be directed to the privacy contact once designated.

This page does not invent a grievance officer name or registration number.`,
  },
];

async function main() {
  const isProduction =
    process.env.NODE_ENV === "production" || process.env.VERCEL_ENV === "production";

  if (isProduction) {
    const recordCounts = await Promise.all([
      prisma.user.count(),
      prisma.pharmacySettings.count(),
      prisma.category.count(),
      prisma.brand.count(),
      prisma.product.count(),
      prisma.enquiry.count(),
      prisma.enquiryItem.count(),
      prisma.enquiryBasket.count(),
      prisma.prescription.count(),
      prisma.prescriptionDocument.count(),
      prisma.prescriptionItem.count(),
      prisma.prescriptionReviewEvent.count(),
      prisma.scheduleH1Record.count(),
      prisma.scheduleXRecord.count(),
      prisma.auditLog.count(),
      prisma.sitePage.count(),
    ]);

    if (recordCounts.some((count) => count > 0)) {
      console.log("Production database is already initialized; skipping seed.");
      return;
    }
  } else {
    await prisma.prescriptionReviewEvent.deleteMany();
    await prisma.prescriptionItem.deleteMany();
    await prisma.prescriptionDocument.deleteMany();
    await prisma.scheduleH1Record.deleteMany();
    await prisma.scheduleXRecord.deleteMany();
    await prisma.prescription.deleteMany();
    await prisma.enquiryItem.deleteMany();
    await prisma.enquiry.deleteMany();
    await prisma.enquiryBasket.deleteMany();
    await prisma.auditLog.deleteMany();
    await prisma.product.deleteMany();
    await prisma.category.deleteMany();
    await prisma.brand.deleteMany();
    await prisma.user.deleteMany();
    await prisma.sitePage.deleteMany();
    await prisma.pharmacySettings.deleteMany();
  }

  await prisma.pharmacySettings.create({
    data: {
      legalName: "Legal pharmacy name — pending client verification",
      tradingName: "Medicart",
      premisesAddress: "Licensed premises address — pending client verification",
      city: "Pending",
      state: "Pending",
      pincode: "—",
      phone: "Pending verification",
      email: "hello@medicart.demo",
      workingHours: "To be published after client confirmation",
      drugLicenceNumber: "Not published — awaiting verified licence copy",
      drugLicenceValidity: "Pending verification",
      licenceVerified: false,
      pharmacistName: "Registered pharmacist — pending verification",
      pharmacistRegNo: "Not published",
      pharmacistRegCouncil: "Pending",
      pharmacistVerified: false,
      gstin: "",
      onlineDispensingEnabled: false,
      enquiryFirstMode: true,
      announcementText:
        "Demonstration catalogue. Medicines are not dispensed online until licensing is verified. Prescriptions are accepted for pharmacist review only.",
      supportPhone: "Pending verification",
      supportEmail: "support@medicart.demo",
      grievanceOfficer: "To be appointed by the client",
      grievanceEmail: "grievance@medicart.demo",
      privacyContact: "privacy@medicart.demo",
      demoMode: true,
    },
  });

  if (!isProduction) {
    const adminHash = await bcrypt.hash("Medicart#Admin2026!", 10);
    const pharmaHash = await bcrypt.hash("Medicart#Pharma2026!", 10);
    const staffHash = await bcrypt.hash("Medicart#Staff2026!", 10);

    await prisma.user.createMany({
      data: [
        {
          email: "admin@medicart.demo",
          name: "Pharmacy Owner",
          passwordHash: adminHash,
          role: Role.ADMIN,
        },
        {
          email: "pharmacist@medicart.demo",
          name: "Demo Pharmacist",
          passwordHash: pharmaHash,
          role: Role.PHARMACIST,
          pharmacistRegNo: "Pending verification",
          pharmacistRegCouncil: "Pending",
        },
        {
          email: "staff@medicart.demo",
          name: "Front Desk",
          passwordHash: staffHash,
          role: Role.STAFF,
        },
      ],
    });
  }

  const categories = await Promise.all(
    [
      {
        slug: "personal-care",
        name: "Personal Care",
        description: "Everyday grooming and skin essentials.",
        image: "/images/categories/personal-care.jpg",
        sortOrder: 1,
      },
      {
        slug: "vitamins-supplements",
        name: "Vitamins & Supplements",
        description: "Nutritional support for daily wellness.",
        image: "/images/categories/vitamins.jpg",
        sortOrder: 2,
      },
      {
        slug: "fitness-nutrition",
        name: "Fitness & Nutrition",
        description: "Training and recovery nutrition.",
        image: "/images/categories/fitness.jpg",
        sortOrder: 3,
      },
      {
        slug: "diabetes-care",
        name: "Diabetes Care",
        description: "Monitoring devices and supportive care.",
        image: "/images/categories/diabetes.jpg",
        sortOrder: 4,
      },
      {
        slug: "first-aid",
        name: "First Aid",
        description: "Home first-response essentials.",
        image: "/images/categories/first-aid.jpg",
        sortOrder: 5,
      },
      {
        slug: "ayurvedic-products",
        name: "Ayurvedic Products",
        description: "Traditional wellness preparations.",
        image: "/images/categories/ayurveda.jpg",
        sortOrder: 6,
      },
      {
        slug: "digestive-gut-health",
        name: "Digestive & Gut Health",
        description: "Digestive comfort and gut support.",
        image: "/images/categories/digestive.jpg",
        sortOrder: 7,
      },
      {
        slug: "baby-care",
        name: "Baby Care",
        description: "Gentle care for infants.",
        image: "/images/categories/baby.jpg",
        sortOrder: 8,
      },
      {
        slug: "medical-devices",
        name: "Medical Devices",
        description: "Home monitoring instruments.",
        image: "/images/categories/devices.jpg",
        sortOrder: 9,
      },
      {
        slug: "prescription-medicines",
        name: "Prescription Medicines",
        description:
          "Demonstration classification records only. Not available for purchase.",
        image: "/images/categories/devices.jpg",
        sortOrder: 10,
      },
    ].map((data) => prisma.category.create({ data })),
  );

  const cat = Object.fromEntries(categories.map((c) => [c.slug, c.id]));

  const brands = await Promise.all(
    [
      { slug: "nourish-labs", name: "Nourish Labs (demo)" },
      { slug: "careline-devices", name: "Careline Devices (demo)" },
      { slug: "herb-root", name: "Herb & Root (demo)" },
      { slug: "kind-beginnings", name: "Kind Beginnings (demo)" },
      { slug: "atelier-care", name: "Atelier Care (demo)" },
      { slug: "regulatory-demo", name: "Regulatory Demo Records" },
    ].map((data) => prisma.brand.create({ data })),
  );
  const brand = Object.fromEntries(brands.map((b) => [b.slug, b.id]));

  const demoWarning =
    "Demonstration catalogue item. Not a live inventory listing. Confirm product, batch and price with the licensed pharmacy before any supply.";

  type SeedProduct = {
    slug: string;
    sku: string;
    name: string;
    genericName?: string;
    manufacturer: string;
    packSize: string;
    description: string;
    warning?: string;
    image: string;
    category: string;
    brand: string;
    classification: Classification;
    requiresPrescription?: boolean;
    scheduleH1RecordRequired?: boolean;
    scheduleXControls?: boolean;
    isNew?: boolean;
    isFeatured?: boolean;
    priceInPaise?: number | null;
    mrpInPaise?: number | null;
  };

  const products: SeedProduct[] = [
    {
      slug: "vitamin-d3-capsules",
      sku: "WEL-D3-60",
      name: "Vitamin D3 Capsules",
      manufacturer: "Nourish Labs (demo)",
      packSize: "60 capsules",
      description:
        "A demonstration vitamin D3 listing for the wellness catalogue. Nutritional supplements are not medicines and are not a substitute for medical advice.",
      image: "/images/products/vitamin-d.jpg",
      category: "vitamins-supplements",
      brand: "nourish-labs",
      classification: "WELLNESS",
      isFeatured: true,
      isNew: true,
      priceInPaise: 49900,
      mrpInPaise: 49900,
    },
    {
      slug: "omega-3-softgels",
      sku: "WEL-OM3-30",
      name: "Omega-3 Softgels",
      manufacturer: "Nourish Labs (demo)",
      packSize: "30 softgels",
      description:
        "Demonstration omega-3 listing. Connect live inventory before publishing a selling price.",
      image: "/images/products/omega.jpg",
      category: "vitamins-supplements",
      brand: "nourish-labs",
      classification: "WELLNESS",
      isFeatured: true,
      priceInPaise: 69900,
      mrpInPaise: 69900,
    },
    {
      slug: "daily-probiotic",
      sku: "WEL-PRO-30",
      name: "Daily Probiotic",
      manufacturer: "Nourish Labs (demo)",
      packSize: "30 capsules",
      description:
        "Demonstration probiotic listing for digestive and gut-health merchandising.",
      image: "/images/products/probiotic.jpg",
      category: "digestive-gut-health",
      brand: "nourish-labs",
      classification: "WELLNESS",
      isFeatured: true,
      isNew: true,
      priceInPaise: 79900,
      mrpInPaise: 79900,
    },
    {
      slug: "plant-protein-1kg",
      sku: "FIT-PRT-1K",
      name: "Plant Protein 1 kg",
      manufacturer: "Nourish Labs (demo)",
      packSize: "1 kg",
      description:
        "Demonstration nutrition listing. Price is illustrative and labelled as demonstration data.",
      image: "/images/products/protein.jpg",
      category: "fitness-nutrition",
      brand: "nourish-labs",
      classification: "WELLNESS",
      isFeatured: true,
      priceInPaise: 189900,
      mrpInPaise: 189900,
    },
    {
      slug: "baby-moisturising-cream",
      sku: "BAB-CRM-100",
      name: "Baby Moisturising Cream",
      manufacturer: "Kind Beginnings (demo)",
      packSize: "100 g",
      description: "Demonstration baby-care listing for the storefront catalogue.",
      image: "/images/products/baby-cream.jpg",
      category: "baby-care",
      brand: "kind-beginnings",
      classification: "COSMETIC",
      isFeatured: true,
      priceInPaise: 34900,
      mrpInPaise: 34900,
    },
    {
      slug: "hydrating-face-serum",
      sku: "PER-SER-30",
      name: "Hydrating Face Serum",
      manufacturer: "Atelier Care (demo)",
      packSize: "30 ml",
      description: "Demonstration personal-care listing.",
      image: "/images/categories/personal-care.jpg",
      category: "personal-care",
      brand: "atelier-care",
      classification: "COSMETIC",
      isNew: true,
      priceInPaise: 89900,
      mrpInPaise: 89900,
    },
    {
      slug: "compact-first-aid-kit",
      sku: "AID-KIT-01",
      name: "Compact First Aid Kit",
      manufacturer: "Careline Devices (demo)",
      packSize: "1 kit",
      description: "Demonstration first-aid assortment for home use merchandising.",
      image: "/images/products/firstaid.jpg",
      category: "first-aid",
      brand: "careline-devices",
      classification: "OTC",
      isFeatured: true,
      priceInPaise: 59900,
      mrpInPaise: 59900,
    },
    {
      slug: "digital-bp-monitor",
      sku: "DEV-BPM-01",
      name: "Digital Blood Pressure Monitor",
      manufacturer: "Careline Devices (demo)",
      packSize: "1 device",
      description:
        "Demonstration home-monitoring device. Not a diagnostic service. Follow the packaged instructions of the live product once inventory is connected.",
      image: "/images/products/bp-monitor.jpg",
      category: "medical-devices",
      brand: "careline-devices",
      classification: "DEVICE",
      isFeatured: true,
      priceInPaise: 219900,
      mrpInPaise: 219900,
    },
    {
      slug: "blood-glucose-monitor",
      sku: "DEV-GLM-01",
      name: "Blood Glucose Monitor",
      manufacturer: "Careline Devices (demo)",
      packSize: "1 device",
      description:
        "Demonstration diabetes-care device listing. This website does not provide clinical interpretation.",
      image: "/images/products/glucometer.jpg",
      category: "diabetes-care",
      brand: "careline-devices",
      classification: "DEVICE",
      isFeatured: true,
      priceInPaise: 129900,
      mrpInPaise: 129900,
    },
    {
      slug: "pulse-oximeter",
      sku: "DEV-OXI-01",
      name: "Pulse Oximeter",
      manufacturer: "Careline Devices (demo)",
      packSize: "1 device",
      description: "Demonstration fingertip pulse oximeter listing.",
      image: "/images/products/oximeter.jpg",
      category: "medical-devices",
      brand: "careline-devices",
      classification: "DEVICE",
      isNew: true,
      priceInPaise: 149900,
      mrpInPaise: 149900,
    },
    {
      slug: "ayurvedic-massage-oil",
      sku: "AYU-OIL-200",
      name: "Ayurvedic Massage Oil",
      manufacturer: "Herb & Root (demo)",
      packSize: "200 ml",
      description:
        "Demonstration Ayurvedic wellness listing. Traditional preparations are not presented here as disease treatments.",
      image: "/images/products/ayurveda-oil.jpg",
      category: "ayurvedic-products",
      brand: "herb-root",
      classification: "WELLNESS",
      isFeatured: true,
      priceInPaise: 44900,
      mrpInPaise: 44900,
    },
    {
      slug: "adult-multivitamin",
      sku: "WEL-MVT-30",
      name: "Adult Multivitamin",
      manufacturer: "Nourish Labs (demo)",
      packSize: "30 tablets",
      description: "Demonstration daily multivitamin listing.",
      image: "/images/categories/vitamins.jpg",
      category: "vitamins-supplements",
      brand: "nourish-labs",
      classification: "WELLNESS",
      priceInPaise: 39900,
      mrpInPaise: 39900,
    },
    {
      slug: "schedule-h-demonstration",
      sku: "RX-H-DEMO",
      name: "Prescription medicine (Schedule H) — demonstration",
      genericName: "Not a live SKU",
      manufacturer: "Regulatory Demo Records",
      packSize: "Classification record",
      description:
        "This record exists only to demonstrate Schedule H controls. It is not a real medicine listing, has no selling price, and cannot enter checkout.",
      warning:
        "Schedule H medicines require a valid prescription and pharmacist review. This website will not dispense from an uploaded image.",
      image: "/images/categories/devices.jpg",
      category: "prescription-medicines",
      brand: "regulatory-demo",
      classification: "SCHEDULE_H",
      requiresPrescription: true,
      priceInPaise: null,
      mrpInPaise: null,
    },
    {
      slug: "schedule-h1-demonstration",
      sku: "RX-H1-DEMO",
      name: "Prescription medicine (Schedule H1) — demonstration",
      genericName: "Not a live SKU",
      manufacturer: "Regulatory Demo Records",
      packSize: "Classification record",
      description:
        "Demonstrates Schedule H1 recordkeeping: patient, prescriber, medicine, quantity and three-year retention. Not available for purchase.",
      warning:
        "Schedule H1 supplies, if authorised, require specified records retained for three years, accessible only to authorised personnel.",
      image: "/images/categories/devices.jpg",
      category: "prescription-medicines",
      brand: "regulatory-demo",
      classification: "SCHEDULE_H1",
      requiresPrescription: true,
      scheduleH1RecordRequired: true,
      priceInPaise: null,
      mrpInPaise: null,
    },
    {
      slug: "schedule-x-demonstration",
      sku: "RX-X-DEMO",
      name: "Prescription medicine (Schedule X) — demonstration",
      genericName: "Not a live SKU",
      manufacturer: "Regulatory Demo Records",
      packSize: "Classification record",
      description:
        "Demonstrates Schedule X restrictions, including duplicate prescription handling and two-year record retention. Cannot be purchased online.",
      warning:
        "Schedule X medicines cannot enter unrestricted online purchase. Duplicate prescription records are required where a supply is ever authorised.",
      image: "/images/categories/devices.jpg",
      category: "prescription-medicines",
      brand: "regulatory-demo",
      classification: "SCHEDULE_X",
      requiresPrescription: true,
      scheduleXControls: true,
      priceInPaise: null,
      mrpInPaise: null,
    },
  ];

  for (const item of products) {
    await prisma.product.create({
      data: {
        slug: item.slug,
        sku: item.sku,
        name: item.name,
        genericName: item.genericName ?? "",
        manufacturer: item.manufacturer,
        packSize: item.packSize,
        description: item.description,
        warning: item.warning ?? demoWarning,
        image: item.image,
        gallery: JSON.stringify([item.image]),
        categoryId: cat[item.category],
        brandId: brand[item.brand],
        classification: item.classification,
        requiresPrescription: item.requiresPrescription ?? false,
        scheduleH1RecordRequired: item.scheduleH1RecordRequired ?? false,
        scheduleXControls: item.scheduleXControls ?? false,
        checkoutAllowed: false,
        isDemonstration: true,
        isNew: item.isNew ?? false,
        isFeatured: item.isFeatured ?? false,
        priceInPaise: item.priceInPaise ?? null,
        mrpInPaise: item.mrpInPaise ?? null,
        inventoryStatus: item.requiresPrescription ? "PRESCRIPTION_REVIEW" : "ENQUIRY",
      },
    });
  }

  await prisma.sitePage.createMany({ data: legalPages });

  console.log("Medicart demonstration database seeded.");
  console.log("Demo staff logins are listed in README.md");
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
