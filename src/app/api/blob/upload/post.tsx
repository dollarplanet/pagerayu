import {authOptions} from '@/auth-config';
import {allowedContentTypes} from '@/helpers/validators';
import {PermissionDeniedError, errorDecode} from '@/models/error-model';
import getStatusCreator from '@/repositories/invitation/get-status-creator';
import {list} from '@vercel/blob';
import {handleUpload, type HandleUploadBody} from '@vercel/blob/client';
import {getServerSession} from 'next-auth';
import {NextResponse} from 'next/server';

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as HandleUploadBody;
    const jsonResponse = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (
        pathname,
      ) => {
        // check body
        // const scheme = z.object({
        //   id: z.number(),
        //   folder: z.string().min(1),
        // });
        // const payload: z.infer<typeof scheme> = JSON.parse(clientPaylod ?? "{}");
        // scheme.parse(payload);

        // check pathname
        // const pathnames = pathname.split("/");
        // const length = pathnames.length === 3;
        // if(!length) throw new PermissionDeniedError();

        // const one = pathnames[0] === payload.folder;
        // const two = pathnames[1] === payload.id.toString();
        // if(!(one && two)) throw new PermissionDeniedError();

        // check caller
        const pathnames = pathname.split("/");
        if(pathnames.length !== 3) throw new PermissionDeniedError();
        const folder = pathnames[0];
        const id = parseInt(pathnames[1]);
        const session = await getServerSession(authOptions);
        if(session && !["seller", "consumer"].includes(session.role)) throw new PermissionDeniedError();
        if(!["gallery", "profile"].includes(folder)) throw new PermissionDeniedError();
        const stat = await getStatusCreator(id);
        if((stat.status >= 30) || (stat.creator !== session?.user.id)) throw new PermissionDeniedError();

        // count existing
        const prefix = `${folder}/${id}/`;
        const countRes = await list({
          prefix: prefix,
        });

        if(countRes.blobs.length >= 12) throw new PermissionDeniedError();

        return {
          allowedContentTypes: allowedContentTypes,
          addRandomSuffix: true,
          maximumSizeInBytes: 5000000,
        };
      },
      onUploadCompleted: async () => {},
    });

    return NextResponse.json({
      ...jsonResponse,
    });
  } catch(error) {
    return await errorDecode(error);
  }
}