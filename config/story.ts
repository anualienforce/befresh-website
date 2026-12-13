import type { DeviceScreen } from "@/components/LaptopFrame";

/**
 * The screens the pinned laptop and phone show while the story scrolls.
 * Index i belongs to chapter i on BOTH devices, so they always show the same feature.
 */
export const laptopScreens: readonly DeviceScreen[] = [
  { src: "/screens/desktop-plan.webp", alt: "Windows Input Arrivals screen, step 1 of 3: choose the fruit and the number of containers" },
  { src: "/screens/desktop-check.webp", alt: "Windows View Arrivals screen with weekly, monthly and yearly tabs and a USD or INR switch" },
  { src: "/screens/desktop-cold-calc.webp", alt: "Windows Calculate Cold Charges screen with boxes and inward date" },
  { src: "/screens/desktop-market.webp", alt: "Windows Select Market Location screen listing three markets" },
  { src: "/screens/desktop-billing.webp", alt: "Windows billing screen with net position, receivables and sales trend" },
];

export const phoneScreens: readonly DeviceScreen[] = [
  { src: "/screens/android-plan.webp", alt: "Android Input Arrivals screen, step 1 of 3: choose the fruit and the number of containers" },
  { src: "/screens/android-check.webp", alt: "Android View Arrivals screen with weekly, monthly and yearly tabs and a USD or INR switch" },
  { src: "/screens/android-cold-calc.webp", alt: "Android Calculate Cold Charges screen with boxes and inward date" },
  { src: "/screens/android-market.webp", alt: "Android Select Market Location screen listing three markets" },
  { src: "/screens/android-billing.webp", alt: "Android billing screen with net position, receivables and sales trend" },
];

interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** CSS aspect-ratio of the frame the photo is cropped into. */
  aspect: string;
  position?: string;
}

/** A crop of the phone screenshot, shown on small screens where the pinned devices are hidden. */
interface Inline {
  src: string;
  alt: string;
  size: { width: number; height: number };
  box: { x: number; y: number; width: number; height: number };
}

export interface Chapter {
  title: string;
  text: string;
  /** Real sections of the app this chapter covers. */
  where: string;
  photo?: Photo;
  inline: Inline;
}

const phone = { width: 1080, height: 2202 };

export const storyIntro = {
  title: "Follow one container of apples through the app",
  lead: "Afghan Gala Apples, from the day the arrival is planned to the day the bill goes out.",
};

// Chapter i is shown with laptopScreens[i] and phoneScreens[i].
export const chapters: readonly Chapter[] = [
  {
    title: "The container is booked",
    text: "Apples are on the water. Before the ship docks, the arrival goes into Plan Arrival: the fruit and the number of containers, then two more steps. There is no notebook to flip through.",
    where: "Plan Arrival",
    photo: {
      src: "/photos/ship.webp",
      alt: "Aerial view of a loaded container ship at sea",
      width: 1600,
      height: 1038,
      aspect: "3 / 2",
    },
    inline: {
      src: phoneScreens[0].src,
      alt: phoneScreens[0].alt,
      size: phone,
      box: { x: 0, y: 0, width: 1080, height: 1350 },
    },
  },
  {
    title: "The container arrives",
    text: "When it lands, open Check Arrivals. Pick a week, a month or a year, switch between USD and INR, and see what is coming in. Customs duty, shipping lines and the landed calculator are one tap away on the same Home screen.",
    where: "Check Arrivals, Customs Duty, Landed Calculator",
    photo: {
      src: "/photos/port.webp",
      alt: "A container crane at a port at dusk",
      width: 1100,
      height: 1650,
      aspect: "4 / 3",
      position: "50% 38%",
    },
    inline: {
      src: phoneScreens[1].src,
      alt: phoneScreens[1].alt,
      size: phone,
      box: { x: 0, y: 0, width: 1080, height: 1050 },
    },
  },
  {
    title: "It goes into cold storage",
    text: "Total boxes, crossing boxes, inward boxes and the inward date go into Calculate Cold Charges, which works out what the storage costs. The cost of holding stock becomes a number and not a guess.",
    where: "Cold Storage",
    inline: {
      src: phoneScreens[2].src,
      alt: phoneScreens[2].alt,
      size: phone,
      box: { x: 0, y: 0, width: 1080, height: 1500 },
    },
  },
  {
    title: "The market opens",
    text: "Add the markets you trade in, such as Bengaluru, Vashi or Vijaywada. Each one keeps its own rates by fruit, and the Home screen shows them with a seven-day line before you name a price.",
    where: "Market Value, Market Updates",
    photo: {
      src: "/photos/apples.webp",
      alt: "Red apples piled on a market stall",
      width: 1400,
      height: 1050,
      aspect: "4 / 3",
    },
    inline: {
      src: phoneScreens[3].src,
      alt: phoneScreens[3].alt,
      size: phone,
      box: { x: 0, y: 0, width: 1080, height: 1000 },
    },
  },
  {
    title: "The bill goes out",
    text: "Sale bills, purchases and supplier payments sit in one place. At the end of the day, Bill shows what customers owe you, what you owe vendors, and where your net position stands.",
    where: "Bill Section, Supplier Payment, Supplier Ledger",
    photo: {
      src: "/photos/owner.webp",
      alt: "A business owner with a laptop and a phone at his desk",
      width: 1400,
      height: 934,
      aspect: "3 / 2",
      position: "50% 30%",
    },
    inline: {
      src: phoneScreens[4].src,
      alt: phoneScreens[4].alt,
      size: phone,
      box: { x: 0, y: 0, width: 1080, height: 1000 },
    },
  },
];
