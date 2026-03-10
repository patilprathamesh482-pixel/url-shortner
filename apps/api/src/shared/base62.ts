const chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"

export function encode(num: bigint) {
  let s = ""
  const base = BigInt(62)
  while (num > 0) {
    const rem = num % base
    s = chars[Number(rem)] + s
    num = num / base
  }
  return s
}
