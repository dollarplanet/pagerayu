export interface ApiRes<T> {
  state: "loading" | "success" | "fail" | "init",
  data?: T,
  message?: string,
}