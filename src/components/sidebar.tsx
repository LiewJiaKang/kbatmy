'use client';
import {
  Book,
  ChevronDown,
  Clone,
  Cog,
  QuestionCircle,
  Search,
  Sidebar as SidebarIcon,
  SignIn,
  SignOut,
  ChevronRight
} from '@primeicons/react';
import { useIsMobile } from '@primereact/hooks';
import type { UseSidebarOpenChangeEvent } from '@primereact/types/headless/sidebar';
import { Avatar } from '@primereact/ui/avatar';
import { Button } from '@primereact/ui/button';
import { IconField } from '@primereact/ui/iconfield';
import { InputText } from '@primereact/ui/inputtext';
import type { ListboxListInstance } from '@primereact/ui/listbox';
import { Menu } from '@primereact/ui/menu';
import { Select } from '@primereact/ui/select';
import type { SelectValueChangeEvent } from '@primereact/ui/select';
import { Sidebar } from '@primereact/ui/sidebar';
import { Breadcrumb } from '@primereact/ui/breadcrumb';
import { Link, useLocation, useNavigate, useParams } from '@tanstack/react-router';
import * as React from 'react';
import ThemeSwitcher from '#/components/theme-switcher';
import ParaglideLocaleSwitcher from '#/components/LocaleSwitcher';
import { authClient } from '#/lib/auth-client';
import { SUBJECT_GROUPS, findSubject, toSlug } from '#/lib/subjects';
import { m } from '#/paraglide/messages';
import { listMdx } from '#/lib/mdx';
import PinnedSubjects from './PinnedSubjects';

const AVAILABLE = new Set(
  SUBJECT_GROUPS.flatMap((group) => group.items).filter((name) => listMdx(toSlug(name)).length > 0),
);

const SELECT_GROUPS = SUBJECT_GROUPS.map((group) => ({
  label: group.label,
  items: group.items.map((name) => ({ label: name, value: name, disabled: !AVAILABLE.has(name) })),
}));

function getInitials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

function AccountMenu() {
  const { data: session, isPending } = authClient.useSession();
  const navigate = useNavigate()

  if (isPending) {
    return <div className="h-8 animate-pulse rounded-md bg-surface-100 dark:bg-surface-800" />;
  }

  const user = session?.user;
  const name = user?.name || user?.email || m.ui_guest();

  const signOut = async () => {
    await authClient.signOut();
    navigate({ to: '/' })
  };

  return (
    <Menu.Root>
      <Menu.Trigger as={Sidebar.MenuButton} className="p-1!">
        <Avatar.Root key={user?.image ?? 'fallback'} className="size-6! shrink-0! text-xs!" shape="circle">
          {user?.image && <Avatar.Image src={user.image} alt="" />}
          <Avatar.Fallback>{getInitials(name)}</Avatar.Fallback>
        </Avatar.Root>
        <span className="truncate">{name}</span>
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner side="top" align="start">
          <Menu.Popup className="w-56">
            {user && <div className="truncate px-3 py-2 text-xs text-muted-color">{user.email}</div>}
            <div
              className="flex justify-center py-2 "
              onKeyDown={(e) => e.stopPropagation()}
            >
              <ParaglideLocaleSwitcher />
            </div>
            <div
              className="flex items-center justify-between gap-2 px-3 py-2 text-sm"
              onKeyDown={(e) => e.stopPropagation()}
            >
              <span>{m.ui_theme()}</span>
              <ThemeSwitcher />
            </div>
            <Menu.List>
              <Menu.Separator />
              <Menu.Item onSelect={() => window.location.assign('/settings')}>
                <Cog /> {m.ui_settings()}
              </Menu.Item>
              {user ? (
                <Menu.Item onSelect={signOut}>
                  <SignOut /> {m.ui_sign_out()}
                </Menu.Item>
              ) : (
                <Menu.Item onSelect={() => window.location.assign('/sign-in')}>
                  <SignIn /> {m.ui_sign_in()}
                </Menu.Item>
              )}
            </Menu.List>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}

export default function DashboardSidebar({ children }: { children: React.ReactNode }) {
  const isMobile = useIsMobile(1024);
  const [open, setOpen] = React.useState(true);
  const [filter, setFilter] = React.useState('');

  const navigate = useNavigate();
  const pathname = useLocation({ select: (location) => location.pathname });
  const params = useParams({ strict: false });
  const subject = findSubject(params.subject);
  const sections = [
    { id: 'resources', to: '/dashboard/$subject/resources', label: m.ui_resources(), icon: Book },
    { id: 'flashcards', to: '/dashboard/$subject/flashcards', label: m.ui_flashcards(), icon: Clone },
    { id: 'question-bank', to: '/dashboard/$subject/question-bank', label: m.ui_question_bank(), icon: QuestionCircle },
  ] as const;
  function formatSegment(segment: string) {
    return segment.replace(/-/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
  }
  const activeSection = sections.find((item) => pathname.split('/').includes(item.id));
  const resourcePath =
    activeSection?.id === 'resources' ? (params._splat?.split('/').filter(Boolean) ?? []) : [];

  React.useEffect(() => {
    setOpen(!isMobile);
  }, [isMobile]);

  const collapsed = !isMobile && !open;
  const filteredGroups = React.useMemo(() => {
    const value = filter.trim().toLowerCase();
    if (!value) return SELECT_GROUPS;

    return SELECT_GROUPS.map((group) => ({
      ...group,
      items: group.items.filter((item) => item.label.toLowerCase().includes(value)),
    })).filter((group) => group.items.length > 0);
  }, [filter]);

  const goTo = (name: string, section: (typeof sections)[number] = activeSection ?? sections[0]) => {
    navigate({ to: section.to, params: { subject: toSlug(name) } });
    if (isMobile) setOpen(false);
  };

  return (
    <Sidebar.Layout className="min-h-screen relative!">
      {isMobile && <Sidebar.Backdrop className="absolute!" />}
      <Sidebar.Root
        id="mobile-nav"
        collapsible={isMobile ? 'offcanvas' : 'icon'}
        overlay={isMobile}
        open={open}
        onOpenChange={(event: UseSidebarOpenChangeEvent) => setOpen(!!event.value)}
        width="16rem"
      >
        <Sidebar.Spacer />
        <Sidebar.Aside>
          <Sidebar.Panel>
            <Sidebar.Header>
              <Sidebar.Menu>
                <Sidebar.MenuItem>
                  <Sidebar.MenuButton className="p-1!">
                    <div className="flex size-6 shrink-0 items-center justify-center rounded-md bg-primary text-primary-contrast text-xs font-bold leading-none">
                      K
                    </div>
                    <span className="font-semibold text-sm">Kbat.my</span>
                  </Sidebar.MenuButton>
                </Sidebar.MenuItem>
              </Sidebar.Menu>
            </Sidebar.Header>

            <Sidebar.Content>
              <Sidebar.Group>
                <Sidebar.GroupLabel>{m.ui_subject()}</Sidebar.GroupLabel>
                <Sidebar.GroupContent>
                  {!collapsed && (
                    <Select.Root
                      value={subject ?? null}
                      onValueChange={(e: SelectValueChangeEvent) => goTo(e.value as string)}
                      onOpenChange={() => setFilter('')}
                      options={filteredGroups}
                      optionLabel="label"
                      optionValue="value"
                      optionDisabled="disabled"
                      optionGroupLabel="label"
                      optionGroupChildren="items"
                      fluid
                      className="w-full min-w-0"
                    >
                      <Select.Trigger>
                        {/* Children keep the label visible while the filter hides the selected option */}
                        <Select.Value
                          placeholder={m.ui_choose_subject()}
                          className="min-w-0 flex-1 text-left whitespace-normal! wrap-break-word"
                        >
                          {subject ? (
                            <span className="flex items-center gap-2">
                              <span className="min-w-0">{subject}</span>
                            </span>
                          ) : (
                            m.ui_choose_subject()
                          )}
                        </Select.Value>
                        <Select.Indicator>
                          <ChevronDown />
                        </Select.Indicator>
                      </Select.Trigger>
                      <Select.Portal>
                        <Select.Positioner>
                          <Select.Popup className="w-60! max-w-60!">
                            <Select.Header>
                              <IconField.Root>
                                <IconField.Inset>
                                  <Search />
                                </IconField.Inset>
                                <Select.Filter
                                  as={InputText}
                                  value={filter}
                                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFilter(e.target.value)}
                                  placeholder={m.ui_filter_subjects()}
                                  aria-label={m.ui_filter_subjects()}
                                  className="w-full"
                                />
                              </IconField.Root>
                            </Select.Header>
                            <Select.List className="max-h-72 overflow-x-hidden overflow-y-auto">
                              {({ listbox, options }: ListboxListInstance) =>
                                (options as unknown[] | undefined)?.map((option, index) => {
                                  if (listbox?.isOptionGroup(option)) {
                                    const group = (option as { optionGroup: { label: string } }).optionGroup;
                                    return (
                                      <Select.Option key={index} index={index} group className="whitespace-normal!">
                                        {group.label}
                                      </Select.Option>
                                    );
                                  }

                                  const name = String(listbox?.getOptionLabel(option));
                                  return (
                                    <Select.Option
                                      key={name}
                                      uKey={name}
                                      index={index}
                                      disabled={!AVAILABLE.has(name)}
                                      className="gap-2 whitespace-normal!"
                                    >
                                      <span className="min-w-0 flex-1 wrap-break-word">{name}</span>
                                    </Select.Option>
                                  );
                                })
                              }
                            </Select.List>
                            <Select.Empty className="px-3 py-2 text-sm text-muted-color">{m.ui_no_subjects_found()}</Select.Empty>
                          </Select.Popup>
                        </Select.Positioner>
                      </Select.Portal>
                    </Select.Root>
                  )}
                </Sidebar.GroupContent>
              </Sidebar.Group>
              <PinnedSubjects current={subject} onSelect={goTo} />
              <Sidebar.Group>
                <Sidebar.GroupContent>
                  <Sidebar.Menu>
                    {subject ? sections.map((item) => (
                      <Sidebar.MenuItem key={item.id}>
                        <Sidebar.MenuButton
                          isActive={activeSection?.id === item.id}
                          aria-label={item.label}
                          onClick={() => goTo(subject, item)}
                        >
                          <item.icon />
                          <span>{item.label}</span>
                        </Sidebar.MenuButton>
                      </Sidebar.MenuItem>
                    )) : <></>}
                  </Sidebar.Menu>
                </Sidebar.GroupContent>
              </Sidebar.Group>
            </Sidebar.Content>

            <Sidebar.Footer>
              <Sidebar.Menu>
                <Sidebar.MenuItem>
                  <AccountMenu />
                </Sidebar.MenuItem>
              </Sidebar.Menu>
            </Sidebar.Footer>
          </Sidebar.Panel>
        </Sidebar.Aside>
      </Sidebar.Root>

      <Sidebar.Main>
        <header className="flex h-12 items-center gap-2 border-b border-surface-200 dark:border-surface-700 px-4">
          <Sidebar.Trigger as={Button} severity="secondary" variant="text" size="small" iconOnly aria-label={m.ui_toggle_sidebar()}>
            <SidebarIcon />
          </Sidebar.Trigger>

          <Breadcrumb.Root className="min-w-0 text-sm bg-transparent!">
            <Breadcrumb.List>
              <Breadcrumb.Item>
                {subject ? (
                  <Breadcrumb.Link as={Link} to="/dashboard">
                    {m.ui_dashboard()}
                  </Breadcrumb.Link>
                ) : (
                  <Breadcrumb.Current>{m.ui_dashboard()}</Breadcrumb.Current>
                )}
              </Breadcrumb.Item>

              {subject && (
                <>
                  <Breadcrumb.Separator>
                    <ChevronRight />
                  </Breadcrumb.Separator>
                  <Breadcrumb.Item>
                    {activeSection ? (
                      <Breadcrumb.Link as={Link} to="/dashboard/$subject/resources" params={{ subject: toSlug(subject) }}>
                        {subject}
                      </Breadcrumb.Link>
                    ) : (
                      <Breadcrumb.Current>{subject}</Breadcrumb.Current>
                    )}
                  </Breadcrumb.Item>
                </>
              )}

              {subject && activeSection && (
                <>
                  <Breadcrumb.Separator>
                    <ChevronRight />
                  </Breadcrumb.Separator>
                  <Breadcrumb.Item>
                    {resourcePath.length > 0 ? (
                      <Breadcrumb.Link as={Link} to="/dashboard/$subject/resources" params={{ subject: toSlug(subject) }}>
                        {activeSection.label}
                      </Breadcrumb.Link>
                    ) : (
                      <Breadcrumb.Current>{activeSection.label}</Breadcrumb.Current>
                    )}
                  </Breadcrumb.Item>
                </>
              )}

              {resourcePath.map((segment, index) => (
                <React.Fragment key={index}>
                  <Breadcrumb.Separator>
                    <ChevronRight />
                  </Breadcrumb.Separator>
                  <Breadcrumb.Item>
                    {index === resourcePath.length - 1 ? (
                      <Breadcrumb.Current>{formatSegment(segment)}</Breadcrumb.Current>
                    ) : (
                      <span className="text-muted-color">{formatSegment(segment)}</span>
                    )}
                  </Breadcrumb.Item>
                </React.Fragment>
              ))}
            </Breadcrumb.List>
          </Breadcrumb.Root>
        </header>
        <div className="flex-1 p-4 gap-4 overflow-y-auto max-h-[calc(100vh-3rem)]">
          {children}
        </div>
      </Sidebar.Main>
    </Sidebar.Layout>
  );
}
