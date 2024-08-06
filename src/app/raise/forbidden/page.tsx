import Forbidden from "@/components/forbidden";
import {Pagerayu} from "@/components/pagerayu";

export default function() {
  return (
    <div className="flex flex-col h-screen p-8">
      <Pagerayu />
      <Forbidden />
    </div>
  );
}
