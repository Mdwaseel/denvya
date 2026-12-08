export type DeviceMode = {
  id: string;
  label: string;
  status: string;
  percent: number;
  led: string;
  ring: string;
  description: string;
};

export const MODES: DeviceMode[] = [
  {
    id: "focus",
    label: "Focus",
    status: "Focus Ready",
    percent: 98,
    led: "#ffb45c",
    ring: "#12ccff",
    description: "Balanced warm light and steady movement for the everyday routine.",
  },
  {
    id: "clean",
    label: "Clean",
    status: "Deep Clean",
    percent: 92,
    led: "#5fe6ff",
    ring: "#12ccff",
    description: "Full-arch contact with the controlled movement programme under evaluation.",
  },
  {
    id: "whiten",
    label: "Whiten",
    status: "Bright Cycle",
    percent: 86,
    led: "#f8f4ec",
    ring: "#f1ede4",
    description: "A cool white cycle concept paired with a longer guided session.",
  },
  {
    id: "gum",
    label: "Gum Care",
    status: "Gentle Mode",
    percent: 94,
    led: "#ff8da6",
    ring: "#ff8da6",
    description: "Softer pressure guidance designed around tissue comfort.",
  },
  {
    id: "night",
    label: "Night",
    status: "Night Rest",
    percent: 100,
    led: "#7b8cff",
    ring: "#7b8cff",
    description: "A quiet evening cycle with a dimmed display and lower light.",
  },
];
