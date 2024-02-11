export interface ApiRes<T> {
  state: "loading" | "success" | "fail",
  data?: T,
  message?: string,
}