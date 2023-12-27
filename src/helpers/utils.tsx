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
    case "For security purposes, you can only request this once every 60 seconds":
      return "Untuk alasan keamanan, anda hanya dapat melakukan permintaan setiap 60 detik";
    case "Auth session missing!":
      return "Permintaan ditolak karena autentikasi salah";
    case "Invalid login credentials":
      return "Email atau password salah";
    default:
      return str;
  }
}