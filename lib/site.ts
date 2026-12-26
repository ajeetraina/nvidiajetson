export const site = {
  name: "Jetson Developer Hub",
  brand: "Jetson Developer Hub by Collabnix",
  tagline: "Everything You Need to Build AI at the Edge.",
  url: "https://nvidiajetson.collabnix.com",
  description:
    "Independent, hardware-verified developer hub for NVIDIA Jetson: commands, containers, AI model compatibility, benchmarks and troubleshooting, tested on a physical Jetson AGX Thor.",
  github: "https://github.com/ajeetraina/nvidiajetson",
  collabnix: "https://collabnix.com",
  community: "https://collabnix.com/community/",
  blog: "https://collabnix.com/",
  disclaimer:
    "Independent community project by Collabnix. Not affiliated with, operated by, or endorsed by NVIDIA. NVIDIA and Jetson are trademarks of NVIDIA Corporation.",
};

export type NavItem = { label: string; href: string; description?: string; external?: boolean };
export type NavGroup = { label: string; href: string; items?: NavItem[] };

export const nav: NavGroup[] = [
  {
    label: "Devices",
    href: "/devices/",
    items: [
      { label: "Jetson AGX Thor", href: "/devices/jetson-agx-thor/", description: "Blackwell GPU, 128 GB, JetPack 7" },
      { label: "Jetson AGX Orin", href: "/devices/jetson-agx-orin/", description: "275 TOPS, JetPack 5/6/7.2" },
      { label: "Jetson Orin Nano Super", href: "/devices/jetson-orin-nano/", description: "67 TOPS developer kit" },
      { label: "All devices", href: "/devices/", description: "Current and legacy modules" },
    ],
  },
  { label: "Commands", href: "/commands/" },
  { label: "Snippets", href: "/snippets/" },
  { label: "AI Models", href: "/models/" },
  { label: "Containers", href: "/containers/" },
  { label: "Use Cases", href: "/use-cases/" },
  { label: "Benchmarks", href: "/benchmarks/" },
  { label: "Labs", href: "/labs/" },
  { label: "Troubleshooting", href: "/troubleshooting/" },
  { label: "Blog", href: "https://collabnix.com/", items: undefined },
];
