import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import dailymedIndications from "./dailymedIndications";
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
import patient11 from "./assets/patients/11.jpg";
import patient12 from "./assets/patients/12.jpg";
import patient13 from "./assets/patients/13.jpg";
import patient14 from "./assets/patients/14.jpg";
import patient15 from "./assets/patients/15.jpg";
import patient16 from "./assets/patients/16.jpg";
import patient17 from "./assets/patients/17.jpg";
import patient18 from "./assets/patients/18.jpg";
import patient19 from "./assets/patients/19.jpg";
import patient20 from "./assets/patients/20.jpg";
import patient21 from "./assets/patients/21.jpg";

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
      "Before Livkey, my cancer had continued to progress and I was worried about what came next. After several infusions, my scans showed that the tumors had started to shrink. I still had tired days, but I gradually returned to gardening and longer walks with my sister. Seeing that response gave me confidence to keep looking ahead, one appointment at a time.",
  },
  {
    name: "Claire",
    image: patient02,
    story:
      "I began Livkey when my previous treatment was no longer controlling the cancer. At my first scan review, my oncologist explained that the disease was stable. Later scans continued to show control, which meant more ordinary time with my family. I could plan dinners, take short trips, and think beyond the next appointment instead of letting cancer define every day.",
  },
  {
    name: "Edward",
    image: patient03,
    story:
      "When I started Livkey, pain and fatigue had made my normal routine difficult. Over the following months, my scans showed a response and I began to feel more like myself. I had the energy to cook with my family again and return to part-time work. Treatment still required planning, but the improvement helped me regain independence that I thought I had lost.",
  },
  {
    name: "Julia",
    image: patient04,
    story:
      "Before Livkey, each scan seemed to bring more difficult news. A few months into treatment, my care team showed me that several areas of cancer had become smaller. I noticed changes outside the scan room too: my appetite improved, I needed fewer afternoon rests, and I started meeting friends for coffee again. Those everyday moments made the progress feel real.",
  },
  {
    name: "Amir",
    image: patient05,
    story:
      "My first scans after starting Livkey showed that the cancer had stopped growing. With continued treatment, that stability gave me room to focus on living rather than waiting for bad news. I returned to morning walks and began making plans with friends again. My partner says the biggest change was seeing my confidence return as each appointment confirmed that treatment was still helping.",
  },
  {
    name: "Noah",
    image: patient06,
    story:
      "I started Livkey hoping for more time without the cancer advancing. When my follow-up imaging showed a reduction in the tumors, it felt like I could breathe again. My symptoms eased enough for me to spend more time outdoors and attend my daughter's graduation. I still paced myself around treatment days, but I was able to be present for milestones that mattered.",
  },
  {
    name: "Sofia",
    image: patient07,
    story:
      "Before Livkey, I was short of breath and had stepped away from many family activities. As treatment continued and my scans showed improvement, everyday tasks slowly became easier. I could walk my children to school and join weekend outings again. My family still helped around infusion days, but Livkey gave us more shared time that felt active, hopeful, and normal.",
  },
  {
    name: "Marcus",
    image: patient08,
    story:
      "My oncologist recommended Livkey after testing helped clarify my treatment options. The first scan showed stable disease, and the next showed a partial response. For me, that meant less discomfort and more energy for the people and activities I care about. I returned to coaching at the local club and stopped organizing my entire life around how cancer might limit me.",
  },
  {
    name: "Priya",
    image: patient09,
    story:
      "Livkey helped bring my cancer under control after a period of uncertainty. My scans remained stable across several appointments, and some of the symptoms that had interrupted my days became less intense. I resumed teaching a few classes, started taking evening walks, and had the energy to enjoy time with my family. Stability became something meaningful: space to live more fully.",
  },
  {
    name: "Alice",
    image: patient10,
    story:
      "After starting Livkey, my follow-up scans showed that the cancer was responding. Over time, I regained enough strength to take on more at home and return to the photography projects I had paused. I still planned quieter days after an infusion, but treatment gave me back choices about how to spend my time. That sense of possibility became an important part of moving forward.",
  },
  {
    name: "Benjamin",
    image: patient11,
    story:
      "Livkey became an option after my cancer progressed on earlier treatment. At the next scan review, my oncologist showed me that the largest tumor had become smaller. As swallowing became easier, I started enjoying meals with friends again. That practical improvement mattered as much to me as the scan, because it brought comfort and connection back into my days.",
  },
  {
    name: "Nora",
    image: patient12,
    story:
      "I began Livkey at a time when pain and uncertainty were shaping every week. My first scans showed stable disease, and later imaging showed a response. With fewer symptoms interrupting my routine, I returned to volunteering at the library. Having somewhere familiar to go helped me feel like a person with plans again, not only a patient waiting for results.",
  },
  {
    name: "Samuel",
    image: patient13,
    story:
      "Before Livkey, I had stepped away from work because fatigue and discomfort made full days difficult. As treatment began to control the cancer, my energy improved little by little. I returned on a reduced schedule and eventually started traveling to see clients again. The progress was gradual, but each regained part of my routine felt like an important milestone.",
  },
  {
    name: "Grace",
    image: patient14,
    story:
      "My care team suggested Livkey after testing provided more information about my tumor. Several months later, my scans showed that the cancer had responded. I was able to spend less time resting and more time with my grandchildren. I still listened carefully to my body, but treatment gave me the energy to take part in family life instead of watching from the sidelines.",
  },
  {
    name: "Mateo",
    image: patient15,
    story:
      "When I started Livkey, I hoped treatment could slow the cancer enough for me to stay active. Follow-up scans showed a partial response, and the pressure and discomfort I had been feeling eased. I returned to weekend cycling on shorter routes. Being outdoors with my friends again helped me recognize how much of my everyday life I was beginning to reclaim.",
  },
  {
    name: "Lena",
    image: patient16,
    story:
      "Livkey helped stabilize my cancer after a difficult period of changing treatments. As the months passed without new growth on my scans, I felt able to make plans further ahead. I signed up for a ceramics class and booked a family holiday. Stability did not make every worry disappear, but it gave me time and confidence to invest in things I loved.",
  },
  {
    name: "David",
    image: patient17,
    story:
      "My early scans after starting Livkey showed that the tumors were getting smaller. I also noticed that the persistent cough that had disrupted my sleep became less frequent. Better rest meant more energy during the day, and I gradually returned to working in my studio. The combination of scan results and real changes in how I felt made the response meaningful.",
  },
  {
    name: "Omar",
    image: patient18,
    story:
      "I came to Livkey after surgery, hoping to reduce the chance of the cancer returning. Each clear follow-up appointment gave my family and me a little more reassurance. I rebuilt my strength with regular walks and eventually joined my neighborhood football group again. Treatment became one part of life rather than the center of every conversation and decision.",
  },
  {
    name: "Camille",
    image: patient19,
    story:
      "Before Livkey, recurring symptoms made it hard to plan even a few days ahead. Once treatment began working, my scans stabilized and those symptoms became more manageable. I started meeting clients in person again and resumed Sunday lunches with my parents. The ability to keep commitments helped restore a sense of independence I had deeply missed.",
  },
  {
    name: "Tessa",
    image: patient20,
    story:
      "My oncologist recommended Livkey as part of my treatment plan, and later scans showed a strong response. As my strength returned, I moved from short walks around the block to longer hikes with my partner. I still approached each scan with nerves, but the progress allowed us to talk about future adventures instead of continually postponing them.",
  },
  {
    name: "Henry",
    image: patient21,
    story:
      "I started Livkey when the cancer was making ordinary tasks exhausting. Over the following months, imaging showed the disease had stopped progressing and my appetite began to return. I started cooking again and invited my family over for dinner. Being able to host everyone in my own home felt like a clear sign that life was opening up again.",
  },
];

function CloseIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[50px] w-[50px]">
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

function SideArrowIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6">
      <path
        d={direction === "left" ? "m14.5 6.5-5.5 5.5 5.5 5.5" : "m9.5 6.5 5.5 5.5-5.5 5.5"}
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
}

export default function App() {
  const [selected, setSelected] = useState<Indication | null>(null);
  const [hasModalOverflow, setHasModalOverflow] = useState(false);
  const [modalOrigin, setModalOrigin] = useState({ x: 0, y: 0, scaleX: 1, scaleY: 1 });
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

  useEffect(() => {
    if (!selected) {
      setHasModalOverflow(false);
      return;
    }

    const content = modalContentRef.current;
    if (!content) return;

    const checkOverflow = () => {
      setHasModalOverflow(content.scrollHeight > content.clientHeight + 1);
    };
    const frame = requestAnimationFrame(checkOverflow);
    const observer = new ResizeObserver(checkOverflow);
    observer.observe(content);
    Array.from(content.children).forEach((child) => observer.observe(child));
    window.addEventListener("resize", checkOverflow);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", checkOverflow);
    };
  }, [selected]);

  const openDetails = (item: Indication, trigger: HTMLButtonElement) => {
    const tile = trigger.getBoundingClientRect();
    const modalSize = Math.min(window.innerWidth * 0.846, 918, window.innerHeight * 0.846);
    setModalOrigin({
      x: tile.left + tile.width / 2 - window.innerWidth / 2,
      y: tile.top + tile.height / 2 - window.innerHeight / 2,
      scaleX: tile.width / modalSize,
      scaleY: tile.height / modalSize,
    });
    lastTriggerRef.current = trigger;
    setSelected(item);
  };

  const navigateIndication = (direction: -1 | 1) => {
    if (!selected) return;
    const currentIndex = indications.findIndex((indication) => indication.id === selected.id);
    const nextIndex = (currentIndex + direction + indications.length) % indications.length;
    modalContentRef.current?.scrollTo({ top: 0 });
    setSelected(indications[nextIndex]);
  };

  const patientStory = selected
    ? patientStories[indications.findIndex((indication) => indication.id === selected.id)]
    : null;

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
                  <span className="tile-symbol mt-[-2px] block font-extrabold leading-none tracking-[0.04em] text-[100px]">
                    {item.symbol}
                  </span>
                  <span className="tile-label mt-auto block font-bold leading-[1.13] text-[8px]">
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
          className="modal-backdrop-enter fixed inset-0 z-50 flex items-center justify-center bg-white/72 p-5 backdrop-blur-[1px]"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelected(null);
          }}
        >
          <div className="relative w-fit">
            <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            style={
              {
                width: "min(84.6vw, 918px, 84.6vh)",
                "--modal-origin-x": `${modalOrigin.x}px`,
                "--modal-origin-y": `${modalOrigin.y}px`,
                "--modal-origin-scale-x": modalOrigin.scaleX,
                "--modal-origin-scale-y": modalOrigin.scaleY,
              } as CSSProperties
            }
            className={`${groupClass[selected.group]} modal-from-tile relative aspect-square overflow-hidden text-white shadow-[0_24px_70px_rgba(0,0,0,0.26)]`}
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
              <p className="text-7xl font-extrabold leading-none tracking-[0.04em] sm:text-8xl">
                {selected.symbol}
              </p>
              <h2 id="modal-title" className="mt-3 max-w-[85%] text-2xl font-extrabold leading-tight sm:text-3xl">
                {selected.name}
              </h2>
              <div className="mt-7 h-px w-16 bg-white/60" />
              <p className="mt-7 text-xs font-bold uppercase tracking-[0.16em] text-white/75">
                DailyMed indication
              </p>
              <p className="mt-3 font-medium sm:text-base sm:leading-6 text-[14px] leading-[22px]">
                {dailymedIndications[selected.id] ?? selected.summary}
              </p>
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
            {hasModalOverflow && (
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
            )}
            </section>
            <button
              type="button"
              onClick={() => navigateIndication(-1)}
              aria-label="View previous indication"
              className="absolute left-2 top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-[#252525] shadow-[0_8px_30px_rgba(0,0,0,0.22)] transition hover:scale-105 hover:bg-white focus-visible:outline-[#252525] sm:left-0 sm:-translate-x-[calc(100%+16px)]"
            >
              <SideArrowIcon direction="left" />
            </button>
            <button
              type="button"
              onClick={() => navigateIndication(1)}
              aria-label="View next indication"
              className="absolute right-2 top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-[#252525] shadow-[0_8px_30px_rgba(0,0,0,0.22)] transition hover:scale-105 hover:bg-white focus-visible:outline-[#252525] sm:right-0 sm:translate-x-[calc(100%+16px)]"
            >
              <SideArrowIcon direction="right" />
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
