import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { FULL_NAME } from "@/data/site";
import { profile } from "@/data/profile";

export const alt = `${FULL_NAME} (KrArjan) — Student Developer building Discord bots, automation and backend systems`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const ACCENT = "#9d8cff";

export default async function OpengraphImage() {
  const photo = `data:image/jpeg;base64,${(await readFile(join(process.cwd(), "public/arjan.jpg"))).toString("base64")}`;
  const tags = ["Discord bots", "Automation", "Web tools", "Backend", "Cloud infra"];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "radial-gradient(ellipse at 80% 20%, rgba(157,140,255,0.28), transparent 55%), #07070a",
          color: "#ece8e1",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 22, letterSpacing: 4, color: "rgba(236,232,225,0.6)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 52, height: 52, borderRadius: 14, background: ACCENT, color: "#07070a", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, fontWeight: 800, letterSpacing: 0 }}>
              AK
            </div>
            PORTFOLIO · V2
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 12, height: 12, borderRadius: 6, background: "#3ddc84" }} />
            OPEN TO PROJECTS
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 44 }}>
        <img src={photo} width={250} height={250} alt="" style={{ borderRadius: 32 }} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 100, fontWeight: 800, letterSpacing: -5, lineHeight: 0.95 }}>{FULL_NAME.toUpperCase()}</div>
          <div style={{ display: "flex", fontSize: 34, marginTop: 18, color: "rgba(236,232,225,0.85)" }}>
            {profile.role} building&nbsp;<span style={{ color: ACCENT }}>bots, tools &amp; systems</span>
          </div>
        </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ display: "flex", gap: 12 }}>
            {tags.map((t) => (
              <div key={t} style={{ display: "flex", padding: "10px 18px", borderRadius: 999, border: "1px solid rgba(236,232,225,0.22)", fontSize: 22, color: "rgba(236,232,225,0.8)" }}>
                {t}
              </div>
            ))}
          </div>
          <div style={{ fontSize: 24, color: ACCENT }}>@KrArjan</div>
        </div>
      </div>
    ),
    size
  );
}
