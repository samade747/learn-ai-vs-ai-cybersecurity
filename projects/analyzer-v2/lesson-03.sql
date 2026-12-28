SELECT account,
       COUNT(*) AS attempts,
       COUNT(DISTINCT ip) AS unique_ips,
       COUNT(DISTINCT city) AS unique_cities
FROM practice
GROUP BY account
ORDER BY account;
