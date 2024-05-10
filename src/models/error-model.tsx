import {prismaServer} from "@/helpers/db";
import {ZodError} from "zod";


/**
 * Decode error and return response
 * @param {any} err - Error to be decoded
 * @returns {Promise<Response>} Decoded response
 */
export async function errorDecode(err: any): Promise<Response> {
  if(err instanceof ErrorBase) {
    return new Response(
      err.message,
      {
        headers: {"Content-Type": "application/json"},
        status: err.code,
      },
    );
  } else if(err instanceof ZodError) {
    return new Response(
      process.env.DEVELOPMENT ? err.message : "Kesalahan paket.",
      {
        headers: {"Content-Type": "application/json"},
        status: 400,
      },
    );
  } else {
    if(process.env.DEVELOPMENT) {
      return new Response(
        err.message,
        {
          headers: {"Content-Type": "application/json"},
          status: 500,
        },
      );
    } else {
      await prismaServer.log.create({
        data: {
          message: err.message,
        },
      });

      return new Response(
        "Error tidak diketahui. Hubungi admin atau lakukan pengaduan.",
        {
          headers: {"Content-Type": "application/json"},
          status: 500,
        },
      );
    }
  }
}

abstract class ErrorBase extends Error {
  abstract code: number;
}

export class PermissionDeniedError extends ErrorBase {
  code: number;
  constructor() {
    super();
    this.message = "Akses ditolak";
    this.code = 403;
  }
}

export class BadRequestError extends ErrorBase {
  code: number;
  constructor(field: string) {
    super();
    this.message = process.env.DEVELOPMENT ? field : "Kesalahan paket.";
    this.code = 400;
  }
}

export class CredentialError extends ErrorBase {
  code: number;
  constructor() {
    super();
    this.message = "Akses ditolak";
    this.code = 401;
  }
}

export class MethodNotAllowedError extends ErrorBase {
  code: number;
  constructor(field: string) {
    super();
    this.message = process.env.DEVELOPMENT ? field : "Akses ditolak";
    this.code = 405;
  }
}

export class NotAcceptableError extends ErrorBase {
  code: number;
  constructor(reason: string) {
    super();
    this.message = reason;
    this.code = 406;
  }
}
