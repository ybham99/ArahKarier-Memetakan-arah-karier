export function samarkanDataPribadi(teks: string): string {
  let hasil = teks;

  hasil = hasil.replace(
    /(?:https?:\/\/|www\.)[^\s)>,]+|\b(?:linkedin\.com|github\.com|behance\.net|dribbble\.com|linktr\.ee)\/[^\s)>,]+/gi,
    "[url]"
  );

  hasil = hasil.replace(
    /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g,
    "[email]"
  );

  hasil = hasil.replace(/\b\d{16}\b/g, "[nik]");

  hasil = hasil.replace(
    /(?<!\d)(?:\+62|62|0)[\s.-]?\(?8\d{1,3}\)?(?:[\s.-]?\d{3,5}){1,3}(?!\d)/g,
    "[telepon]"
  );

  return hasil;
}