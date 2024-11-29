import {prismaServer} from "@/helpers/db";

const themes: {id: number, name: string, url: string, thumb?: string}[] = [
  {
    id: 1,
    name: "Wayang",
    url: "wayang",
    thumb: "/thumbnail/wayang.jpg",
  },
  {
    id: 2,
    name: "Islamic Blue",
    url: "islamic-blue",
    thumb: "/thumbnail/islamic-blue.jpg",
  },
  {
    id: 3,
    name: "Cherry Blossom",
    url: "cherry-blossom",
    thumb: "/thumbnail/cherry-blossom.jpg"
  },
  {
    id: 4,
    name: "Maroon Flower",
    url: "maroon-flower",
    thumb: "/thumbnail/maroon-flower.jpg"
  },
  {
    id: 5,
    name: "Sunflower",
    url: "sunflower",
    thumb: "/thumbnail/sunflower.jpg"
  },
  {
    id: 6,
    name: "Lily",
    url: "lily",
    thumb: "/thumbnail/lily.jpg"
  },
  {
    id: 7,
    name: "Lavender",
    url: "lavender",
    thumb: "/thumbnail/lavender.jpg"
  },
  {
    id: 8,
    name: "Sakura",
    url: "sakura",
    thumb: "/thumbnail/sakura.jpg"
  },
  {
    id: 9,
    name: "Daisy",
    url: "daisy",
    thumb: "/thumbnail/daisy.jpg"
  },
  {
    id: 10,
    name: "Blue Flower",
    url: "blue-flower",
    thumb: "/thumbnail/blue-flower.jpg"
  },
  {
    id: 11,
    name: "Luxury Gold",
    url: "luxury-gold",
    thumb: "/thumbnail/luxury-gold.jpg"
  },
  {
    id: 12,
    name: "Red Autumn",
    url: "red-autumn",
    thumb: "/thumbnail/red-autumn.jpg"
  },
  {
    id: 13,
    name: "Crimson Ruby",
    url: "crimson-ruby",
    thumb: "/thumbnail/crimson-ruby.jpg"
  },
  {
    id: 14,
    name: "Celeste Ocean",
    url: "celeste-ocean",
    thumb: "/thumbnail/celeste-ocean.jpg"
  },
];

export async function themeSeed() {
  for(const theme of themes) {
    await prismaServer.theme.upsert({
      where: {
        id: theme.id,
      },
      update: theme,
      create: theme,
    });
  }
}
