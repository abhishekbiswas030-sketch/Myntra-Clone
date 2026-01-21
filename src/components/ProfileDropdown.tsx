import { User, LogOut } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/contexts/AuthContext";

interface ProfileDropdownProps {
  onLoginClick: () => void;
}

export const ProfileDropdown = ({ onLoginClick }: ProfileDropdownProps) => {
  const { user, logout, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <button
        onClick={onLoginClick}
        className="hidden sm:flex flex-col items-center justify-center p-2 hover:bg-secondary rounded-sm transition-colors"
      >
        <User className="h-5 w-5" />
        <span className="text-xs font-medium mt-1">Profile</span>
      </button>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="hidden sm:flex flex-col items-center justify-center p-2 hover:bg-secondary rounded-sm transition-colors">
          <div className="h-5 w-5 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold">
            {user?.username.charAt(0).toUpperCase()}
          </div>
          <span className="text-xs font-medium mt-1 truncate max-w-[60px]">
            {user?.username}
          </span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuItem disabled className="text-muted-foreground">
          <User className="mr-2 h-4 w-4" />
          {user?.username}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={logout} className="text-destructive">
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
