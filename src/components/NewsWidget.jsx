import { useEffect, useState } from "react";
import { getNews } from "../services/newsApi";

function NewsWidget() {
  const [articles, setArticles] = useState([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    async function loadNews() {
      const data = await getNews();
      setArticles(data);
    }

    loadNews();
  }, []);

  useEffect(() => {
    if (articles.length === 0) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % articles.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [articles]);

  if (articles.length === 0) {
    return <div className="card">Loading News...</div>;
  }

  const article = articles[index];

  return (
    <div className="card">
      <h2>Latest News</h2>

      {article.urlToImage && (
        <img
          src={article.urlToImage}
          alt="News"
          style={{
            width: "100%",
            borderRadius: "10px",
            marginBottom: "10px",
          }}
        />
      )}

      <h3>{article.title}</h3>

      <p>{article.description}</p>
    </div>
  );
}

export default NewsWidget;