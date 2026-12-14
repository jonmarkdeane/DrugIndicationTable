import { useEffect, useRef, useState } from "react";
import originalArtwork from "./assets/pembro-elements-reference.svg";
import patient01 from "./assets/patients/01.jpg";
import patient02 from "./assets/patients/02.jpg";
import patient03 from "./assets/patients/03.jpg";
import patient04 from "./assets/patients/04.jpg";
import patient05 from "./assets/patients/05.jpg";
import patient06 from "./assets/patients/06.jpg";
import patient07 from "./assets/patients/07.jpg";
import patient08 from "./assets/patients/08.jpg";
import patient09 from "./assets/patients/09.jpg";
import patient10 from "./assets/patients/10.jpg";

type Indication = {
  id: number;
  symbol: string;
  name: string;
  group: "solid" | "blood" | "digestive" | "biomarker";
  position: string;
  summary: string;
};

const indications: Indication[] = [
  {
    id: 1,
    symbol: "Me",
    name: "Melanoma",
    group: "solid",
    position: "col-start-1 row-start-1",
    summary:
      "Melanoma is a cancer that develops from pigment-producing melanocytes. Immunotherapy may help the immune system recognize and attack melanoma cells in appropriate patients.",
  },
  {
    id: 2,
    symbol: "Lu",
    name: "Non-Small Cell Lung Cancer",
    group: "digestive",
    position: "col-start-6 row-start-1",
    summary:
      "Non-small cell lung cancer is the most common type of lung cancer. Treatment choices may be informed by stage, tumor characteristics, and biomarker testing.",
  },
  {
    id: 3,
    symbol: "Ms",
    name: "Malignant Pleural Mesothelioma",
    group: "biomarker",
    position: "col-start-7 row-start-1",
    summary:
      "Malignant pleural mesothelioma is a rare cancer affecting the lining of the lungs. Care is typically planned by a multidisciplinary team.",
  },
  {
    id: 4,
    symbol: "Sq",
    name: "Head and Neck Squamous Cell Cancer",
    group: "solid",
    position: "col-start-1 row-start-2",
    summary:
      "This cancer begins in the squamous cells lining areas of the head and neck. The location, stage, and biomarker profile help guide treatment.",
  },
  {
    id: 5,
    symbol: "Hk",
    name: "Classical Hodgkin Lymphoma",
    group: "blood",
    position: "col-start-2 row-start-2",
    summary:
      "Classical Hodgkin lymphoma is a cancer of the lymphatic system. It is distinguished by characteristic Reed–Sternberg cells and is often highly treatable.",
  },
  {
    id: 6,
    symbol: "Ly",
    name: "Primary Mediastinal Large B-Cell Lymphoma",
    group: "digestive",
    position: "col-start-6 row-start-2",
    summary:
      "Primary mediastinal large B-cell lymphoma is an aggressive lymphoma that commonly develops behind the breastbone in the mediastinum.",
  },
  {
    id: 7,
    symbol: "Ur",
    name: "Urothelial Cancer",
    group: "biomarker",
    position: "col-start-7 row-start-2",
    summary:
      "Urothelial cancer most often begins in the bladder lining, but can occur elsewhere in the urinary tract. Stage and prior treatment influence care options.",
  },
  {
    id: 8,
    symbol: "Rd",
    name: "Microsatellite Instability-High or Mismatch Repair Deficient Cancer",
    group: "solid",
    position: "col-start-1 row-start-3",
    summary:
      "MSI-H and dMMR describe tumors with impaired DNA repair. These biomarkers may appear across multiple cancer types and can help inform treatment decisions.",
  },
  {
    id: 9,
    symbol: "Co",
    name: "MSI-H or dMMR Colorectal Cancer",
    group: "blood",
    position: "col-start-2 row-start-3",
    summary:
      "A subset of colorectal cancers has high microsatellite instability or deficient mismatch repair. Testing can reveal important information about tumor biology.",
  },
  {
    id: 10,
    symbol: "Ga",
    name: "Gastric Cancer",
    group: "blood",
    position: "col-start-3 row-start-3",
    summary:
      "Gastric cancer begins in the stomach. Its location, stage, histology, and biomarker results help clinicians develop an individual treatment plan.",
  },
  {
    id: 11,
    symbol: "Es",
    name: "Esophageal Cancer",
    group: "digestive",
    position: "col-start-4 row-start-3",
    summary:
      "Esophageal cancer starts in the tube connecting the throat and stomach. The two main types are squamous cell carcinoma and adenocarcinoma.",
  },
  {
    id: 12,
    symbol: "Ce",
    name: "Cervical Cancer",
    group: "digestive",
    position: "col-start-5 row-start-3",
    summary:
      "Cervical cancer develops in cells of the cervix and is often associated with persistent high-risk HPV infection. Screening can detect changes early.",
  },
  {
    id: 13,
    symbol: "He",
    name: "Hepatocellular Carcinoma",
    group: "digestive",
    position: "col-start-6 row-start-3",
    summary:
      "Hepatocellular carcinoma is the most common primary liver cancer. Liver function, cancer stage, and overall health are central to treatment planning.",
  },
  {
    id: 14,
    symbol: "Bi",
    name: "Biliary Tract Cancer",
    group: "biomarker",
    position: "col-start-7 row-start-3",
    summary:
      "Biliary tract cancers arise in the bile ducts or gallbladder. Molecular testing may identify tumor features that help guide therapy.",
  },
  {
    id: 15,
    symbol: "Mk",
    name: "Merkel Cell Carcinoma",
    group: "solid",
    position: "col-start-1 row-start-4",
    summary:
      "Merkel cell carcinoma is a rare, aggressive skin cancer. It often appears as a painless, rapidly growing nodule on sun-exposed skin.",
  },
  {
    id: 16,
    symbol: "Re",
    name: "Renal Cell Carcinoma",
    group: "blood",
    position: "col-start-2 row-start-4",
    summary:
      "Renal cell carcinoma is the most common kidney cancer in adults. Treatment depends on whether it is localized or has spread beyond the kidney.",
  },
  {
    id: 17,
    symbol: "En",
    name: "Endometrial Carcinoma",
    group: "blood",
    position: "col-start-3 row-start-4",
    summary:
      "Endometrial carcinoma begins in the lining of the uterus. Tumor grade, stage, histology, and molecular profile can all shape care.",
  },
  {
    id: 18,
    symbol: "Mu",
    name: "Tumor Mutational Burden-High Cancer",
    group: "digestive",
    position: "col-start-4 row-start-4",
    summary:
      "Tumor mutational burden measures the number of mutations in tumor DNA. A high result is a biomarker that may be relevant across solid tumor types.",
  },
  {
    id: 19,
    symbol: "Cu",
    name: "Cutaneous Squamous Cell Carcinoma",
    group: "digestive",
    position: "col-start-5 row-start-4",
    summary:
      "Cutaneous squamous cell carcinoma begins in the skin's squamous cells. Most cases are found early, though some can become locally advanced or spread.",
  },
  {
    id: 20,
    symbol: "Br",
    name: "Triple-Negative Breast Cancer",
    group: "digestive",
    position: "col-start-6 row-start-4",
    summary:
      "Triple-negative breast cancer lacks estrogen and progesterone receptors and excess HER2. Biomarker testing can help identify treatment approaches.",
  },
  {
    id: 23,
    symbol: "Ov",
    name: "Ovarian Cancer",
    group: "biomarker",
    position: "col-start-7 row-start-4",
    summary:
      "Ovarian cancer can begin in the ovaries, fallopian tubes, or peritoneum. The tumor type, stage, genetics, and biomarkers help guide care.",
  },
];

const groupClass = {
  solid: "bg-[#d46456]",
  blood: "bg-[#045e6b]",
  digestive: "bg-[#6ab9b1]",
  biomarker: "bg-[#a3af28]",
};

const patientStories = [
  {
    name: "Maya",
    image: patient01,
    story:
      "I started bringing a notebook to every appointment. Writing down my questions helped me feel prepared, and leaning on the people close to me reminded me that I did not have to navigate everything alone.",
  },
  {
    name: "Daniel",
    image: patient02,
    story:
      "My care team encouraged me to take things one conversation at a time. I learned to ask for clear explanations, make space for rest, and keep the routines that helped each day feel like my own.",
  },
  {
    name: "Elena",
    image: patient03,
    story:
      "At first, the amount of information felt overwhelming. Building a simple list of priorities with my family helped me focus on what mattered most and speak openly with my doctors.",
  },
  {
    name: "James",
    image: patient04,
    story:
      "Staying connected to friends gave me something familiar to look forward to. I found that sharing how I was feeling made it easier for others to support me in practical, meaningful ways.",
  },
  {
    name: "Amara",
    image: patient05,
    story:
      "I became more confident once I understood the purpose of each test and appointment. Asking questions helped me become an active partner in decisions about my care.",
  },
  {
    name: "Noah",
    image: patient06,
    story:
      "There were good days and difficult ones. Setting small goals, accepting help, and celebrating progress gave me a sense of momentum throughout treatment.",
  },
  {
    name: "Sofia",
    image: patient07,
    story:
      "My support network became an important part of my care. We created a shared calendar for appointments and meals, which gave me more energy to focus on recovery.",
  },
  {
    name: "Marcus",
    image: patient08,
    story:
      "I learned that it was okay to pause and ask the same question twice. Understanding my options made each decision feel more manageable and helped me communicate what mattered to me.",
  },
  {
    name: "Priya",
    image: patient09,
    story:
      "Keeping parts of my usual routine helped me feel grounded. Short walks, music, and regular conversations with my care team became small but important parts of each week.",
  },
  {
    name: "Alex",
    image: patient10,
    story:
      "I focused on taking the next step rather than trying to solve everything at once. Honest conversations with my family and care team helped me feel informed and supported.",
  },
];

function CloseIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-8 w-8">
      <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="m8.5 8.5 7 7m0-7-7 7" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
    </svg>
  );
}

function ChevronIcon({ direction }: { direction: "up" | "down" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`h-5 w-5 ${direction === "down" ? "rotate-180" : ""}`}
    >
      <path d="m6.5 14.5 5.5-5 5.5 5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
    </svg>
  );
}

export default function App() {
  const [selected, setSelected] = useState<Indication | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const modalContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!selected) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [selected]);

  const openDetails = (item: Indication, trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger;
    setSelected(item);
  };

  const patientStory = selected ? patientStories[(selected.id - 1) % patientStories.length] : null;

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5f5f4]">
      <section
        aria-label="Cancer indications"
        className="w-[min(100vw,177vh)] overflow-hidden bg-[#f5f5f4]"
      >
        <div>
          <div className="mx-auto grid w-full grid-cols-7 grid-rows-4 gap-[clamp(5px,1.5vw,28px)] px-[clamp(10px,4.4vw,72px)] py-[clamp(10px,3.8vw,60px)]">
            <div className="col-start-3 col-end-6 row-start-1 row-end-3 flex items-center justify-center" aria-label="Livkey">
              <svg
                role="img"
                aria-label="Livkey"
                viewBox="975 326 553 174"
                className="w-[72%] mix-blend-multiply"
              >
                <image href={originalArtwork} width="2502.84" height="1407.85" />
              </svg>
            </div>

            {indications.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={(event) => openDetails(item, event.currentTarget)}
                className={`${item.position} ${groupClass[item.group]} indication-tile group aspect-square min-w-0 text-left text-white transition duration-200 hover:z-10 hover:-translate-y-1 hover:shadow-[0_12px_22px_rgba(0,0,0,0.2)] focus-visible:z-10 focus-visible:outline-white focus-visible:outline-offset-4`}
                aria-label={`View details for ${item.name}`}
              >
                <span className="flex h-full flex-col">
                  <span className="tile-number font-bold">{item.id}</span>
                  <span className="tile-symbol mt-[-2px] block font-extrabold leading-none tracking-[-0.07em]">
                    {item.symbol}
                  </span>
                  <span className="tile-label mt-auto block font-bold leading-[1.13]">
                    {item.name}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {selected && patientStory && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-white/72 p-5 backdrop-blur-[1px]"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelected(null);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            style={{ width: "min(94vw, 1020px, 94vh)" }}
            className={`${groupClass[selected.group]} relative aspect-square overflow-hidden text-white shadow-[0_24px_70px_rgba(0,0,0,0.26)]`}
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close details"
              className="absolute right-5 top-5 rounded-full text-white transition hover:rotate-90 focus-visible:outline-white sm:right-7 sm:top-7"
            >
              <CloseIcon />
            </button>
            <div
              ref={modalContentRef}
              className="modal-scroll h-full overflow-y-auto p-8 pr-20 sm:p-12 sm:pr-24"
            >
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] opacity-80">
                Indication {selected.id}
              </p>
              <h2 id="modal-title" className="max-w-[85%] text-3xl font-extrabold leading-tight sm:text-4xl">
                {selected.name}
              </h2>
              <div className="mt-7 h-px w-16 bg-white/60" />
              <p className="mt-7 text-base font-medium leading-7 sm:text-lg sm:leading-8">{selected.summary}</p>
              <figure className="mt-9 flex items-stretch overflow-hidden bg-black/10">
                <figcaption className="flex min-w-0 flex-1 flex-col justify-center p-5 sm:p-7">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/75">Patient story</p>
                  <h3 className="mt-1 text-xl font-extrabold">{patientStory.name}&apos;s story</h3>
                  <p className="mt-1 text-xs font-semibold text-white/70">Living with {selected.name}</p>
                  <blockquote className="mt-3 text-sm font-medium leading-6 text-white/90 sm:text-base sm:leading-7">
                    “{patientStory.story}”
                  </blockquote>
                </figcaption>
                <img
                  src={patientStory.image}
                  alt={`${patientStory.name}, sharing their patient story`}
                  className="aspect-square w-[42%] shrink-0 object-cover"
                />
              </figure>
            </div>
            <div className="absolute bottom-5 right-5 flex flex-col gap-2 sm:bottom-7 sm:right-7">
              <button
                type="button"
                aria-label="Scroll modal content up"
                onClick={() => modalContentRef.current?.scrollBy({ top: -180, behavior: "smooth" })}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/45 bg-white/15 text-white shadow-sm backdrop-blur-sm transition hover:bg-white hover:text-[#333] focus-visible:outline-white"
              >
                <ChevronIcon direction="up" />
              </button>
              <button
                type="button"
                aria-label="Scroll modal content down"
                onClick={() => modalContentRef.current?.scrollBy({ top: 180, behavior: "smooth" })}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/45 bg-white/15 text-white shadow-sm backdrop-blur-sm transition hover:bg-white hover:text-[#333] focus-visible:outline-white"
              >
                <ChevronIcon direction="down" />
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
