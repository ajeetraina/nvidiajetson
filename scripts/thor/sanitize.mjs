// Redacts sensitive data from device output before it becomes evidence.
export function makeSanitizer(secrets = []) {
  const list = secrets.filter((s) => s && s.length > 2);
  return function sanitize(text) {
    let t = String(text).replace(/\0/g, "").replace(/\x1b\[[0-9;]*[A-Za-z]/g, "").replace(/\r/g, "");
    for (const s of list) t = t.split(s).join("<redacted>");
    return t
      .replace(/\b(?:\d{1,3}\.){3}\d{1,3}\b/g, (ip) => (ip === "127.0.0.1" || ip === "0.0.0.0" ? ip : "<ip>"))
      .replace(/\b([0-9a-f]{2}:){5}[0-9a-f]{2}\b/gi, "<mac>")
      .replace(/\bGPU-[0-9a-f]{8}-[0-9a-f-]{27}\b/gi, "GPU-<uuid>")
      .replace(/(serial[^:\n]*[:=]\s*)\S+/gi, "$1<serial>")
      .replace(/\b(?:[0-9a-f]{1,4}:){4,7}[0-9a-f]{1,4}\b/gi, "<ipv6>");
  };
}
