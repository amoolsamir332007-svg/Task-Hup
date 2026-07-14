import React, { useState } from 'react';
import './Dashboard.css';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('tasks');
  const [tasks, setTasks] = useState([]);
  const [taskData, setTaskData] = useState({ title: '', desc: '', dueDate: '' });

  const addTask = (e) => {
    e.preventDefault();
    if (!taskData.title) return;
    
    const newTask = {
      id: Date.now(),
      ...taskData,
      fileLink: null,
      status: 'pending'
    };
    
    setTasks([...tasks, newTask]);
    setTaskData({ title: '', desc: '', dueDate: '' });
  };

  const handleFileChange = (e, taskId) => {
    const file = e.target.files[0];
    if (file) {
      const localUrl = URL.createObjectURL(file);
      setTasks(tasks.map(t => 
        t.id === taskId ? { ...t, fileLink: localUrl, status: 'completed' } : t
      ));
    }
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div className="dashboard-container">
      <aside className="sidebar">
        <h2>TaskHub</h2>
        <ul>
          <li className={activeTab === 'tasks' ? 'active' : ''} onClick={() => setActiveTab('tasks')}>لوحة المهام</li>
          <li className={activeTab === 'uploads' ? 'active' : ''} onClick={() => setActiveTab('uploads')}>المشاريع المرفوعة</li>
          <li className={activeTab === 'settings' ? 'active' : ''} onClick={() => setActiveTab('settings')}>الإعدادات</li>
        </ul>
      </aside>

      <main className="content">
        
        {activeTab === 'tasks' && (
          <>
            <h1>لوحة المهام</h1>
            <form onSubmit={addTask} className="add-task-form">
              <input placeholder="عنوان المهمة" value={taskData.title} onChange={(e) => setTaskData({...taskData, title: e.target.value})} required />
              <textarea placeholder="وصف المهمة..." value={taskData.desc} onChange={(e) => setTaskData({...taskData, desc: e.target.value})} />
              <input type="date" value={taskData.dueDate} onChange={(e) => setTaskData({...taskData, dueDate: e.target.value})} required />
              <button type="submit" className="btn-add">إضافة المهمة</button>
            </form>

            <div className="tasks-grid">
              {tasks.map(task => (
                <div key={task.id} className={`task-card ${task.fileLink ? 'done' : ''}`}>
                  <h3>{task.title}</h3>
                  <p>{task.desc}</p>
                  <span>📅 {task.dueDate}</span>
                  {!task.fileLink ? (
                    <>
                      <input type="file" id={`file-${task.id}`} style={{ display: 'none' }} onChange={(e) => handleFileChange(e, task.id)} />
                      <label htmlFor={`file-${task.id}`} className="btn-upload">ارفع المشروع</label>
                    </>
                  ) : (
                    <div className="link-box"><p>✅ تم التسليم</p><a href={task.fileLink} target="_blank" rel="noreferrer">مشاهدة المرفق</a></div>
                  )}
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === 'uploads' && (
          <div className="uploads-view">
            <h1>المشاريع المرفوعة</h1>
            {tasks.filter(t => t.fileLink).length === 0 ? <p className="empty-msg">لا توجد مشاريع مرفوعة.</p> :
              <div className="tasks-grid">
                {tasks.filter(t => t.fileLink).map(task => (
                  <div key={task.id} className="task-card done">
                    <h3>{task.title}</h3>
                    <a href={task.fileLink} target="_blank" rel="noreferrer" className="view-link">فتح المشروع</a>
                  </div>
                ))}
              </div>
            }
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="settings-view">
            <h1>إدارة المهام (الإعدادات)</h1>
            {tasks.map(task => (
              <div key={task.id} className="setting-card">
                <div><h4>{task.title}</h4><p>{task.desc}</p></div>
                <div className="actions">
                  <button className="btn-del" onClick={() => deleteTask(task.id)}>حذف</button>
                  <label className="btn-replace">استبدال الملف<input type="file" onChange={(e) => handleFileChange(e, task.id)} style={{ display: 'none' }}/></label>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;