import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Check, 
  Clock, 
  Trash2, 
  Edit3, 
  Save, 
  X,
  Calendar,
  CheckCircle2,
  Circle
} from "lucide-react";
import { format, isAfter, isBefore, addDays } from "date-fns";

interface Task {
  id: number;
  title: string;
  status: string;
  deadline: string;
  created_at: string;
  updated_at?: string;
  user_id: string;
}

interface TaskListProps {
  tasks: Task[];
  onUpdate: (id: number, updates: Partial<Task>) => void;
  onDelete: (id: number) => void;
}

export const TaskList = ({ tasks, onUpdate, onDelete }: TaskListProps) => {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState("");

  const startEdit = (task: Task) => {
    setEditingId(task.id);
    setEditTitle(task.title);
  };

  const saveEdit = () => {
    if (editingId && editTitle.trim()) {
      onUpdate(editingId, { title: editTitle.trim() });
      setEditingId(null);
      setEditTitle("");
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditTitle("");
  };

  const toggleStatus = (task: Task) => {
    const newStatus = task.status === 'completed' ? 'pending' : 'completed';
    onUpdate(task.id, { status: newStatus });
  };

  const getDeadlineStatus = (deadline: string) => {
    const deadlineDate = new Date(deadline);
    const now = new Date();
    const tomorrow = addDays(now, 1);

    if (isBefore(deadlineDate, now)) {
      return { status: 'overdue', color: 'destructive' };
    } else if (isBefore(deadlineDate, tomorrow)) {
      return { status: 'due-soon', color: 'warning' };
    } else {
      return { status: 'upcoming', color: 'secondary' };
    }
  };

  if (tasks.length === 0) {
    return (
      <div className="text-center py-12 animate-fade-in">
        <div className="mb-4">
          <Circle className="h-16 w-16 mx-auto text-muted-foreground/50" />
        </div>
        <h3 className="text-xl font-semibold mb-2">No tasks yet</h3>
        <p className="text-muted-foreground">
          Create your first task to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {tasks.map((task, index) => {
        const deadlineInfo = getDeadlineStatus(task.deadline);
        const isCompleted = task.status === 'completed';
        
        return (
          <Card 
            key={task.id} 
            className={`transition-all duration-300 hover:shadow-medium border-0 bg-gradient-card animate-slide-in ${
              isCompleted ? 'opacity-75' : ''
            }`}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => toggleStatus(task)}
                  className={`mt-1 h-6 w-6 rounded-full transition-all duration-300 hover:scale-110 ${
                    isCompleted 
                      ? 'text-success hover:bg-success/10' 
                      : 'text-muted-foreground hover:bg-primary/10 hover:text-primary'
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : (
                    <Circle className="h-5 w-5" />
                  )}
                </Button>

                <div className="flex-1 min-w-0">
                  {editingId === task.id ? (
                    <div className="flex gap-2 mb-3">
                      <Input
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="flex-1"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') saveEdit();
                          if (e.key === 'Escape') cancelEdit();
                        }}
                        autoFocus
                      />
                      <Button 
                        size="icon" 
                        onClick={saveEdit}
                        className="h-10 w-10 bg-success hover:bg-success/80"
                      >
                        <Save className="h-4 w-4" />
                      </Button>
                      <Button 
                        size="icon" 
                        variant="outline" 
                        onClick={cancelEdit}
                        className="h-10 w-10"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ) : (
                    <h3 className={`text-lg font-medium mb-3 transition-all duration-200 ${
                      isCompleted ? 'line-through text-muted-foreground' : ''
                    }`}>
                      {task.title}
                    </h3>
                  )}

                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>
                        {format(new Date(task.deadline), 'MMM dd, yyyy HH:mm')}
                      </span>
                    </div>
                    
                    <Badge 
                      variant={deadlineInfo.color as any}
                      className="text-xs animate-pulse"
                    >
                      {deadlineInfo.status === 'overdue' && 'Overdue'}
                      {deadlineInfo.status === 'due-soon' && 'Due Soon'}
                      {deadlineInfo.status === 'upcoming' && 'Upcoming'}
                    </Badge>

                    {isCompleted && (
                      <Badge variant="outline" className="text-success border-success">
                        <Check className="h-3 w-3 mr-1" />
                        Completed
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="flex gap-2">
                  {editingId !== task.id && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => startEdit(task)}
                      className="h-8 w-8 hover:bg-primary/10 hover:text-primary transition-colors"
                    >
                      <Edit3 className="h-4 w-4" />
                    </Button>
                  )}
                  
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onDelete(task.id)}
                    className="h-8 w-8 hover:bg-destructive/10 hover:text-destructive transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};