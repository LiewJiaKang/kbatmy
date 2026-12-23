"use client"
import { Bars } from '@primeicons/react/bars';
import { Bell } from '@primeicons/react/bell';
import { Bolt } from '@primeicons/react/bolt';
import { ChevronDown } from '@primeicons/react/chevron-down';
import { Cog } from '@primeicons/react/cog';
import { SignIn } from '@primeicons/react/sign-in';
import { SignOut } from '@primeicons/react/sign-out';
import { Times } from '@primeicons/react/times';
import { User } from '@primeicons/react/user';
import { ThLarge } from '@primeicons/react/th-large'

import { Accordion } from '@primereact/ui/accordion';
import { Avatar } from '@primereact/ui/avatar';
import { Badge } from '@primereact/ui/badge';
import { Button } from '@primereact/ui/button';
import { Drawer } from '@primereact/ui/drawer';
import { Menu } from '@primereact/ui/menu';
import { NavigationMenu } from '@primereact/ui/navigationmenu';
import { OverlayBadge } from '@primereact/ui/overlaybadge';

import { authClient } from '@/lib/auth-client';

import { useNavigate } from '@tanstack/react-router';
import { useState } from 'react';

import ThemeSwitcher from './theme-switcher';
import ParaglideLocaleSwitcher from './LocaleSwitcher';
import { m } from '#/paraglide/messages';

const NOTIFICATION_COUNT = 3;

function Notifications() {
  return (
    <OverlayBadge>
      <Button
        iconOnly
        variant="text"
        severity="secondary"
        rounded
        aria-label={m.ui_notifications_count({ count: NOTIFICATION_COUNT })}
      >
        <Bell />
      </Button>

      <Badge severity="danger" shape="circle" size="small">
        {NOTIFICATION_COUNT}
      </Badge>
    </OverlayBadge>
  );
}

export default function Navbar() {
  const navigate = useNavigate();
  const [signOutError, setSignOutError] = useState<string | null>(null);
  const sections = [
    { label: m.ui_nav_products(), items: [m.ui_nav_analytics(), m.ui_nav_engagement(), m.ui_nav_security(), m.ui_nav_integrations()] },
    { label: m.ui_nav_solutions(), items: [m.ui_nav_startups(), m.ui_nav_enterprise(), m.ui_nav_agencies()] },
    { label: m.ui_nav_pricing(), items: [m.ui_nav_plans(), m.ui_nav_compare(), m.ui_nav_enterprise_pricing()] },
    { label: m.ui_nav_resources(), items: [m.ui_nav_documentation(), m.ui_nav_guides(), m.ui_nav_changelog(), m.ui_nav_community()] }
  ];

  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;
  const isSignedIn = !!user;

  const handleSignOut = async () => {
    setSignOutError(null);

    try {
      const { error } = await authClient.signOut();
      if (error) {
        setSignOutError(error.message ?? m.ui_sign_out_failed());
        return;
      }

      window.location.assign(
        new URL('/login', import.meta.env.VITE_BASE_DOMAIN).toString(),
      );
    } catch (error) {
      console.error('Sign out failed:', error);
      setSignOutError(m.ui_sign_out_retry());
    }
  };

  return (
    <div className="fixed z-50 m-4 w-[calc(100%-2rem)] rounded-xl border border-surface-200 bg-surface-0 dark:border-surface-700 dark:bg-surface-900">

      <div className="flex items-center justify-between gap-2 px-2 py-2 md:px-4">

        <div className="flex items-center gap-2">
          <Drawer.Root>
            <div className="md:hidden">
              <Drawer.Trigger
                as={Button}
                iconOnly
                variant="text"
                severity="secondary"
                rounded
                aria-label={m.ui_open_menu()}
              >
                <Bars />
              </Drawer.Trigger>
            </div>

            <Drawer.Portal>
              <Drawer.Backdrop />

              <Drawer.Popup className="w-80!">
                <Drawer.Header>
                  <Drawer.Title>{m.ui_menu()}</Drawer.Title>

                  <Drawer.Close
                    as={Button}
                    iconOnly
                    variant="text"
                    rounded
                    aria-label={m.ui_close_menu()}
                  >
                    <Times />
                  </Drawer.Close>
                </Drawer.Header>

                <Drawer.Content className="p-0">
                  <Accordion.Root>
                    {sections.map((s) => (
                      <Accordion.Panel key={s.label} value={s.label}>
                        <Accordion.Header>
                          <Accordion.Trigger className="flex w-full items-center justify-between px-4 py-3 text-sm font-medium hover:bg-surface-50 dark:hover:bg-surface-800">
                            {s.label}
                            <ChevronDown className="size-4 transition-transform duration-200 [[data-content-open]>&]:rotate-180" />
                          </Accordion.Trigger>
                        </Accordion.Header>

                        <Accordion.Content>
                          <ul className="flex flex-col pb-2">
                            {s.items.map((item) => (
                              <li key={item}>
                                <a className="block cursor-pointer px-6 py-2 text-sm text-surface-700 hover:bg-surface-50 dark:text-surface-300 dark:hover:bg-surface-800">
                                  {item}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </Accordion.Content>
                      </Accordion.Panel>
                    ))}
                  </Accordion.Root>
                </Drawer.Content>
              </Drawer.Popup>
            </Drawer.Portal>
          </Drawer.Root>

          <div className="flex items-center gap-3">
            <div className="flex size-8 items-center justify-center rounded-lg bg-linear-to-br from-primary-400 to-primary-600 text-primary-contrast">
              <Bolt className="size-4" />
            </div>

            <span className="hidden text-base font-semibold text-surface-900 dark:text-surface-0 md:block">
              Kbat.my
            </span>
          </div>
        </div>

        <NavigationMenu className="hidden! md:flex!">
          {sections.map((s) => (
            <Menu.Root key={s.label}>
              <Menu.Trigger>{s.label}</Menu.Trigger>

              <Menu.Portal>
                <Menu.Positioner sideOffset={4}>
                  <Menu.Popup className="w-48">
                    <Menu.List>
                      {s.items.map((item) => (
                        <Menu.Item key={item}>{item}</Menu.Item>
                      ))}
                    </Menu.List>
                  </Menu.Popup>
                </Menu.Positioner>
              </Menu.Portal>
            </Menu.Root>
          ))}
        </NavigationMenu>

        <div className="flex items-center gap-2">
          <ThemeSwitcher />

          {isPending ? null : isSignedIn ? (
            <>
              <Notifications />
              <Menu.Root>
                <Menu.Trigger className="rounded-full!">
                  <Avatar.Root
                    shape="circle"
                    size="normal"
                    className="bg-primary font-semibold text-primary-contrast"
                  >
                    <Avatar.Fallback>
                      {user.name.charAt(0).toUpperCase() || 'U'}
                    </Avatar.Fallback>
                  </Avatar.Root>
                </Menu.Trigger>

                <Menu.Portal>
                  <Menu.Positioner align="end" sideOffset={8}>
                    <Menu.Popup className="w-56">

                      {signOutError && (
                        <div role="alert" className="p-3 text-sm text-red-500">
                          {signOutError}
                        </div>
                      )}

                      <div className="flex items-center gap-3 p-3">
                        <Avatar.Root
                          shape="circle"
                          size="normal"
                          className="shrink-0 bg-primary font-semibold text-primary-contrast"
                        >
                          <Avatar.Fallback>
                            {user.name.charAt(0).toUpperCase() || 'U'}
                          </Avatar.Fallback>
                        </Avatar.Root>

                        <div className="flex min-w-0 flex-col">
                          <span className="truncate text-sm font-medium text-surface-900 dark:text-surface-0">
                            {user.name}
                          </span>

                          <span className="truncate text-xs text-surface-500 dark:text-surface-400">
                            {user.email}
                          </span>
                        </div>
                      </div>
                      <div className="mb-2 w-full flex justify-center">
                        <ParaglideLocaleSwitcher />
                      </div>
                      <Menu.Separator />

                      <Menu.List>
                        <Menu.Group>
                          <Menu.Item>
                            <User />
                            {m.ui_nav_profile()}
                          </Menu.Item>

                          <Menu.Item>
                            <Cog />
                            {m.ui_settings()}
                          </Menu.Item>

                          <Menu.Item
                            onSelect={() => {
                              navigate({
                                href: (() => {
                                  const url = new URL(import.meta.env.VITE_BASE_DOMAIN)
                                  url.hostname = `dashboard.${url.hostname}`
                                  url.pathname = '/'
                                  url.search = ''
                                  url.hash = ''
                                  return url.toString()
                                })()
                              })
                            }
                            }
                          >
                            <ThLarge />
                            {m.ui_dashboard()}
                          </Menu.Item>
                        </Menu.Group>

                        <Menu.Separator />

                        <Menu.Group>
                          <Menu.Item onSelect={handleSignOut}>
                            <SignOut />
                            {m.ui_nav_sign_out()}
                          </Menu.Item>
                        </Menu.Group>
                      </Menu.List>

                    </Menu.Popup>
                  </Menu.Positioner>
                </Menu.Portal>
              </Menu.Root>
            </>
          ) : (
            <Button
              onClick={() => navigate({ to: '/login' })}
              severity="primary"
            >
              <SignIn />
              {m.ui_nav_log_in()}
            </Button>
          )}
        </div>
      </div>
    </div >
  );
}
