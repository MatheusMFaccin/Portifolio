/** Remove o prefixo `image://` do ECharts para usar o caminho em <img>. */
export function imageUrl(raw) {
  return raw ? raw.replace(/^image:\/\//, '') : ''
}
