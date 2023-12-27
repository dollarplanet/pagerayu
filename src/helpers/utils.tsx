export function uniqueNameMaker () {
  return Date.now().toString() + Math.floor( Math.random() * 100 ).toString();
}

export function errorTranslate ( err: any ) {
  const str = err.message;

  switch ( str ) {
    case "Email already used":
      return "Email sudah digunakan";
    case "Email not confirmed":
      return "Email belum dikonfirmasi";
    case "Email rate limit exceeded":
      return "Perminataan terlalu banyak";
    default:
      return str;
  }
}