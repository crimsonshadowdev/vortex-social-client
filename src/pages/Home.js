import React, { useState, useEffect } from 'react';
import axios from 'axios';
function Home({ user }) {
  const [posts, setPosts] = useState([]);
  const [caption, setCaption] = useState('');
  const [file, setFile] = useState(null);

  useEffect(() => {
    axios.get('/api/posts').then(res => setPosts(res.data));
  }, []);

  const uploadPost = async () => {
    const formData = new FormData();
    formData.append('userId', user._id);
    formData.append('caption', caption);
    if (file) formData.append('image', file);
    await axios.post('/api/posts', formData);
    setCaption('');
    setFile(null);
    const res = await axios.get('/api/posts');
    setPosts(res.data);
  };

  return (
    <div>
      <h2>Fil d'actualité</h2>
      {user && (
        <div>
          <input placeholder="Quoi de neuf ?" value={caption} onChange={e => setCaption(e.target.value)} />
          <input type="file" onChange={e => setFile(e.target.files[0])} />
          <button onClick={uploadPost}>Publier</button>
        </div>
      )}
      {posts.map(post => (
        <div key={post._id} className="post">
          <p><strong>{post.user?.username}</strong> {post.caption}</p>
          {post.image && <img src={post.image} alt="" />}
        </div>
      ))}
    </div>
  );
}
export default Home;
