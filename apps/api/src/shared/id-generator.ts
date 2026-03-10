const EPOCH = 1700000000000
let lastTimestamp = 0
let sequence = 0
const MACHINE_ID = Number(process.env.MACHINE_ID || "1")

export function generateId(): bigint {
  let timestamp = Date.now()
  if (timestamp === lastTimestamp) {
    sequence = (sequence + 1) & 4095
    if (sequence === 0) {
      while (Date.now() <= lastTimestamp) {
        // wait for next millisecond to avoid sequence overflow collisions
      }
      timestamp = Date.now()
    }
  } else {
    sequence = 0
  }
  lastTimestamp = timestamp
  const id = (BigInt(timestamp - EPOCH) << BigInt(22)) | (BigInt(MACHINE_ID) << BigInt(12)) | BigInt(sequence)
  return id
}
