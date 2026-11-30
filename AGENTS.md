# FUSION LAB.

変更前に docs/master-development-brief.md と docs/learning-site-guidelines.txt を参照する。記事は src/content.mjs で編集し、操作は src/interactions.js、組版は src/style.css で管理する。preview の出力は手編集せず再生成する。

各主張に対応する出典を追跡できるようにし、実験結果、モデル、将来目標を区分する。研究ニュースの発表日と実験日を分け、利得は分母と分子を明示する。監修を代行したことにせず、承認状態は docs/review-register.csv に記録する。サイト表示で「科学絵本」の名称は使用しない。

変更後は node build.mjs、python3 worksheets.py、python3 check.py を実行し、対象の表示と操作をブラウザで確認する。
