import { ImageResponse } from "next/og";
import { BUSINESS } from "@/data/business";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F0EFE0",
          padding: "56px 64px",
          borderTop: "12px solid #304B8E",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              fontSize: 28,
              fontWeight: 700,
              color: "#304B8E",
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 10,
                backgroundColor: "#304B8E",
                color: "#83D7EA",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 24,
              }}
            >
              A
            </div>
            <span>{BUSINESS.name}</span>
          </div>
          <div
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: "#304B8E",
              backgroundColor: "#83D7EA",
              padding: "10px 20px",
              borderRadius: 999,
            }}
          >
            60–90 Min Mumbai Dispatch
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: 960,
          }}
        >
          <div
            style={{
              fontSize: 54,
              fontWeight: 800,
              lineHeight: 1.12,
              color: "#304B8E",
            }}
          >
            Certified RO Water Purifier Repair &amp; Genuine Filter Service in
            Mumbai
          </div>
          <div
            style={{
              fontSize: 26,
              color: "#1E293B",
              lineHeight: 1.4,
            }}
          >
            ₹299 Inspection • Digital TDS Meter Calibration • Customer-Scanned
            QR Spare Parts
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #DCDAC8",
            paddingTop: "28px",
            fontSize: 24,
            fontWeight: 700,
            color: "#304B8E",
          }}
        >
          <span>Call / WhatsApp: {BUSINESS.phoneDisplay}</span>
          <span style={{ color: "#4688BD" }}>aquaallcare.in</span>
        </div>
      </div>
    ),
    size
  );
}
