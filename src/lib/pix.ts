function tlv(id: string, value: string) {
  return `${id}${String(value.length).padStart(2, "0")}${value}`;
}

function crc16(payload: string) {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      crc = crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1;
      crc &= 0xffff;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

export function buildPixPayload(opts: {
  key: string;
  merchant: string;
  city: string;
  amount: number;
  txid: string;
}) {
  const merchant = opts.merchant.slice(0, 25);
  const city = opts.city.slice(0, 15);
  const amount = opts.amount.toFixed(2);
  const txid = opts.txid.replace(/[^A-Za-z0-9]/g, "").slice(0, 25) || "***";
  const gui = tlv("00", "br.gov.bcb.pix") + tlv("01", opts.key);
  const additional = tlv("05", txid);
  const body =
    tlv("00", "01") +
    tlv("26", gui) +
    tlv("52", "0000") +
    tlv("53", "986") +
    tlv("54", amount) +
    tlv("58", "BR") +
    tlv("59", merchant) +
    tlv("60", city) +
    tlv("62", additional) +
    "6304";
  return body + crc16(body);
}

export const PIX_KEY = process.env.PIX_KEY ?? "pix@arms.store";
export const PIX_MERCHANT = process.env.PIX_MERCHANT ?? "ARMS GEAR";
export const PIX_CITY = process.env.PIX_CITY ?? "SAO PAULO";
