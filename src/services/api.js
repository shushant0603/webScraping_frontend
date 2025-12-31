export const fetchArticles = async () => {
  const res = await fetch("https://webscraping-backend-1pov.onrender.com/api/articles");
  return res.json();
};
