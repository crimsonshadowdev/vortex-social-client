import React, { useState, useEffect } from 'react';
import axios from 'axios';
function Stories({ user }) {
  const [stories, setStories] = useState([]);
  const [file, setFile] = useState(null);

  useEffect(() => {
    axios.get('/api/stories').then(res => setStories(res.data));
  }, []);

  const uploadStory = async () => {
    const formData = new FormData();
    formData.append('userId', user._id);
    if (file) formData.append('image', file);
    await axios.post('/api/stories', formData);
    setFile(null);
    const res = await axios.get('/api/stories');
    setStories(res.data);
  };

  return (
    <div>
      <h2>Stories</h2>
      {user && (
        <div>
          <input type="file" onChange={e => setFile(e.target.files[0])} />
          <button onClick={uploadStory}>Publier une story</button>
        </div>
      )}
      <div className="story-list">
        {stories.map(s => (
          <div key={s._id} className="story">
            <img src={s.image} alt="" />
            <span>{s.user?.username}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Stories;
