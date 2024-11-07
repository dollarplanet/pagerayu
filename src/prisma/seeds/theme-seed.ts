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
  },
  {
    id: 3,
    name: "Cherry Blossom",
    url: "cherry-blossom",
  },
  {
    id: 4,
    name: "Maroon Flower",
    url: "maroon-flower",
  },
  {
    id: 5,
    name: "Sunflower",
    url: "sunflower",
  },
  {
    id: 6,
    name: "Lily",
    url: "lily",
  },
  {
    id: 7,
    name: "Lavender",
    url: "lavender",
  },
  {
    id: 8,
    name: "Sakura",
    url: "sakura",
  },
  {
    id: 9,
    name: "Daisy",
    url: "daisy",
  },
  {
    id: 10,
    name: "Blue Flower",
    url: "blue-flower",
  },
  {
    id: 11,
    name: "Luxury Gold",
    url: "luxury-gold",
  },
  {
    id: 12,
    name: "Red Autumn",
    url: "red-autumn",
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
