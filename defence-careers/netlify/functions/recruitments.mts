import type { Context, Config } from "@netlify/functions";
import { getStore } from "@netlify/blobs";

// Real, sourced seed data (verified 15 Aug 2026). This is the initial state of
// the live database — after this, all changes go through the admin panel and
// persist in Netlify Blobs, not in this file.
const SEED = [
  {
    id: "seed-army-lsrc-2026",
    force: "army",
    post: "UHQ Quota Relation Rally Bharti — Ladakh Scouts Regiment Centre (LSRC), Leh",
    vacancies: "Not centrally published (rally-specific)",
    qualification: "Dependents of Army personnel (relation certificate) or sportspersons",
    ageMin: 17.5,
    ageMax: 23,
    salary: "Soldier / Agnipath pay scale on enrolment",
    open: "2026-08-11",
    close: "2026-08-22",
    exam: "Recruitment rally: PFT → Written test → Medical — no separate CEE for this rally",
    selection: "Rally at LSRC, Gupuk (Leh) → PFT → Medical → Merit list",
    officialOverride: "https://joinindianarmy.nic.in",
    note: "Special drive for dependents of Army personnel and sportspersons.",
    lastVerified: "2026-08-15"
  },
  {
    id: "seed-army-ncc-125",
    force: "army",
    post: "NCC Special Entry Scheme — 125th Course, OTA Chennai (commencing Apr 2027)",
    vacancies: "Not yet published",
    qualification: "Graduate holding NCC 'C' Certificate",
    ageMin: 19,
    ageMax: 25,
    salary: "₹56,100 – ₹1,77,500 + allowances on commissioning",
    open: null,
    close: null,
    datesTBD: true,
    noticeDate: "Notification released — exact application window not yet confirmed",
    exam: "SSB Interview only (no written exam for this entry)",
    selection: "Shortlisting → SSB (5-day) → Medical → Merit list",
    officialOverride: "https://joinindianarmy.nic.in",
    lastVerified: "2026-08-15"
  },
  {
    id: "seed-navy-agniveer-2027",
    force: "navy",
    post: "Agniveer (SSR / MR / SSR-Medical) — 01/2027 & 02/2027 batches",
    vacancies: "Trade-wise, to be finalised per service requirement",
    qualification: "10th pass (MR) / 12th with PCM (SSR) / 12th with PCB (SSR-Medical)",
    ageMin: 17,
    ageMax: 21,
    salary: "≈ ₹30,000/month rising, 4-year tour (Agnipath scheme)",
    open: "2026-03-14",
    close: "2026-04-06",
    exam: "Indian Navy Entrance Test (INET), computer-based",
    selection: "INET → Physical Fitness Test → written exam → Medical",
    officialOverride: "https://joinindiannavy.gov.in",
    lastVerified: "2026-08-15"
  },
  {
    id: "seed-afcat-02-2026",
    force: "iaf",
    post: "AFCAT 02/2026 — Flying & Ground Duty (Technical / Non-Technical)",
    vacancies: 379,
    qualification: "Graduate (branch-specific; Flying Branch needs 10+2 with Physics & Maths)",
    ageMin: 20,
    ageMax: 26,
    salary: "₹56,100 – ₹1,77,500 + allowances",
    open: "2026-05-20",
    close: "2026-06-21",
    exam: "AFCAT written exam (held 8 Aug 2026) → AFSB (5-day) → Medical",
    selection: "AFCAT → AFSB → Medical → Merit list",
    officialOverride: "https://afcat.edcil.co.in",
    lastVerified: "2026-08-15"
  },
  {
    id: "seed-sscgd-2026-bsf",
    force: "bsf",
    post: "SSC GD Constable (General Duty) 2026",
    vacancies: 524,
    qualification: "10th pass (Matriculation)",
    ageMin: 18,
    ageMax: 23,
    salary: "Level 3 (₹21,700 – ₹69,100)",
    open: "2025-12-01",
    close: "2025-12-31",
    exam: "Computer-Based Examination (Feb–Apr 2026)",
    selection: "CBE → Physical Standard/Efficiency Test → Medical → Document Verification",
    officialOverride: "https://ssc.gov.in",
    note: "Conducted centrally by SSC across BSF, CISF, CRPF, ITBP, SSB and Assam Rifles.",
    lastVerified: "2026-08-15"
  },
  {
    id: "seed-sscgd-2026-cisf",
    force: "cisf",
    post: "SSC GD Constable (General Duty) 2026",
    vacancies: 13135,
    qualification: "10th pass (Matriculation)",
    ageMin: 18,
    ageMax: 23,
    salary: "Level 3 (₹21,700 – ₹69,100)",
    open: "2025-12-01",
    close: "2025-12-31",
    exam: "Computer-Based Examination (Feb–Apr 2026)",
    selection: "CBE → Physical Standard/Efficiency Test → Medical → Document Verification",
    officialOverride: "https://ssc.gov.in",
    note: "Conducted centrally by SSC across BSF, CISF, CRPF, ITBP, SSB and Assam Rifles.",
    lastVerified: "2026-08-15"
  },
  {
    id: "seed-sscgd-2026-crpf",
    force: "crpf",
    post: "SSC GD Constable (General Duty) 2026",
    vacancies: 5366,
    qualification: "10th pass (Matriculation)",
    ageMin: 18,
    ageMax: 23,
    salary: "Level 3 (₹21,700 – ₹69,100)",
    open: "2025-12-01",
    close: "2025-12-31",
    exam: "Computer-Based Examination (Feb–Apr 2026)",
    selection: "CBE → Physical Standard/Efficiency Test → Medical → Document Verification",
    officialOverride: "https://ssc.gov.in",
    note: "Conducted centrally by SSC across BSF, CISF, CRPF, ITBP, SSB and Assam Rifles.",
    lastVerified: "2026-08-15"
  },
  {
    id: "seed-sscgd-2026-ssb",
    force: "ssb",
    post: "SSC GD Constable (General Duty) 2026",
    vacancies: 1764,
    qualification: "10th pass (Matriculation)",
    ageMin: 18,
    ageMax: 23,
    salary: "Level 3 (₹21,700 – ₹69,100)",
    open: "2025-12-01",
    close: "2025-12-31",
    exam: "Computer-Based Examination (Feb–Apr 2026)",
    selection: "CBE → Physical Standard/Efficiency Test → Medical → Document Verification",
    officialOverride: "https://ssc.gov.in",
    note: "Conducted centrally by SSC across BSF, CISF, CRPF, ITBP, SSB and Assam Rifles.",
    lastVerified: "2026-08-15"
  },
  {
    id: "seed-sscgd-2026-itbp",
    force: "itbp",
    post: "SSC GD Constable (General Duty) 2026",
    vacancies: 1099,
    qualification: "10th pass (Matriculation)",
    ageMin: 18,
    ageMax: 23,
    salary: "Level 3 (₹21,700 – ₹69,100)",
    open: "2025-12-01",
    close: "2025-12-31",
    exam: "Computer-Based Examination (Feb–Apr 2026)",
    selection: "CBE → Physical Standard/Efficiency Test → Medical → Document Verification",
    officialOverride: "https://ssc.gov.in",
    note: "Conducted centrally by SSC across BSF, CISF, CRPF, ITBP, SSB and Assam Rifles.",
    lastVerified: "2026-08-15"
  },
  {
    id: "seed-sscgd-2026-ar",
    force: "assamrifles",
    post: "SSC GD Rifleman (General Duty) 2026",
    vacancies: 1556,
    qualification: "10th pass (Matriculation)",
    ageMin: 18,
    ageMax: 23,
    salary: "Level 3 (₹21,700 – ₹69,100)",
    open: "2025-12-01",
    close: "2025-12-31",
    exam: "Computer-Based Examination (Feb–Apr 2026)",
    selection: "CBE → Physical Standard/Efficiency Test → Medical → Document Verification",
    officialOverride: "https://ssc.gov.in",
    note: "Conducted centrally by SSC across BSF, CISF, CRPF, ITBP, SSB and Assam Rifles.",
    lastVerified: "2026-08-15"
  },
  {
    id: "seed-sscgd-2027",
    force: "crpf",
    post: "SSC GD Constable / Rifleman 2027 — BSF · CISF · CRPF · ITBP · SSB · Assam Rifles",
    vacancies: "To be announced",
    qualification: "10th pass (Matriculation)",
    ageMin: 18,
    ageMax: 23,
    salary: "Level 3 (₹21,700 – ₹69,100)",
    open: null,
    close: null,
    datesTBD: true,
    noticeDate: "Notification expected 30 Sep 2026, per the SSC exam calendar",
    exam: "Computer-Based Examination expected Jan–Feb 2027",
    selection: "CBE → Physical Standard/Efficiency Test → Medical → Document Verification",
    officialOverride: "https://ssc.gov.in",
    lastVerified: "2026-08-15"
  },
  {
    id: "seed-upsc-capf-ac-2026",
    force: "crpf",
    post: "UPSC CAPF Assistant Commandant (Group A) 2026 — BSF · CRPF · CISF · ITBP · SSB",
    vacancies: 349,
    qualification: "Bachelor's degree (any discipline)",
    ageMin: 20,
    ageMax: 25,
    salary: "Level 10 (₹56,100 – ₹1,77,500)",
    open: "2026-02-20",
    close: "2026-03-12",
    exam: "Written exam (held 19 Jul 2026, Papers I & II)",
    selection: "Written → Physical Standards/Efficiency Test → Medical → Interview → Merit list",
    officialOverride: "https://upsc.gov.in",
    note: "Conducted centrally by UPSC across BSF, CRPF, CISF, ITBP and SSB.",
    lastVerified: "2026-08-15"
  }
];

function getDataStore() {
  return getStore("defence-careers");
}

export default async (req: Request, context: Context) => {
  const store = getDataStore();

  if (req.method === "GET") {
    let data = await store.get("recruitments", { type: "json" });
    if (!data) {
      data = SEED;
      await store.setJSON("recruitments", data);
    }
    return new Response(JSON.stringify(data), {
      headers: { "content-type": "application/json" },
    });
  }

  if (req.method === "POST") {
    const key = req.headers.get("x-admin-key");
    if (key !== Netlify.env.get("ADMIN_KEY")) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { "content-type": "application/json" },
      });
    }
    const body = await req.json();
    let data = await store.get("recruitments", { type: "json" });
    if (!data) data = SEED;
    const id = "r_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    const record = { ...body, id };
    data.push(record);
    await store.setJSON("recruitments", data);
    return new Response(JSON.stringify(record), {
      status: 201,
      headers: { "content-type": "application/json" },
    });
  }

  return new Response(JSON.stringify({ error: "Method not allowed" }), {
    status: 405,
    headers: { "content-type": "application/json" },
  });
};

export const config: Config = {
  path: "/api/recruitments",
};
