"use client";

import {Pacifico} from "next/font/google";
import YoutubePlayer from "@/components/youtube_player/youtube_player";
import StoryBox from "@/components/story_box/story_box";
import GiftBox from "@/components/gift_box/gift_box";
import StoryViewer from "@/components/story_viewer/story_viewer";
import {useToggle} from "@/helpers/toggle_hook";
import Image from "next/image";
import {motion} from "framer-motion";
import {swipeLeftProp} from "@/components/animation_props";
import Gallery from "@/components/gallery/gallery";
import CountDown from "@/components/count_down/count_down";
import useScrollHint from "@/components/scroll_hint/scroll_hint_hook";
import useFloatingNavigator from "@/components/floating_navigator/floating_navigator_hook";
import useMusicPlayer from "@/components/music_player/music_player_hook";
import FloatingNavigator from "@/components/floating_navigator/floating_navigator";
import ScrollHint from "@/components/scroll_hint/scroll_hint";
import MusicPlayerControl from "@/components/music_player/music_player_control";
import {GreetingInput} from "@/components/greeting_input/greeting_input";
import {GreetingList} from "@/components/greeting_list/greeting_list";
import {Envelope} from "@/invitations/luxury_moment/envelope/envelope";
import {SectionTitle} from "@/invitations/luxury_moment/section_title/section_title";
import {BrideSection} from "@/invitations/luxury_moment/bride_section/bride_section";
import {Divider} from "@/invitations/luxury_moment/divider/divider";
import {CardWrapper} from "@/invitations/luxury_moment/card_wrapper/card_wrapper";
import {AddressBox} from "@/invitations/luxury_moment/address_box/address_box";
import {QuoteBox} from "@/invitations/luxury_moment/quote_box/quote_box";
import {PublicData} from "@/models/public_data";
import {Bride} from "@/models/bride";

const pacifico = Pacifico({
  weight: "400",
  subsets: ["latin"],
});

type Props = {
  data: PublicData,
  id: string,
}

export default function(props: Props) {
  const {active: opened, enable: open} = useToggle();
  const {handleScroll, scrollHintShowed, scrollRef} = useScrollHint();
  const {selectedNav, handler1, handler2, handler3, handler4, handler5} = useFloatingNavigator();
  const {play, MusicPlayer, playing, togglePlayer} = useMusicPlayer();
  const man = props.data.pria as Bride;
  const woman = props.data.wanita as Bride;
  const brides: [Bride, Bride] = [man, woman];

  return (
    <main className="w-full h-full overflow-y-clip overflow-x-clip">
      <Envelope opened={opened} onClick={function() {
        play();
        open();
      }} brides={brides} title={props.data.kalimat?.forms?.judulAmplop?.value} cover={props.data.foto.forms?.fotoSampul?.value} />

      <div className="flex w-full h-full justify-end">
        {/* BIG COVER */}
        <div className="relative grow hidden md:block overflow-clip">
          <Image width={500} height={500} alt="image" className="absolute h-full w-full object-cover" src={props.data.foto.forms?.fotoSampul?.value ?? ""} />
        </div>

        {/* BODY */}
        <div className="relative w-full md:w-[500px] h-full overflow-y-clip">
          {!scrollHintShowed && <FloatingNavigator bg="bg-emerald-800" selectedColor="bg-emerald-700" selected={selectedNav} />}
          <ScrollHint scrollRef={scrollRef} show={scrollHintShowed} />
          <MusicPlayerControl onToggle={togglePlayer} playing={playing} color="bg-emerald-800" />
          <div className={`relative ${opened ? "overflow-y-scroll" : "overflow-y-clip"} w-full overflow-x-clip h-full z-10 shadow-lg shadow-black`} onScroll={handleScroll}>
            <div className={`${opened ? "overflow-y-scroll" : "overflow-y-clip"} w-full flex flex-col items-center bg-opacity-10`} style={{backgroundImage: `url('${props.data.assetTemplate.bg}')`}}>
              {/* FOTO UTAMA */}
              <Image width={200} height={200} alt="image" className="w-full" src={props.data.foto.forms?.fotoSampul?.value ?? ""} />
              {/* PEMBUKA */}
              <QuoteBox clockwise={false}>
                {props.data.kalimat.forms?.kalimatPembuka?.value}
              </QuoteBox>

              <MusicPlayer url={props.data.foto.forms?.music?.value} />

              <motion.p {...swipeLeftProp} className={`${pacifico.className} text-center mt-16 text-xl`}>{props.data.kalimat.forms?.judulAtas?.value}</motion.p>
              <div id="section-1" className="relative w-full pt-8 pb-24">
                {/* PENGANTIN PRIA */}
                <BrideSection
                  onViewportEnter={handler1}
                  data={props.data.pria}
                  name={props.data.namaPria}
                  frame={props.data.assetTemplate.framePengantin}
                  isMan={true} />
                <Divider image={props.data.assetTemplate.divider} />
                {/* PENGANTIN WANITA */}
                <BrideSection
                  onViewportEnter={handler1}
                  data={props.data.wanita}
                  name={props.data.namaWanita}
                  frame={props.data.assetTemplate.framePengantin}
                  isMan={true} />
              </div>
              {/* QUOTE */}
              <QuoteBox decor={props.data.assetTemplate.decor_1} clockwise={true}>
                {props.data.kalimat.forms?.quote?.value}
              </QuoteBox>
              {/* STORY */}
              <div id="section-2" className="relative flex flex-col justify-start px-4 -mt-10 mb-12 w-full pt-20 bg-cover">
                <SectionTitle onViewportEnter={handler2} className="mb-4">{props.data.kalimat.forms?.judulStory?.value}</SectionTitle>
                {props.data.kisah.value?.map(function(storyData: any, index: number) {
                  return <StoryBox key={index} storyData={storyData} />;
                })}
              </div>
              {/* GALLERY */}
              <Gallery photos={props.data.foto.forms?.galeri?.value} />
              {/* YOUTUBE */}
              <YoutubePlayer url={props.data.foto.forms?.youtube?.value} />
              {/* SAVE THE DATE */}
              <div id="section-3" className="relative w-full bg-emerald-300 pt-16 pb-20">
                <div className="relative w-full flex flex-col items-stretch">
                  <SectionTitle onViewportEnter={handler3} className="mb-8">Save The Date</SectionTitle>
                  <CountDown className="text-3xl font-bold w-full text-center mb-1" dateStamp={props.data.informasi.forms?.tanggalResepsi?.value?.toMillis()} />
                  <Divider image={props.data.assetTemplate.divider} />
                  {/* RESEPSI */}
                  <AddressBox
                    decor={props.data.assetTemplate.decor_2}
                    title={props.data.kalimat.forms?.judulResepsi?.value}
                    date={props.data.informasi.forms?.tanggalResepsi?.value}
                    address={props.data.informasi.forms?.alamatResepsi?.value} />
                  {/* AKAD */}
                  <AddressBox
                    decor={props.data.assetTemplate.decor_2}
                    title={props.data.kalimat.forms?.judulAkad?.value}
                    date={props.data.informasi.forms?.tanggalAkad?.value}
                    address={props.data.informasi.forms?.alamatAkad?.value} />
                </div>
              </div>
              {/* PENUTUP */}
              <QuoteBox decor={props.data.assetTemplate.decor_1} clockwise={false}>
                {props.data.kalimat.forms?.kalimatPenutup?.value}
              </QuoteBox>
              {/* KADO ONLINE */}
              <div id="section-4" className="relative -mt-10 mb-16 w-full pt-28 pb-10">
                <SectionTitle onViewportEnter={handler4} className="mb-8">{props.data.kalimat.forms?.judulHadiah?.value}</SectionTitle>
                <div className="flex flex-col gap-2 px-4">
                  {props.data.gifts.value?.map(function(giftData: any, index: number) {
                    return <GiftBox key={index} data={giftData} />;
                  })}
                </div>
              </div>
              {/* UCAPAN KADO */}
              <QuoteBox decor={props.data.assetTemplate.decor_1} clockwise={true}>
                {props.data.kalimat.forms?.kalimatHadiah?.value}
              </QuoteBox>
              {/* KOMENTAR PUBLIK */}
              <div id="section-5" className="relative w-full py-12 flex flex-col gap-8">
                <SectionTitle onViewportEnter={handler5}>{props.data.kalimat.forms?.judulKartu?.value}</SectionTitle>
                <GreetingInput decorator={props.data.assetTemplate.decor_2} Wrapper={CardWrapper} id={props.id} message={props.data.kalimat.forms?.peringatanUcapan?.value} />
                <GreetingList decorator={props.data.assetTemplate.decor_2} Wrapper={CardWrapper} id={props.id} />
              </div>
              <Divider image={props.data.assetTemplate.divider} />
              {/* ATTRIBUTION */}
              <div className="mt-20 text-xs text-gray-500 text-center">
                <p><a href="https://www.freepik.com/free-vector/watercolor-green-leaves-wreath-with-gold-circle_18698254.htm#query=flower%20green&position=4&from_view=search&track=ais">Image by asrulaqroni</a> on Freepik</p>
                <a href="https://www.freepik.com/free-photo/white-simple-textured-design-background_15550637.htm#query=surface%20white&position=6&from_view=search&track=ais">Image by rawpixel.com</a> on Freepik
                <a href="https://www.freepik.com/free-vector/topographic-contour-lines-map-seamless-pattern_13381541.htm#query=pattern&position=30&from_view=search&track=sph">Image by macrovector</a> on Freepik
                <p>Image by <a href="https://www.freepik.com/free-vector/golden-calligraphic-ornamental-element-set_12063864.htm#query=golden%20decor&position=11&from_view=search&track=ais">Freepik</a></p>
                Image by <a href="https://www.freepik.com/free-vector/sketched-green-leaves_716067.htm#query=oranament%20green&position=34&from_view=search&track=ais">Freepik</a>
                <a href="https://www.freepik.com/free-vector/hand-drawn-floral-decorative-elements_4588599.htm#query=flowers&position=0&from_view=search&track=sph">Image by pikisuperstar</a> on Freepik
              </div>
            </div>
          </div>
        </div>
      </div>

      <StoryViewer />
    </main>
  );
}
