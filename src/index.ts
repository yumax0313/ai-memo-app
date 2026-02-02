import { Hono } from 'hono'
import { css } from './style'
import { js } from './client'

// 👇 ここで「AIを使うよ！」と定義してあげます（型定義）
type Bindings = {
  AI: any
}

// Honoを作成するときに、この定義を渡します
const app = new Hono<{ Bindings: Bindings }>()

// 1. CSS配信
app.get('/style.css', (c) => c.text(css, 200, { 'Content-Type': 'text/css' }))

// 2. JS配信
app.get('/client.js', (c) => c.text(js, 200, { 'Content-Type': 'text/javascript' }))

// 3. HTML配信
app.get('/', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="ja">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>AI要約メモ帳</title>
      <link rel="stylesheet" href="/style.css">
    </head>
    <body>
      <h1>📝 AI要約メモ帳</h1>
      <textarea id="memo" placeholder="ここに長い文章を貼り付けてください..."></textarea>
      <button id="btn">✨ AIに要約してもらう</button>
      <div id="output">ここに結果が表示されます</div>
      <script src="/client.js"></script>
    </body>
    </html>
  `)
})

// 4. AI処理
app.post('/ask', async (c) => {
  try {
    const { text } = await c.req.json<{ text: string }>() // 👈 入力データの型も指定！
    
    // Cloudflare Workers AI を実行
    const answer = await c.env.AI.run('@cf/meta/llama-3-8b-instruct', {
      messages: [
        { role: 'system', content: 'あなたは優秀なアシスタントです。渡された文章を日本語で3行程度に要約してください。' },
        { role: 'user', content: text }
      ]
    })

    return c.json(answer)
  } catch (e) {
    return c.json({ response: "AIの呼び出しに失敗しました" }, 500)
  }
})

export default app