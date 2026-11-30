# URLを知っている人向けのレビュー公開

この設定は検索エンジンに登録しないよう依頼するだけで、閲覧制限ではありません。PagesのURLが共有・転送されれば、誰でもログインなしで見られます。GitHubの公開リポジトリに置いたソースも公開されます。

## リポジトリを用意する

1. GitHub の `fdaigo` アカウントで `fusion-lab` という名前の空の **公開** リポジトリを作成する。Pages の公開URLを機能させるために公開リポジトリを使います。
2. ローカルの `outputs/fusion-lab-site` の中身をリポジトリの `main` ブランチへ追加する。
3. リポジトリの **Settings → Pages → Build and deployment → Source** で **GitHub Actions** を選ぶ。
4. `main` への push 後、Actions の `Publish FUSION LAB. preview to GitHub Pages` が成功するまで待つ。
5. GitHub Pagesが表示するURLを、レビュー相手に共有する。

サイトのHTMLは `noindex,nofollow` と `robots.txt` の Disallow を出力します。検索結果に現れにくくする設定で、秘匿性やURLを持つ人の限定を保証しません。

## 更新

`src/content.mjs` または `src/style.css` を編集し、ビルド、教材生成、リンク検査をしてから `preview/` の更新を同じコミットに含めて `main` に push します。Actions が公開ページを更新します。

```sh
node build.mjs
python3 worksheets.py
python3 check.py
git add .
git commit -m "Update FUSION LAB. preview"
git push origin main
```

このレビュー公開には、初期リリース候補の文言、教材、参考資料、画面が含まれます。共有前に `docs/review-register.csv` の確認状態と、公開可能な内容であることを運営者が判断してください。リンクを受け取った人は画面を保存または再共有できます。
