import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";

function Header() {
  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4 sticky top-0 bg-background/95 backdrop-blur z-10">
      <SidebarTrigger />
      <Separator orientation="vertical" className="mr-2 h-4" />
      <div className="flex-1">
        <h2 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
          Gestion Hackaton
        </h2>
      </div>
    </header>
  );
}

export default Header;
