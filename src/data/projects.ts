import type { Project } from "../types";

export const projects: Project[] = [
  {
    id: "music-edit",
    name: "音源編集アプリ",
    tagline: "BPM解析 × クロスフェード自動結合",
    description:
      "複数曲のBPM・イントロ/アウトロを自動解析し、ブロック単位で並び替え・スキップしながらクロスフェードで1本のミックスに書き出すツール。デスクトップ版（PySide6）とWeb版（FastAPI + React）の両方を開発。",
    stack: ["Python", "librosa", "FastAPI", "React"],
    status: "稼働中",
    url: "https://music-edit-webapp.fly.dev/",
  },
  {
    id: "number-management",
    name: "ダンスチーム管理アプリ",
    tagline: "曲・パート・メンバー・集金・スケジュールを一元管理",
    description:
      "ダンスチームの運営に必要な業務をまとめたアプリ。曲登録とBPM/エイト単位のパート分割、メンバーへのパート割り当てとフィードバック、出欠スケジュール、集金状況をひとつのダッシュボードで管理する。",
    stack: ["React", "TypeScript", "Supabase", "Clerk"],
    status: "開発中",
  },
  {
    id: "running-app",
    name: "ランニング記録アプリ",
    tagline: "走った距離・タイムを記録するログアプリ",
    description:
      "日々のランニングを日付・距離・タイム・メモで記録し、一覧で振り返れるシンプルな記録アプリ。",
    stack: ["FastAPI", "SQLite", "React"],
    status: "開発中",
  },
];
