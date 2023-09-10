interface ICommonData<T> {
  value: T;
}

export class SuccessData<T> implements ICommonData<T> {
  constructor(
    public value: T,
  ) {}
}

export class ErrorData<T> implements ICommonData<T> {
  constructor(
    public value: T,
  ) {}
}

export class CommonError extends Error {
  constructor(
    public message: string = "Terjadi kesalahan teknis",
  ) {
    super();
  }
}
