export type FormType =
  "GROUP" |
  "TEXT" |
  "ARRAY" |
  "TEXTAREA" |
  "LOCATION" |
  "SINGLEIMAGE" |
  "MULTIIMAGE" |
  "OFFLINEOPTION" |
  "ONLINEOPTION" |
  "DATETIME"
  ;

type CommonData = {
  title: string;
  type: FormType;
}

export interface FormsCommonData<T> extends CommonData {
  forms: T,
}

export interface ArrayFormCommonData<T> extends CommonData {
  forms: T,
  value: T[],
}

export interface ValueCommonData<T> extends CommonData {
  value?: T,
}

export interface Option<T> {
  name: string,
  value: T,
}

export interface OptionCommonData<T> extends CommonData {
  options?: Option<T>[],
}
