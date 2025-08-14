import { useEffect, useState } from "react";
import { User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { TaskForm } from "./TaskForm";
import { TaskList } from "./TaskList";
import { LogOut, Plus } from "lucide-react";

interface Task {
  id: number;
  title: string;
  status: string;
  deadline: string;
  created_at: string;
  updated_at?: string;
  user_id: string;
}

interface TodoAppProps {
  user: User;
}

export const TodoApp = ({ user }: TodoAppProps) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setTasks(data || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to fetch tasks",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to sign out",
        variant: "destructive",
      });
    }
  };

  const addTask = async (title: string, deadline: string) => {
    try {
      const { data, error } = await supabase
        .from('tasks')
        .insert([{
          title,
          deadline,
          status: 'pending',
          user_id: user.id
        }])
        .select()
        .single();

      if (error) throw error;

      setTasks(prev => [data, ...prev]);
      setShowForm(false);
      
      toast({
        title: "Success!",
        description: "Task added successfully",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to add task",
        variant: "destructive",
      });
    }
  };

  const updateTask = async (id: number, updates: Partial<Task>) => {
    try {
      const { data, error } = await supabase
        .from('tasks')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;

      setTasks(prev => prev.map(task => 
        task.id === id ? data : task
      ));
      
      toast({
        title: "Success!",
        description: "Task updated successfully",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to update task",
        variant: "destructive",
      });
    }
  };

  const deleteTask = async (id: number) => {
    try {
      const { error } = await supabase
        .from('tasks')
        .delete()
        .eq('id', id);

      if (error) throw error;

      setTasks(prev => prev.filter(task => task.id !== id));
      
      toast({
        title: "Success!",
        description: "Task deleted successfully",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to delete task",
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-primary/5">
      <header className="border-b bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              TaskFlow
            </h1>
            <p className="text-sm text-muted-foreground">
              Welcome back, {user.email}
            </p>
          </div>
          <Button 
            variant="outline" 
            onClick={handleSignOut}
            className="gap-2 hover:bg-destructive hover:text-destructive-foreground transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2">Your Tasks</h2>
              <p className="text-muted-foreground">
                {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'} total
              </p>
            </div>
            <Button 
              onClick={() => setShowForm(true)}
              className="bg-gradient-primary hover:shadow-glow transition-all duration-300 hover:scale-105 gap-2"
            >
              <Plus className="h-4 w-4" />
              Add Task
            </Button>
          </div>

          {showForm && (
            <div className="mb-8 animate-slide-in">
              <TaskForm 
                onSubmit={addTask}
                onCancel={() => setShowForm(false)}
              />
            </div>
          )}

          <TaskList 
            tasks={tasks}
            onUpdate={updateTask}
            onDelete={deleteTask}
          />
        </div>
      </main>
    </div>
  );
};