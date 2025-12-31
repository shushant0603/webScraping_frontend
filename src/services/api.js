export const fetchArticles = async () => {
  const res = await fetch("http://localhost:3000/api/articles");
  return res.json();
};
