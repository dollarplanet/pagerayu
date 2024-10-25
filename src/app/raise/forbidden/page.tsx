import {Forbidden} from "@/components/forbidden";
import {Pagerayu} from "@/components/pagerayu";

export default function Page() {
  return (
    <div className="flex flex-col h-view p-8">
      <Pagerayu />
      <Forbidden />
    </div>
  );
}
