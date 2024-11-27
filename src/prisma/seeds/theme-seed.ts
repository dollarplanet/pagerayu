import {prismaServer} from "@/helpers/db";

const themes: {id: number, name: string, url: string, thumb?: string}[] = [
  {
    id: 1,
    name: "Wayang",
    url: "wayang",
    thumb: "/thumbnail/wayang.png",
  },
  {
    id: 2,
    name: "Islamic Blue",
    url: "islamic-blue",
    thumb: "/thumbnail/islamic-blue.png",
  },
  {
    id: 3,
    name: "Cherry Blossom",
    url: "cherry-blossom",
    thumb: "/thumbnail/cherry-blossom.png"
  },
  {
    id: 4,
    name: "Maroon Flower",
    url: "maroon-flower",
    thumb: "/thumbnail/maroon-flower.png"
  },
  {
    id: 5,
    name: "Sunflower",
    url: "sunflower",
    thumb: "/thumbnail/sunflower.png"
  },
  {
    id: 6,
    name: "Lily",
    url: "lily",
    thumb: "/thumbnail/lily.png"
  },
  {
    id: 7,
    name: "Lavender",
    url: "lavender",
    thumb: "/thumbnail/lavender.png"
  },
  {
    id: 8,
    name: "Sakura",
    url: "sakura",
    thumb: "/thumbnail/sakura.png"
  },
  {
    id: 9,
    name: "Daisy",
    url: "daisy",
    thumb: "/thumbnail/daisy.png"
  },
  {
    id: 10,
    name: "Blue Flower",
    url: "blue-flower",
    thumb: "/thumbnail/blue-flower.png"
  },
  {
    id: 11,
    name: "Luxury Gold",
    url: "luxury-gold",
    thumb: "/thumbnail/luxury-gold.png"
  },
  {
    id: 12,
    name: "Red Autumn",
    url: "red-autumn",
    thumb: "/thumbnail/red-autumn.png"
  },
  {
    id: 13,
    name: "Crimson Ruby",
    url: "crimson-ruby",
    thumb: "/thumbnail/crimson-ruby.png"
  },
  {
    id: 14,
    name: "Celeste Ocean",
    url: "celeste-ocean",
    thumb: "/thumbnail/celeste-ocean.png"
  },
];

export async function themeSeed() {
  for(const theme of themes) {
    await prismaServer.theme.upsert({
      where: {
        id: theme.id,
      },
      update: {},
      create: theme,
    });
  }
}
