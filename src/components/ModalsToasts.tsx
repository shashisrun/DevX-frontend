import { useToast } from "@shadcn/ui/toast";

export function showToast(message: string, type: 'success' | 'error' | 'info' = 'info') {
  const { toast } = useToast();
  toast({
    title: type === 'success' ? 'Success' : type === 'error' ? 'Error' : 'Info',
    description: message,
    variant: type,
  });
}

export default function ModalsToasts() {
  // This component can be placed at the root of the app
  return null;
}
