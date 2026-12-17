import { useRef, useState } from "react";
import type { ChangeEvent } from "react";
import { Download, FileJson, ShieldCheck, Upload } from "lucide-react";

const SAVE_KEYS = [
  "hsk-learning-game-progress",
  "hsk-learning-game-reviews",
  "love-language-academy-story-v1",
  "love-language-daily-character-talks-v1",
  "love-language-character-routes-v1",
  "love-language-campus-day-v1",
  "love-language-vocabulary-sets-v1",
] as const;

type SaveKey = (typeof SAVE_KEYS)[number];
type BackupEnvelope = {
  format: "love-language-academy-save";
  version: 1;
  exportedAt: string;
  saves: Partial<Record<SaveKey, string | null>>;
};
type BackupStats = { learned: number; reviews: number; studySets: number; sections: number };
type PendingBackup = { fileName: string; backup: BackupEnvelope; stats: BackupStats };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isValidSaveValue(key: SaveKey, value: unknown): boolean {
  switch (key) {
    case "hsk-learning-game-progress":
      return isRecord(value) && Array.isArray(value.learnedIds);
    case "hsk-learning-game-reviews":
    case "love-language-academy-story-v1":
    case "love-language-daily-character-talks-v1":
    case "love-language-character-routes-v1":
    case "love-language-campus-day-v1":
      return isRecord(value);
    case "love-language-vocabulary-sets-v1":
      return Array.isArray(value);
    default:
      return false;
  }
}

function parseBackup(value: unknown): BackupEnvelope {
  if (!isRecord(value) || value.format !== "love-language-academy-save" || value.version !== 1 || !isRecord(value.saves)) {
    throw new Error("ไฟล์นี้ไม่ใช่ไฟล์สำรองของ Love & Language Academy รุ่นที่รองรับ");
  }

  const saves: Partial<Record<SaveKey, string | null>> = {};
  for (const key of SAVE_KEYS) {
    if (!Object.prototype.hasOwnProperty.call(value.saves, key)) continue;
    const raw = value.saves[key];
    if (raw !== null && typeof raw !== "string") {
      throw new Error("ข้อมูลในไฟล์สำรองไม่ถูกต้อง กรุณาเลือกไฟล์ JSON สำรองที่สร้างจากเกมนี้");
    }
    if (typeof raw === "string") {
      try {
        const parsed: unknown = JSON.parse(raw);
        if (!isValidSaveValue(key, parsed)) {
          throw new Error("รูปแบบข้อมูลเซฟในหมวดนี้ไม่ถูกต้อง");
        }
      } catch (error) {
        throw new Error(error instanceof Error && error.message === "รูปแบบข้อมูลเซฟในหมวดนี้ไม่ถูกต้อง"
          ? error.message
          : "พบข้อมูลเซฟที่อ่านไม่ได้ ไฟล์อาจเสียหายหรือถูกแก้ไข");
      }
    }
    saves[key] = raw;
  }

  if (Object.keys(saves).length === 0) {
    throw new Error("ไม่พบข้อมูลเซฟที่รู้จักในไฟล์นี้");
  }

  return {
    format: "love-language-academy-save",
    version: 1,
    exportedAt: typeof value.exportedAt === "string" ? value.exportedAt : "",
    saves,
  };
}

function getBackupStats(saves: Partial<Record<SaveKey, string | null>>): BackupStats {
  const read = (key: SaveKey): Record<string, unknown> => {
    const raw = saves[key];
    if (typeof raw !== "string") return {};
    try {
      const parsed: unknown = JSON.parse(raw);
      return isRecord(parsed) ? parsed : {};
    } catch { return {}; }
  };
  const progress = read("hsk-learning-game-progress");
  const reviews = read("hsk-learning-game-reviews");
  const sets = read("love-language-vocabulary-sets-v1");
  return {
    learned: Array.isArray(progress.learnedIds) ? progress.learnedIds.length : 0,
    reviews: Object.keys(reviews).length,
    studySets: Array.isArray(sets) ? sets.length : 0,
    sections: Object.keys(saves).length,
  };
}

function formatDate(value: string): string {
  const timestamp = Date.parse(value);
  return Number.isFinite(timestamp)
    ? new Date(timestamp).toLocaleString("th-TH", { dateStyle: "medium", timeStyle: "short" })
    : "ไม่ระบุวันที่";
}

export default function SaveBackup() {
  const fileInput = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState<PendingBackup | null>(null);
  const [status, setStatus] = useState<{ kind: "success" | "error"; message: string } | null>(null);

  function downloadBackup(prefix = "love-language-academy-backup") {
    try {
      const saves = {} as Record<SaveKey, string | null>;
      for (const key of SAVE_KEYS) saves[key] = window.localStorage.getItem(key);

      const backup: BackupEnvelope = {
        format: "love-language-academy-save",
        version: 1,
        exportedAt: new Date().toISOString(),
        saves,
      };
      const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json;charset=utf-8" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      const date = new Date().toISOString().slice(0, 10);
      link.href = url;
      link.download = prefix + "-" + date + ".json";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => window.URL.revokeObjectURL(url), 1000);
      setStatus({ kind: "success", message: "สร้างไฟล์สำรองแล้ว เก็บไฟล์นี้ไว้ในที่ปลอดภัยหรือย้ายไปยังอุปกรณ์อื่นได้" });
    } catch {
      setStatus({ kind: "error", message: "เบราว์เซอร์ไม่อนุญาตให้อ่านข้อมูลเซฟ จึงสร้างไฟล์สำรองไม่ได้" });
    }
  }

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) return;

    try {
      if (file.size > 10 * 1024 * 1024) {
        throw new Error("ไฟล์มีขนาดใหญ่เกิน 10 MB");
      }
      const parsed: unknown = JSON.parse(await file.text());
      const backup = parseBackup(parsed);
      setPending({ fileName: file.name, backup, stats: getBackupStats(backup.saves) });
      setStatus({ kind: "success", message: "ตรวจสอบไฟล์แล้ว ยังไม่มีการเปลี่ยนแปลงเซฟปัจจุบัน" });
    } catch (error) {
      setPending(null);
      setStatus({
        kind: "error",
        message: error instanceof Error ? error.message : "อ่านไฟล์ไม่สำเร็จ",
      });
    } finally {
      input.value = "";
    }
  }

  function restoreBackup() {
    if (!pending) return;
    const confirmed = window.confirm(
      "กู้คืนเซฟจากไฟล์นี้หรือไม่? ข้อมูลปัจจุบันในหมวดที่อยู่ในไฟล์จะถูกแทนที่ แนะนำให้ดาวน์โหลดไฟล์สำรองของเซฟปัจจุบันไว้ก่อน"
    );
    if (!confirmed) return;

    const previous = new Map<SaveKey, string | null>();
    let restoreStarted = false;
    try {
      // Read every existing save before changing anything. A read failure must never
      // trigger rollback writes against an incomplete snapshot.
      for (const key of SAVE_KEYS) previous.set(key, window.localStorage.getItem(key));
      restoreStarted = true;
      for (const key of SAVE_KEYS) {
        if (!Object.prototype.hasOwnProperty.call(pending.backup.saves, key)) continue;
        const raw = pending.backup.saves[key];
        if (raw === null) window.localStorage.removeItem(key);
        else if (typeof raw === "string") window.localStorage.setItem(key, raw);
      }
      window.alert("กู้คืนเซฟสำเร็จ เกมจะโหลดข้อมูลที่กู้คืนมาใหม่");
      window.location.reload();
    } catch {
      if (restoreStarted) {
        for (const [key, raw] of previous.entries()) {
          try {
            if (raw === null) window.localStorage.removeItem(key);
            else window.localStorage.setItem(key, raw);
          } catch { /* Best-effort rollback if browser storage becomes unavailable. */ }
        }
      }
      setStatus({ kind: "error", message: "กู้คืนไม่สำเร็จ ระบบพยายามคืนค่าเซฟก่อนเริ่มกู้คืนแล้ว กรุณาตรวจพื้นที่จัดเก็บของเบราว์เซอร์" });
    }
  }

  return (
    <section className="surface-card save-backup-card">
      <div className="save-backup-heading">
        <div className="save-backup-icon"><ShieldCheck size={21} /></div>
        <div>
          <div className="section-kicker">SAVE & RESTORE</div>
          <h3>สำรองข้อมูลและย้ายอุปกรณ์</h3>
          <p>เก็บความคืบหน้าไว้เป็นไฟล์เดียว ไม่ต้องสมัครบัญชี และไม่ส่งข้อมูลไปยังเซิร์ฟเวอร์</p>
        </div>
      </div>

      <div className="save-backup-includes">
        <span><b>7</b> หมวดข้อมูล</span>
        <span>คำศัพท์และประวัติทบทวน</span>
        <span>เนื้อเรื่องและความสัมพันธ์</span>
        <span>เส้นทางตัวละครและชุดคำศัพท์</span>
      </div>

      <div className="save-backup-actions">
        <button className="button button-primary" onClick={() => downloadBackup()}>
          <Download size={15} /> ดาวน์โหลดไฟล์สำรอง
        </button>
        <button className="button button-quiet" onClick={() => fileInput.current?.click()}>
          <Upload size={15} /> เลือกไฟล์เพื่อกู้คืน
        </button>
        <input ref={fileInput} className="save-backup-file-input" type="file" accept="application/json,.json" onChange={handleFileChange} aria-label="เลือกไฟล์สำรองเซฟเกม" />
      </div>

      {pending && (
        <div className="save-backup-preview">
          <div className="save-backup-preview-title"><FileJson size={17} /><b>ตรวจสอบไฟล์สำรองแล้ว</b></div>
          <strong className="save-backup-filename">{pending.fileName}</strong>
          <small>วันที่สำรอง: {formatDate(pending.backup.exportedAt)}</small>
          <div className="save-backup-stats">
            <span><b>{pending.stats.learned.toLocaleString("th-TH")}</b><small>คำที่เรียนแล้ว</small></span>
            <span><b>{pending.stats.reviews.toLocaleString("th-TH")}</b><small>ประวัติทบทวน</small></span>
            <span><b>{pending.stats.studySets.toLocaleString("th-TH")}</b><small>ชุดคำศัพท์</small></span>
            <span><b>{pending.stats.sections}/7</b><small>หมวดข้อมูล</small></span>
          </div>
          <p>การกู้คืนจะแทนที่เซฟปัจจุบันในหมวดที่มีอยู่ในไฟล์นี้ และจะโหลดเกมใหม่หลังเสร็จ</p>
          <button className="button button-primary" onClick={restoreBackup}>กู้คืนเซฟจากไฟล์นี้</button>
        </div>
      )}

      {status && <p className={"save-backup-status " + status.kind} role="status">{status.message}</p>}
      <p className="save-backup-footnote">แนะนำให้ดาวน์โหลดไฟล์สำรองเป็นระยะ และทุกครั้งก่อนล้างข้อมูลเบราว์เซอร์หรือย้ายเครื่อง</p>
    </section>
  );
}
