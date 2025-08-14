import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarDays, X } from "lucide-react";

interface TaskFormProps {
  onSubmit: (title: string, deadline: string) => void;
  onCancel: () => void;
}

export const TaskForm = ({ onSubmit, onCancel }: TaskFormProps) => {
  const [title, setTitle] = useState("");
  const [deadline, setDeadline] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() && deadline) {
      onSubmit(title.trim(), deadline);
      setTitle("");
      setDeadline("");
    }
  };

  return (
    <Card className="shadow-medium border-0 bg-gradient-card">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="text-xl">Add New Task</CardTitle>
        <Button 
          variant="ghost" 
          size="icon"
          onClick={onCancel}
          className="h-8 w-8 hover:bg-destructive/10 hover:text-destructive"
        >
          <X className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="task-title">Task Title</Label>
            <Input
              id="task-title"
              placeholder="What needs to be done?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="transition-all duration-200 focus:scale-[1.01]"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="task-deadline" className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4" />
              Deadline
            </Label>
            <Input
              id="task-deadline"
              type="datetime-local"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              required
              className="transition-all duration-200 focus:scale-[1.01]"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <Button 
              type="submit"
              className="flex-1 bg-gradient-primary hover:shadow-glow transition-all duration-300 hover:scale-[1.02]"
            >
              Add Task
            </Button>
            <Button 
              type="button"
              variant="outline"
              onClick={onCancel}
              className="px-6 hover:bg-secondary transition-colors"
            >
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};