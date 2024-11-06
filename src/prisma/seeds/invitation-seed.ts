import { prismaServer } from "@/helpers/db";
import { STATUS } from "@/helpers/status";
import { oneDay } from "@/helpers/utils";

export async function invitationSeed() {
  const themes = await prismaServer.theme.findMany();

  for (const theme of themes) {
    await prismaServer.$transaction(async (tr) => {
      // create invitation
      await tr.invitationSample.upsert({
        where: {
          id: theme.id,
        },
        update: {},
        create: {
          id: theme.id,
          password: "123456",
          status: STATUS.PAID,
          url: `${theme.url}/sample`,
          man: "Budi Hartono",
          woman: "Lusi Meriana",
          query: "Budi Hartono Lusi Meriana sample",
          creator: 1,
          themeId: theme.id,
          thumb: theme.thumb,
          tag: theme.seller,
          expiredAt: new Date((new Date()).getTime() + (oneDay * 365)),
          galleryOn: theme.galleryOn,
          storyOn: theme.storyOn,
        },
      });

      // create detail
      await tr.detailSample.upsert({
        where: {
          id: theme.id
        },
        update: {},
        create: {
          id: theme.id,
          invId: theme.id,
          sentence1: theme.sentence1,
          sentence2: theme.sentence2,
          sentence3: theme.sentence3,
          sentence4: theme.sentence4,
          sentence5: theme.sentence5,
          title1: theme.title1,
          title2: theme.title2,
          title3: theme.title3,
          title4: theme.title4,
          title5: theme.title5,
          title6: theme.title6,
          title7: theme.title7,
          title8: theme.title8,
          title9: theme.title9,
          title10: theme.title10,
          title11: theme.title11,
          title12: theme.title12,
          manFather: "Joshua Mahendra",
          manMother: "Andini Rakabumi",
          manNickname: "Budi",
          manPhoto: "sample/man.jpg",
          womanFather: "Husein Dharma",
          womanMother: "Isabel Istiqla",
          womanNickname: "Lusi",
          womanPhoto: "sample/woman.jpg",
          video: "https://www.youtube.com/watch?v=3JXCj6RK2B4",
        }
      });

      // create gifts
      for (let i = 0; i < 3; i++) {
        await tr.giftSample.upsert({
          where: {
            id: (3 * (theme.id - 1)) + (i + 1)
          },
          update: {},
          create: {
            id: (3 * (theme.id - 1)) + (i + 1),
            invId: theme.id,
            paymentId: i + 1,
            accountName: "Budi Hartono",
            accountNumber: "123456789",
          }
        });
      }

      // create greetings
      await tr.greetingSample.upsert({
        where: {
          id: (3 * (theme.id - 1)) + 1
        },
        update: {},
        create: {
          id: (3 * (theme.id - 1)) + 1,
          invId: theme.id,
          writer: "Laksana Pratama",
          description: "Selamat ya, semoga cepet dikasih momongan, amin.",
          present: true,
        }
      });
      await tr.greetingSample.upsert({
        where: {
          id: (3 * (theme.id - 1)) + 2
        },
        update: {},
        create: {
          id: (3 * (theme.id - 1)) + 2,
          invId: theme.id,
          writer: "Putri Aulia",
          description: "Selamat menempuh kehidupan baru, semoga semakin bahagia.",
          present: false,
        }
      });
      await tr.greetingSample.upsert({
        where: {
          id: (3 * (theme.id - 1)) + 3
        },
        update: {},
        create: {
          id: (3 * (theme.id - 1)) + 3,
          invId: theme.id,
          writer: "Rendi",
          description: "Selamat ya, semoga makin berkah amin.",
          present: true,
        }
      });

      // create gallery
      for (let i = 0; i < 3; i++) {
        await tr.gallerySample.upsert({
          where: {
            id: (3 * (theme.id - 1)) + (i + 1)
          },
          update: {},
          create: {
            id: (3 * (theme.id - 1)) + (i + 1),
            invId: theme.id,
            height: 1000,
            width: 1000,
            src: `sample/gallery${i + 1}.jpg`
          }
        });
      }

      // create story
      await tr.storySample.upsert({
        where: {
          id: (3 * (theme.id - 1)) + 1
        },
        update: {},
        create: {
          id: (3 * (theme.id - 1)) + 1,
          invId: theme.id,
          height: 1000,
          width: 1000,
          src: `sample/story1.jpg`,
          description: "Hari - hari indah akan kulalui bersama dirimu dalam kehangatan yang abadi.",
        }
      });

      await tr.storySample.upsert({
        where: {
          id: (3 * (theme.id - 1)) + 2
        },
        update: {},
        create: {
          id: (3 * (theme.id - 1)) + 2,
          invId: theme.id,
          height: 1000,
          width: 1000,
          src: `sample/story2.jpg`,
          description: "Pelangi telah menunggu kita di atas awan yang cerah.",
        }
      });

      await tr.storySample.upsert({
        where: {
          id: (3 * (theme.id - 1)) + 3
        },
        update: {},
        create: {
          id: (3 * (theme.id - 1)) + 3,
          invId: theme.id,
          height: 1000,
          width: 1000,
          src: `sample/story3.jpg`,
          description: "Kita akan berjalan bersama menyusuri surga kehidupan ini.",
        }
      });
    });
  }
}