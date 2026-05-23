import { useEffect, useState } from 'react';

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/api/data')
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        setData(data);
        setLoading(false);
      })
      .catch(error => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="container">
        <div className="loading">加载中...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="error">错误: {error}</div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>React + Express 前后端分离示例</h1>
      
      <div className="message">
        <h2>{data.message}</h2>
        <p className="timestamp">时间戳: {data.timestamp}</p>
      </div>

      <div className="data-list">
        <h3>数据列表</h3>
        <ul>
          {data.data.map(item => (
            <li key={item.id} className="data-item">
              <span className="item-name">{item.name}</span>
              <span className="item-desc">{item.description}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
