import { Link, usePage } from '@inertiajs/react';
import { BarChart3, Building2, LayoutGrid, Layers, Smartphone, Store } from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { TeamSwitcher } from '@/components/team-switcher';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import type { NavItem } from '@/types';

export function AppSidebar() {
    const page = usePage();
    const dashboardUrl = page.props.currentTeam
        ? dashboard(page.props.currentTeam.slug)
        : '/';

    const teamSlug = page.props.currentTeam?.slug;
    const posUrl = teamSlug ? `/${teamSlug}/pos` : '/pos';
    const accountsUrl = teamSlug ? `/${teamSlug}/accounts` : '/accounts';
    const servicesUrl = teamSlug ? `/${teamSlug}/services` : '/services';

    const mainNavItems: NavItem[] = [
        {
            title: 'Overview Dashboard',
            href: dashboardUrl,
            icon: LayoutGrid,
        },
        {
            title: 'Tablet Touch POS',
            href: posUrl,
            icon: Smartphone,
        },
        {
            title: 'Bank Accounts & Cards',
            href: accountsUrl,
            icon: Building2,
        },
        {
            title: 'Services & POS Tiles',
            href: servicesUrl,
            icon: Layers,
        },
        {
            title: 'Reports & Analytics',
            href: teamSlug ? `/${teamSlug}/reports` : '/reports',
            icon: BarChart3,
        },
    ];

    const footerNavItems: NavItem[] = [
        {
            title: 'Public Storefront',
            href: '/',
            icon: Store,
        },
    ];

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboardUrl} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <TeamSwitcher />
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
