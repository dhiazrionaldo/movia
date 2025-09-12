
//bisa baca barcode pake zxing library
"use client";
import { useEffect, useRef } from "react";
import {
  BrowserMultiFormatReader,
  BarcodeFormat,
  DecodeHintType,
  Result,
  NotFoundException,
} from "@zxing/library";
import { Barcode } from "lucide-react";

interface QrScannerProps {
  open: boolean;
  onScan: (text: string) => void;
  onError?: (error: any) => void;
}

export function QrScanner({ open, onScan, onError }: QrScannerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const codeReaderRef = useRef<BrowserMultiFormatReader | null>(null);

  useEffect(() => {
    const startScanner = async () => {
      if (!videoRef.current) return;

      // ✅ Explicitly tell ZXing to scan all formats (QR + barcodes)
      const hints = new Map();
      hints.set(DecodeHintType.POSSIBLE_FORMATS, [
        BarcodeFormat.QR_CODE,
        BarcodeFormat.AZTEC,
        BarcodeFormat.CODABAR,
        BarcodeFormat.CODE_128,
        BarcodeFormat.CODE_39,
        BarcodeFormat.EAN_13,
        BarcodeFormat.EAN_8,
        BarcodeFormat.UPC_A,
        BarcodeFormat.UPC_E,
        BarcodeFormat.ITF,
        BarcodeFormat.DATA_MATRIX,
        BarcodeFormat.PDF_417,
        BarcodeFormat.MAXICODE,
        BarcodeFormat.RSS_14,
        BarcodeFormat.RSS_EXPANDED
      ]);

      if (!codeReaderRef.current) {
        codeReaderRef.current = new BrowserMultiFormatReader(hints);
      }

      try {
        const devices = await codeReaderRef.current.listVideoInputDevices();
        if (devices.length === 0) throw new Error("No camera found");

        const firstDeviceId = devices[0].deviceId;

        // ✅ Continuous scanning loop
        codeReaderRef.current.decodeFromVideoDevice(
          firstDeviceId,
          videoRef.current,
          (result: Result | undefined, err: any) => {
            if (result) {
              onScan(result.getText());
              console.log("Scanned:", result.getText());
            }
            if (err && !(err instanceof NotFoundException) && onError) {
              onError(err);
            }
          }
        );
      } catch (err) {
        console.error("Failed to start scanner", err);
        if (onError) onError(err);
      }
    };

    const stopScanner = () => {
      if (codeReaderRef.current) {
        codeReaderRef.current.reset();
      }
    };

    if (open) {
      startScanner();
    } else {
      stopScanner();
    }

    return () => stopScanner();
  }, [open, onScan, onError]);

  return (
    <video
      ref={videoRef}
      style={{ width: "300px", border: "1px solid #ccc", borderRadius: "8px" }}
    />
  );
}

//bisa baca qr code tapi pake html5qrcode
// "use client";
// import { useEffect, useRef } from "react";
// import { Html5Qrcode } from "html5-qrcode";

// interface QrScannerProps {
//   open: boolean;
//   onScan: (text: string) => void;
//   onError?: (error: any) => void;
// }

// export function QrScanner({ open, onScan, onError }: QrScannerProps) {
//   const containerRef = useRef<HTMLDivElement | null>(null);
//   const html5QrCodeRef = useRef<Html5Qrcode | null>(null);

//   useEffect(() => {
//     const startScanner = async () => {
//       if (!containerRef.current) return;

//       const divId = "qr-reader-container";

//       // ✅ Ensure only 1 scanner instance
//       if (!html5QrCodeRef.current) {
//         html5QrCodeRef.current = new Html5Qrcode(divId);
//       }

//       try {
//         await html5QrCodeRef.current.start(
//           { facingMode: "environment" }, // use back camera if available
//           {
//             fps: 30,
//             qrbox: { width: 250, height: 250 },
//           },
//           (decodedText) => {
//             onScan(decodedText);
//           },
//           (errorMsg) => {
//             if (onError) onError(errorMsg);
//           }
//         );
//       } catch (err) {
//         console.error("Failed to start scanner", err);
//       }
//     };

//     const stopScanner = async () => {
//       if (html5QrCodeRef.current && html5QrCodeRef.current.isScanning) {
//         await html5QrCodeRef.current.stop().catch(() => {});
//         await html5QrCodeRef.current.clear().catch(() => {});
//         html5QrCodeRef.current = null; // reset instance so new one can be created
//       }
//     };

//     if (open) {
//       startScanner();
//     } else {
//       stopScanner();
//     }

//     // cleanup when unmount
//     return () => {
//       stopScanner();
//     };
//   }, [open, onScan, onError]);

//   return <div id="qr-reader-container" ref={containerRef} style={{ width: "300px" }} />;
// }