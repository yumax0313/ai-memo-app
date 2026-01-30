export const css = `
  body {
    font-family: sans-serif;
    max-width: 800px;
    margin: 0 auto;
    padding: 20px;
    background-color: #f5f5f5;
  }
  h1 {
    color: #4a4a4a;
    text-align: center;
  }
  textarea {
    width: 100%;
    height: 150px;
    padding: 10px;
    border-radius: 8px;
    border: 1px solid #ccc;
    font-size: 16px;
    resize: vertical;
  }
  button {
    margin-top: 10px;
    width: 100%;
    padding: 15px;
    background-color: #7b68ee;
    color: white;
    border: none;
    border-radius: 8px;
    font-size: 18px;
    font-weight: bold;
    cursor: pointer;
    transition: background 0.2s;
  }
  button:hover {
    background-color: #6a5acd;
  }
  button:disabled {
    background-color: #ccc;
    cursor: not-allowed;
  }
  #output {
    margin-top: 20px;
    padding: 20px;
    background-color: white;
    border-radius: 8px;
    box-shadow: 0 2px 5px rgba(0,0,0,0.1);
    white-space: pre-wrap;
    min-height: 100px;
  }
  .loading {
    color: #666;
    font-style: italic;
  }
`;