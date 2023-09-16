"use client";

import {Lora, Berkshire_Swash, Pacifico} from "next/font/google";
import GreetingBox from "@/components/greeting_box";
import YoutubePlayer from "@/components/youtube_player";
import StoryBox from "@/components/story_box";
import GiftBox from "@/components/gift_box/gift_box";
import StoryViewer from "@/components/story_viewer";
import {Provider} from "react-redux";
import {invitationStore} from "@/states/invitation_store";
import {useToggle} from "@/helpers/toggle_hook";
import {ReactNode} from "react";
import Image from "next/image";
import {GreetingCardContract, GreetingCardProps} from "@/models/greeting_card_contract";
import {ForwardRefComponent, HTMLMotionProps, motion} from "framer-motion";
import {pulseProp, swipeLeftProp, swipeUpProp, wavingProp} from "@/components/animation_props";
import Gallery from "@/components/gallery";
import {dateOnlyFormated, timeOnlyFormated} from "@/helpers/date_formatter";
import {Timestamp} from "firebase/firestore";
import CountDown from "@/components/count_down/count_down";
import useScrollHint from "@/components/scroll_hint/scroll_hint_hook";
import useFloatingNavigator from "@/components/floating_navigator/floating_navigator_hook";
import useMusicPlayer from "@/components/music_player";
import ReactPlayer from "react-player";
import AudioCaution from "@/components/audio_caution/audio_caution";
import FloatingNavigator from "@/components/floating_navigator/floating_navigator";
import ScrollHint from "@/components/scroll_hint/scroll_hint";

const loraBoldItalic = Lora({
  style: "italic",
  weight: "700",
  subsets: ["latin"],
});

const berkshireSwash = Berkshire_Swash({
  weight: "400",
  subsets: ["latin"],
});

const pacifico = Pacifico({
  weight: "400",
  subsets: ["latin"],
});

type SectionTitleProps = React.ComponentProps<ForwardRefComponent<HTMLDivElement, HTMLMotionProps<"div">>>;

function SectionTitle(props: SectionTitleProps) {
  return (
    <motion.div onViewportEnter={props.onViewportEnter} id={props.id} {...swipeLeftProp} className={props.className}>
      <p ref={props.ref} className={`${pacifico.className} text-center text-4xl`}>{props.children as ReactNode}</p>
    </motion.div>
  );
}

type BridgeSectionProps = {
  picture: string,
  name: string,
  mom: string,
  dad: string,
  isMan: boolean,
  data: any,
  id?: string,
}

// FRAME PENGANTIN
function BrideSection(props: BridgeSectionProps & React.ComponentProps<ForwardRefComponent<HTMLDivElement, HTMLMotionProps<"div">>>) {
  return (
    <motion.div onViewportEnter={props.onViewportEnter} {...swipeUpProp}>
      <div id={props.id} className="relative z-20 flex flex-col items-center text-center">
        <div className="relative w-60 h-60">
          <motion.div {...wavingProp} className="absolute w-60 h-60 m-auto left-0 right-0">
            <Image width={200} height={200} alt="image" className="w-60 h-60 m-auto left-0 right-0" src={props.data.assetTemplate.framePengantin} />
          </motion.div>
          <div className="absolute w-44 h-44 m-auto left-0 right-0 top-8 overflow-clip rounded-[50%] box-border">
            <Image width={200} height={200} alt="image" className="relative object-cover h-full" src={props.picture} />
          </div>
        </div>
        <p className={`${berkshireSwash.className} text-4xl`}>{props.name}</p>
        <p className="font-bold blur-[0.5px] text-amber-600">{props.isMan ? "Putra dari" : "Putri dari"}</p>
        <p className={`${loraBoldItalic.className} text-lg`}>{props.dad} &</p>
        <p className={`${loraBoldItalic.className} text-lg`}>{props.mom}</p>
      </div>
    </motion.div>
  );
}

type DividerProps = {
  data: any,
}

// DIVIDER
function Divider(props: DividerProps) {
  return (
    <motion.div {...swipeLeftProp}>
      <div className="w-full flex justify-center px-12 md:px-16 py-8">
        <Image width={200} height={200} alt="image" className="w-full max-w-sm object-contain" src={props.data.assetTemplate.divider} />
      </div>
    </motion.div>
  );
}

type AddressBoxProps = {
  title: string,
  date: Timestamp,
  address: string,
  data: any,
}

// ADDRESS BOX
function AddressBox(props: AddressBoxProps) {
  return (
    <motion.div {...swipeUpProp}>
      <div className="relative">
        <div className="absolute z-20 px-4">
          <Image alt="Decoration" src={props.data.assetTemplate.decor_2} width={120} height={200} />
        </div>
        <div className="relative flex flex-col items-center m-4 p-4 bg-white/30 border-4 border-white/40 rounded-xl">
          <p className={`${loraBoldItalic.className} font-bold text-2xl mb-4`}>{props.title}</p>
          <p>{dateOnlyFormated(props.date.toMillis())}</p>
          <p>Pukul <span className="font-bold">{timeOnlyFormated(props.date.toMillis())}</span></p>
          <p className="mt-4 text-lg">Lokasi</p>
          <p className="text-sm font-bold">{props.address}</p>
          <p className="text-sm font-bold">Link Google Maps</p>
        </div>
      </div>
    </motion.div>
  );
}

type QuoteBoxProps = {
  clockwise: boolean,
  children: ReactNode,
  hideDecor?: boolean,
  data: any,
}

// QUOTE BOX
function QuoteBox(props: QuoteBoxProps) {
  return (
    <motion.div {...swipeUpProp}>
      <div className="relative flex justify-center items-center">
        <div className={`relative px-96 py-12 flex justify-center items-center ${props.clockwise ? "rotate-6" : "-rotate-6"} -mt-10 bg-gradient-to-bl from-green-400 from-[5%] via-emerald-600 via-[30%] to-green-950 to-[90%] shadow-lg shadow-black/50 z-20`}>
          <div className={`w-screen md:w-96 px-8 justify-center ${props.clockwise ? "-rotate-6" : "rotate-6"}`}>
            <p className={`${loraBoldItalic.className} z-20 text-center text-white text-sm`}>{props.children}</p>
          </div>
        </div>
        {!props.hideDecor && <div className={`absolute ${props.clockwise ? "right-96" : "left-96"} -top-32 z-10 h-28 px-4 overflow-clip`}>
          <motion.div {...wavingProp}>
            <div className="w-42 overflow-clip">
              <Image alt="Decoration" src={props.data.assetTemplate.decor_1} width={120} height={150} />
            </div>
          </motion.div>
        </div>}
      </div>
    </motion.div>
  );
}

// KARTU UCAPAN
const GreetingCard: GreetingCardContract = function(props: GreetingCardProps) {
  return (
    <div className="w-full relative">
      <div className="relative w-full p-4 bg-emerald-800 text-white rounded-md">
        {props.children}
      </div>
      <div className={`absolute transform ${!props.onRight && "-scale-x-90"} z-20 -top-8 ${props.onRight ? "-left-6" : "-right-6"}`}>
        <Image alt="Decoration" src={props.data.assetTemplate.decor_2} width={120} height={200} />
      </div>
    </div>
  );
};

type EnvelopeProps = {
  opened: boolean,
  onClick: () => void,
  data: any,
}

// Amplop
function Envelope(props: EnvelopeProps) {
  return (
    <div className={`${props.opened ? "hidden" : "block"} text-white absolute left-0 top-0 w-full h-full bg-gradient-to-b from-black to-emerald-800 z-50`}>
      <div className="w-full h-full absolute top-0 left-0 bg-cover bg-center opacity-30 z-10" style={{backgroundImage: `url('${props.data.foto.forms.fotoSampul.value}')`}} />
      <div className="h-full w-full relative z-50 flex flex-col gap-8 justify-start items-center pb-20 pt-10">
        <p className="grow">{props.data.kalimat.forms.judulAmplop.value}</p>
        <div className={`${pacifico.className} text-2xl flex flex-col items-center`}>
          <p>{props.data.pria.forms.panggilan.value} & {props.data.wanita.forms.panggilan.value}</p>
        </div>
        <motion.button {...pulseProp} onClick={props.onClick} className="bg-transparent border-2 border-white rounded-md px-4 py-2 font-bold">
          Buka Undangan
        </motion.button>
        <AudioCaution />
      </div>
    </div>
  );
}

type Props = {
  data: any,
  id: string,
}

export default function(props: Props) {
  const {active: opened, enable: open} = useToggle();
  const {handleScroll, scrollHintShowed, scrollRef} = useScrollHint();
  const {selectedNav, handler1, handler2, handler3, handler4, handler5} = useFloatingNavigator();
  const {MusicPlayerControl, playing, play} = useMusicPlayer();

  return (
    <Provider store={invitationStore}>
      <main className="w-full h-full overflow-y-clip overflow-x-clip">
        <div className="flex w-full h-full justify-end">
          {/* BIG COVER */}
          <div className="relative grow hidden md:block overflow-clip">
            <Image width={500} height={500} alt="image" className="absolute h-full w-full object-cover" src={props.data.foto.forms.fotoSampul.value} />
          </div>

          {/* BODY */}
          <div className="relative w-full md:w-[500px] h-full overflow-y-clip">
            {!scrollHintShowed && <FloatingNavigator bg="bg-emerald-800" selectedColor="bg-emerald-700" selected={selectedNav} />}
            <Envelope opened={opened} onClick={function() {
              play();
              open();
            }} data={props.data} />
            <ScrollHint scrollRef={scrollRef} show={scrollHintShowed} />
            <MusicPlayerControl color="green" />
            <div className={`relative ${opened ? "overflow-y-scroll" : "overflow-y-clip"} w-full overflow-x-clip h-full z-10 shadow-lg shadow-black`} onScroll={handleScroll}>
              <div className={`${opened ? "overflow-y-scroll" : "overflow-y-clip"}w-full flex flex-col items-center bg-opacity-10`} style={{backgroundImage: `url('${props.data.assetTemplate.bg}')`}}>
                {/* FOTO UTAMA */}
                <Image width={200} height={200} alt="image" className="w-full" src={props.data.foto.forms.fotoSampul.value} />
                {/* PEMBUKA */}
                <QuoteBox hideDecor={true} data={props.data} clockwise={false}>
                  {props.data.kalimat.forms.kalimatPembuka.value}
                </QuoteBox>

                <ReactPlayer url={props.data.foto.forms.music.value} loop={true} playing={playing} height={0} />

                <motion.p {...swipeLeftProp} className={`${pacifico.className} text-center mt-16 text-xl`}>{props.data.kalimat.forms.judulAtas.value}</motion.p>
                <div id="section-1" className="relative w-full pt-8 pb-24">
                  {/* PENGANTIN PRIA */}
                  <BrideSection
                    onViewportEnter={handler1}
                    data={props.data}
                    name={props.data.pria.forms.nama.value}
                    picture={props.data.pria.forms.foto.value}
                    dad={props.data.pria.forms.ayah.value}
                    mom={props.data.pria.forms.ibu.value}
                    isMan={true} />
                  <Divider data={props.data} />
                  {/* PENGANTIN WANITA */}
                  <BrideSection
                    data={props.data}
                    name={props.data.wanita.forms.nama.value}
                    picture={props.data.wanita.forms.foto.value}
                    dad={props.data.wanita.forms.ayah.value}
                    mom={props.data.wanita.forms.ibu.value}
                    isMan={false} />
                </div>
                {/* QUOTE */}
                <QuoteBox data={props.data} clockwise={true}>
                  {props.data.kalimat.forms.quote.value}
                </QuoteBox>
                {/* STORY */}
                <div id="section-2" className="relative flex flex-col justify-start px-4 -mt-10 mb-12 w-full pt-20 bg-cover">
                  <SectionTitle onViewportEnter={handler2} className="mb-4">{props.data.kalimat.forms.judulStory.value}</SectionTitle>
                  {props.data.kisah.value.map(function(storyData: any, index: number) {
                    return <StoryBox key={index} storyData={storyData} />;
                  })}
                </div>
                {/* GALLERY */}
                <Gallery photos={props.data.foto.forms.galeri.value} />
                {/* YOUTUBE */}
                <YoutubePlayer url={props.data.foto.forms.youtube.value} />
                {/* SAVE THE DATE */}
                <div id="section-3" className="relative w-full bg-emerald-300 pt-16 pb-20">
                  <div className="relative w-full flex flex-col items-stretch">
                    <SectionTitle onViewportEnter={handler3} className="mb-8">Save The Date</SectionTitle>
                    <CountDown className="text-3xl font-bold w-full text-center mb-1" dateStamp={props.data.informasi.forms.tanggalResepsi.value.toMillis()} />
                    <Divider data={props.data} />
                    {/* RESEPSI */}
                    <AddressBox
                      data={props.data}
                      title={props.data.kalimat.forms.judulResepsi.value}
                      date={props.data.informasi.forms.tanggalResepsi.value}
                      address={props.data.informasi.forms.alamatResepsi.value} />
                    {/* AKAD */}
                    <AddressBox
                      data={props.data}
                      title={props.data.kalimat.forms.judulAkad.value}
                      date={props.data.informasi.forms.tanggalAkad.value}
                      address={props.data.informasi.forms.alamatAkad.value} />
                  </div>
                </div>
                {/* PENUTUP */}
                <QuoteBox data={props.data} clockwise={false}>
                  {props.data.kalimat.forms.kalimatPenutup.value}
                </QuoteBox>
                {/* KADO ONLINE */}
                <div id="section-4" className="relative -mt-10 mb-16 w-full pt-28 pb-10">
                  <SectionTitle onViewportEnter={handler4} className="mb-8">{props.data.kalimat.forms.judulHadiah.value}</SectionTitle>
                  <div className="flex flex-col gap-2 px-4">
                    {props.data.gifts.value.map(function(giftData: any, index: number) {
                      return <GiftBox key={index} data={giftData} />;
                    })}
                  </div>
                </div>
                {/* UCAPAN KADO */}
                <QuoteBox data={props.data} clockwise={true}>
                  {props.data.kalimat.forms.kalimatHadiah.value}
                </QuoteBox>
                {/* KOMENTAR PUBLIK */}
                <div id="section-5" className="relative w-full py-12 flex flex-col gap-8">
                  <SectionTitle onViewportEnter={handler5}>{props.data.kalimat.forms.judulKartu.value}</SectionTitle>
                  <GreetingBox data={props.data} cardWrapper={GreetingCard} id={props.id} message={props.data.kalimat.forms.peringatanUcapan.value} />
                </div>
                <Divider data={props.data} />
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
    </Provider>
  );
}
