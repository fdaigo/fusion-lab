# FUSION LAB.

フュージョンエネルギー発電のしくみ、核分裂との違い、技術課題、国内外の研究プロジェクトを中立に紹介する静的サイト。ここには初期リリース候補、編集用ソース、教材原本、運用資料を収録しています。

## プレビュー

このフォルダで次を実行し、http://127.0.0.1:8766/ を開きます。

    python3 -m http.server 8766 --bind 127.0.0.1 --directory preview

成果物は事前生成済みです。編集後に再生成するには Node.js 20以上、Python 3とReportLabを用意します。

    node build.mjs
    python3 worksheets.py
    python3 check.py

## 編集と運用

- src/content.mjs　学習章、展示一覧、研究成果、技術図鑑、出典、教材、用語
- src/assets/power-plant-concept.jpg　生成AIによる将来の発電所の構想イメージ
- build.mjs　URL、ページテンプレート、共通ナビゲーション、検索索引生成
- src/style.css　デザイントークンとレイアウト
- src/interactions.js　展示と検索の操作
- worksheets.py　学習者用と教員向けのPDF、編集用Markdown
- preview/　静的プレビュー出力
- docs/　マスターブリーフ、学習サイト共通指示、リサーチ、運用と確認記録

運用手順と公開条件は [運用ガイド](docs/operations.md)、初期コンテンツと検証は [実装報告](docs/release.md) を参照してください。

GitHubで公開する場合は [GitHub Pagesの公開手順](docs/github-pages.md) を参照してください。

GitHub PagesではログインなしでURLを知っている人が閲覧できるレビュー用公開を設定できます。検索除外はアクセス制限ではありません。[公開と更新の手順](docs/github-pages.md)
