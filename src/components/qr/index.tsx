"use client";

import QRCode from "react-qr-code";

export const QR = ({ data }: { data: string }) => {
  return <QRCode value={data} size={64} />;
};
