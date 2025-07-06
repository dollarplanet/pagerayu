"use client";
import { GetByCreatorAction } from "./get-by-creator-action";
import { useEffect } from "react";
import { Fallback } from "./fallback";
import { BiBookmarkAltPlus, BiCommentDots, BiLock, BiShowAlt } from "react-icons/bi";
import { STATUS } from "@/helpers/status";
import { Badge } from "@/components/badge";
import { EmptyData } from "@/components/empty-data";
import { DaysRemainText } from "@/components/days-remain-text";
import { useRouter, useSearchParams } from "next/navigation";
import { invitationCardDecoration } from "@/helpers/utils";
import { InView } from "react-intersection-observer";
import dayjs from "dayjs";
import { ActionSide } from "./action-side";
import { useAppDispatch, useAppSelector } from "@/store/store-type";
import { invitationDataSlice } from "./invitation-data-slice";
import { invitationLoadingSlice, onInvitationLoadingThunk } from "./invitation-loading-slice";

type Props = {
  query?: string,
}

export function DataView(props: GetByCreatorAction & Props) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const loading = useAppSelector(state => state.invitationLoading.loading);
  const data = useAppSelector(state => state.invitationData.data);
  const isDone = useAppSelector(state => state.invitationData.done);
  const inView = useAppSelector(state => state.invitationLoading.inView);

  useEffect(() => {
    dispatch(invitationDataSlice.actions.set(props));
  }, []);

  useEffect(() => {
    if (searchParams.get("refresh") === "true") {
      dispatch(invitationDataSlice.actions.clear());
      dispatch(onInvitationLoadingThunk());
      router.push("/invitation");
    }
  }, [searchParams]);

  useEffect(() => {
    if (loading) return;
    if (!inView) return;
    if (isDone) return;
    dispatch(onInvitationLoadingThunk());
  }, [inView, inView, isDone]);

  return (
    <div className='flex flex-col w-full gap-2 pb-16'>
      {(data?.length === 0) && <div className="flex flex-col items-center gap-12">
        <EmptyData />
      </div>}

      {data?.map(function (value) {
        const { decorationBg } = invitationCardDecoration(value.status);

        return (
          <div key={value.url} className="w-full shadow shadow-black/30 rounded overflow-clip">
            <input className="accordion-input peer" type="radio" name="accordion-1" id={`tab-${value.url}`} />
            <label htmlFor={`tab-${value.url}`} className="overflow-hidden flex py-3 px-4 gap-2">
              {/* INDEX */}
              {/* <Badge className={badgeBg}>{index + 1}</Badge> */}
              <div className={`w-[1px] md:w-0.5 h-auto rounded ${decorationBg}`} />
              {/* CONTENT */}
              <div className="flex flex-col flex-1">
                {/* UPPER */}
                <div className="flex flex-1 gap-2 justify-between items-center">
                  {/* UPPER LEFT */}
                  <div className='flex flex-1 gap-2 items-center'>
                    <span className='font-bold'>{value.man} & {value.woman}</span>
                    {dayjs().isAfter(value.expiredAt) && (value.status !== STATUS.WAITPAYMENT) && <Badge className="bg-red-50 text-red-600 font-semibold">Kadaluarsa</Badge>}
                    {(value.status === STATUS.WAITPAYMENT) && <Badge className="bg-orange-50 text-orange-600 font-semibold">Pembayaran</Badge>}
                  </div>
                  {/* UPPER RIGHT */}
                  <div className="hidden md:block">
                    {/* ACTION */}
                    <ActionSide status={value.status} url={value.url} />
                  </div>
                </div>

                {/* MIDDLE */}
                <div className="flex gap-4 text-xs text-gray-600 items-center">
                  <div className="flex gap-1 items-center">
                    <BiShowAlt />
                    <span>{value.visitor}</span>
                  </div>
                  <div className="flex gap-1 items-center">
                    <BiCommentDots />
                    <span>{value.greeting.length}</span>
                  </div>
                  <div className="flex gap-1 items-center">
                    <BiBookmarkAltPlus />
                    <span>{value.greeting.filter(g => g.present).length}</span>
                  </div>
                  <div className="flex gap-1 items-center">
                    <BiLock />
                    <span>{value.password}</span>
                  </div>
                </div>

                {/* FOOTER */}
                <div className="flex flex-col md:flex-row items-start md:items-end gap-1 justify-between">
                  <p className="text-xs">{process.env.NEXT_PUBLIC_HOSTNAME}/inv/<span className='text-sm font-bold text-teal-600'>{value.url}</span></p>
                  <DaysRemainText status={value.status} expiredAt={value.expiredAt} />
                </div>
              </div>
            </label>

            {/* ACTION */}
            <div className="peer-checked:hidden text-[0.5rem] bg-blue-500 text-white w-full px-4 md:hidden">
              Klik untuk membuka action menu
            </div>
            <div className={`accordion-panel w-full block md:hidden`}>
              <ActionSide status={value.status} url={value.url} />
            </div>
          </div>
        );
      })}

      <div className='w-full'>
        {!isDone && <InView className="w-full" onChange={inView => dispatch(invitationLoadingSlice.actions.setInView(inView))}>
          <Fallback />
        </InView>}
      </div>
    </div>
  );
}