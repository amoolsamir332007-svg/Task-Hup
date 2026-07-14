import React from 'react';
import './TaskCard.css';

const TaskCard = React.memo(({ task, onDelete }) => {
  console.log(`تم تصيير المهمة: ${task.title}`);
  return (
    <div className="task-card">
      <h3>{task.title}</h3>
      <button onClick={() => onDelete(task.id)}>حذف</button>
    </div>
  );
});

export default TaskCard;