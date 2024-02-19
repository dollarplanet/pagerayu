import {authOptions} from '@/auth-config';
import {allowedContentTypes} from '@/helpers/validators';
import {PermissionDeniedError, errorDecode} from '@/models/error-model';
import getStatusCreator from '@/repositories/server/invitation/get-status-creator';
import {list} from '@vercel/blob';
import {handleUpload, type HandleUploadBody} from '@vercel/blob/client';
import {getServerSession} from 'next-auth';
import {NextResponse} from 'next/server';
import {z} from 'zod';

export async function POST(request: Request) {
  const body = (await request.json()) as HandleUploadBody;

  try {
    const jsonResponse = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (
        pathname,
        clientPaylod
      ) => {
        // check body
        const scheme = z.object({
          id: z.number(),
          folder: z.string().min(1),
        });
        const payload: z.infer<typeof scheme> = JSON.parse(clientPaylod ?? "{}");
        scheme.parse(payload);

        // check pathname
        const pathnames = pathname.split("/");
        const length = pathnames.length === 3;
        if(!length) throw new PermissionDeniedError();

        const one = pathnames[0] === payload.folder;
        const two = pathnames[1] === payload.id.toString();
        if(!(one && two)) throw new PermissionDeniedError();

        // check caller
        const session = await getServerSession(authOptions);
        if(session && !["seller", "consumer"].includes(session.role)) throw new PermissionDeniedError();
        const stat = await getStatusCreator(payload.id);
        if((stat.status >= 30) || (stat.creator !== session?.user.id)) throw new PermissionDeniedError();

        // count existing
        const countRes = await list({
          prefix: `${pathnames[0]}/${pathnames[1]}/`,
        });

        if (countRes.blobs.length >= 12) throw new PermissionDeniedError();

        return {
          allowedContentTypes: allowedContentTypes,
          addRandomSuffix: true,
          maximumSizeInBytes: 5000000,
        };
      },
      onUploadCompleted: async () => {},
    });

    return NextResponse.json(jsonResponse);
  } catch(error) {
    return await errorDecode(error);
  }
}