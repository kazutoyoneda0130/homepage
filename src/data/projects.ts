import type { Project } from "../types";

export const projects: Project[] = [
  {
    id: "music-edit",
    name: "音源編集アプリ",
    tagline: "BPM解析 × クロスフェード自動結合",
    description:
      "複数曲のBPM・イントロ/アウトロを自動解析し、ブロック単位で並び替え・スキップしながらクロスフェードで1本のミックスに書き出すツール。デスクトップ版（PySide6）とWeb版（FastAPI + React）の両方を開発。DJや、手作業のDAW編集なしに複数曲を1本の連続ミックスにまとめたい人向け。",
    stack: ["Python", "librosa", "FastAPI", "React"],
    status: "稼働中",
    url: "https://music-edit-webapp.fly.dev/",
  },
  {
    id: "number-management",
    name: "ダンスチーム管理アプリ",
    tagline: "曲・パート・メンバー・集金・スケジュールを一元管理",
    description:
      "ダンスチームの運営に必要な業務をまとめたアプリ。曲登録とBPM/エイト単位のパート分割、メンバーへのパート割り当てとフィードバック、出欠スケジュール、集金状況をひとつのダッシュボードで管理する。ダンスチームの運営者(振付師)とメンバー双方が使う想定で、管理者用・メンバー用それぞれの画面を用意。",
    stack: ["React", "TypeScript", "FastAPI", "Supabase"],
    status: "開発中",
  },
  {
    id: "running-app",
    name: "ランニング記録アプリ",
    tagline: "走った距離・タイムを記録するログアプリ",
    description:
      "日々のランニングを日付・距離・タイム・メモで記録し、一覧で振り返れるシンプルな記録アプリ。個人でランニング記録をつけたい人向け。",
    stack: ["FastAPI", "SQLite", "React"],
    status: "開発中",
  },
  {
    id: "kakeibo-app",
    name: "家計簿アプリ",
    tagline: "カテゴリ別収支・予算管理 + Gmail自動取り込み",
    description:
      "収入・支出をカテゴリ分けして記録し、月次サマリーとグラフ、カテゴリ別予算の超過アラートで家計を可視化する。三井住友カードの利用通知メールから取引候補を自動抽出する機能も持つ(誤読を防ぐため、必ず下書きとして確認してから記帳)。個人で家計を可視化・管理したい人向け(特にSMBCカード利用者は入力の手間を減らせる)。",
    stack: ["FastAPI", "SQLite", "React", "Recharts"],
    status: "開発中",
  },
];
