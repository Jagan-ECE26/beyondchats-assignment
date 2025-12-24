import articles from "./data/articles";

function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>BeyondChats Articles</h2>

      {articles.map((article) => (
        <div
          key={article.id}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "5px",
          }}
        >
          <h3>{article.title}</h3>

          <p style={{ fontWeight: "bold", color: article.is_updated ? "green" : "blue" }}>
            {article.is_updated ? "Updated Article" : "Original Article"}
          </p>

          <p>{article.content}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
