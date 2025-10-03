import axios from 'axios';

const api = axios.create({
  baseURL: 'https://api.themoviedb.org/3/',
  headers: {
    Authorization: `Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwYTE2MTYxMzNiYjg5MzhmMWVkZjkwYTdhZTg3ODljNCIsIm5iZiI6MTc1OTI1MTgwNS44NTYsInN1YiI6IjY4ZGMwZDVkYTBmY2M3NDAzY2UxYzc4MyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.HdJlDT5ijfavgf7aJ-HN6ZfkEK6GQWwm8-dt-kwmzog`,
  },
});

export default api;