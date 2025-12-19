import api from "@/common/api/axiosInstance";
import { MENU_URL } from "@/constants/api";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import QRCode from 'qrcode';
import { useEffect, useState } from "react";

type QRCodeModalProps = {
  roomId: number | null
  isOpenQrModal: boolean;
  setOpenQrModal: (isOpen: boolean) => void;
};

export const QrCodeGenerator = ({
  roomId,
  isOpenQrModal,
  setOpenQrModal,
}: QRCodeModalProps) => {

  const [qrImage, setQrImage] = useState<string | null>(null);

  const createQrCodeData = async () => {
    const res = await api.post('/qr-codes', { roomId });
    generateQrCode(res.data)
  };

  const fetchQrCode = async () => {
    const res = await api.get(`/qr-codes/room/${roomId}`);
    generateQrCode(res.data)
  }

  const generateQrCode = async (data: { id: string, roomId: number, hotelId: number }) => {
    const uuid = data.id;
    const fullURL = `${MENU_URL}?id=${uuid}`
    const qr = await QRCode.toDataURL(fullURL);
    setQrImage(qr);
  }


  useEffect(() => {
    if (roomId) fetchQrCode()
  }, [roomId])

  return (
    <Dialog open={isOpenQrModal} onOpenChange={setOpenQrModal}>
      <DialogContent className="w-min">
        <DialogHeader>
          <DialogTitle>{qrImage ? "Qr Kod" : "Yeni QR kod yarat"}</DialogTitle>
        </DialogHeader>
        <div>
          {qrImage && (
            <div className="mt-4">
              <img src={qrImage} alt="QR Code" className="w-full" />
            </div>
          )}

          {qrImage ? <Button onClick={createQrCodeData}>  <a
            href={qrImage}
            download={`qr-code-${roomId}.png`}
          >
            QR Kod Yüklə
          </a></Button> : <Button onClick={createQrCodeData}>  Create & Generate QR</Button>}
        </div>
      </DialogContent>
    </Dialog>
  );
};