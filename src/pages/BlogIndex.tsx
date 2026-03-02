import { posts } from '../lib/posts';
import { Link } from 'react-router-dom';

const BlogIndex = () => (
  <div style={{ padding: '1rem' }}>
    <h1>Blog Posts</h1>
    <ul>
      {posts.map((post) => (
        <li key={post.id}>
          <Link to={`/blog/${post.slug}`}>{post.title}</Link>
        </li>
      ))}
    </ul>
  </div>
);

export default BlogIndex;