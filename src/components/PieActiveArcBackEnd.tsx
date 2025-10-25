import { PieChart } from "@mui/x-charts/PieChart";

// Data derived from https://gs.statcounter.com/os-market-share/desktop/worldwide/2023
// And https://gs.statcounter.com/os-market-share/mobile/worldwide/2023
// And https://gs.statcounter.com/platform-market-share/desktop-mobile-tablet/worldwide/2023
// For the month of December 2023

export const desktopOS = [
  {
    label: "Node.js",
    value: 64.87,
  },
  {
    label: "Django",
    value: 26.43,
  },
  {
    label: "Laravel",
    value: 18.73,
  },
  {
    label: "Asp.net",
    value: 7.22,
  },
  {
    label: "Spring Boot",
    value: 4.65,
  },
];

export const mobileOS = [
  {
    label: "Android",
    value: 70.48,
  },
  {
    label: "iOS",
    value: 28.8,
  },
  {
    label: "Other",
    value: 0.71,
  },
];

export const platforms = [
  {
    label: "Mobile",
    value: 59.12,
  },
  {
    label: "Desktop",
    value: 40.88,
  },
];

const normalize = (v: number, v2: number) =>
  Number.parseFloat(((v * v2) / 100).toFixed(2));

export const mobileAndDesktopOS = [
  ...mobileOS.map((v) => ({
    ...v,
    label: v.label === "Other" ? "Other (Mobile)" : v.label,
    value: normalize(v.value, platforms[0].value),
  })),
  ...desktopOS.map((v) => ({
    ...v,
    label: v.label === "Other" ? "Other (Desktop)" : v.label,
    value: normalize(v.value, platforms[1].value),
  })),
];

export const valueFormatter = (item: { value: number }) => `${item.value}%`;

export default function PieActiveArcBackEnd() {
  return (
    <PieChart
      series={[
        {
          data: desktopOS,
          highlightScope: { fade: "global", highlight: "item" },
          faded: { innerRadius: 30, additionalRadius: -30, color: "gray" },
          valueFormatter,
        },
      ]}
      height={200}
      width={200}
    />
  );
}
