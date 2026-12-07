/**
 * @bonbon-ui/core — Svelte 5 components for modern web applications, in atomic design.
 *
 *   import '@bonbon-ui/core/styles.css'; // tokens + page base, once per app
 *   import { Application, Page, Section, Grid, Button } from '@bonbon-ui/core';
 */

// Atoms
export { default as Avatar } from './patterns/atoms/Avatar.svelte';
export { default as Badge } from './patterns/atoms/Badge.svelte';
export { default as BrandBar } from './patterns/atoms/BrandBar.svelte';
export { default as Button } from './patterns/atoms/Button.svelte';
export { default as DotMatrix } from './patterns/atoms/DotMatrix.svelte';
export { default as Card } from './patterns/atoms/Card.svelte';
export { default as Checkbox } from './patterns/atoms/Checkbox.svelte';
export { default as Divider } from './patterns/atoms/Divider.svelte';
export { default as Icon } from './patterns/atoms/Icon.svelte';
export { default as IconButton } from './patterns/atoms/IconButton.svelte';
export { default as Input } from './patterns/atoms/Input.svelte';
export { default as Kbd } from './patterns/atoms/Kbd.svelte';
export { default as Link } from './patterns/atoms/Link.svelte';
export { default as LoadingBar } from './patterns/atoms/LoadingBar.svelte';
export { default as LoadingOverlay } from './patterns/atoms/LoadingOverlay.svelte';
export { default as ProgressBar } from './patterns/atoms/ProgressBar.svelte';
export { default as Radio } from './patterns/atoms/Radio.svelte';
export { default as Select } from './patterns/atoms/Select.svelte';
export { default as Skeleton } from './patterns/atoms/Skeleton.svelte';
export { default as Slider } from './patterns/atoms/Slider.svelte';
export { default as Spinner } from './patterns/atoms/Spinner.svelte';
export { default as Stars } from './patterns/atoms/Stars.svelte';
export { default as StatusText } from './patterns/atoms/StatusText.svelte';
export { default as Swatch } from './patterns/atoms/Swatch.svelte';
export { default as Switch } from './patterns/atoms/Switch.svelte';
export { default as Tag } from './patterns/atoms/Tag.svelte';
export { default as Textarea } from './patterns/atoms/Textarea.svelte';
export { default as Tooltip } from './patterns/atoms/Tooltip.svelte';
export { default as VisuallyHidden } from './patterns/atoms/VisuallyHidden.svelte';
export { default as AppIcon } from './patterns/atoms/AppIcon.svelte';
export { default as GlassLens } from './patterns/atoms/GlassLens.svelte';
export { default as Heading } from './patterns/atoms/Heading.svelte';
export { default as Image } from './patterns/atoms/Image.svelte';
export { default as Price } from './patterns/atoms/Price.svelte';
export { default as StatusDot } from './patterns/atoms/StatusDot.svelte';
export { default as Text } from './patterns/atoms/Text.svelte';
export type { TextSize, TextTone, TextWeight } from './patterns/atoms/Text.svelte';
export {
  paletteColors,
  isPaletteColor,
  colorValue,
  paletteFor,
  type PaletteColor,
} from './patterns/atoms/palette';
export { changeCue, flashChanged } from './patterns/atoms/changed';
export { toneOf, noticeRole, type Tone, type LegacyTone } from './patterns/tone';

// Molecules
export { default as ArcGauge } from './patterns/molecules/ArcGauge.svelte';
export { default as Alert } from './patterns/molecules/Alert.svelte';
export { default as Autocomplete } from './patterns/molecules/Autocomplete.svelte';
export { default as Breadcrumbs } from './patterns/molecules/Breadcrumbs.svelte';
export { default as ChartTooltip } from './patterns/molecules/ChartTooltip.svelte';
export { default as CheckboxGroup } from './patterns/molecules/CheckboxGroup.svelte';
export { default as CheckList } from './patterns/molecules/CheckList.svelte';
export { default as ChoiceCard } from './patterns/molecules/ChoiceCard.svelte';
export { default as CodeBlock } from './patterns/molecules/CodeBlock.svelte';
export { default as CodeInput } from './patterns/molecules/CodeInput.svelte';
export { default as Composer } from './patterns/molecules/Composer.svelte';
export { default as ConfirmButton } from './patterns/molecules/ConfirmButton.svelte';
export { default as CopyButton } from './patterns/molecules/CopyButton.svelte';
export { default as DetailHeader } from './patterns/molecules/DetailHeader.svelte';
export { default as DetailList } from './patterns/molecules/DetailList.svelte';
export { default as DetailSection } from './patterns/molecules/DetailSection.svelte';
export { default as Disclosure } from './patterns/molecules/Disclosure.svelte';
export { default as DropdownMenu } from './patterns/molecules/DropdownMenu.svelte';
export { default as EmptyState } from './patterns/molecules/EmptyState.svelte';
export { default as Field } from './patterns/molecules/Field.svelte';
export { default as FileDropzone } from './patterns/molecules/FileDropzone.svelte';
export { default as FilterBar } from './patterns/molecules/FilterBar.svelte';
export { default as GlassPill } from './patterns/molecules/GlassPill.svelte';
export { default as IdentityCell } from './patterns/molecules/IdentityCell.svelte';
export { default as JobStatus } from './patterns/molecules/JobStatus.svelte';
export { default as KpiTile } from './patterns/molecules/KpiTile.svelte';
export { default as Legend } from './patterns/molecules/Legend.svelte';
export { default as Markdown } from './patterns/molecules/Markdown.svelte';
export { default as MultiSelect } from './patterns/molecules/MultiSelect.svelte';
export { default as Pager } from './patterns/molecules/Pager.svelte';
export { default as Picker } from './patterns/molecules/Picker.svelte';
export { default as RadioGroup } from './patterns/molecules/RadioGroup.svelte';
export { default as RatingDisplay } from './patterns/molecules/RatingDisplay.svelte';
export { default as RefreshButton } from './patterns/molecules/RefreshButton.svelte';
export { default as SearchField } from './patterns/molecules/SearchField.svelte';
export { default as SegmentedControl } from './patterns/molecules/SegmentedControl.svelte';
export { default as SignInCard } from './patterns/molecules/SignInCard.svelte';
export { default as StarInput } from './patterns/molecules/StarInput.svelte';
export { default as Tabs } from './patterns/molecules/Tabs.svelte';
export { default as StructTree } from './patterns/molecules/StructTree.svelte';
export { default as TagInput } from './patterns/molecules/TagInput.svelte';
export { default as TagList } from './patterns/molecules/TagList.svelte';
export { default as ThumbsInput } from './patterns/molecules/ThumbsInput.svelte';
export { default as TitlePill } from './patterns/molecules/TitlePill.svelte';
export { default as Toast } from './patterns/molecules/Toast.svelte';
export { default as ToggleChip } from './patterns/molecules/ToggleChip.svelte';
export { default as UserMenu } from './patterns/molecules/UserMenu.svelte';
export { default as VersionRail } from './patterns/molecules/VersionRail.svelte';

export { default as AvatarStack } from './patterns/molecules/AvatarStack.svelte';
export { default as Popover } from './patterns/molecules/Popover.svelte';
export { default as ToolGroup } from './patterns/molecules/ToolGroup.svelte';
export { default as Reactions } from './patterns/molecules/Reactions.svelte';
export { default as Comment } from './patterns/molecules/Comment.svelte';
export { default as TaskList } from './patterns/molecules/TaskList.svelte';
export { default as Calendar } from './patterns/molecules/Calendar.svelte';
export { default as DatePicker } from './patterns/molecules/DatePicker.svelte';
export { default as Stepper } from './patterns/molecules/Stepper.svelte';
export { default as Carousel } from './patterns/molecules/Carousel.svelte';
export { default as Banner } from './patterns/molecules/Banner.svelte';
export { default as Stat } from './patterns/molecules/Stat.svelte';

export { default as CartLine } from './patterns/molecules/CartLine.svelte';
export { default as CheckoutSteps } from './patterns/molecules/CheckoutSteps.svelte';
export { default as FeatureCard } from './patterns/molecules/FeatureCard.svelte';
export { default as LogoCloud } from './patterns/molecules/LogoCloud.svelte';
export { default as NewsletterSignup } from './patterns/molecules/NewsletterSignup.svelte';
export { default as PricingCard } from './patterns/molecules/PricingCard.svelte';
export { default as ProductCard } from './patterns/molecules/ProductCard.svelte';
export { default as QuantityStepper } from './patterns/molecules/QuantityStepper.svelte';
export { default as Testimonial } from './patterns/molecules/Testimonial.svelte';
export { default as VariantPicker } from './patterns/molecules/VariantPicker.svelte';

// Organisms
export { default as CallToAction } from './patterns/organisms/CallToAction.svelte';
export { default as CartSummary } from './patterns/organisms/CartSummary.svelte';
export { default as Faq } from './patterns/organisms/Faq.svelte';
export { default as FeatureGrid } from './patterns/organisms/FeatureGrid.svelte';
export { default as Hero } from './patterns/organisms/Hero.svelte';
export { default as NavBar } from './patterns/organisms/NavBar.svelte';
export { default as NavRail } from './patterns/organisms/NavRail.svelte';
export { default as PricingTable } from './patterns/organisms/PricingTable.svelte';
export { default as ProductGallery } from './patterns/organisms/ProductGallery.svelte';
export { default as ProductGrid } from './patterns/organisms/ProductGrid.svelte';
export { default as SiteFooter } from './patterns/organisms/SiteFooter.svelte';
export { default as CommentThread } from './patterns/organisms/CommentThread.svelte';
export { default as KanbanBoard } from './patterns/organisms/KanbanBoard.svelte';
export { default as NotificationList } from './patterns/organisms/NotificationList.svelte';
export { default as ActivityLog } from './patterns/organisms/ActivityLog.svelte';
export { default as AppHeader } from './patterns/organisms/AppHeader.svelte';
export { default as ChartCard } from './patterns/organisms/ChartCard.svelte';
export { default as ColumnChart } from './patterns/organisms/ColumnChart.svelte';
export { default as ConfirmDialog } from './patterns/organisms/ConfirmDialog.svelte';
export { default as DataTable } from './patterns/organisms/DataTable.svelte';
export { default as DetailPanel } from './patterns/organisms/DetailPanel.svelte';
export { default as Dialog } from './patterns/organisms/Dialog.svelte';
export { default as DivergingBarChart } from './patterns/organisms/DivergingBarChart.svelte';
export {
  default as DonutChart,
  donutColors,
  type DonutSlice,
} from './patterns/organisms/DonutChart.svelte';
export { default as Drawer } from './patterns/organisms/Drawer.svelte';
export { default as EditableGrid } from './patterns/organisms/EditableGrid.svelte';
export { default as FeedbackDialog } from './patterns/organisms/FeedbackDialog.svelte';
export { default as FloatingActions } from './patterns/organisms/FloatingActions.svelte';
export { default as FormSection } from './patterns/organisms/FormSection.svelte';
export { default as GlimmerPanel } from './patterns/organisms/GlimmerPanel.svelte';
export { default as HorizontalBarChart } from './patterns/organisms/HorizontalBarChart.svelte';
export { default as LineChart } from './patterns/organisms/LineChart.svelte';
export { default as ResourceList } from './patterns/organisms/ResourceList.svelte';
export { default as ResultPanel } from './patterns/organisms/ResultPanel.svelte';
export { default as Sheet } from './patterns/organisms/Sheet.svelte';
export { default as SideNav } from './patterns/organisms/SideNav.svelte';
export { default as SplitPane } from './patterns/organisms/SplitPane.svelte';
export { default as StatusCard } from './patterns/organisms/StatusCard.svelte';
export { default as TimeGrid } from './patterns/organisms/TimeGrid.svelte';
export { default as Toaster } from './patterns/organisms/Toaster.svelte';

// Templates
export { default as AdminLayout } from './patterns/templates/AdminLayout.svelte';
export { default as AuthLayout } from './patterns/templates/AuthLayout.svelte';
export { default as DashboardGrid } from './patterns/templates/DashboardGrid.svelte';
export { default as ErrorPage } from './patterns/templates/ErrorPage.svelte';
export { default as SplitLayout } from './patterns/templates/SplitLayout.svelte';
export { default as Application, tintPresets } from './patterns/templates/Application.svelte';
export { default as Page } from './patterns/templates/Page.svelte';
export { default as Backdrop } from './patterns/templates/Backdrop.svelte';

// Layout helpers (auto layout + the four layers)
export { default as Stack } from './patterns/layout/Stack.svelte';
export { default as Row } from './patterns/layout/Row.svelte';
export { default as Grid } from './patterns/layout/Grid.svelte';
export { default as Spacer } from './patterns/layout/Spacer.svelte';
export { default as Layer } from './patterns/layout/Layer.svelte';
export { default as Section } from './patterns/layout/Section.svelte';
export {
  SPACE,
  space,
  type Space,
  type Align,
  type Justify,
  type Breakpoint,
  type LayerLevel,
  type LayoutTag,
} from './patterns/layout/space';
export { icons, iconNames, type IconName } from './patterns/atoms/icons';
export type { SelectOption } from './patterns/atoms/Select.svelte';
export type { Segment } from './patterns/molecules/SegmentedControl.svelte';
export type { LegendItem } from './patterns/molecules/Legend.svelte';
export type { MeterSegment } from './patterns/molecules/KpiTile.svelte';
export type { DetailItem } from './patterns/molecules/DetailList.svelte';
export type { TooltipRow, TooltipState } from './patterns/molecules/ChartTooltip.svelte';
export type { MultiGroup, MultiOption } from './patterns/molecules/MultiSelect.svelte';
export type { Suggestion } from './patterns/molecules/Autocomplete.svelte';
export type { PickerOption } from './patterns/molecules/Picker.svelte';
export type { RadioOption } from './patterns/molecules/RadioGroup.svelte';
export type { TabItem } from './patterns/molecules/Tabs.svelte';
export type { Crumb } from './patterns/molecules/Breadcrumbs.svelte';
export type { MenuEntry, MenuTriggerProps } from './patterns/molecules/DropdownMenu.svelte';
export type { NavGroup, NavItem } from './patterns/organisms/SideNav.svelte';
export type { ActivityEntry } from './patterns/organisms/ActivityLog.svelte';
export type { CheckboxOption } from './patterns/molecules/CheckboxGroup.svelte';
export type { CheckListOption } from './patterns/molecules/CheckList.svelte';
export type { JobState } from './patterns/molecules/JobStatus.svelte';
export type { VersionItem } from './patterns/molecules/VersionRail.svelte';
export {
  complete,
  structFields,
  setIn,
  type StructField,
} from './patterns/molecules/StructTree.svelte';
export type { ResourceStatus } from './patterns/organisms/ResourceList.svelte';
export type { Column, SortOrder, TableSelection } from './patterns/organisms/DataTable.svelte';
export {
  cellKind,
  listItems,
  parseCell,
  type CellKind,
  type CellValue,
  type GridColumn,
  type GridRow,
} from './patterns/organisms/EditableGrid.svelte';
export type { FeedbackDraft } from './patterns/organisms/FeedbackDialog.svelte';
export type { DivergingPoint } from './patterns/organisms/DivergingBarChart.svelte';
export type { LinePoint } from './patterns/organisms/LineChart.svelte';
export type { BarRow } from './patterns/organisms/HorizontalBarChart.svelte';

// Utilities
export * from './utils/format';
export * from './utils/chart';
export {
  scrollToTop,
  motion,
  glide,
  originFrom,
  cubicBezier,
  prefersReducedMotion,
  type Motion,
  type MotionSpeed,
  type MotionEase,
  type GlideParams,
} from './utils/motion';
export { backdropClick, tabbables, trapTab, fromOtherModal } from './utils/overlay';
export {
  ToastQueue,
  type ToastItem,
  type ToastTone,
  type ToastAction,
  type ToastOptions,
} from './utils/toasts.svelte';
export { downloadBlob, fetchAndDownload } from './utils/download';
export { formatBytes, uploadFile, UploadError, type UploadOptions } from './utils/upload';
export { every, poll, type PollOptions } from './utils/poll';
export { renderMarkdown } from './utils/markdown';
/** The spreadsheet engine: `sheet.evaluateSheet(inputs)`, `sheet.formatNumber`, `sheet.FUNCTIONS`… */
export * as sheet from './utils/sheet';
export { buildLens, canRefract, frostFilter, LENS_DEFAULTS, type LensOptions } from './utils/lens';
// The motion and light engine (see Introduction › Layers and › Light, and Explore › Motion &
// light lab). Application runs the press field and the light for every page; these are for
// your own surfaces and selection marks.
export { boxWithin, LiquidDrop, pillPath, squeeze } from './utils/liquid';
export type { Box, LiquidOptions, SqueezeOptions } from './utils/liquid';
export { flowBlocks, flowPieces, heft, pressField, pressLayer } from './utils/flow';
export type { FlowOptions, PressLayer } from './utils/flow';
export { LIGHT_MODELS, lightField, lightFor } from './utils/light';
export { isGlass, nestedPanel, surfaceKind, type SurfaceKind } from './utils/surfaces';

// Collaboration types and helpers
export type { Participant, Presence } from './patterns/molecules/AvatarStack.svelte';
export type { PopoverPlacement, PopoverTriggerProps } from './patterns/molecules/Popover.svelte';
export type { GoodWhen } from './patterns/molecules/delta';
export {
  anchorTo,
  computePosition,
  type AnchorPlacement,
  type AnchorOptions,
  type AnchorPosition,
  type AnchorSide,
} from './patterns/molecules/anchor';
export { ariaKeyShortcuts, isApplePlatform, keyLabels } from './patterns/atoms/keys';
export type { Reaction } from './patterns/molecules/Reactions.svelte';
export type { TaskItem } from './patterns/molecules/TaskList.svelte';
export type { CalendarDay, CalendarEvent } from './patterns/molecules/Calendar.svelte';
export type { Step, StepStatus } from './patterns/molecules/Stepper.svelte';
export type { ThreadComment } from './patterns/organisms/CommentThread.svelte';
export type {
  KanbanCard,
  KanbanColumn,
  KanbanPriority,
  KanbanTag,
} from './patterns/organisms/KanbanBoard.svelte';
export type { NotificationItem } from './patterns/organisms/NotificationList.svelte';
export * from './utils/collab';

// Website & shop types and helpers
export type { CheckoutStep } from './patterns/molecules/CheckoutSteps.svelte';
export type { Logo } from './patterns/molecules/LogoCloud.svelte';
export type { PlanFeature } from './patterns/molecules/PricingCard.svelte';
export type { VariantOption } from './patterns/molecules/VariantPicker.svelte';
export {
  accentColor,
  formatPrice,
  discountPercent,
  type AccentColor,
} from './patterns/molecules/web';
export type { FaqItem } from './patterns/organisms/Faq.svelte';
export type { Feature } from './patterns/organisms/FeatureGrid.svelte';
export type { NavLink } from './patterns/organisms/NavBar.svelte';
export type { NavRailItem } from './patterns/organisms/NavRail.svelte';
export type { Billing, PricingPlan } from './patterns/organisms/PricingTable.svelte';
export type { GalleryImage } from './patterns/organisms/ProductGallery.svelte';
export type { Product } from './patterns/organisms/ProductGrid.svelte';
export type { FooterColumn, FooterLink, SocialLink } from './patterns/organisms/SiteFooter.svelte';

// Desktop & OS
export { default as Desktop } from './patterns/desktop/Desktop.svelte';
export { default as Window } from './patterns/desktop/Window.svelte';
export { default as MenuBar, type MenuBarStatus } from './patterns/desktop/MenuBar.svelte';
export { default as Dock } from './patterns/desktop/Dock.svelte';
export { default as AppJar } from './patterns/desktop/AppJar.svelte';
export {
  default as QuickSettings,
  type ControlToggle,
  type NowPlaying,
} from './patterns/desktop/QuickSettings.svelte';
export {
  /** @deprecated use AppJar */
  default as Launchpad,
} from './patterns/desktop/Launchpad.svelte';
export {
  /** @deprecated use QuickSettings */
  default as ControlCenter,
} from './patterns/desktop/ControlCenter.svelte';
export { default as Widget } from './patterns/desktop/Widget.svelte';
export { default as ContextMenu } from './patterns/desktop/ContextMenu.svelte';
export { default as ContextPanel } from './patterns/desktop/ContextPanel.svelte';
export {
  default as CommandPalette,
  type CommandItem,
  type CommandGroup,
} from './patterns/desktop/CommandPalette.svelte';
export {
  default as Toolbar,
  type ToolbarButton,
  type ToolbarEntry,
} from './patterns/desktop/Toolbar.svelte';
export {
  default as SourceList,
  type SourceItem,
  type SourceSection,
} from './patterns/desktop/SourceList.svelte';
export { default as TreeView, type TreeNode } from './patterns/desktop/TreeView.svelte';
export { default as Inspector } from './patterns/desktop/Inspector.svelte';
export { default as InspectorSection } from './patterns/desktop/InspectorSection.svelte';
export { default as InspectorRow } from './patterns/desktop/InspectorRow.svelte';
export { default as StatusBar, type StatusSegment } from './patterns/desktop/StatusBar.svelte';
export { default as NotificationBanner } from './patterns/desktop/NotificationBanner.svelte';
export {
  default as NotificationCenter,
  type OsNotification,
} from './patterns/desktop/NotificationCenter.svelte';
export {
  WindowManager,
  type AppColor,
  type AppEntry,
  type DockApp,
  type DockEntry,
  type DesktopIcon,
  type DesktopPoint,
  type ContextMenuItem,
  type MenuBarMenu,
} from './patterns/desktop/shared.svelte';

// Delight: greetings, sprinkles, friendly waiting lines
export {
  greeting,
  celebrate,
  sprinkles,
  waitingLine,
  waitingLines,
  type Greeting,
} from './utils/delight';

// Phones and touch: bottom sheets, gestures, joined controls, panels side by side, the bottom bar
export { default as SheetGrip } from './patterns/atoms/SheetGrip.svelte';
export { default as MoreButton } from './patterns/molecules/MoreButton.svelte';
export { default as Joined } from './patterns/molecules/Joined.svelte';
export { default as BottomBar, type BottomBarItem } from './patterns/organisms/BottomBar.svelte';
export { default as PanelStack } from './patterns/organisms/PanelStack.svelte';
export { default as StackPanel } from './patterns/organisms/StackPanel.svelte';
export {
  fitsBeside,
  placement,
  type Placement,
  type StackEntry,
} from './patterns/organisms/panels.svelte';
export {
  longpress,
  swipe,
  dragToClose,
  squeezeOnce,
  isEditable,
  type LongPressParams,
  type SwipeParams,
} from './utils/gestures';
export {
  Viewport,
  watchDevice,
  keyboardInset,
  takesText,
  PHONE_QUERY,
  TOUCH_QUERY,
  type DeviceOptions,
} from './utils/device.svelte';
export { portal } from './utils/portal';
