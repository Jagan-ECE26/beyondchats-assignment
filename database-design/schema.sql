CREATE TABLE articles (
    id INTEGER PRIMARY KEY,
    title VARCHAR(255),
    slug VARCHAR(255),
    content TEXT,
    is_updated BOOLEAN,
    created_at DATETIME
);

INSERT INTO articles VALUES
(1, 'BeyondChats Blog 1', 'beyondchats-blog-1', 'Original article content', 0, '2024-01-01'),
(2, 'BeyondChats Blog 1 (Updated)', 'beyondchats-blog-1-updated', 'Updated article content', 1, '2024-01-02');
