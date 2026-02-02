export const js = `
  const summarize = async () => {
    const text = document.getElementById("memo").value;
    const output = document.getElementById("output");
    const btn = document.getElementById("btn");

    if (!text) return alert("文字を入力してください！");

    // ローディング表示
    btn.disabled = true;
    btn.innerText = "AIが考え中...🧠";
    output.innerText = "";
    output.classList.add("loading");

    try {
      const response = await fetch("/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text })
      });

      if (!response.ok) throw new Error("AIエラー");

      const data = await response.json();
      output.innerText = data.response;
      
    } catch (e) {
      output.innerText = "エラーが発生しました...🙇‍♂️";
      console.error(e);
    } finally {
      // 元に戻す
      btn.disabled = false;
      btn.innerText = "✨ AIに要約してもらう";
      output.classList.remove("loading");
    }
  };

  document.getElementById("btn").addEventListener("click", summarize);
`;