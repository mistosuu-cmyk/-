# Word Keep

ブラウザで使える英単語暗記アプリです。単語の追加・編集・削除、検索、発音、意味と例文の表示、復習間隔、学習記録を備えています。例文生成にはOpenAI互換のAI APIを利用できます。

## 起動

Node.js 18以降を使用し、AI APIキーを環境変数に設定して起動します。

```bash
AI_API_KEY=your_api_key node server.js
```

`http://localhost:4173` を開いてください。AI設定は `AI_MODEL`（既定値 `gpt-4o-mini`）と `AI_API_BASE_URL`（既定値 `https://api.openai.com/v1`）で変更できます。APIキーはサーバー側だけで使用し、単語と意味は例文生成のため設定先AIサービスへ送信されます。単語データはブラウザのローカルストレージに保存されます。