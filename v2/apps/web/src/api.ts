import { REPORT_AI_BROWSER_TIMEOUT_MS, REPORT_EXTRACTION_BROWSER_TIMEOUT_MS } from "../../../shared/report-ai-timeouts.mjs";
import { createAdminUploadForm } from "./adminUploadForm";
import { tracedUpload } from "./uploadTrace";
import type { EditorialBriefData } from "./EditorialBrief";
import { ACCESS_TOKEN_KEY } from "./authApi";
import type {
  AdminWorkspacePreview,
  ApprovalLink,
  ApprovalEvent,
  BoardCard,
  BoardColumn,
  CalendarEvent,
  CardComment,
  CardDetail,
  ClientPortalPreview,
} from "./types";

export type AdminClientOption = {
  id: string;
  name: string;
  slug: string;
  locale?: string;
  portal_title?: string | null;
  logo_url?: string | null;
  owner_user_id?: string | null;
  access_count?: number;
};

export type TimeEntry = {
  id: string;
  userId: string;
  userName: string;
  clientAccountId: string;
  clientName: string;
  cardId: string | null;
  cardTitle: string | null;
  description: string;
  startedAt: string;
  lastStartedAt: string;
  endedAt: string | null;
  durationSeconds: number | null;
  createdAt: string;
};

export type DashboardNoteColor = "yellow" | "pink" | "blue" | "green" | "lavender";
export type DashboardNote = {
  id: string;
  text: string;
  color: DashboardNoteColor;
  reminderDate: string | null;
  createdAt: string;
  updatedAt: string;
};

export type CreateAdminClientInput = {
  name: string;
  slug: string;
  locale: string;
  portalTitle: string;
  logoUrl?: string | null;
  ownerUserId?: string | null;
};

export type CreateManagedClientUserInput = {
  fullName: string;
  email: string;
  password: string;
  locale: string;
  clientAccountId: string;
  portalAccessLevel?: PortalAccessLevel;
};

export type PortalAccessLevel = "admin" | "approver" | "viewer";

export type ClientAccess = {
  membershipId: string;
  userId: string;
  fullName: string;
  email: string;
  globalRole: "super_admin" | "admin" | "colaborador" | "cliente";
  membershipRole: "admin" | "colaborador" | "cliente";
  portalAccessLevel: PortalAccessLevel;
  isPrimary: boolean;
  createdAt: string;
};

export type CaptionVersion = {
  id: string;
  cardId: string;
  caption: string | null;
  authorUserId: string | null;
  authorName: string;
  authorRole: string;
  createdAt: string;
};

export type ClientTrackerSettings = {
  locale: string;
  trackingEnabled: boolean;
  trackingVisibleToClient: boolean;
  showUpcomingPosts: boolean;
  showArchivedToClient: boolean;
  clientPermissions: {
    allowClientEditCaption: boolean;
    allowClientCreatePost: boolean;
    allowClientCreateTags: boolean;
    allowClientDownload: boolean;
    allowClientEditBrandBrain: boolean;
    allowClientSearch: boolean;
    allowClientViewTexts: boolean;
    allowClientViewInvoices: boolean;
    allowClientViewReports: boolean;
    allowClientViewBrandBrain: boolean;
    allowClientViewTracking: boolean;
  };
  columns: Array<{ id: string; name: string; visibleToClient: boolean }>;
};
export type KanbanActivity = { id: string; title: string; detail: string; type: "card" | "approval"; occurredAt: string };
export type BrandBrain = {
  mission: string; vision: string; positioning: string; brandPromise: string;
  audience: string; audiencePains: string[]; audienceDesires: string[];
  voice: string; personalityTraits: string[]; voiceExamples: string[]; voiceAvoidExamples: string[];
  visualNotes: string; typographyDisplay: string; typographyBody: string; typographyAccent: string; typographySample: string;
  approvedWords: string[]; avoidWords: string[]; expressions: string[]; colors: string[];
  differentiators: string[]; proofPoints: string[]; references: string[];
  pillars: Array<{ name: string; focus: string; weight: number }>;
};
export type BrandBrainRevision = { id: string; status: "pending" | "approved" | "rejected"; summary: string | null; data: BrandBrain; authorName: string; authorRole: string; reviewerName: string | null; createdAt: string; reviewedAt: string | null };
export type BrandBrainComment = { id: string; revisionId: string | null; sectionKey: string; commentText: string; authorName: string; authorRole: string; isInternal: boolean; createdAt: string };
export type BrandBrainSnapshot = { data: BrandBrain | null; meta: { version: number; updatedAt: string | null; updatedBy: string | null }; revisions: BrandBrainRevision[]; history: Array<{ id: string; version: number; authorName: string; createdAt: string }>; comments: BrandBrainComment[] };
export type ReportMetricMetadata = { status: "available" | "empty" | "invalid_metric" | "permission_error" | "api_error"; reason?: "period_too_long"; source: string; aggregation: string; code: number | null; structure: { entries: number; dailyValues: number; totalValue: boolean; breakdowns: number } };
export type ReportMetricKey = "reach" | "impressions" | "engagement" | "followers" | "visits" | "clicks" | "followersGained" | "followersLost" | "followersNet";
export type ReportChannelMetrics = Record<Exclude<ReportMetricKey, "followersGained" | "followersLost" | "followersNet">, number | null> & Partial<Record<"followersGained" | "followersLost" | "followersNet", number | null>> & { metricMetadata?: Record<string, ReportMetricMetadata> };
export type ReportAdsCampaign = {
  campaignId: string | null;
  campaignName: string | null;
  objective: string | null;
  spend: number | null;
  reach: number | null;
  impressions: number | null;
  clicks: number | null;
  inlineLinkClicks: number | null;
  ctr: number | null;
  cpc: number | null;
  cpm: number | null;
};
export type ReportAdsMetrics = {
  accountName: string | null;
  currency: string | null;
  spend: number | null;
  reach: number | null;
  impressions: number | null;
  frequency: number | null;
  clicks: number | null;
  inlineLinkClicks: number | null;
  ctr: number | null;
  cpc: number | null;
  cpm: number | null;
  cpp: number | null;
  uniqueClicks: number | null;
  uniqueCtr: number | null;
  campaigns: ReportAdsCampaign[];
};
export type ReportMetrics = {
  instagram: ReportChannelMetrics;
  facebook: ReportChannelMetrics & { posts?: number | null; reactions?: number | null; comments?: number | null; shares?: number | null };
  ads?: ReportAdsMetrics | null;
};
export type ClientReport = { id: string; clientAccountId: string; metaDestinationId: string | null; metaDestinationName: string | null; title: string; periodStart: string; periodEnd: string; status: "draft" | "published"; metrics: ReportMetrics; highlights: Array<{ channel: "instagram" | "facebook"; title: string; value: number; thumbnailUrl?: string | null; permalink?: string | null; metricLabel?: "interactions" }>; evidenceUrls: string[]; notes: string | null; publishedAt: string | null; createdAt: string; updatedAt: string };
export type MetaBestPublishingTimes = {
  available: boolean;
  source: "instagram_online_followers";
  sourceTimeZone: "UTC-07:00";
  timeZone: string;
  recommendations: Array<{ weekday: number | null; hour: number; averageFollowers: number; samples: number }>;
  message: string | null;
};

export type ClientMetaInsights = {
  period: { since: string; until: string };
  status: "complete" | "partial" | "empty" | "failed";
  sources: { instagram: "complete" | "partial" | "empty" | "failed" | "not_linked"; facebook: "complete" | "partial" | "empty" | "failed" | "not_linked" };
  instagram: null | {
    accountId: string; username: string | null;
    metricMetadata?: Record<string, ReportMetricMetadata>;
    metrics: { followersGained?: number | null; followersLost?: number | null; followersNet?: number | null; reach: number | null; views: number | null; followers: number | null; profileViews: number | null; interactions: number | null; linkClicks: number | null; accountsEngaged: number | null };
    topContent: Array<{ id: string; caption: string | null; timestamp: string | null; permalink: string | null; thumbnailUrl: string | null; likes: number | null; comments: number | null; shares: number | null; totalInteractions: number | null }>;
  };
  facebook: null | {
    pageId: string; pageName: string | null;
    metricMetadata?: Record<string, ReportMetricMetadata>;
    metrics: { followersGained?: number | null; followersLost?: number | null; followersNet?: number | null; interactions?: number | null; linkClicks?: number | null; reach: number | null; views: number | null; impressions: number | null; engagement: number | null; followers: number | null; fans: number | null; pageViews: number | null };
    topContent: Array<{ id: string; message: string | null; timestamp: string | null; permalink: string | null; thumbnailUrl: string | null; reactions: number | null; comments: number | null; shares: number | null; interactions: number | null; reach: number | null; views: number | null; clicks: number | null }>;
  };
  warnings: Array<{ endpoint: string; code: number | null; message: string; metricOrOperation: string; kind: "api_error" | "network_error" | "timeout" | "unavailable"; httpStatus?: number; durationMs?: number }>;
};

export type ClientMetaAdsInsights = {
  period: { since: string; until: string };
  adAccount: { id: string; name: string | null; currency: string | null; timezoneName: string | null };
  summary: {
    spend: number | null; reach: number | null; impressions: number | null; frequency: number | null;
    clicks: number | null; inlineLinkClicks: number | null; ctr: number | null; cpc: number | null;
    cpm: number | null; cpp: number | null; uniqueClicks: number | null; uniqueCtr: number | null;
  };
  actions: Array<{ actionType: string; value: number }>;
  costPerAction: Array<{ actionType: string; value: number }>;
  actionValues: Array<{ actionType: string; value: number }>;
  campaigns: Array<{
    campaignId: string | null; campaignName: string | null; objective: string | null;
    spend: number | null; reach: number | null; impressions: number | null; frequency: number | null;
    clicks: number | null; inlineLinkClicks: number | null; ctr: number | null; cpc: number | null; cpm: number | null;
    actions: Array<{ actionType: string; value: number }>;
    costPerAction: Array<{ actionType: string; value: number }>;
    actionValues: Array<{ actionType: string; value: number }>;
  }>;
  topAds: Array<{
    adId: string | null; adName: string | null; adsetId: string | null; adsetName: string | null;
    campaignId: string | null; campaignName: string | null;
    spend: number | null; reach: number | null; impressions: number | null; frequency: number | null;
    clicks: number | null; inlineLinkClicks: number | null; ctr: number | null; cpc: number | null; cpm: number | null;
  }>;
  warnings: Array<{ operation: string; code: number | null; message: string }>;
};

export type BillingCurrency = "BRL" | "EUR" | "USD" | "SEK";
export type BillingInvoiceStatus = "open" | "paid" | "overdue" | "cancelled";
export type BillingInvoice = {
  id: string; clientAccountId: string | null; number: number; title: string; clientName: string; clientEmail: string;
  clientAddress: string; clientCountry: string; clientTaxId: string; issueDate: string; dueDate: string; period: string;
  currency: BillingCurrency; locale: "pt" | "en" | "it" | "es" | "sv"; status: BillingInvoiceStatus;
  recurringSourceInvoiceId?: string | null; recurringPeriod?: string | null;
  recurrence?: { sourceConfirmed: boolean; eligible: boolean; currentPeriod: string; currentInvoiceId: string | null; nextIssueDate: string; timeZone: string } | null;
  recurring: boolean; fixedAmount: boolean; visibleToClient: boolean; sentToClient: boolean; notes: string;
  paidAt?: string | null; paymentMethod?: string | null; paymentProofName?: string | null; paymentProofUrl?: string | null;
  receiptNumber?: string | null; receiptGeneratedAt?: string | null;
  receiptSnapshot?: {
    signatureUrl?: string | null;
    receiptNumber: string; invoiceNumber: number; clientName: string; clientEmail: string; clientAddress: string; clientCountry: string;
    clientTaxId: string; paidAt: string; paymentMethod: string | null; currency: BillingCurrency; period: string; title: string; notes: string;
    lines: Array<{ id?: string; description: string; quantity: number; unitPrice: number }>; total: number;
  } | null;
  lines: Array<{ id: string; description: string; quantity: number; unitPrice: number }>;
  attachments: Array<{ id: string; fileName: string; fileUrl: string }>;
  createdAt?: string; updatedAt?: string;
};
export type ContractRecord = {
  id: string; clientAccountId: string; clientName: string; clientSlug: string; title: string; bodyHtml: string;
  language: string; contractType: string; startDate: string | null; endDate: string | null; contractValue: string;
  scope: string; notes: string; status: "pending" | "accepted" | "cancelled"; createdAt: string; updatedAt: string;
  acceptedAt: string | null; acceptedByUserId: string | null;
};
export type ContractTemplateRecord = { id: string; name: string; bodyHtml: string; language: string; description: string; draft: Partial<Omit<ContractRecord, "id" | "clientAccountId" | "clientName" | "clientSlug" | "status" | "createdAt" | "updatedAt" | "acceptedAt" | "acceptedByUserId">>; custom: true; createdAt: string; updatedAt: string };
export type ProposalRecord = {
  document?: import("./proposalDocument").ProposalDocument | null; revision?: number; acceptance?: { optionId: string | null; optionName: string | null; value: number; currency: string; revision: number; acceptedAt: string } | null;
  id: string; token: string; clientName: string; email: string; locale: string; proposalType: string; plan: string;
  pieces: number; scope: string; investment: string; currency: string; expiresAt: string;
  status: "draft" | "sent" | "viewed" | "accepted" | "refused" | "expired";
  services: Array<{ name: string; value: number; description: string }>;
  acceptedAt?: string | null; viewedAt?: string | null; createdAt?: string; updatedAt?: string;
};
export type DesignBriefFieldRecord = {
  id: string; type: "short" | "long" | "choice" | "checklist" | "link" | "file";
  label: string; help: string; required: boolean; options: string[];
};
export type DesignBriefRecord = {
  id: string; clientAccountId: string | null; title: string; introduction: string; category: string;
  locale: "pt" | "en" | "es" | "it" | "sv"; status: "draft" | "completed";
  fields: DesignBriefFieldRecord[]; answers: Record<string, unknown>; submittedAt: string | null;
  createdAt: string; updatedAt: string;
};
export type DesignBriefTemplateRecord = {
  id: string; name: string; introduction: string; fields: DesignBriefFieldRecord[]; createdAt: string; updatedAt: string;
};

export type ManagedUser = {
  id: string;
  fullName: string;
  email: string;
  globalRole: "super_admin" | "admin" | "colaborador" | "cliente";
  locale: string;
  isActive: boolean;
  createdAt: string;
};

export type TextTag = { name: string; color: string };

export type TextDocument = {
  id: string;
  clientAccountId: string;
  title: string;
  contentHtml: string;
  contentType: "Blog" | "Artigo" | "Texto" | "Copy" | "Documento";
  status: "Rascunho" | "Em revisão" | "Aprovado";
  tags: TextTag[];
  plannedAt: string | null;
  internalNotes: string | null;
  isSentToClient: boolean;
  sentAt: string | null;
  updatedAt: string;
};

export type TextComment = {
  id: string;
  authorName: string;
  authorRole: string;
  authorAvatarUrl: string | null;
  commentText: string;
  isInternal: boolean;
  createdAt: string;
};

type ApiPortalAccountItem = {
  clientAccountId: string;
  clientName: string;
  clientSlug: string;
  isPrimary: boolean;
};

type ApiBoardCard = {
  editorialBrief?: EditorialBriefData | null;
  approvalRevision?: number;
  approvalState?: "pending" | "approved" | "changes_requested" | null;
  latestApprovalAction?: "approved" | "changes_requested" | "resubmitted" | "converted_to_post" | "brief_updated" | "brief_restored" | "legacy_snapshot" | null;
  columnId?: string | null;
  archived?: boolean;
  id: string;
  title: string;
  caption: string | null;
  mediaType: string;
  primaryMediaUrl: string | null;
  mediaUrls: string[];
  externalLinkUrl: string | null;
  artType: string;
  status: string[];
  tags: string[];
  hashtags?: string[];
  isBriefApproval?: boolean;
  keepFiles?: boolean;
  deadlineAt?: string | null;
  commentsCount: number;
  scheduledAt: string | null;
  publishedAt?: string | null;
  scheduledTimeZone?: string | null;
  archivedAt?: string | null;
  clientLabel: string;
  eventColor?: string | null;
  priorityLevel?: "high" | "medium" | "normal" | null;
  calendarOnly?: boolean;
};

type ApiBoardColumn = {
  id: string;
  name: string;
  color: string | null;
  visibleToClient: boolean;
  cards: ApiBoardCard[];
};

type ApiAdminBoardResponse = {
  client: {
    id: string;
    name: string;
    slug: string;
  };
  board: {
    columns: ApiBoardColumn[];
    withoutColumn: {
      cards: ApiBoardCard[];
    };
  };
  tags?: ClientTagDefinition[];
};

type ApiPortalHomeResponse = {
  account: {
    name: string;
    locale: string;
    portalTitle?: string;
    logoUrl?: string | null;
    trackingEnabled: boolean;
    showArchivedToClient: boolean;
  };
  permissions: ClientPortalPreview["permissions"];
  accessLevel: ClientPortalPreview["accessLevel"];
  widgets: ClientPortalPreview["widgets"];
  upcomingItems: ClientPortalPreview["upcomingItems"];
  calendarPosts: ApiBoardCard[];
  postCreationColumns: Array<{ id: string; name: string; color: string | null }>;
};

type ApiPortalBoardResponse = {
  board: {
    columns: ApiBoardColumn[];
    withoutColumn: {
      cards: ApiBoardCard[];
    };
  };
};

type ApiCalendarEvent = {
  clientAccountId?: string;
  scheduledTimeZone?: string | null;
  id: string;
  cardId?: string | null;
  title: string;
  caption?: string | null;
  mediaType?: string;
  mediaUrls?: string[];
  publishDate: string;
  publishTime: string | null;
  scheduledAt?: string | null;
  status: string;
  eventColor?: string | null;
  columnName?: string | null;
  clientName?: string;
  clientSlug?: string;
};

type ApiCalendarResponse = {
  events: ApiCalendarEvent[];
};

type ApiComment = {
  id: string;
  authorName: string;
  authorRole: string;
  authorAvatarUrl?: string | null;
  commentText: string;
  isInternal: boolean;
  createdAt: string;
};

type ApiApprovalLink = {
  id: string;
  token: string;
  expiresAt: string;
  isActive: boolean;
  viewedAt?: string | null;
  approvedAt?: string | null;
  createdAt: string;
};

export type ClientTagDefinition = { id: string; name: string; color: string };
export type HashtagGroup = { id: string; name: string; hashtags: string[] };
export type DashboardTask = { id: string; title: string; deadlineAt: string; clientLabel: string; clientName: string; clientLogoUrl?: string | null };
export type DashboardSubmission = { id: string; title: string; createdAt: string; clientName: string; clientLogoUrl?: string | null };
export type DashboardClientActivity = { recordedDecision?: boolean | number; canSchedule?: boolean | number; id: string; cardId: string | null; title: string; occurredAt: string; clientName: string; clientSlug: string; clientLogoUrl?: string | null; activityType: "approved" | "changes_requested" | "comment" | "brand_brain" | "contract_accepted" | "proposal_accepted"; detail: string };
export type DashboardUpcomingPost = { id: string; title: string; scheduledAt: string; clientName: string; clientLogoUrl?: string | null };
export type DashboardTodayPost = { id: string; title: string; scheduledAt: string; clientName: string; clientLogoUrl?: string | null; mediaUrl?: string | null };
export type DashboardApprovedPauta = { id: string; title: string; approvedAt: string; clientName: string; clientSlug: string; clientLogoUrl?: string | null };
export type DashboardStatistics = {
  timeZone: string;
  month: string;
  postsThisMonth: number;
  postsPreviousMonth: number;
  pending: number;
  scheduled: number;
  published: number;
  publishedPreviousMonth: number;
};
export type AgendaLabel = { id: string; name: string; color: string };
export type AgendaRecurrence = "none" | "weekdays" | "weekly" | "monthly_nth_weekday";
export type AgendaEvent = { timeZone?: string; id: string; sourceEventId?: string; title: string; taskDescription?: string | null; startsAt: string; endsAt?: string | null; recurrenceType?: AgendaRecurrence; repeatUntil?: string | null; color: string; isCompleted: boolean; clientAccountId?: string | null; clientName?: string | null; labelId?: string | null; labelName?: string | null; meetLink?: string | null };
export type MetaStatus = { connected: boolean; expiresAt: string | null; dataAccessExpiresAt: string | null; accountName: string | null; metaUserId: string | null };
export type MetaAssetPage = { id: string; name: string; instagramAccount: { id: string; username: string } | null };
export type MetaAdAccount = {
  id: string;
  account_id: string | null;
  name: string | null;
  account_status: number | null;
  currency: string | null;
  timezone_name: string | null;
  business: { id: string | null; name: string | null } | null;
};
export type ClientMetaAssets = {
  facebookPageId: string | null;
  facebookPageName: string | null;
  instagramAccountId: string | null;
  instagramUsername: string | null;
  metaAdAccountId: string | null;
  metaAdAccountName: string | null;
  updatedAt?: string;
};
export type MetaPublishDestination = {
  id: string;
  clientAccountId: string;
  name: string;
  facebookPageId: string | null;
  facebookPageName: string | null;
  instagramAccountId: string | null;
  instagramUsername: string | null;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
};
export type InstagramUserTag = { username: string; x: number; y: number };
export type MetaScheduledPublication = {
  id: string;
  cardId: string | null;
  destinationId: string | null;
  destinationName: string | null;
  platform: "instagram" | "facebook";
  scheduledAt: string;
  timezone: string;
  caption: string | null;
  mediaUrl: string | null;
  mediaUrls: string[];
  mediaType: "image" | "carousel" | "reel" | "story" | null;
  reelCoverUrl: string | null;
  locationId: string | null;
  locationName: string | null;
  instagramUserTags: InstagramUserTag[];
  status: "scheduled" | "publishing" | "published" | "failed" | "cancelled";
  attemptCount: number;
  publishedMetaId: string | null;
  publishedPermalink: string | null;
  lastError: string | null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
  cardTitle: string | null;
};
export type GlobalMetaScheduledPublication = MetaScheduledPublication & {
  clientAccountId: string;
  clientName: string;
  clientSlug: string;
  cardTitle: string;
};
export type MetaPlace = {
  id: string;
  name: string;
  location: { city: string | null; state: string | null; country: string | null; street: string | null; zip: string | null };
};
export type MetaSavedLocation = {
  id: string;
  name: string;
  metaPlaceId: string;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
};

type ApiCardDetailResponse = {
  card: ApiBoardCard;
  comments: ApiComment[];
  approvalLinks?: ApiApprovalLink[];
  approvalEvents?: ApprovalEvent[];
};

const adminDrawerNotes = [
  "Cliente prefere aprovar pelo celular.",
  "Equipe de anúncios acessa apenas as contas atribuídas.",
  "Links temporários de aprovação podem expirar em 7 dias.",
];

const adminQuickLinks = [
  { label: "E-mail", href: "https://mail.google.com/mail/u/0/?tab=rm&ogbl#inbox" },
  { label: "Freepik", href: "https://freepik.com/app" },
  { label: "ChatGPT", href: "https://chatgpt.com/" },
  { label: "Instagram", href: "https://instagram.com/digitaldreams_design/" },
  { label: "Facebook", href: "https://facebook.com/" },
  { label: "Linkedin", href: "https://linkedin.com/feed/" },
  { label: "Business Suite", href: "https://business.facebook.com/latest/content_calendar?business_id=163613944340244&asset_id=216482862072892" },
  { label: "Loft", href: "https://crmx.novovista.com.br/vista" },
  { label: "PayPal", href: "https://paypal.com/it/home" },
  { label: "Google Drive", href: "https://drive.google.com/drive/u/0/home" },
  { label: "PromoRepublic", href: "https://app.promorepublic.com/#/calendar/week/1783202400000?pageIds=308470" },
  { label: "Spotify", href: "https://creators.spotify.com/home/show/6s7iEStD3CoUOwB3e9p1on?source=manage-accept-invite&team-id=spotify:show:6s7iEStD3CoUOwB3e9p1on" },
  { label: "Keyframe Audio", href: "https://keyframeaudio.com/" },
];

const adminQuickApps = ["Recados", "Rascunhos", "Links", "Rapidos"];

let adminClientsCache: { authKey: string; expiresAt: number; data: { items: AdminClientOption[] } } | null = null;
let adminClientsRequest: { authKey: string; promise: Promise<{ items: AdminClientOption[] }> } | null = null;
let portalAccountsCache: { authKey: string; expiresAt: number; data: { items: ApiPortalAccountItem[] } } | null = null;
let portalAccountsRequest: { authKey: string; promise: Promise<{ items: ApiPortalAccountItem[] }> } | null = null;

async function getAdminClients() {
  const authKey = getAccessToken();
  if (adminClientsCache?.authKey === authKey && adminClientsCache.expiresAt > Date.now()) {
    return adminClientsCache.data;
  }
  if (adminClientsRequest?.authKey === authKey) return adminClientsRequest.promise;
  const promise = fetchJson<{ items: AdminClientOption[] }>("/api/clients")
    .then((data) => {
      if (getAccessToken() === authKey) adminClientsCache = { authKey, data, expiresAt: Date.now() + 60_000 };
      return data;
    })
    .finally(() => {
      if (adminClientsRequest?.promise === promise) adminClientsRequest = null;
    });
  adminClientsRequest = { authKey, promise };
  return promise;
}

async function getPortalAccounts() {
  const authKey = getAccessToken();
  if (portalAccountsCache?.authKey === authKey && portalAccountsCache.expiresAt > Date.now()) {
    return portalAccountsCache.data;
  }
  if (portalAccountsRequest?.authKey === authKey) {
    return portalAccountsRequest.promise;
  }

  const promise = fetchJson<{ items: ApiPortalAccountItem[] }>("/api/portal/accounts")
    .then((data) => {
      portalAccountsCache = { authKey, data, expiresAt: Date.now() + 60_000 };
      return data;
    })
    .finally(() => {
      if (portalAccountsRequest?.authKey === authKey) portalAccountsRequest = null;
    });
  portalAccountsRequest = { authKey, promise };
  return promise;
}

const adminTrackingItems = [
  { id: "t1", title: "EP. 237 - Capas YT + Spotify", done: true, badges: ["Design pronto", "Aline aprovou"] },
  { id: "t2", title: "EP. 237 - Reels episodio 2", done: false, badges: ["Shorts prontos", "Alterado"] },
  { id: "t3", title: "EP. 237 - Artigo LinkedIn", done: false, badges: ["Artigo pronto"] },
];

function getApiBaseUrl() {
  const value = import.meta.env.VITE_V2_API_URL;
  return typeof value === "string" && value.length > 0 ? value : "";
}

function getAccessToken() {
  return window.localStorage.getItem(ACCESS_TOKEN_KEY)?.trim() ?? "";
}

async function fetchJson<T>(path: string, timeoutMs?: number): Promise<T> {
  return sendJson<T>(path, { method: "GET" }, timeoutMs);
}

async function sendJson<T>(path: string, init: RequestInit, timeoutMs?: number, failureMessage?: (status: number, payload: { message?: string; code?: string } | null) => string): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set("Accept", "application/json");

  const accessToken = getAccessToken();

  if (accessToken) {
    headers.set("Authorization", `Bearer ${accessToken}`);
  }

  if (init.body && !(init.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetchWithTimeout(`${getApiBaseUrl()}${path}`, {
    ...init,
    headers,
    // Portal permissions and Kanban state are live settings. A cached GET here
    // can leave the client area showing an old permission snapshot even after
    // the admin has saved a change.
    cache: (init.method ?? "GET").toUpperCase() === "GET" ? "no-store" : init.cache,
  }, timeoutMs);

  if (!response.ok) {
    const payload = (await response.json().catch(() => null)) as { message?: string; code?: string } | null;
    throw new Error(failureMessage ? failureMessage(response.status, payload) : payload?.message ?? `Falha ao salvar: ${response.status}`);
  }

  const payload = await response.json() as T;
  const method = (init.method ?? "GET").toUpperCase();
  if (method !== "GET") {
    let body: Record<string, unknown> | null = null;
    if (typeof init.body === "string") {
      try { body = JSON.parse(init.body) as Record<string, unknown>; } catch { body = null; }
    }
    const isCardDecisionWithOwnAnimation = /\/cards\/[^/]+\/decision$/.test(path);
    const isScheduleWithOwnAnimation = typeof body?.scheduledAt === "string";
    if (!isCardDecisionWithOwnAnimation && !isScheduleWithOwnAnimation) {
      const feedback = path.includes("/comments")
        ? { title: "Feedback enviado", detail: "Seu comentário foi salvo com sucesso.", tone: "success" }
        : path.includes("/texts/") && path.endsWith("/decision")
          ? { title: "Feedback enviado", detail: "O retorno sobre o texto foi registrado.", tone: "success" }
          : method === "DELETE"
            ? { title: "Item removido", detail: "A alteração já foi aplicada.", tone: "neutral" }
            : method === "PATCH" || method === "PUT"
              ? { title: "Alterações salvas", detail: "Tudo foi atualizado corretamente.", tone: "success" }
              : path.endsWith("/cards")
                ? { title: "Conteúdo criado", detail: "O novo card já está disponível.", tone: "success" }
                : path.endsWith("/columns")
                  ? { title: "Coluna criada", detail: "A nova etapa já está no quadro.", tone: "success" }
                  : { title: "Tudo certo", detail: "A ação foi concluída com sucesso.", tone: "success" };
      window.dispatchEvent(new CustomEvent("design-hub:success", { detail: { ...feedback, id: `${Date.now()}-${Math.random()}` } }));
    }
  }
  return payload;
}

export class ApiRequestTimeoutError extends Error {
  constructor(message = "O servidor demorou para responder. Tente novamente.") {
    super(message);
    this.name = "ApiRequestTimeoutError";
  }
}

async function fetchWithTimeout(url: string, init: RequestInit, timeoutMs = 20_000) {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new ApiRequestTimeoutError();
    }
    throw error;
  } finally {
    window.clearTimeout(timeout);
  }
}

function inferMediaAspect(card: ApiBoardCard): BoardCard["mediaAspect"] {
  const source = `${card.artType} ${card.mediaType}`.toLowerCase();
  if (source.includes("story") || source.includes("reels") || source.includes("short")) {
    return "portrait";
  }
  if (source.includes("landscape") || source.includes("youtube") || source.includes("wide")) {
    return "landscape";
  }
  if (source.includes("square") || source.includes("post")) {
    return "square";
  }
  return "portrait";
}

function mapCard(card: ApiBoardCard, tagColors: Record<string, string> = {}): BoardCard {
  return {
    approvalRevision: card.approvalRevision ?? 0,
    approvalState: card.approvalState ?? null,
    latestApprovalAction: card.latestApprovalAction ?? null,
    columnId: card.columnId,
    archived: card.archived ?? false,
    id: card.id,
    title: card.title,
    subtitle: card.caption ?? undefined,
    editorialBrief: card.editorialBrief ?? null,
    mediaUrl:
      card.primaryMediaUrl ??
      card.mediaUrls[0],
    mediaUrls: card.mediaUrls,
    mediaType: card.mediaType,
    externalLinkUrl: card.externalLinkUrl ?? undefined,
    mediaAspect: inferMediaAspect(card),
    typeLabel: card.artType,
    statusBadges: card.status,
    tags: card.tags,
    tagColors,
    commentsCount: card.commentsCount,
    scheduledAt: card.scheduledAt ?? undefined,
    scheduledTimeZone: card.scheduledTimeZone ?? null,
    publishedAt: card.publishedAt ?? null,
    archivedAt: card.archivedAt ?? null,
    clientLabel: card.clientLabel,
    eventColor: card.eventColor ?? null,
    priorityLevel: card.priorityLevel ?? null,
    hashtags: card.hashtags ?? [],
    isBriefApproval: card.isBriefApproval ?? false,
    keepFiles: card.keepFiles ?? false,
    deadlineAt: card.deadlineAt,
    calendarOnly: card.calendarOnly ?? false,
  };
}

function mapColumns(columns: ApiBoardColumn[], tagColors: Record<string, string> = {}): BoardColumn[] {
  return columns.map((column) => ({
    id: column.id,
    name: column.name,
    color: column.color ?? "#5e5cf1",
    visibleToClient: column.visibleToClient,
    cards: column.cards.map((card) => mapCard(card, tagColors)),
  }));
}

function mapCalendarEvent(event: ApiCalendarEvent): CalendarEvent {
  const scheduled = event.scheduledAt ? new Date(event.scheduledAt) : null;
  const hasInstant = scheduled && !Number.isNaN(scheduled.getTime());
  return {
    id: event.id,
    cardId: event.cardId ?? null,
    clientAccountId: event.clientAccountId,
    scheduledTimeZone: event.scheduledTimeZone,
    title: event.title,
    caption: event.caption ?? null,
    mediaType: event.mediaType,
    mediaUrls: event.mediaUrls ?? [],
    publishDate: hasInstant ? `${scheduled!.getFullYear()}-${String(scheduled!.getMonth() + 1).padStart(2, "0")}-${String(scheduled!.getDate()).padStart(2, "0")}` : event.publishDate,
    publishTime: hasInstant ? `${String(scheduled!.getHours()).padStart(2, "0")}:${String(scheduled!.getMinutes()).padStart(2, "0")}:00` : event.publishTime,
    scheduledAt: event.scheduledAt ?? undefined,
    status: event.status,
    color: event.eventColor ?? undefined,
    columnName: event.columnName ?? undefined,
    clientName: event.clientName,
    clientSlug: event.clientSlug,
  };
}

function mapComment(comment: ApiComment): CardComment {
  return {
    id: comment.id,
    authorName: comment.authorName,
    authorRole: comment.authorRole,
    authorAvatarUrl: comment.authorAvatarUrl ?? null,
    commentText: comment.commentText,
    isInternal: comment.isInternal,
    createdAt: comment.createdAt,
  };
}

function mapApprovalLink(link: ApiApprovalLink): ApprovalLink {
  return {
    id: link.id,
    token: link.token,
    expiresAt: link.expiresAt,
    isActive: link.isActive,
    viewedAt: link.viewedAt,
    approvedAt: link.approvedAt,
    createdAt: link.createdAt,
  };
}

export async function loadAdminWorkspaceBySlug(slug: string, options: { archived?: boolean } = {}): Promise<AdminWorkspacePreview> {
  const clientsResponse = await getAdminClients();
  const matchedClient = clientsResponse.items.find((item) => item.slug === slug);
  if (!matchedClient) throw new Error(`Conta ${slug} não encontrada.`);

  const boardResponse = await fetchJson<ApiAdminBoardResponse>(
    `/api/clients/${matchedClient.id}/board${options.archived ? "?archived=true" : ""}`,
  );
  const tagDefinitions = boardResponse.tags ?? [];
  const tagColors = Object.fromEntries(tagDefinitions.map((tag) => [tag.name, tag.color]));

  return {
    clientName: boardResponse.client.name,
    clientSlug: boardResponse.client.slug,
    accountSwitcher: clientsResponse.items.map((item) => item.name),
    columns: mapColumns(boardResponse.board.columns, tagColors),
    withoutColumn: boardResponse.board.withoutColumn.cards.map((card) => mapCard(card, tagColors)),
    // The calendar is not rendered in the admin board and used to delay every opening.
    calendarEvents: [],
    drawerNotes: adminDrawerNotes,
    quickLinks: adminQuickLinks,
    quickApps: adminQuickApps,
    trackingItems: adminTrackingItems,
    tagDefinitions,
  };
}

export async function listAdminTextsBySlug(slug: string) {
  const client = await findAdminClientBySlug(slug);
  return fetchJson<{ items: TextDocument[] }>(`/api/clients/${client.id}/texts`);
}

export async function createAdminTextBySlug(slug: string, input: { title?: string; contentHtml?: string; contentType?: TextDocument["contentType"]; tags?: TextTag[] }) {
  const client = await findAdminClientBySlug(slug);
  return sendJson<{ text: TextDocument }>(`/api/clients/${client.id}/texts`, { method: "POST", body: JSON.stringify(input) });
}

export async function updateAdminTextBySlug(slug: string, textId: string, input: Partial<Pick<TextDocument, "title" | "contentHtml" | "contentType" | "status" | "plannedAt" | "internalNotes" | "tags">>) {
  const client = await findAdminClientBySlug(slug);
  return sendJson<{ text: TextDocument }>(`/api/clients/${client.id}/texts/${textId}`, { method: "PATCH", body: JSON.stringify(input) });
}

export async function sendAdminTextToClientBySlug(slug: string, textId: string) {
  const client = await findAdminClientBySlug(slug);
  return sendJson<{ text: TextDocument }>(`/api/clients/${client.id}/texts/${textId}/send`, { method: "POST" });
}

export async function deleteAdminTextBySlug(slug: string, textId: string) {
  const client = await findAdminClientBySlug(slug);
  return sendJson<{ ok: boolean }>(`/api/clients/${client.id}/texts/${textId}`, { method: "DELETE" });
}

export async function listAdminTextCommentsBySlug(slug: string, textId: string) {
  const client = await findAdminClientBySlug(slug);
  return fetchJson<{ comments: TextComment[] }>(`/api/clients/${client.id}/texts/${textId}/comments`);
}

export async function addAdminTextCommentBySlug(slug: string, textId: string, input: { commentText: string; isInternal?: boolean }) {
  const client = await findAdminClientBySlug(slug);
  return sendJson<{ comment: TextComment }>(`/api/clients/${client.id}/texts/${textId}/comments`, { method: "POST", body: JSON.stringify(input) });
}

export async function listPortalTextsBySlug(slug: string) {
  const account = await findPortalAccountBySlug(slug);
  return fetchJson<{ items: TextDocument[] }>(`/api/portal/accounts/${account.clientAccountId}/texts`);
}

export async function updatePortalTextBySlug(slug: string, textId: string, input: { title?: string; contentHtml?: string; tags?: TextTag[] }) {
  const account = await findPortalAccountBySlug(slug);
  return sendJson<{ text: TextDocument }>(`/api/portal/accounts/${account.clientAccountId}/texts/${textId}`, {
    method: "PATCH",
    body: JSON.stringify(input),
  });
}

export async function listPortalTextCommentsBySlug(slug: string, textId: string) {
  const account = await findPortalAccountBySlug(slug);
  return fetchJson<{ comments: TextComment[] }>(`/api/portal/accounts/${account.clientAccountId}/texts/${textId}/comments`);
}

export async function addPortalTextCommentBySlug(slug: string, textId: string, commentText: string) {
  const account = await findPortalAccountBySlug(slug);
  return sendJson<{ comment: TextComment }>(`/api/portal/accounts/${account.clientAccountId}/texts/${textId}/comments`, {
    method: "POST",
    body: JSON.stringify({ commentText }),
  });
}

export async function submitPortalTextDecisionBySlug(slug: string, textId: string, input: { approved: boolean; commentText?: string }) {
  const account = await findPortalAccountBySlug(slug);
  return sendJson<{ text: TextDocument }>(`/api/portal/accounts/${account.clientAccountId}/texts/${textId}/decision`, {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function listAdminReports(clientAccountId: string) { return fetchJson<{ items: ClientReport[] }>(`/api/clients/${clientAccountId}/reports`); }
export async function createAdminReport(clientAccountId: string, input: Omit<ClientReport, "id" | "clientAccountId" | "metaDestinationName" | "status" | "publishedAt" | "createdAt" | "updatedAt">) { return sendJson<{ report: ClientReport }>(`/api/clients/${clientAccountId}/reports`, { method: "POST", body: JSON.stringify(input) }); }
export async function updateAdminReport(clientAccountId: string, reportId: string, input: Partial<Omit<ClientReport, "id" | "clientAccountId" | "metaDestinationName" | "status" | "publishedAt" | "createdAt" | "updatedAt">>) { return sendJson<{ report: ClientReport }>(`/api/clients/${clientAccountId}/reports/${reportId}`, { method: "PATCH", body: JSON.stringify(input) }); }
export async function publishAdminReport(clientAccountId: string, reportId: string) { return sendJson<{ report: ClientReport }>(`/api/clients/${clientAccountId}/reports/${reportId}/publish`, { method: "POST" }); }
export async function deleteAdminReport(clientAccountId: string, reportId: string) { return sendJson<{ ok: boolean }>(`/api/clients/${clientAccountId}/reports/${reportId}`, { method: "DELETE" }); }
export async function extractAdminReportMetrics(clientAccountId: string, evidenceUrls: string[]) { return sendReportAiJson<{ metrics: ReportMetrics; highlights: ClientReport["highlights"] }>(`/api/clients/${clientAccountId}/reports/extract`, { method: "POST", body: JSON.stringify({ evidenceUrls }) }, REPORT_EXTRACTION_BROWSER_TIMEOUT_MS); }
export async function listPortalReportsBySlug(slug: string) { const account = await findPortalAccountBySlug(slug); return fetchJson<{ items: ClientReport[] }>(`/api/portal/accounts/${account.clientAccountId}/reports`); }
export async function listAdminInvoices() { return fetchJson<{ items: BillingInvoice[] }>("/api/invoices"); }
export async function createAdminInvoice(input: Omit<BillingInvoice, "id" | "number" | "createdAt" | "updatedAt">) { return sendJson<{ invoice: BillingInvoice }>("/api/invoices", { method: "POST", body: JSON.stringify(input) }); }
export async function updateAdminInvoice(invoiceId: string, input: Partial<Omit<BillingInvoice, "id" | "number" | "receiptNumber" | "receiptGeneratedAt" | "receiptSnapshot" | "createdAt" | "updatedAt">>) { return sendJson<{ invoice: BillingInvoice }>(`/api/invoices/${invoiceId}`, { method: "PATCH", body: JSON.stringify(input) }); }
export async function generateAdminInvoiceReceipt(invoiceId: string) { return sendJson<{ invoice: BillingInvoice }>(`/api/invoices/${invoiceId}/receipt`, { method: "POST" }); }
export async function deleteAdminInvoice(invoiceId: string) { return sendJson<{ ok: true }>(`/api/invoices/${invoiceId}`, { method: "DELETE" }); }
export async function listPortalInvoicesBySlug(slug: string) { const account = await findPortalAccountBySlug(slug); return fetchJson<{ items: BillingInvoice[] }>(`/api/portal/accounts/${account.clientAccountId}/invoices`); }
export async function listAdminContracts() { return fetchJson<{ items: ContractRecord[] }>("/api/contracts"); }
export async function createAdminContract(input: { publicationId?: string; clientAccountId: string; title: string; bodyHtml: string; language: string; contractType: string; startDate: string | null; endDate: string | null; contractValue: string; scope: string; notes: string; status: "pending" }) { return sendJson<{ contract: ContractRecord }>("/api/contracts", { method: "POST", body: JSON.stringify(input) }); }
export async function updateAdminContract(contractId: string, input: Partial<{ clientAccountId: string; title: string; bodyHtml: string; language: string; contractType: string; startDate: string | null; endDate: string | null; contractValue: string; scope: string; notes: string; status: ContractRecord["status"] }>) { return sendJson<{ contract: ContractRecord }>(`/api/contracts/${contractId}`, { method: "PATCH", body: JSON.stringify(input) }); }
export async function deleteAdminContract(contractId: string) { return sendJson<{ ok: boolean }>(`/api/contracts/${contractId}`, { method: "DELETE" }); }
export async function listAdminContractTemplates() { return fetchJson<{ items: ContractTemplateRecord[] }>("/api/contract-templates"); }
export async function createAdminContractTemplate(input: { name: string; bodyHtml: string; language: string; description: string; draft: ContractTemplateRecord["draft"] }) { return sendJson<{ template: ContractTemplateRecord }>("/api/contract-templates", { method: "POST", body: JSON.stringify(input) }); }
export async function deleteAdminContractTemplate(templateId: string) { return sendJson<{ ok: boolean }>(`/api/contract-templates/${templateId}`, { method: "DELETE" }); }
export async function loadPendingPortalContractBySlug(slug: string) { const account=await findPortalAccountBySlug(slug); return fetchJson<{ contract: Omit<ContractRecord, "notes"> | null }>(`/api/portal/accounts/${account.clientAccountId}/contracts/pending`); }
export async function acceptPortalContractBySlug(slug: string, contractId: string) { const account=await findPortalAccountBySlug(slug); return sendJson<{ ok: true; contract: Omit<ContractRecord, "notes"> }>(`/api/portal/accounts/${account.clientAccountId}/contracts/${contractId}/accept`, { method: "POST" }); }
export async function listAdminProposals() { return fetchJson<{ items: ProposalRecord[] }>("/api/proposals"); }
export async function createAdminProposal(input: Omit<ProposalRecord, "id" | "token" | "acceptedAt" | "viewedAt" | "createdAt" | "updatedAt">) { return sendJson<{ proposal: ProposalRecord }>("/api/proposals", { method: "POST", body: JSON.stringify(input) }); }
export async function updateAdminProposal(proposalId: string, input: Partial<Omit<ProposalRecord, "id" | "token" | "acceptedAt" | "viewedAt" | "createdAt" | "updatedAt">>) { return sendJson<{ proposal: ProposalRecord }>(`/api/proposals/${proposalId}`, { method: "PATCH", body: JSON.stringify(input) }); }
export async function deleteAdminProposal(proposalId: string) { return sendJson<{ ok: boolean }>(`/api/proposals/${proposalId}`, { method: "DELETE" }); }
export async function loadPublicProposal(token: string) { return fetchJson<{ proposal: ProposalRecord }>(`/api/public/proposals/${encodeURIComponent(token)}`); }
export async function decidePublicProposal(token: string, status: "accepted" | "refused", optionId?: string, revision?: number) { return sendJson<{ proposal: ProposalRecord }>(`/api/public/proposals/${encodeURIComponent(token)}/decision`, { method: "POST", body: JSON.stringify({ status, optionId, revision }) }); }
export async function listAdminDesignBriefs() { return fetchJson<{ items: DesignBriefRecord[] }>("/api/design-briefs"); }
export async function createAdminDesignBrief(input: Omit<DesignBriefRecord, "id" | "submittedAt" | "createdAt" | "updatedAt">) { return sendJson<{ brief: DesignBriefRecord }>("/api/design-briefs", { method: "POST", body: JSON.stringify(input) }); }
export async function updateAdminDesignBrief(briefId: string, input: Partial<Omit<DesignBriefRecord, "id" | "submittedAt" | "createdAt" | "updatedAt">>) { return sendJson<{ brief: DesignBriefRecord }>(`/api/design-briefs/${briefId}`, { method: "PATCH", body: JSON.stringify(input) }); }
export async function deleteAdminDesignBrief(briefId: string) { return sendJson<{ ok: boolean }>(`/api/design-briefs/${briefId}`, { method: "DELETE" }); }
export async function listAdminDesignBriefTemplates() { return fetchJson<{ items: DesignBriefTemplateRecord[] }>("/api/design-brief-templates"); }
export async function createAdminDesignBriefTemplate(input: { name: string; introduction: string; fields: DesignBriefFieldRecord[] }) { return sendJson<{ template: DesignBriefTemplateRecord }>("/api/design-brief-templates", { method: "POST", body: JSON.stringify(input) }); }
export async function deleteAdminDesignBriefTemplate(templateId: string) { return sendJson<{ ok: boolean }>(`/api/design-brief-templates/${templateId}`, { method: "DELETE" }); }

export async function loadClientPortalBySlug(slug: string, previous?: ClientPortalPreview): Promise<ClientPortalPreview> {
  const matchedAccount = await findPortalAccountBySlug(slug);

  // The portal navigation is controlled by the home response. A temporary
  // board failure must not replace valid permissions with the restrictive
  // fallback (which only exposes the three default portal entries).
  const homeResponse = await fetchJson<ApiPortalHomeResponse>(
    `/api/portal/accounts/${matchedAccount.clientAccountId}/home`,
  );
  const boardResponse = await fetchJson<ApiPortalBoardResponse>(
    `/api/portal/accounts/${matchedAccount.clientAccountId}/board`,
  ).catch(() => null);

  return {
    accountName: homeResponse.account.name,
    clientGreetingName: homeResponse.account.portalTitle || homeResponse.account.name,
    clientLogoUrl: homeResponse.account.logoUrl ?? null,
    locale: homeResponse.account.locale,
    accessLevel: homeResponse.accessLevel ?? "approver",
    trackingEnabled: homeResponse.account.trackingEnabled,
    showArchivedToClient: homeResponse.account.showArchivedToClient,
    widgets: homeResponse.widgets,
    permissions: homeResponse.permissions,
    boardRefreshFailed: boardResponse === null,
    boardColumns: boardResponse ? mapColumns(boardResponse.board.columns) : previous?.boardColumns ?? [],
    postCreationColumns: homeResponse.postCreationColumns.map((column) => ({ ...column, color: column.color ?? "#8c94a8" })),
    withoutColumn: boardResponse ? boardResponse.board.withoutColumn.cards.map((card) => mapCard(card)) : previous?.withoutColumn ?? [],
    calendarEvents: [],
    upcomingItems: homeResponse.upcomingItems,
    calendarPosts: homeResponse.calendarPosts.map((card) => mapCard(card)),
  };
}

export async function loadPortalArchivedCardsBySlug(slug: string) {
  const account = await findPortalAccountBySlug(slug);
  const response = await fetchJson<ApiPortalBoardResponse>(`/api/portal/accounts/${account.clientAccountId}/board?archived=true`);
  return {
    columns: mapColumns(response.board.columns),
    withoutColumn: response.board.withoutColumn.cards.map((card) => mapCard(card)),
  };
}

export async function searchPortalCardsBySlug(slug: string, query: string) {
  const account = await findPortalAccountBySlug(slug);
  const response = await fetchJson<{ items: ApiBoardCard[] }>(`/api/portal/accounts/${account.clientAccountId}/search?q=${encodeURIComponent(query)}`);
  return { items: response.items.map((card) => mapCard(card)) };
}

export async function loadAdminCardDetailBySlug(
  slug: string,
  cardId: string,
): Promise<CardDetail> {
  const matchedClient = await findAdminClientBySlug(slug);

  const response = await fetchJson<ApiCardDetailResponse>(
    `/api/clients/${matchedClient.id}/cards/${cardId}`,
  );

  return {
    card: mapCard(response.card),
    comments: response.comments.map(mapComment),
    approvalLinks: (response.approvalLinks ?? []).map(mapApprovalLink),
    approvalEvents: response.approvalEvents ?? [],
  };
}

export async function loadPortalCardDetailBySlug(
  slug: string,
  cardId: string,
): Promise<CardDetail> {
  const matchedAccount = await findPortalAccountBySlug(slug);

  const response = await fetchJson<ApiCardDetailResponse>(
    `/api/portal/accounts/${matchedAccount.clientAccountId}/cards/${cardId}`,
  );

  return {
    card: mapCard(response.card),
    comments: response.comments.map(mapComment),
    approvalLinks: [],
  };
}

async function findAdminClientBySlug(slug: string) {
  const clientsResponse = await getAdminClients();
  const matchedClient = clientsResponse.items.find((item) => item.slug === slug);

  if (!matchedClient) {
    throw new Error(`Conta ${slug} não encontrada.`);
  }

  return matchedClient;
}

async function findPortalAccountBySlug(slug: string) {
  const accountsResponse = await getPortalAccounts();
  const matchedAccount = accountsResponse.items.find((item) => item.clientSlug === slug);

  if (!matchedAccount) {
    throw new Error(`Portal ${slug} não encontrado.`);
  }

  return matchedAccount;
}

export async function addAdminCardCommentBySlug(
  slug: string,
  cardId: string,
  input: { commentText: string; isInternal?: boolean },
) {
  const matchedClient = await findAdminClientBySlug(slug);
  return sendJson(`/api/clients/${matchedClient.id}/cards/${cardId}/comments`, {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function submitAdminCardDecisionBySlug(
  slug: string,
  cardId: string,
  decision: "approved" | "changes_requested",
) {
  const matchedClient = await findAdminClientBySlug(slug);
  return sendJson(`/api/clients/${matchedClient.id}/cards/${cardId}`, {
    method: "PATCH",
    body: JSON.stringify({ decision }),
  });
}

export async function addPortalCardCommentBySlug(
  slug: string,
  cardId: string,
  input: { commentText: string },
) {
  const matchedAccount = await findPortalAccountBySlug(slug);
  return sendJson(`/api/portal/accounts/${matchedAccount.clientAccountId}/cards/${cardId}/comments`, {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function submitPortalCardDecisionBySlug(
  slug: string,
  cardId: string,
  input: { approved: boolean; commentText?: string; expectedApprovalRevision?: number },
) {
  const matchedAccount = await findPortalAccountBySlug(slug);
  return sendJson<{ ok: true; card: ApiBoardCard }>(
    `/api/portal/accounts/${matchedAccount.clientAccountId}/cards/${cardId}/decision`,
    {
      method: "POST",
      body: JSON.stringify(input),
    },
  );
}

export async function createAdminColumnBySlug(
  slug: string,
  input: { name: string; color: string; visibleToClient: boolean },
) {
  const matchedClient = await findAdminClientBySlug(slug);
  return sendJson(`/api/clients/${matchedClient.id}/columns`, {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function updateAdminColumnBySlug(
  slug: string,
  columnId: string,
  input: Partial<{ name: string; color: string; visibleToClient: boolean }>,
) {
  const matchedClient = await findAdminClientBySlug(slug);
  return sendJson(`/api/clients/${matchedClient.id}/columns/${columnId}`, {
    method: "PATCH",
    body: JSON.stringify(input),
  });
}

export async function deleteAdminColumnBySlug(slug: string, columnId: string) {
  const matchedClient = await findAdminClientBySlug(slug);
  return sendJson(`/api/clients/${matchedClient.id}/columns/${columnId}`, {
    method: "DELETE",
  });
}

export async function reorderAdminColumnsBySlug(slug: string, orderedColumnIds: string[]) {
  const matchedClient = await findAdminClientBySlug(slug);
  return sendJson(`/api/clients/${matchedClient.id}/columns/reorder`, {
    method: "POST",
    body: JSON.stringify({ orderedColumnIds }),
  });
}

export async function createAdminCardBySlug(
  slug: string,
  input: {
    columnId: string | null;
    title: string;
    caption: string | null;
    editorialBrief?: EditorialBriefData | null;
    primaryMediaUrl: string | null;
    externalLinkUrl: string | null;
    artType: string;
    status: string[];
    tags: string[];
    mediaType?: string;
    mediaUrls?: string[];
    hashtags?: string[];
    deadlineAt?: string | null;
    scheduledAt?: string | null;
    scheduledTimeZone?: string | null;
    clientLabel?: string;
    isBriefApproval?: boolean;
    eventColor?: string | null;
    keepFiles?: boolean;
    priorityLevel?: "high" | "medium" | "normal" | null;
  },
) {
  const matchedClient = await findAdminClientBySlug(slug);
  return sendJson<{ ok: true; card: ApiBoardCard }>(`/api/clients/${matchedClient.id}/cards`, {
    method: "POST",
    body: JSON.stringify({
      ...input,
      mediaType: input.mediaType ?? "image",
      mediaUrls: input.mediaUrls ?? (input.primaryMediaUrl ? [input.primaryMediaUrl] : []),
      externalLinkUrl: input.externalLinkUrl,
      clientLabel: input.clientLabel ?? "Pendente",
      isBriefApproval: input.isBriefApproval ?? false,
    }),
  });
}

export async function updateAdminCardBySlug(
  slug: string,
  cardId: string,
  input: Partial<{
    expectedApprovalRevision: number;
    title: string;
    caption: string | null;
    editorialBrief?: EditorialBriefData | null;
    mediaType: string;
    primaryMediaUrl: string | null;
    mediaUrls: string[];
    externalLinkUrl: string | null;
    artType: string;
    status: string[];
    tags: string[];
    hashtags: string[];
    isBriefApproval: boolean;
    keepFiles: boolean;
    deadlineAt: string | null;
    scheduledAt: string | null;
    scheduledTimeZone: string | null;
    clientLabel: string;
    priorityLevel: "high" | "medium" | "normal" | null;
  }>,
) {
  const matchedClient = await findAdminClientBySlug(slug);
  return sendJson<{ ok: true; card: ApiBoardCard }>(`/api/clients/${matchedClient.id}/cards/${cardId}`, {
    method: "PATCH",
    body: JSON.stringify(input),
  });
}

export async function listAdminCaptionVersionsBySlug(slug: string, cardId: string) {
  const matchedClient = await findAdminClientBySlug(slug);
  return fetchJson<{ items: CaptionVersion[] }>(`/api/clients/${matchedClient.id}/cards/${cardId}/caption-versions`);
}

export async function restoreAdminCaptionVersionBySlug(slug: string, cardId: string, versionId: string) {
  const matchedClient = await findAdminClientBySlug(slug);
  return sendJson<{ ok: true; card: ApiBoardCard; versions: CaptionVersion[] }>(`/api/clients/${matchedClient.id}/cards/${cardId}/caption-versions/${versionId}/restore`, { method: "POST" });
}

export async function moveAdminCardBySlug(slug: string, cardId: string, columnId: string | null, position?: number) {
  const matchedClient = await findAdminClientBySlug(slug);
  return sendJson<{ ok: true; card: ApiBoardCard }>(`/api/clients/${matchedClient.id}/cards/${cardId}/move`, {
    method: "POST",
    body: JSON.stringify({ columnId, position }),
  });
}

export async function archiveAdminCardBySlug(slug: string, cardId: string) {
  return setAdminCardArchivedBySlug(slug, cardId, true);
}

export async function setAdminCardArchivedBySlug(slug: string, cardId: string, archived: boolean) {
  const matchedClient = await findAdminClientBySlug(slug);
  return sendJson(`/api/clients/${matchedClient.id}/cards/${cardId}/archive`, {
    method: "POST",
    body: JSON.stringify({ archived }),
  });
}

export async function deleteAdminCardBySlug(slug: string, cardId: string) {
  const matchedClient = await findAdminClientBySlug(slug);
  return sendJson(`/api/clients/${matchedClient.id}/cards/${cardId}`, { method: "DELETE" });
}

export async function listAdminClients() {
  return getAdminClients();
}

export async function loadActiveTimeEntry() {
  return fetchJson<{ entry: TimeEntry | null }>("/api/time-tracking/active");
}

export async function listTimeEntries(input: { from: string; to: string; clientAccountId?: string }) {
  const query = new URLSearchParams({ from: input.from, to: input.to });
  if (input.clientAccountId) query.set("clientAccountId", input.clientAccountId);
  return fetchJson<{ items: TimeEntry[] }>(`/api/time-tracking/entries?${query}`);
}

export async function startTimeEntry(input: { clientAccountId: string; cardId?: string | null; description?: string }) {
  return sendJson<{ entry: TimeEntry }>("/api/time-tracking/start", { method: "POST", body: JSON.stringify(input) });
}

export async function startCardTimeEntryBySlug(slug: string, cardId: string, description?: string) {
  const client = await findAdminClientBySlug(slug);
  return startTimeEntry({ clientAccountId: client.id, cardId, description });
}

export async function stopTimeEntry(entryId: string) {
  return sendJson<{ entry: TimeEntry }>(`/api/time-tracking/${entryId}/stop`, { method: "POST" });
}

export async function resumeTimeEntry(entryId: string) {
  return sendJson<{ entry: TimeEntry }>(`/api/time-tracking/${entryId}/resume`, { method: "POST" });
}

export async function clearTimeEntries(input: { from: string; to: string; clientAccountId?: string }) {
  const query = new URLSearchParams({ from: input.from, to: input.to });
  if (input.clientAccountId) query.set("clientAccountId", input.clientAccountId);
  return sendJson<{ ok: true; removed: number }>(`/api/time-tracking/entries?${query}`, { method: "DELETE" });
}

export async function createAdminClient(input: CreateAdminClientInput) {
  const response = await sendJson<{ ok: true; client: AdminClientOption }>("/api/clients", {
    method: "POST",
    body: JSON.stringify({
      ...input,
      showUpcomingPosts: false,
      showArchivedToClient: false,
      trackingEnabled: false,
      trackingVisibleToClient: false,
      clientPermissions: {},
    }),
  });
  adminClientsCache = null;
  return response.client;
}

export async function createManagedClientUser(input: CreateManagedClientUserInput) {
  return createManagedUser({
    fullName: input.fullName,
    email: input.email,
    password: input.password,
    globalRole: "cliente",
    locale: input.locale,
    clientAccountIds: [input.clientAccountId],
    portalAccessLevel: input.portalAccessLevel,
  });
}

export async function createManagedUser(input: { fullName: string; email: string; password: string; globalRole: ManagedUser["globalRole"]; locale: string; clientAccountIds: string[]; portalAccessLevel?: PortalAccessLevel }) {
  const membershipRole = input.globalRole === "super_admin" ? null : input.globalRole;
  return sendJson<{ ok: true; user: ManagedUser }>("/api/auth/users", {
    method: "POST",
    body: JSON.stringify({
      fullName: input.fullName,
      email: input.email,
      password: input.password,
      globalRole: input.globalRole,
      locale: input.locale,
      memberships: membershipRole ? input.clientAccountIds.map((clientAccountId, index) => ({
        clientAccountId,
        membershipRole,
        portalAccessLevel: input.globalRole === "cliente" ? input.portalAccessLevel ?? "approver" : "admin",
        isPrimary: index === 0,
      })) : [],
    }),
  });
}

export async function updateManagedUser(userId: string, input: { fullName: string; globalRole: ManagedUser["globalRole"]; clientAccountIds: string[] }) {
  return sendJson<{ ok: true; user: ManagedUser }>(`/api/auth/users/${userId}`, { method: "PATCH", body: JSON.stringify(input) });
}

export async function deactivateManagedUser(userId: string) {
  return sendJson<{ ok: true }>(`/api/auth/users/${userId}`, { method: "DELETE" });
}

export async function updateAdminClient(clientId: string, input: { name: string; slug: string; locale: string; portalTitle: string; logoUrl?: string | null }) {
  const response = await sendJson<{ ok: true }>(`/api/clients/${clientId}`, { method: "PATCH", body: JSON.stringify(input) });
  adminClientsCache = null;
  return response;
}

export async function loadAdminTrackerSettingsBySlug(slug: string) {
  const client = await findAdminClientBySlug(slug);
  return fetchJson<{ settings: ClientTrackerSettings }>(`/api/clients/${client.id}/tracker-settings`);
}

export async function saveAdminTrackerSettingsBySlug(slug: string, settings: ClientTrackerSettings) {
  const client = await findAdminClientBySlug(slug);
  return sendJson<{ ok: true }>(`/api/clients/${client.id}/tracker-settings`, {
    method: "PATCH",
    body: JSON.stringify({
      ...settings,
      visibleColumnIds: settings.columns.filter((column) => column.visibleToClient).map((column) => column.id),
    }),
  });
}

export async function loadMetaStatus() {
  return fetchJson<MetaStatus>("/api/meta/status");
}

export async function beginMetaConnection(returnTo: string) {
  return fetchJson<{ authorizationUrl: string }>(`/api/meta/connect?returnTo=${encodeURIComponent(returnTo)}`);
}

export async function loadMetaAssets() {
  return fetchJson<{ pages: MetaAssetPage[] }>("/api/meta/assets");
}

export async function loadMetaAdAccounts() {
  return fetchJson<{
    adAccounts: MetaAdAccount[];
    totalCount: number;
    pagesFetched: number;
    error: { endpoint: string; code: number | null; message: string; requiredPermission: string } | null;
  }>("/api/meta/ad-accounts");
}

export async function loadClientMetaAssetsBySlug(slug: string) {
  const client = await findAdminClientBySlug(slug);
  return fetchJson<{ assets: ClientMetaAssets | null }>(`/api/clients/${client.id}/meta-assets`);
}

export async function loadClientMetaBestTimesBySlug(slug: string, timeZone: string, destinationId?: string) {
  const client = await findAdminClientBySlug(slug);
  const query = new URLSearchParams({ timeZone });
  if (destinationId) query.set("destinationId", destinationId);
  return fetchJson<MetaBestPublishingTimes>(`/api/clients/${client.id}/meta-best-times?${query.toString()}`, 18_000);
}

export async function loadClientMetaDestinationsBySlug(slug: string) {
  const client = await findAdminClientBySlug(slug);
  return fetchJson<{ destinations: MetaPublishDestination[] }>(`/api/clients/${client.id}/meta-destinations`);
}

export async function createClientMetaDestinationBySlug(slug: string, input: Omit<MetaPublishDestination, "id" | "clientAccountId" | "createdAt" | "updatedAt">) {
  const client = await findAdminClientBySlug(slug);
  return sendJson<{ destination: MetaPublishDestination }>(`/api/clients/${client.id}/meta-destinations`, { method: "POST", body: JSON.stringify(input) });
}

export async function updateClientMetaDestinationBySlug(slug: string, destinationId: string, input: Partial<Omit<MetaPublishDestination, "id" | "clientAccountId" | "createdAt" | "updatedAt">>) {
  const client = await findAdminClientBySlug(slug);
  return sendJson<{ destination: MetaPublishDestination }>(`/api/clients/${client.id}/meta-destinations/${destinationId}`, { method: "PATCH", body: JSON.stringify(input) });
}

export async function deleteClientMetaDestinationBySlug(slug: string, destinationId: string) {
  const client = await findAdminClientBySlug(slug);
  return sendJson<{ ok: true }>(`/api/clients/${client.id}/meta-destinations/${destinationId}`, { method: "DELETE" });
}

export async function loadClientMetaAssets(clientAccountId: string) {
  return fetchJson<{ assets: ClientMetaAssets | null }>(`/api/clients/${clientAccountId}/meta-assets`);
}

export async function loadClientMetaDestinations(clientAccountId: string) {
  return fetchJson<{ destinations: MetaPublishDestination[] }>(`/api/clients/${clientAccountId}/meta-destinations`);
}

export async function loadClientMetaInsights(clientAccountId: string, since: string, until: string, destinationId?: string) {
  const query = new URLSearchParams({ since, until });
  if (destinationId) query.set("destinationId", destinationId);
  // This endpoint fans out to bounded Meta requests; its deadline is explicit
  // and slightly above the backend's maximum per-request phases.
  return fetchJson<ClientMetaInsights>(`/api/clients/${clientAccountId}/meta-insights?${query.toString()}`, 28_000);
}

export async function loadClientMetaAdsInsights(clientAccountId: string, since: string, until: string) {
  const query = new URLSearchParams({ since, until });
  return fetchJson<ClientMetaAdsInsights>(`/api/clients/${clientAccountId}/meta-ads-insights?${query.toString()}`, 28_000);
}

export async function saveClientMetaAssetsBySlug(slug: string, assets: ClientMetaAssets) {
  const client = await findAdminClientBySlug(slug);
  return sendJson<{ assets: ClientMetaAssets }>(`/api/clients/${client.id}/meta-assets`, {
    method: "PUT",
    body: JSON.stringify(assets),
  });
}

export async function listMetaPublicationsBySlug(slug: string, range: { from?: string; to?: string } = {}) {
  const client = await findAdminClientBySlug(slug);
  const query = new URLSearchParams();
  if (range.from) query.set("from", range.from);
  if (range.to) query.set("to", range.to);
  const suffix = query.size ? `?${query.toString()}` : "";
  return fetchJson<{ publications: MetaScheduledPublication[] }>(`/api/clients/${client.id}/meta-publications${suffix}`);
}

export async function createMetaPublicationBySlug(slug: string, input: { cardId: string; destinationId?: string; platforms: ("instagram" | "facebook")[]; scheduledAt: string; timezone: string; publicationFormat?: "story" | null; reelCoverUrl?: string | null; locationId?: string | null; locationName?: string | null; instagramUserTags?: InstagramUserTag[] }) {
  const client = await findAdminClientBySlug(slug);
  return sendJson<{ publications: MetaScheduledPublication[]; created: boolean }>(`/api/clients/${client.id}/meta-publications`, {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function loadMetaSavedLocations() {
  return fetchJson<{ locations: MetaSavedLocation[] }>("/api/meta/saved-locations");
}

export async function createMetaSavedLocation(input: { name: string; metaPlaceId: string; notes?: string | null }) {
  return sendJson<{ location: MetaSavedLocation }>("/api/meta/saved-locations", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function updateMetaSavedLocation(id: string, input: { name?: string; metaPlaceId?: string; notes?: string | null }) {
  return sendJson<{ location: MetaSavedLocation }>(`/api/meta/saved-locations/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify(input),
  });
}

export async function deleteMetaSavedLocation(id: string) {
  return sendJson<{ ok: true }>(`/api/meta/saved-locations/${encodeURIComponent(id)}`, { method: "DELETE" });
}

export async function searchMetaPlaces(query: string) {
  return fetchJson<{ places: MetaPlace[] }>(`/api/meta/places/search?q=${encodeURIComponent(query)}`, 18_000);
}

export async function loadGlobalMetaPublications(filters: {
  clientAccountId?: string; platform?: string; mediaType?: string; status?: string; from?: string; to?: string; limit?: number; offset?: number;
} = {}) {
  const query = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => { if (value !== undefined && value !== "") query.set(key, String(value)); });
  return fetchJson<{
    publications: GlobalMetaScheduledPublication[];
    total: number;
    summary: { scheduled: number; publishing: number; publishedToday: number; failed: number };
  }>(`/api/meta/publications?${query.toString()}`);
}

export async function rescheduleMetaPublications(publicationIds: string[], scheduledAt: string, timezone: string) {
  return sendJson<{ publications: MetaScheduledPublication[] }>("/api/meta/publications/reschedule", {
    method: "PATCH",
    body: JSON.stringify({ publicationIds, scheduledAt, timezone }),
  });
}

export async function cancelMetaPublications(publicationIds: string[]) {
  return sendJson<{ publications: MetaScheduledPublication[] }>("/api/meta/publications/cancel", {
    method: "POST",
    body: JSON.stringify({ publicationIds }),
  });
}

export async function cancelMetaPublicationBySlug(slug: string, publicationId: string) {
  const client = await findAdminClientBySlug(slug);
  return sendJson<{ publication: MetaScheduledPublication }>(`/api/clients/${client.id}/meta-publications/${publicationId}/cancel`, {
    method: "POST",
  });
}

export async function deleteAdminClient(clientId: string) {
  const response = await sendJson<{ ok: true }>(`/api/clients/${clientId}`, { method: "DELETE" });
  adminClientsCache = null;
  return response;
}

export async function loadClientAccesses(clientId: string) {
  return fetchJson<{ client: AdminClientOption; accesses: ClientAccess[] }>(`/api/clients/${clientId}/accesses`);
}

export async function loadClientAccessesBySlug(slug: string) {
  const client = await findAdminClientBySlug(slug);
  return loadClientAccesses(client.id);
}

export async function createClientPortalAccessBySlug(slug: string, input: { fullName: string; email: string; password: string; locale: string; portalAccessLevel: PortalAccessLevel }) {
  const client = await findAdminClientBySlug(slug);
  await createManagedClientUser({ ...input, clientAccountId: client.id });
  return loadClientAccesses(client.id);
}

export async function updateClientPortalAccessBySlug(slug: string, access: ClientAccess, portalAccessLevel: PortalAccessLevel) {
  const client = await findAdminClientBySlug(slug);
  return sendJson<{ ok: true; accesses: ClientAccess[] }>(`/api/clients/${client.id}/accesses`, {
    method: "POST",
    body: JSON.stringify({ userId: access.userId, membershipRole: "cliente", portalAccessLevel, isPrimary: access.isPrimary }),
  });
}

export async function removeClientAccessBySlug(slug: string, membershipId: string) {
  const client = await findAdminClientBySlug(slug);
  return sendJson<{ ok: true; accesses: ClientAccess[] }>(`/api/clients/${client.id}/accesses/${membershipId}`, { method: "DELETE" });
}

export async function shareClientWithMember(clientId: string, input: { userId: string; membershipRole: "admin" | "colaborador"; isPrimary?: boolean }) {
  return sendJson<{ ok: true; accesses: ClientAccess[] }>(`/api/clients/${clientId}/accesses`, { method: "POST", body: JSON.stringify(input) });
}

export async function listManagedUsers() {
  return fetchJson<{ items: ManagedUser[] }>("/api/auth/users");
}

export async function resetManagedUserPassword(userId: string, newPassword: string) {
  return sendJson<{ ok: true }>(`/api/auth/users/${userId}/reset-password`, { method: "POST", body: JSON.stringify({ newPassword }) });
}

export async function loadAdminWorkspaceDrawerBySlug(slug: string) {
  const matchedClient = await findAdminClientBySlug(slug);
  return fetchJson<{ data: unknown }>(`/api/clients/${matchedClient.id}/workspace-drawer`);
}

export async function saveAdminWorkspaceDrawerBySlug(slug: string, data: unknown) {
  const matchedClient = await findAdminClientBySlug(slug);
  return sendJson(`/api/clients/${matchedClient.id}/workspace-drawer`, {
    method: "PUT",
    body: JSON.stringify({ data }),
  });
}

export async function createAdminPautaIdeaBySlug(slug: string, idea: unknown) {
  const matchedClient = await findAdminClientBySlug(slug);
  return sendJson<{ ok: true; idea: unknown; card?:ApiBoardCard }>(`/api/clients/${matchedClient.id}/workspace-drawer/pauta-ideas`, {
    method: "POST",
    body: JSON.stringify({ idea }),
  });
}

export async function updateAdminPautaIdeaBySlug(slug: string, ideaId: string, patch: unknown) {
  const matchedClient = await findAdminClientBySlug(slug);
  return sendJson<{ ok: true; idea: unknown; card?:ApiBoardCard }>(`/api/clients/${matchedClient.id}/workspace-drawer/pauta-ideas/${ideaId}`, {
    method: "PATCH",
    body: JSON.stringify({ patch }),
  });
}

export async function deleteAdminPautaIdeaBySlug(slug: string, ideaId: string) {
  const matchedClient = await findAdminClientBySlug(slug);
  return sendJson<{ ok: true }>(`/api/clients/${matchedClient.id}/workspace-drawer/pauta-ideas/${ideaId}`, { method: "DELETE" });
}

export async function loadAdminGlobalQuickLinks() {
  return fetchJson<{ items: unknown[] }>("/api/clients/workspace-quick-links");
}

export async function saveAdminGlobalQuickLinks(items: unknown[]) {
  return sendJson<{ ok: true; items: unknown[] }>("/api/clients/workspace-quick-links", {
    method: "PUT",
    body: JSON.stringify({ items }),
  });
}

export async function loadAdminKanbanAutomationsBySlug(slug: string) {
  const matchedClient = await findAdminClientBySlug(slug);
  return fetchJson<{ items: unknown[] }>(`/api/clients/${matchedClient.id}/kanban-automations`);
}

export async function saveAdminKanbanAutomationsBySlug(slug: string, items: unknown[]) {
  const matchedClient = await findAdminClientBySlug(slug);
  return sendJson(`/api/clients/${matchedClient.id}/kanban-automations`, { method: "PUT", body: JSON.stringify({ items }) });
}

export async function createAdminApprovalLinkBySlug(slug: string, cardId: string, expectedApprovalRevision = 0) {
  const matchedClient = await findAdminClientBySlug(slug);
  return sendJson<{ ok: true; approvalLink: ApiApprovalLink }>(
    `/api/clients/${matchedClient.id}/cards/${cardId}/approval-links`,
    { method: "POST", body: JSON.stringify({ expiresInDays: 7, expectedApprovalRevision }) },
  );
}

export async function listAdminTagsBySlug(slug: string) {
  const matchedClient = await findAdminClientBySlug(slug);
  return fetchJson<{ items: ClientTagDefinition[] }>(`/api/clients/${matchedClient.id}/tags`);
}

export async function createAdminTagBySlug(slug: string, input: { name: string; color: string }) {
  const matchedClient = await findAdminClientBySlug(slug);
  return sendJson<{ ok: true; tag: ClientTagDefinition }>(`/api/clients/${matchedClient.id}/tags`, {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function updateAdminTagBySlug(slug: string, tagId: string, input: { name: string; color: string }) {
  const matchedClient = await findAdminClientBySlug(slug);
  return sendJson<{ ok: true; tag: ClientTagDefinition }>(`/api/clients/${matchedClient.id}/tags/${tagId}`, {
    method: "PATCH",
    body: JSON.stringify(input),
  });
}

export async function listAdminHashtagGroupsBySlug(slug: string) {
  const matchedClient = await findAdminClientBySlug(slug);
  return fetchJson<{ items: HashtagGroup[] }>(`/api/clients/${matchedClient.id}/hashtag-groups`);
}

export async function loadDashboardOverview() {
  return fetchJson<{ statistics: DashboardStatistics; dueTasks: DashboardTask[]; upcomingPosts: DashboardUpcomingPost[]; postsToday: DashboardTodayPost[]; agendaToday: AgendaEvent[]; clientSubmissions: DashboardSubmission[]; clientActivities: DashboardClientActivity[]; approvedPautas: DashboardApprovedPauta[] }>(`/api/dashboard/overview?${new URLSearchParams({ timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone })}`);
}

export async function dismissDashboardItem(itemType: "client_feedback" | "approved_pauta" | "client_submission", itemId: string) {
  return sendJson<{ ok: true }>("/api/dashboard/dismissals", {
    method: "POST",
    body: JSON.stringify({ itemType, itemId }),
  });
}

export async function loadDashboardNotes() {
  return fetchJson<{ items: DashboardNote[] }>("/api/dashboard/notes");
}

export async function createDashboardNote(input: { text: string; color: DashboardNoteColor; reminderDate?: string | null }) {
  return sendJson<{ note: DashboardNote }>("/api/dashboard/notes", { method: "POST", body: JSON.stringify(input) });
}

export async function updateDashboardNote(noteId: string, input: Partial<{ text: string; color: DashboardNoteColor; reminderDate: string | null }>) {
  return sendJson<{ note: DashboardNote }>(`/api/dashboard/notes/${noteId}`, { method: "PATCH", body: JSON.stringify(input) });
}

export async function deleteDashboardNote(noteId: string) {
  return sendJson<{ ok: true }>(`/api/dashboard/notes/${noteId}`, { method: "DELETE" });
}

export async function recordPortalContractAcceptance(slug: string, input: { sourceId: string; title: string; detail?: string }) {
  const account = await findPortalAccountBySlug(slug);
  return sendJson<{ ok: true }>(`/api/portal/accounts/${account.clientAccountId}/feedback-events`, { method: "POST", body: JSON.stringify({ sourceType: "contract", activityType: "contract_accepted", ...input }) });
}

export async function recordPublicProposalAcceptance(input: { sourceId: string; clientName: string; title: string; detail?: string }) {
  return sendJson<{ ok: true }>("/api/public/client-feedback-events", { method: "POST", body: JSON.stringify({ sourceType: "proposal", activityType: "proposal_accepted", ...input }) });
}

export async function loadAgendaEvents(from: string, to: string) { return fetchJson<{ items: AgendaEvent[] }>(`/api/agenda/events?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`); }
export async function loadCalendarOverview(from: string, to: string) { const response = await fetchJson<ApiCalendarResponse & { meta?: { totalEvents?: number } }>(`/api/calendar/overview?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`); return { ...response, events: response.events.map(mapCalendarEvent) }; }
export async function loadAdminClientCalendarBySlug(slug: string, from: string, to: string) { const client = await findAdminClientBySlug(slug); const response = await fetchJson<ApiCalendarResponse>(`/api/clients/${client.id}/calendar?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`); return { clientAccountId: client.id, events: response.events.map(mapCalendarEvent) }; }
export async function loadAdminKanbanActivitiesBySlug(slug: string) { const client = await findAdminClientBySlug(slug); return fetchJson<{ items: KanbanActivity[] }>(`/api/clients/${client.id}/activities`); }
export async function loadBrandBrainBySlug(slug: string) { const client = await findAdminClientBySlug(slug); return fetchJson<BrandBrainSnapshot>(`/api/clients/${client.id}/brand-brain`); }
export async function saveBrandBrainBySlug(slug: string, data: BrandBrain, summary?: string) { const client = await findAdminClientBySlug(slug); return sendJson<{ ok: true; pending: boolean; version?: number; revision?: BrandBrainRevision }>(`/api/clients/${client.id}/brand-brain`, { method: "PUT", body: JSON.stringify({ data, summary }) }); }
export async function decideBrandBrainRevisionBySlug(slug: string, revisionId: string, approved: boolean) { const client = await findAdminClientBySlug(slug); return sendJson<{ ok: true; status: string; version: number | null }>(`/api/clients/${client.id}/brand-brain/revisions/${revisionId}/decision`, { method: "POST", body: JSON.stringify({ approved }) }); }
export async function addBrandBrainCommentBySlug(slug: string, input: { commentText: string; revisionId?: string | null; sectionKey?: string; isInternal?: boolean }) { const client = await findAdminClientBySlug(slug); return sendJson<{ ok: true }>(`/api/clients/${client.id}/brand-brain/comments`, { method: "POST", body: JSON.stringify(input) }); }
export async function loadPortalBrandBrainBySlug(slug: string) { const account = await findPortalAccountBySlug(slug); return fetchJson<BrandBrainSnapshot>(`/api/clients/${account.clientAccountId}/brand-brain`); }
export async function savePortalBrandBrainBySlug(slug: string, data: BrandBrain, summary?: string) { const account = await findPortalAccountBySlug(slug); return sendJson<{ ok: true; pending: boolean; revision?: BrandBrainRevision }>(`/api/clients/${account.clientAccountId}/brand-brain`, { method: "PUT", body: JSON.stringify({ data, summary }) }); }
export async function addPortalBrandBrainCommentBySlug(slug: string, input: { commentText: string; revisionId?: string | null; sectionKey?: string }) { const account = await findPortalAccountBySlug(slug); return sendJson<{ ok: true }>(`/api/clients/${account.clientAccountId}/brand-brain/comments`, { method: "POST", body: JSON.stringify(input) }); }
export async function createAgendaEvent(input: { timeZone?: string; title: string; taskDescription?: string | null; startsAt: string; endsAt?: string | null; color: string; clientAccountId?: string | null; labelId?: string | null; recurrenceType?: AgendaRecurrence; repeatUntil?: string | null; meetLink?: string | null }) { return sendJson<{ ok: true; id: string }>("/api/agenda/events", { method: "POST", body: JSON.stringify({ ...input, timeZone: input.timeZone ?? Intl.DateTimeFormat().resolvedOptions().timeZone }) }); }
export async function updateAgendaEvent(eventId: string, input: Partial<{ timeZone: string; endsAt: string | null; title: string; taskDescription: string | null; startsAt: string; color: string; clientAccountId: string | null; labelId: string | null; recurrenceType: AgendaRecurrence; repeatUntil: string | null; meetLink: string | null; isCompleted: boolean }>) { const body = (input.startsAt ? { ...input, timeZone: input.timeZone ?? Intl.DateTimeFormat().resolvedOptions().timeZone } : input); return sendJson<{ ok: true }>(`/api/agenda/events/${eventId}`, { method: "PATCH", body: JSON.stringify(body) }); }
export async function listPortalAppointmentsBySlug(slug: string, from: string, to: string) {
  const account = await findPortalAccountBySlug(slug);
  return fetchJson<{ items: AgendaEvent[] }>(`/api/portal/accounts/${account.clientAccountId}/appointments?from=${from}&to=${to}`);
}
export async function deleteAgendaEvent(eventId: string) { return sendJson<{ ok: true }>(`/api/agenda/events/${eventId}`, { method: "DELETE" }); }
export async function loadAgendaLabels() { return fetchJson<{ items: AgendaLabel[] }>("/api/agenda/labels"); }
export async function createAgendaLabel(input: { name: string; color: string }) { return sendJson<{ ok: true; label: AgendaLabel }>("/api/agenda/labels", { method: "POST", body: JSON.stringify(input) }); }
export async function deleteAgendaLabel(labelId: string) { return sendJson<{ ok: true }>(`/api/agenda/labels/${labelId}`, { method: "DELETE" }); }
export async function createAdminHashtagGroupBySlug(slug: string, input: { name: string; hashtags: string[] }) {
  const matchedClient = await findAdminClientBySlug(slug);
  return sendJson<{ ok: true; group: HashtagGroup }>(`/api/clients/${matchedClient.id}/hashtag-groups`, { method: "POST", body: JSON.stringify(input) });
}
export async function deleteAdminHashtagGroupBySlug(slug: string, groupId: string) {
  const matchedClient = await findAdminClientBySlug(slug);
  return sendJson<{ ok: true }>(`/api/clients/${matchedClient.id}/hashtag-groups/${groupId}`, { method: "DELETE" });
}

export async function loadPublicApproval(token: string) {
  const response = await fetchWithTimeout(`${getApiBaseUrl()}/api/portal/approval/${token}`, { method: "GET" });
  if (!response.ok) {
    const payload = (await response.json().catch(() => null)) as { message?: string } | null;
    throw new Error(payload?.message ?? "Não foi possível abrir este link de aprovação.");
  }
  return response.json() as Promise<{ account: { name: string; locale?: string }; card: ApiBoardCard; approvalLink: ApiApprovalLink }>;
}

export async function submitPublicApproval(token: string, input: { approved: boolean; commentText?: string; requesterName?: string }) {
  const response = await fetchWithTimeout(`${getApiBaseUrl()}/api/portal/approval/${token}/decision`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(input),
  });
  if (!response.ok) {
    const payload = (await response.json().catch(() => null)) as { message?: string } | null;
    throw new Error(payload?.message ?? "Não foi possível registrar sua decisão.");
  }
  return response.json() as Promise<{ ok: true }>;
}

export async function uploadAdminMedia(file: File) {
  const headers = new Headers();
  const accessToken = getAccessToken();
  if (accessToken) headers.set("Authorization", `Bearer ${accessToken}`);

  return tracedUpload(file, `${getApiBaseUrl()}/api/uploads`, headers, fetchWithTimeout);
}

export async function uploadPortalMediaBySlug(slug: string, file: File) {
  const account = await findPortalAccountBySlug(slug);
  const headers = new Headers();
  const accessToken = getAccessToken();
  if (accessToken) headers.set("Authorization", `Bearer ${accessToken}`);
  const body = new FormData();
  body.set("file", file);
  const response = await fetchWithTimeout(`${getApiBaseUrl()}/api/portal/accounts/${account.clientAccountId}/uploads`, { method: "POST", headers, body });
  if (!response.ok) {
    if (response.status === 413) throw new Error("O arquivo excede o limite permitido para este formato.");
    const payload = (await response.json().catch(() => null)) as { message?: string } | null;
    throw new Error(payload?.message ?? "Não foi possível enviar o arquivo.");
  }
  return ((await response.json()) as { url: string }).url;
}

export async function createPortalPostBySlug(slug: string, input: { title: string; caption?: string | null; commentText?: string | null; artType: string; externalLinkUrl?: string | null; mediaUrls: string[] }) {
  const account = await findPortalAccountBySlug(slug);
  return sendJson<{ ok: true; card: ApiBoardCard }>(`/api/portal/accounts/${account.clientAccountId}/cards`, {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function updatePortalCardCaptionBySlug(slug: string, cardId: string, caption: string | null) {
  const account = await findPortalAccountBySlug(slug);
  return sendJson<{ ok: true; card: ApiBoardCard }>(`/api/portal/accounts/${account.clientAccountId}/cards/${cardId}/caption`, {
    method: "PATCH",
    body: JSON.stringify({ caption }),
  });
}

export async function updatePortalSuggestionBySlug(slug: string, cardId: string, input: { title: string; caption: string | null; externalLinkUrl: string | null }) {
  const account = await findPortalAccountBySlug(slug);
  return sendJson<{ ok: true; card: ApiBoardCard }>(`/api/portal/accounts/${account.clientAccountId}/cards/${cardId}/suggestion`, {
    method: "PATCH",
    body: JSON.stringify(input),
  });
}

export async function deletePortalSuggestionBySlug(slug: string, cardId: string) {
  const account = await findPortalAccountBySlug(slug);
  return sendJson<{ ok: true }>(`/api/portal/accounts/${account.clientAccountId}/cards/${cardId}/suggestion`, {
    method: "DELETE",
  });
}

export async function listPortalTagsBySlug(slug: string) {
  const account = await findPortalAccountBySlug(slug);
  return fetchJson<{ items: ClientTagDefinition[] }>(`/api/portal/accounts/${account.clientAccountId}/tags`);
}

export async function createPortalTagBySlug(slug: string, input: { name: string; color: string }) {
  const account = await findPortalAccountBySlug(slug);
  return sendJson<{ ok: true; tag: ClientTagDefinition }>(`/api/portal/accounts/${account.clientAccountId}/tags`, {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function updatePortalCardTagsBySlug(slug: string, cardId: string, tags: string[]) {
  const account = await findPortalAccountBySlug(slug);
  return sendJson<{ ok: true; card: ApiBoardCard }>(`/api/portal/accounts/${account.clientAccountId}/cards/${cardId}/tags`, {
    method: "PATCH",
    body: JSON.stringify({ tags }),
  });
}

export async function updateMyProfile(input: { avatarUrl: string | null }) {
  return sendJson<{ ok: true; user: { avatarUrl: string | null } }>("/api/auth/me", {
    method: "PATCH",
    body: JSON.stringify(input),
  });
}

export async function changeMyPassword(input: { currentPassword: string; newPassword: string }) {
  return sendJson<{ ok: true }>("/api/auth/change-password", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function resubmitAdminApprovalBySlug(slug: string, cardId: string, expectedApprovalRevision: number) {
  const client = await findAdminClientBySlug(slug);
  const result = await sendJson<{ ok: true; card: ApiBoardCard; approvalLink: ApiApprovalLink }>(
    `/api/clients/${client.id}/cards/${cardId}/resubmit-approval`,
    { method: "POST", body: JSON.stringify({ expectedApprovalRevision }) },
  );
  return { card: mapCard(result.card), approvalLink: result.approvalLink };
}

export type MetaPreflightResult = {
  clientAccountId: string; destinationId: string; destinationName: string | null; cardId: string | null;
  status: "safe" | "warning" | "blocked";
  checks: {
    destinationBelongsToClient: boolean; cardBelongsToClient: boolean | null;
    facebookAssetMatches: boolean | null; instagramAssetMatches: boolean | null;
    facebookAccessOk: boolean | null; instagramAccessOk: boolean | null;
    instagramLinkedToFacebook: boolean | null; noCrossClientCollision: boolean | null;
  };
  facebook: { savedId: string | null; savedName: string | null; liveId: string | null; liveName: string | null };
  instagram: { savedId: string | null; savedUsername: string | null; liveId: string | null; liveUsername: string | null };
  issues: { platform: string; code: string }[];
  collisions: { platform: string; assetId: string; clientAccountId: string; clientName: string; destinationId: string | null; destinationName: string | null }[];
};

export async function checkMetaDestination(clientAccountId: string, destinationId: string, cardId?: string) {
  const query = new URLSearchParams({ clientAccountId, destinationId });
  if (cardId) query.set("cardId", cardId);
  return fetchJson<MetaPreflightResult>(`/api/meta/preflight?${query}`);
}

export async function loadBillingSettings() { return fetchJson<{ signatureUrl: string | null }>("/api/billing/settings"); }
export async function removeReceiptSignature() { return sendJson<{ signatureUrl: null }>("/api/billing/settings/receipt-signature", { method: "DELETE" }); }
export async function uploadReceiptSignature(file: File) {
  const headers = new Headers();
  const token = getAccessToken();
  if (token) headers.set("Authorization", `Bearer ${token}`);
  const body = await createAdminUploadForm(file);
  const response = await fetchWithTimeout(`${getApiBaseUrl()}/api/uploads/receipt-signature`, { method: "POST", headers, body });
  const result = await response.json() as { signatureUrl: string; message?: string };
  if (!response.ok) throw new Error(result.message ?? "Não foi possível salvar a assinatura.");
  return result;
}

export async function generateCurrentRecurringInvoices() { return sendJson<{ period: string; created: number; skipped: number; failedSourceIds: string[]; busy: boolean }>("/api/invoices/recurring/generate", { method: "POST" }); }

export type RecurringAudit = {
  period: string; needsSourceReview: number;
  sources: Array<{ clientAccountId: string | null; clientName: string; suggestedSourceId: string; confirmedSourceIds: string[];
    candidates: Array<{ id: string; number: number; title: string; issueDate: string; dueDate: string; legacy: boolean }> }>;
  instances: Array<{ id: string; number: number; clientName: string; title: string; sourceId: string; period: string;
    issueDate: string; dueDate: string; expectedTitle: string | null; expectedDueDate: string | null; problems: string[] }>;
};
export async function loadRecurringAudit() { return fetchJson<RecurringAudit>("/api/invoices/recurring/audit"); }
export async function confirmInvoiceRecurringSource(invoiceId: string) { return sendJson<{ invoice: BillingInvoice }>(`/api/invoices/${invoiceId}/recurring-source`, { method: "POST" }); }

// Seasonal radar contracts keep persistent IDs separate from transient provider references.
export type SeasonalOccurrence = {
  id: string; opportunityId: string | null; occurrenceId: string | null;
  title: string; description: string; categoryCode: string; origin: string;
  scope: "global" | "countries"; countryCodes: string[]; date: string; year: number;
  externalSource: string | null; externalReference: string | null;
  regionalScope: { nationwide: boolean; subdivisions: string[] } | null;
  daysUntil: number; relatedClients: Array<{ id: string; name: string; slug: string }>;
};
export type SeasonalMonitor = { countryCode: string; active: boolean; createdAt: string; updatedAt: string };
export type EditorialMarket = SeasonalMonitor & { confirmedByUserId: string };
export type SeasonalRadarResult = {
  items: SeasonalOccurrence[]; total: number; offset: number; limit: number; hasMore: boolean; today: string;
  warnings: Array<{ countryCode: string; year: number; message: string }>;
};
export function loadSeasonalCountries() { return fetchJson<{ countryCodes: string[] }>("/api/seasonal/countries"); }
export function loadSeasonalMonitor() { return fetchJson<{ items: SeasonalMonitor[]; today: string }>("/api/seasonal/monitored-countries"); }
export function setSeasonalMonitor(countryCode: string, active: boolean) {
  return sendJson("/api/seasonal/monitored-countries/" + encodeURIComponent(countryCode), { method: "PUT", body: JSON.stringify({ active }) });
}
export function loadSeasonalCategories() { return fetchJson<{ items: Array<{ code: string; label: string }> }>("/api/seasonal/categories"); }
export function loadEditorialMarkets(clientId: string) {
  return fetchJson<{ items: EditorialMarket[] }>(`/api/clients/${encodeURIComponent(clientId)}/editorial-markets`);
}
export function confirmEditorialMarkets(clientId: string, countryCodes: string[]) {
  return sendJson(`/api/clients/${encodeURIComponent(clientId)}/editorial-markets`, { method: "PUT", body: JSON.stringify({ countryCodes, confirmed: true }) });
}
export function loadSeasonalRadar(input: { from: string; to: string; countryCode?: string; categoryCode?: string; clientId?: string; offset?: number; limit?: number }) {
  const query = new URLSearchParams();
  Object.entries(input).forEach(([key, value]) => { if (value !== undefined && value !== "") query.set(key, String(value)); });
  return fetchJson<SeasonalRadarResult>(`/api/seasonal/radar?${query}`);
}
export function createSeasonalOpportunity(input: {
  title: string; description: string; categoryCode: string; origin: string; scope: "global" | "countries"; countryCodes: string[];
  occurrences: Array<{ date: string; countryCodes?: string[] }>;
}) { return sendJson<{ id: string }>("/api/seasonal/opportunities", { method: "POST", body: JSON.stringify(input) }); }

export function loadCalendarContext() { return fetchJson<{ timeZone: string; today: string }>("/api/calendar/context"); }

// Functional briefs: legacy records remain read-only; new instances carry frozen forms.
export type BriefField = { id:string; type:"short"|"long"|"choice"|"checklist"|"dropdown"|"number"|"date"|"link"|"scale"|"file"; label:string; help:string; required:boolean; options:string[]; validation:{min?:number;max?:number;maxLength?:number;maxFiles?:number} };
export type BriefForm = { title:string;introduction:string;category:string;locale:"pt"|"en"|"es"|"it"|"sv";fields:BriefField[] };
export type BriefTemplate = {id:string;name:string;description:string;version:number;status:"active"|"archived";form:BriefForm};
export type BriefInstance = {id:string;clientAccountId:string|null;templateId:string|null;templateVersion:number|null;form:BriefForm;status:"draft"|"sent"|"answered"|"reopened"|"archived";version:number;sentAt:string|null;createdAt:string;updatedAt:string};
export type BriefDetail = {brief:BriefInstance;response:null|{id:string;status:"draft"|"submitted";version:number;answers:Record<string,unknown>;respondentUserId:string|null;submittedAt:string|null;updatedAt:string};revisions:{id:string;revision:number;answers:Record<string,unknown>;submittedByUserId:string|null;submittedAt:string}[];attachments:{id:string;fieldId:string;name:string;contentType:string;size:number}[];events:{id:string;action:string;actorUserId:string|null;revision:number|null;createdAt:string}[]};
export const listBriefTemplates = ()=>fetchJson<{items:BriefTemplate[]}>("/api/briefs/templates");
export const saveBriefTemplate = (input:{id?:string;name:string;description:string;form:BriefForm;expectedVersion?:number},id?:string)=>sendJson<{template:BriefTemplate}>(`/api/briefs/templates${id?`/${id}`:""}`,{method:id?"PATCH":"POST",body:JSON.stringify(input)});
export const archiveBriefTemplate = (template:BriefTemplate)=>sendJson<{template:BriefTemplate}>(`/api/briefs/templates/${template.id}/archive`,{method:"POST",body:JSON.stringify({expectedVersion:template.version})});
export const listBriefInstances = ()=>fetchJson<{items:BriefInstance[]}>("/api/briefs");
export const getBriefDetail = (id:string)=>fetchJson<BriefDetail>(`/api/briefs/${id}`);
export const saveBriefInstance = (input:{id?:string;clientAccountId:string|null;templateId?:string|null;templateVersion?:number|null;form:BriefForm;expectedVersion?:number},id?:string)=>sendJson<BriefDetail>(`/api/briefs${id?`/${id}`:""}`,{method:id?"PATCH":"POST",body:JSON.stringify(input)});
export const changeBriefStatus = (brief:BriefInstance,action:"send"|"reopen"|"archive")=>sendJson<BriefDetail>(`/api/briefs/${brief.id}/${action}`,{method:"POST",body:JSON.stringify({expectedVersion:brief.version})});
export async function briefPortalBase(slug:string){const account=await findPortalAccountBySlug(slug);return `/api/portal/accounts/${account.clientAccountId}/briefs`;}
export const listPortalBriefs = (base:string)=>fetchJson<{items:BriefInstance[]}>(base);
export const getPortalBrief = (base:string,id:string)=>fetchJson<BriefDetail>(`${base}/${id}`);
export const savePortalBriefResponse = (base:string,detail:BriefDetail,answers:Record<string,unknown>,idempotencyKey?:string)=>sendJson<BriefDetail>(`${base}/${detail.brief.id}/${idempotencyKey?"submit":"response"}`,{method:idempotencyKey?"POST":"PUT",body:JSON.stringify({expectedVersion:detail.response!.version,answers,...(idempotencyKey?{idempotencyKey}:{})})});
export async function uploadBriefAttachment(base:string,detail:BriefDetail,fieldId:string,file:File){const data=new FormData();data.append("file",file);return sendJson<BriefDetail>(`${base}/${detail.brief.id}/fields/${fieldId}/attachments`,{method:"POST",headers:{"x-brief-response-version":String(detail.response!.version)},body:data});}
export async function downloadBriefAttachment(base:string,id:string,attachment:BriefDetail["attachments"][number]){const response=await fetch(`${getApiBaseUrl()}${base}/${id}/attachments/${attachment.id}`,{headers:{Authorization:`Bearer ${getAccessToken()}`}});if(!response.ok)throw new Error("Não foi possível baixar o anexo.");const url=URL.createObjectURL(await response.blob());const a=document.createElement("a");a.href=url;a.download=attachment.name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}

// Radar review reads are separate from the Dashboard overview; detail is fetched on demand.
export type RadarSuggestionSummary = { id: string; clientAccountId: string; clientName: string; title: string; contentType: string; pillar: string | null; alignmentScore: number | null; sourceTitle: string; sourceDate: string | null; createdAt: string };
export type RadarSuggestionDetail = RadarSuggestionSummary & { concept: string; hook: string; description: string; objective: string; rationale: string; cta: string | null; captionSuggestion: string | null; sourceUrl: string | null; sourceSummary?: string | null; radarName: string; basedOn: string[] };
export type RadarSuggestionsPage = { items: RadarSuggestionSummary[]; total: number; hasMore: boolean; limit: number; offset: number };
export function loadRadarSuggestions(offset = 0) { return fetchJson<RadarSuggestionsPage>(`/api/radar-suggestions?limit=3&offset=${offset}`); }
export function loadRadarSuggestion(clientId: string, id: string) { return fetchJson<{ suggestion: RadarSuggestionDetail }>(`/api/clients/${encodeURIComponent(clientId)}/radar-suggestions/${encodeURIComponent(id)}`); }
export function resolveRadarSuggestion(clientId: string, id: string, action: "accept" | "dismiss") { return sendJson<{ status: "accepted" | "dismissed"; created: boolean; pauta?: { id: string; status: string } }>(`/api/clients/${encodeURIComponent(clientId)}/radar-suggestions/${encodeURIComponent(id)}/${action}`, { method: "POST" }); }

export type BrandBrainAiAnalysis = { alignmentScore: number; approvalPrediction: "high" | "medium" | "low"; mainPillar: string | null; tone: "aligned" | "partial" | "misaligned"; toneReason: string; audienceFit: string; strengths: string[]; warnings: string[]; recommendation: string; basedOn: string[] };
export type BrandBrainAiIdea = { temporaryId: string; title: string; concept: string; hook: string; description: string; format: string; pillar: string | null; objective: string; rationale: string; cta: string | null; contentSuggestion: string | null; alignmentScore: number; basedOn: string[] };
export type BrandBrainAiGenerateInput = { objective: "engagement" | "authority" | "education" | "conversion" | "relationship" | "institutional" | "other"; quantity: 3 | 5 | 10; format?: "free" | "post" | "carousel" | "reel" | "story" | "article"; topic?: string; notes?: string };
export type BrandBrainAiDirection = "educational" | "commercial" | "human" | "direct" | "sophisticated" | "custom";
export async function loadBrandBrainAiContextBySlug(slug: string) {
  const client = await findAdminClientBySlug(slug);
  return fetchJson<{ enabled: boolean; reason: string | null; completion: number; contextHash: string; contextVersion: string }>(`/api/clients/${client.id}/brand-brain-ai/context`);
}
async function brandBrainAiAction<T>(slug: string, action: "analyze" | "generate" | "refine", input: unknown) {
  const client = await findAdminClientBySlug(slug);
  return sendJson<T>(`/api/clients/${client.id}/brand-brain-ai/${action}`, { method: "POST", body: JSON.stringify(input) }, 130_000);
}
export const analyzePautaWithBrandBrain = (slug: string, input: { title: string; description?: string; caption?: string; contentType?: string }) => brandBrainAiAction<BrandBrainAiAnalysis>(slug, "analyze", input);
export const generatePautasWithBrandBrain = (slug: string, input: BrandBrainAiGenerateInput) => brandBrainAiAction<{ ideas: BrandBrainAiIdea[] }>(slug, "generate", input);
export const refinePautaWithBrandBrain = (slug: string, input: { idea: BrandBrainAiIdea; direction: BrandBrainAiDirection; customDirection?: string }) => brandBrainAiAction<BrandBrainAiIdea>(slug, "refine", input);

export async function analyzeAdminReport(clientAccountId: string, reportId: string, snapshot: Omit<ClientReport, "id" | "clientAccountId" | "metaDestinationName" | "status" | "publishedAt" | "createdAt" | "updatedAt">) {
  return sendReportAiJson<import("./reportAnalysis").ReportAnalysisResult>(`/api/clients/${encodeURIComponent(clientAccountId)}/reports/${encodeURIComponent(reportId)}/ai-analysis`, { method: "POST", body: JSON.stringify({ snapshot }) }, REPORT_AI_BROWSER_TIMEOUT_MS);
}

export type InternalApprovalReviewer = Pick<ManagedUser, "id" | "fullName" | "email" | "globalRole">;
export type InternalApprovalRecord = { id: string; cardId: string; clientSlug: string; cardTitle: string; recipients: string[]; requestedByUserId: string | null; commentId: string | null; message: string; createdAt: string };

export async function listInternalApprovalReviewersBySlug(slug: string) {
  const client = await findAdminClientBySlug(slug);
  return fetchJson<{ items: InternalApprovalReviewer[] }>(`/api/clients/${client.id}/internal-approval-reviewers`);
}

export async function sendInternalApprovalBySlug(slug: string, cardId: string, recipientIds: string[], message: string) {
  const client = await findAdminClientBySlug(slug);
  return sendJson<{ ok: true; recipientIds: string[]; commentId: string }>(`/api/clients/${client.id}/cards/${cardId}/internal-approvals`, {
    method: "POST", body: JSON.stringify({ recipientIds, message }),
  });
}

export async function listInternalApprovalInbox() {
  return fetchJson<{ items: InternalApprovalRecord[] }>("/api/internal-approvals/inbox");
}

export async function sendAdminPautaForApprovalBySlug(slug: string, ideaId: string) {
  const client = await findAdminClientBySlug(slug);
  return sendJson<{card:ApiBoardCard;created:boolean}>(`/api/clients/${client.id}/workspace-drawer/pauta-ideas/${encodeURIComponent(ideaId)}/send`, {method:"POST",body:"{}"});
}

export type BriefRecoveryPreview = {
  eligible:boolean; blockers:string[]; previewToken:string|null; revision:number;
  currentTitle:string;currentCaption:string|null;currentBrief:EditorialBriefData|null; recoverableBrief:EditorialBriefData|null;
  additions:EditorialBriefData; bankAdditions:EditorialBriefData;
  divergences:Array<{field:string;pauta:unknown;current:unknown;original:string}>;
  unavailable:string[];
  effects:{activeLinksToInvalidate:number;newRevision:number;requiresNewApproval:boolean};
};
export async function previewAdminBriefRecovery(slug:string,cardId:string) {
  const client=await findAdminClientBySlug(slug);
  return fetchJson<BriefRecoveryPreview>(`/api/clients/${client.id}/cards/${encodeURIComponent(cardId)}/editorial-brief-recovery/preview`);
}
export async function applyAdminBriefRecovery(slug:string,cardId:string,previewToken:string) {
  const client=await findAdminClientBySlug(slug);
  return sendJson<{applied:boolean;alreadyApplied:boolean;card:ApiBoardCard}>(`/api/clients/${client.id}/cards/${encodeURIComponent(cardId)}/editorial-brief-recovery`,{method:"POST",body:JSON.stringify({previewToken,confirm:true})});
}

export type CardTransferOperation = { createdAt?:string; operationKey:string; sourceCardId:string; sourceClientId:string; targetClientId:string; columnId:string|null; mode:"copy"|"move"; status:"pending"|"completed"|"cancelled"; destinationCardId:string|null };
export async function loadCardTransfers(slug:string) {
  const client=await findAdminClientBySlug(slug);
  return fetchJson<{items:CardTransferOperation[]}>(`/api/clients/${client.id}/card-transfers`);
}
export async function runCardTransfer(slug:string, operation:Pick<CardTransferOperation,"operationKey"|"sourceCardId"|"targetClientId"|"columnId"|"mode">, action:"reserve"|"execute"|"cancel") {
  const client=await findAdminClientBySlug(slug);
  return sendJson<{ok:true;operation:CardTransferOperation}>(`/api/clients/${client.id}/card-transfers/${action}`,{method:"POST",body:JSON.stringify(operation)});
}

// Reports never retry a paid POST, including failures from an intermediary proxy.
const reportTimeoutMessage = 'O tempo de espera terminou. O servidor pode ainda estar processando; aguarde antes de regenerar. Nenhuma tentativa foi reenviada automaticamente.';
async function sendReportAiJson<T>(path: string, init: RequestInit, timeoutMs: number): Promise<T> {
  try {
    return await sendJson<T>(path, init, timeoutMs, (status, payload) => {
      if (payload?.code === 'ai_authentication') return 'A IA não conseguiu autenticar a configuração do serviço. Peça à administração para verificar a integração.';
      if (status === 401 || status === 403) return 'Sua sessão não tem autorização para esta análise. Entre novamente ou verifique seu acesso.';
      if (status === 429) return 'O limite de uso da IA foi atingido. Aguarde e, se persistir, peça à administração para verificar a quota.';
      if (status === 504 || status === 408) return reportTimeoutMessage;
      if (['disabled', 'missing_key', 'ai_busy'].includes(payload?.code ?? '')) return payload!.message ?? 'A IA não está disponível para esta solicitação.';
      if (status >= 500) return payload?.code && ['incomplete', 'refusal', 'parse_error', 'schema_validation_error', 'evidence_validation_error'].includes(payload.code)
        ? payload.message ?? 'A resposta da IA não pôde ser validada. As observações foram preservadas.'
        : 'O serviço de IA ou a conexão com o servidor está indisponível. Nenhuma nova tentativa foi feita automaticamente.';
      return payload?.message ?? 'Não foi possível solicitar a análise. Verifique os dados do relatório.';
    });
  } catch (error) {
    if (error instanceof ApiRequestTimeoutError) throw new ApiRequestTimeoutError(reportTimeoutMessage);
    if (error instanceof SyntaxError) throw new Error('O servidor retornou uma resposta inválida. A prévia anterior e as observações foram preservadas.');
    if (error instanceof TypeError) throw new Error('Não foi possível conectar ao servidor. Aguarde antes de regenerar; nenhuma tentativa foi reenviada automaticamente.');
    throw error;
  }
}
