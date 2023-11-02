export function uniqueNameMaker() {
  return Date.now().toString() + Math.floor(Math.random() * 100).toString();
}
