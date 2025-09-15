import * as React from 'react';
import {Home, PlusCircle, CameraIcon,  MessageCircle, Settings, LogOut, User, Bell } from "lucide-react"


 
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
  } from "@/components/ui/sidebar"

import { NavLink } from 'react-router-dom';
   

  const items = [
    {
      title: "New Feed",
      url: "/home",
      icon: Home,
    },
    {
      title: "Create Posts",
      url: "/create_posts",
      icon: PlusCircle,
    },
    {
      title: "My Posts",
      url: "/my_posts",
      icon: CameraIcon,
    },

    {
      title: "Profile",
      url: "/profile",
      icon: User,
    },

    {
        title: "Notification",
        url: "/notifications",
        icon: Bell,
      },

      {
        title: "Message",
        url: "/messages",
        icon: MessageCircle,
      },
      {
        title: "Setting",
        url: "/settings",
        icon: Settings,
      },
      {
        title: "Log Out",
        url: "/signup",
        icon: LogOut,
      },
  ]

const SideBar: React.FunctionComponent = () => {
  return (
    <Sidebar>
    <SidebarContent className='bg-slate-800 text-white' >
      <SidebarGroup>
        <SidebarGroupLabel className='text-2xl font-bold text-white'>PHOTOGRAM</SidebarGroupLabel>
        <SidebarGroupContent className='py-4'>
          <SidebarMenu>
            {items.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton asChild>
                  <NavLink 
                  to={item.url}
                  end
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-lg ${
                      isActive ? "bg-slate-800 text-white" : "text-gray-700 hover:bg-gray-200"
                    }`
                  } >
                    <item.icon />
                    <span>{item.title}</span>
  
                  </NavLink>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
  </Sidebar>
  );
};

export default SideBar;
