import YouTube from "react-youtube";

type Props = {
  videoId: string
}

export default function YoutubePlayer(props: Props) {
  return (
    <YouTube
      className="p-2 w-full h-72"
      iframeClassName="w-full h-60"
      videoId={props.videoId} />
  );
}
