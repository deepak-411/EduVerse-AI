'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BotMessageSquare,
  FileQuestion,
  Hand,
  LayoutGrid,
  Map,
  Target,
  BookOpen,
} from 'lucide-react';

import { cn } from '@/lib/utils';
import {
  Sidebar,
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutGrid },
  { href: '/tutor', label: 'AI Tutor', icon: BotMessageSquare },
  { href: '/skill-gap', label: 'Skill-Gap Analysis', icon: Target },
  { href: '/adaptive-test', label: 'Adaptive Test', icon: FileQuestion },
  { href: '/sign-language', label: 'Sign Language', icon: Hand },
  { href: '/regional-insights', label: 'Regional Insights', icon: Map },
];

const pageTitles: { [key: string]: string } = {
  '/': 'Dashboard',
  '/tutor': 'Personalized AI Tutor',
  '/skill-gap': 'Skill-Gap Analysis',
  '/adaptive-test': 'Adaptive Testing',
  '/sign-language': 'Sign Language Tutor',
  '/regional-insights': 'Regional Insights',
};

function Nav() {
  const pathname = usePathname();
  return (
    <SidebarMenu>
      {navItems.map(({ href, label, icon: Icon }) => (
        <SidebarMenuItem key={href}>
          <Link href={href} passHref legacyBehavior>
            <SidebarMenuButton isActive={pathname === href} tooltip={label}>
              <Icon />
              <span>{label}</span>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}

function Header({ title }: { title: string }) {
  return (
    <header className="flex h-14 items-center gap-4 border-b bg-card px-4 sm:h-16 sm:px-6">
      <SidebarTrigger className="sm:hidden" />
      <h1 className="flex-1 text-lg font-semibold md:text-2xl font-headline">{title}</h1>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Avatar>
              <AvatarImage src="https://picsum.photos/32/32" alt="User" data-ai-hint="user avatar" />
              <AvatarFallback>AI</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Settings</DropdownMenuItem>
          <DropdownMenuItem>Support</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Logout</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}


export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const title = pageTitles[pathname] || 'EduVerse AI';
  
  return (
    <SidebarProvider>
      <Sidebar
        variant="inset"
        collapsible="icon"
        className="group-data-[variant=inset]:border-r-0"
      >
        <SidebarHeader className="h-14 justify-center">
            <Link href="/" className="flex items-center gap-2 font-semibold">
                <BookOpen className="h-7 w-7 text-primary" />
                <span className="text-xl font-bold font-headline group-data-[collapsible=icon]:hidden text-primary-foreground">EduVerse AI</span>
            </Link>
        </SidebarHeader>
        <SidebarContent>
          <Nav />
        </SidebarContent>
      </Sidebar>
      <SidebarInset className="bg-background">
        <Header title={title} />
        <main className="flex flex-1 flex-col gap-4 p-4 sm:gap-6 sm:p-6">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
