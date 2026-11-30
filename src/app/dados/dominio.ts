/** cv.marc.os.eti.br (e cv.localhost, para testar) mostram só o currículo */
export function ehDominioDoCv(host = globalThis.location?.hostname ?? ''): boolean {
  return host.startsWith('cv.');
}
