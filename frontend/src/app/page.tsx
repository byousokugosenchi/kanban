'use client';

import { useState, useEffect } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import CreateTaskModal from '../components/CreateTaskModal';

interface Task {
  id: number;
  title: string;
  description?: string;
  status: string;
}

interface TaskProps {
  id: number;
  title: string;
}

const Task = ({ id, title }: TaskProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners} className="bg-white p-4 mb-4 rounded shadow-md">
      {title}
    </div>
  );
};

interface ColumnProps {
  id: string;
  title: string;
  tasks: Task[];
}

const Column = ({ id, title, tasks }: ColumnProps) => {
  return (
    <div className="bg-gray-100 p-4 rounded w-80">
      <h2 className="text-xl font-bold mb-4">{title}</h2>
      <SortableContext items={tasks.map(task => task.id)} strategy={verticalListSortingStrategy}>
        {tasks.map((task) => (
          <Task key={task.id} id={task.id} title={task.title} />
        ))}
      </SortableContext>
    </div>
  );
};

export default function DashboardPage() {
  const [tasks, setTasks] = useState<{ [key: string]: Task[] }>({
    'TODO': [],
    'IN_PROGRESS': [],
    'DONE': [],
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const fetchTasks = async () => {
    const token = localStorage.getItem('token');
    const res = await fetch('http://localhost:3001/api/tasks', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
      const data: Task[] = await res.json();
      const groupedTasks = data.reduce((acc: { [key: string]: Task[] }, task) => {
      acc[task.status] = acc[task.status] || [];
      acc[task.status].push(task);
      return acc;
    }, { 'TODO': [], 'IN_PROGRESS': [], 'DONE': [] });
    setTasks(groupedTasks);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || !active.data.current || !over.data.current) return;

    const activeContainer = active.data.current.sortable.containerId;
    const overContainer = over.data.current.sortable.containerId;

    if (activeContainer !== overContainer) {
      const activeItems = tasks[activeContainer];
      const overItems = tasks[overContainer];
      const activeIndex = activeItems.findIndex((item) => item.id === active.id);
      const overIndex = overItems.findIndex((item) => item.id === over.id);

      const [movedItem] = activeItems.splice(activeIndex, 1);
      movedItem.status = overContainer;
      overItems.splice(overIndex, 0, movedItem);

      setTasks({
        ...tasks,
        [activeContainer]: [...activeItems],
        [overContainer]: [...overItems],
      });

      const token = localStorage.getItem('token');
      await fetch(`http://localhost:3001/api/tasks/${movedItem.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: overContainer }),
      });
    }
  };

  return (
    <div>
      <div className="flex justify-end p-8">
        <button onClick={() => setIsModalOpen(true)} className="bg-blue-500 text-white p-2 rounded">
          Create Task
        </button>
      </div>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <div className="flex space-x-4 p-8">
          <Column id="TODO" title="To Do" tasks={tasks['TODO']} />
          <Column id="IN_PROGRESS" title="In Progress" tasks={tasks['IN_PROGRESS']} />
          <Column id="DONE" title="Done" tasks={tasks['DONE']} />
        </div>
      </DndContext>
      {isModalOpen && (
        <CreateTaskModal
          onClose={() => setIsModalOpen(false)}
          onTaskCreated={() => {
            setIsModalOpen(false);
            fetchTasks();
          }}
        />
      )}
    </div>
  );
}
