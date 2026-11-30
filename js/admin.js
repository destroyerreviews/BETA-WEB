(() => {
  "use strict";

  const root = document.querySelector("[data-admin-root]");
  if (!root) return;

  const stateNodes = [...root.querySelectorAll("[data-admin-state]")];
  const adminEmail = root.querySelector("[data-admin-email]");
  const errorMessage = root.querySelector("[data-admin-error-message]");
  const retryButton = root.querySelector("[data-admin-retry]");
  const dataLoading = root.querySelector("[data-admin-data-loading]");
  const dataError = root.querySelector("[data-admin-data-error]");
  const dataRetryButton = root.querySelector("[data-admin-data-retry]");
  const dashboard = root.querySelector("[data-admin-dashboard]");
  const summaryNode = root.querySelector("[data-admin-summary]");
  const attentionNode = root.querySelector("[data-admin-attention]");
  const ordersList = root.querySelector("[data-admin-orders-list]");
  const ordersCount = root.querySelector("[data-admin-orders-count]");
  const filtersForm = root.querySelector("[data-admin-filters]");
  const searchInput = root.querySelector("[data-admin-search]");
  const filterInputs = [...root.querySelectorAll("[data-admin-filter]")];
  const partialWarning = root.querySelector("[data-admin-partial-warning]");
  const reviewsCount = root.querySelector("[data-admin-reviews-count]");
  const reviewsMetrics = root.querySelector("[data-admin-reviews-metrics]");
  const reviewsFiltersForm = root.querySelector("[data-admin-reviews-filters]");
  const reviewsSearchInput = root.querySelector("[data-admin-reviews-search]");
  const reviewsFilterInputs = [...root.querySelectorAll("[data-admin-reviews-filter]")];
  const reviewsStatusInput = root.querySelector('[data-admin-reviews-filter="status"]');
  const reviewsRatingFilter = root.querySelector("[data-admin-reviews-rating-filter]");
  const reviewsMediaFilter = root.querySelector("[data-admin-reviews-media-filter]");
  const reviewsWarning = root.querySelector("[data-admin-reviews-warning]");
  const reviewsList = root.querySelector("[data-admin-reviews-list]");
  const orderDialog = root.querySelector("[data-admin-order-dialog]");
  const orderDialogTitle = root.querySelector("[data-admin-order-dialog-title]");
  const orderDialogStatus = root.querySelector("[data-admin-order-dialog-status]");
  const orderDialogBody = root.querySelector("[data-admin-order-dialog-body]");
  const orderDialogClose = root.querySelector("[data-admin-order-dialog-close]");
  const copyFeedback = root.querySelector("[data-admin-copy-feedback]");
  const dialogCopyRef = root.querySelector("[data-admin-dialog-copy-ref]");
  const reviewDialog = root.querySelector("[data-admin-review-dialog]");
  const reviewDialogTitle = root.querySelector("[data-admin-review-dialog-title]");
  const reviewDialogStatus = root.querySelector("[data-admin-review-dialog-status]");
  const reviewDialogBody = root.querySelector("[data-admin-review-dialog-body]");
  const reviewDialogClose = root.querySelector("[data-admin-review-dialog-close]");
  const reviewCopyRef = root.querySelector("[data-admin-review-copy-ref]");
  const reviewCopyFeedback = root.querySelector("[data-admin-review-copy-feedback]");
  const reviewPrepareDialog = root.querySelector("[data-admin-review-prepare-dialog]");
  const reviewPrepareDialogTitle = root.querySelector("[data-admin-review-prepare-dialog-title]");
  const reviewPrepareDialogStatus = root.querySelector("[data-admin-review-prepare-dialog-status]");
  const reviewPrepareDialogClose = root.querySelector("[data-admin-review-prepare-dialog-close]");
  const reviewPrepareForm = root.querySelector("[data-admin-review-prepare-form]");
  const reviewPrepareOrder = root.querySelector("[data-admin-review-prepare-order]");
  const reviewPrepareNumber = root.querySelector("[data-admin-review-prepare-number]");
  const reviewPrepareCurrentStatus = root.querySelector("[data-admin-review-prepare-current-status]");
  const reviewPrepareText = root.querySelector("[data-admin-review-prepare-text]");
  const reviewPrepareNotes = root.querySelector("[data-admin-review-prepare-notes]");
  const reviewPrepareFeedback = root.querySelector("[data-admin-review-prepare-feedback]");
  const reviewPrepareCancel = root.querySelector("[data-admin-review-prepare-cancel]");
  const reviewPrepareSave = root.querySelector("[data-admin-review-prepare-save]");
  const reviewEditDialog = root.querySelector("[data-admin-review-edit-dialog]");
  const reviewEditDialogTitle = root.querySelector("[data-admin-review-edit-dialog-title]");
  const reviewEditDialogStatus = root.querySelector("[data-admin-review-edit-dialog-status]");
  const reviewEditDialogClose = root.querySelector("[data-admin-review-edit-dialog-close]");
  const reviewEditForm = root.querySelector("[data-admin-review-edit-form]");
  const reviewEditOrder = root.querySelector("[data-admin-review-edit-order]");
  const reviewEditNumber = root.querySelector("[data-admin-review-edit-number]");
  const reviewEditCurrentStatus = root.querySelector("[data-admin-review-edit-current-status]");
  const reviewEditText = root.querySelector("[data-admin-review-edit-text]");
  const reviewEditNotes = root.querySelector("[data-admin-review-edit-notes]");
  const reviewEditFeedback = root.querySelector("[data-admin-review-edit-feedback]");
  const reviewEditCancel = root.querySelector("[data-admin-review-edit-cancel]");
  const reviewEditSave = root.querySelector("[data-admin-review-edit-save]");
  const reviewCompleteDialog = root.querySelector("[data-admin-review-complete-dialog]");
  const reviewCompleteDialogClose = root.querySelector("[data-admin-review-complete-dialog-close]");
  const reviewCompleteForm = root.querySelector("[data-admin-review-complete-form]");
  const reviewCompleteOrder = root.querySelector("[data-admin-review-complete-order]");
  const reviewCompleteNumber = root.querySelector("[data-admin-review-complete-number]");
  const reviewCompleteSource = root.querySelector("[data-admin-review-complete-source]");
  const reviewCompleteCurrentStatus = root.querySelector("[data-admin-review-complete-current-status]");
  const reviewCompleteFeedback = root.querySelector("[data-admin-review-complete-feedback]");
  const reviewCompleteCancel = root.querySelector("[data-admin-review-complete-cancel]");
  const reviewCompleteSave = root.querySelector("[data-admin-review-complete-save]");
  const imageLightbox = root.querySelector("[data-admin-image-lightbox]");
  const imageLightboxImage = root.querySelector("[data-admin-image-lightbox-image]");
  const imageLightboxName = root.querySelector("[data-admin-image-lightbox-name]");
  const imageLightboxClose = root.querySelector("[data-admin-image-lightbox-close]");
  const navButtons = [...root.querySelectorAll("[data-admin-view-target]")];
  const viewNodes = [...root.querySelectorAll("[data-admin-view]")];
  const viewTitle = root.querySelector("[data-admin-view-title]");
  const viewDescription = root.querySelector("[data-admin-view-description]");
  const viewMeta = root.querySelector("[data-admin-view-meta]");
  const summaryShortcut = root.querySelector("[data-admin-summary-shortcut]");
  const freeTrialsCount = root.querySelector("[data-free-trials-count]");
  const freeTrialsMetrics = root.querySelector("[data-free-trials-metrics]");
  const freeTrialsFilters = root.querySelector("[data-free-trials-filters]");
  const freeTrialsSearch = root.querySelector("[data-free-trials-search]");
  const freeTrialsStatus = root.querySelector("[data-free-trials-status]");
  const freeTrialsError = root.querySelector("[data-free-trials-error]");
  const freeTrialsList = root.querySelector("[data-free-trials-list]");
  const freeTrialDialog = root.querySelector("[data-free-trial-dialog]");
  const freeTrialDialogTitle = root.querySelector("[data-free-trial-dialog-title]");
  const freeTrialDialogStatus = root.querySelector("[data-free-trial-dialog-status]");
  const freeTrialDialogBody = root.querySelector("[data-free-trial-dialog-body]");
  const freeTrialDialogClose = root.querySelector("[data-free-trial-dialog-close]");
  const freeTrialCopyRef = root.querySelector("[data-free-trial-copy-ref]");
  const freeTrialCopyFeedback = root.querySelector("[data-free-trial-copy-feedback]");
  const freeTrialStatusDialog = root.querySelector("[data-free-trial-status-dialog]");
  const freeTrialStatusDialogClose = root.querySelector("[data-free-trial-status-dialog-close]");
  const freeTrialStatusForm = root.querySelector("[data-free-trial-status-form]");
  const freeTrialStatusRef = root.querySelector("[data-free-trial-status-ref]");
  const freeTrialStatusCurrent = root.querySelector("[data-free-trial-status-current]");
  const freeTrialStatusMapsRow = root.querySelector("[data-free-trial-status-maps-row]");
  const freeTrialStatusMaps = root.querySelector("[data-free-trial-status-maps]");
  const freeTrialStatusClientNote = root.querySelector("[data-free-trial-status-client-note]");
  const freeTrialStatusReviewText = root.querySelector("[data-free-trial-status-review-text]");
  const freeTrialReviewRequirement = root.querySelector("[data-free-trial-review-requirement]");
  const freeTrialStatusFeedback = root.querySelector("[data-free-trial-status-feedback]");
  const freeTrialStatusCancel = root.querySelector("[data-free-trial-status-cancel]");
  const freeTrialStatusSave = root.querySelector("[data-free-trial-status-save]");
  const freeTrialStatusToast = root.querySelector("[data-free-trial-status-toast]");
  const clientsCount = root.querySelector("[data-admin-clients-count]");
  const clientsMetrics = root.querySelector("[data-admin-clients-metrics]");
  const clientsFiltersForm = root.querySelector("[data-admin-clients-filters]");
  const clientsSearchInput = root.querySelector("[data-admin-clients-search]");
  const clientsFeedback = root.querySelector("[data-admin-clients-feedback]");
  const clientsList = root.querySelector("[data-admin-clients-list]");
  const clientsLoadMore = root.querySelector("[data-admin-clients-load-more]");
  const clientDialog = root.querySelector("[data-admin-client-dialog]");
  const clientDialogTitle = root.querySelector("[data-admin-client-dialog-title]");
  const clientDialogStatus = root.querySelector("[data-admin-client-dialog-status]");
  const clientDialogBody = root.querySelector("[data-admin-client-dialog-body]");
  const clientDialogClose = root.querySelector("[data-admin-client-dialog-close]");
  const clientCopyFeedback = root.querySelector("[data-admin-client-copy-feedback]");
  const supportNavCount = root.querySelector("[data-admin-support-nav-count]");
  const supportOverview = root.querySelector("[data-admin-support-overview]");
  const supportFiltersForm = root.querySelector("[data-admin-support-filters]");
  const supportSearchInput = root.querySelector("[data-admin-support-search]");
  const supportStatusButtons = [...root.querySelectorAll("[data-admin-support-status]")];
  const supportRefreshButton = root.querySelector("[data-admin-support-refresh]");
  const supportFeedback = root.querySelector("[data-admin-support-feedback]");
  const supportListCount = root.querySelector("[data-admin-support-list-count]");
  const supportList = root.querySelector("[data-admin-support-list]");
  const supportDetail = root.querySelector("[data-admin-support-detail]");
  const REVIEW_MEDIA_BUCKET = "review-media";
  const SIGNED_MEDIA_TTL_SECONDS = 600;

  const adminState = {
    session: null,
    accessGranted: false,
    dataReady: false,
    orders: [],
    items: [],
    reviews: [],
    media: [],
    viewOrders: [],
    viewReviews: [],
    freeTrialRequests: [],
    viewFreeTrialRequests: [],
    clientsOverview: null,
    clients: [],
    clientsInitialized: false,
    clientsOverviewLoading: false,
    clientsListLoading: false,
    clientsDetailLoading: false,
    clientsOverviewError: "",
    clientsListError: "",
    clientsDetailError: "",
    clientSearch: "",
    clientsCursorActivityAt: null,
    clientsCursorUserId: null,
    clientsHasMore: false,
    clientsSearchTimer: null,
    clientsOverviewRequest: 0,
    clientsListRequest: 0,
    clientsDetailRequest: 0,
    partialErrors: {},
    filters: {
      search: "",
      status: "",
      payment: "",
      mode: "",
    },
    reviewFilters: {
      search: "",
      source: "",
      status: "",
      rating: "",
      media: "",
    },
    freeTrialFilters: {
      search: "",
      status: "",
    },
    activeView: "summary",
    activeOrderId: "",
    activeReviewId: "",
    activePreparationReviewId: "",
    preparationOrigin: "",
    preparationSaving: false,
    activeClientEditReviewId: "",
    clientEditOrigin: "",
    clientEditSaving: false,
    activeCompletionReviewId: "",
    completionOrigin: "",
    completionSaving: false,
    activeFreeTrialId: "",
    activeFreeTrialStatusId: "",
    freeTrialStatusOrigin: "",
    freeTrialStatusSaving: false,
    freeTrialStatusToastTimer: null,
    activeClientUserId: "",
    activeClientDetail: null,
    supportOverview: null,
    supportThreads: [],
    supportMessages: [],
    supportInitialized: false,
    supportOverviewLoading: false,
    supportListLoading: false,
    supportMessagesLoading: false,
    supportOverviewError: "",
    supportListError: "",
    supportDetailError: "",
    supportFilters: {
      status: "",
      search: "",
    },
    activeSupportThreadId: "",
    activeSupportThread: null,
    supportDraft: "",
    supportReplyRequestId: "",
    supportAction: "",
    supportSearchTimer: null,
    supportFeedbackTimer: null,
    supportOverviewRequest: 0,
    supportListRequest: 0,
    supportMessagesRequest: 0,
    copyFeedbackTimer: null,
    mediaGalleryStates: new Map(),
    mediaExpiryTimers: new Map(),
    activeLightboxReviewId: "",
  };

  const viewConfig = {
    summary: {
      title: "Resumen operativo",
      description: "Métricas y acciones que requieren atención.",
      meta: "Datos actuales",
    },
    orders: {
      title: "Pedidos",
      description: "Consulta, filtra y abre el detalle de cada pedido.",
      meta: "Más recientes primero",
    },
    reviews: {
      title: "Reseñas",
      description: "Textos y valoraciones asociados a pedidos.",
      meta: "Más recientes primero",
    },
    trials: {
      title: "Pruebas gratuitas",
      description: "Solicitudes recibidas desde la web.",
      meta: "Más recientes primero",
    },
    support: {
      title: "Soporte",
      description: "Conversaciones de soporte abiertas desde el panel cliente.",
      meta: "Ticket y chat asíncrono",
    },
    clients: {
      title: "Clientes",
      description: "Consulta clientes y su actividad con identidad unificada por cuenta.",
      meta: "Última actividad primero",
    },
  };

  const orderStatusLabels = {
    pending: "Pendiente",
    review: "En revisión",
    in_progress: "En preparación",
    completed: "Completado",
    cancelled: "Cancelado",
  };

  const paymentStatusLabels = {
    unpaid: "Pago pendiente",
    pending: "Pago en proceso",
    paid: "Pagado",
    failed: "Pago fallido",
    refunded: "Reembolsado",
  };

  const reviewStatusLabels = {
    awaiting_client: "Esperando cliente",
    draft: "Borrador",
    submitted: "Personalización enviada",
    awaiting_team: "Pendiente de equipo",
    prepared: "Preparada",
    approved: "Aprobada",
    completed: "Completada",
  };

  const reviewStatusOrder = [
    "awaiting_client",
    "draft",
    "submitted",
    "awaiting_team",
    "prepared",
    "approved",
    "completed",
  ];

  const freeTrialStatusLabels = {
    pending: "Pendiente",
    review: "En revisión",
    active: "En proceso",
    completed: "Completada",
  };
  const validFreeTrialStatuses = new Set(Object.keys(freeTrialStatusLabels));

  const supportStatusLabels = {
    waiting_support: "En espera de soporte",
    waiting_customer: "Esperando cliente",
    closed: "Cerrada",
  };

  const supportStatusTones = {
    waiting_support: "warning",
    waiting_customer: "info",
    closed: "closed",
  };

  const validSupportStatuses = new Set(Object.keys(supportStatusLabels));

  const customerOrderStatusLabels = {
    pending: "Pendiente",
    review: "En revisión",
    in_progress: "En proceso",
    completed: "Completado",
    cancelled: "Cancelado",
  };

  const customerPaymentStatusLabels = {
    unpaid: "Sin pagar",
    pending: "Pendiente según registro",
    paid: "Pagado según registro",
    failed: "Fallido",
    refunded: "Reembolsado",
  };

  const customerActivityLabels = {
    profile: "Perfil",
    order: "Pedido",
    review: "Reseña",
    free_trial: "Prueba gratuita",
    support: "Soporte",
    unknown: "Registro",
  };

  const getSupabaseClient = () => window.DestroyerSupabase?.client || null;

  const escapeHtml = (value) => `${value ?? ""}`.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#039;",
  })[character]);

  const normalizeSearch = (value) => `${value ?? ""}`
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

  const shortRef = (id) => `#${`${id || ""}`.replaceAll("-", "").slice(0, 8).toUpperCase() || "PEDIDO"}`;
  const shortFreeTrialRef = (id) => `#PT-${`${id || ""}`.replaceAll("-", "").slice(0, 8).toUpperCase() || "SOLICITUD"}`;

  const formatDate = (value, includeTime = false) => {
    if (!value) return "Sin fecha";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "Sin fecha";
    return new Intl.DateTimeFormat("es-ES", includeTime
      ? { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }
      : { day: "2-digit", month: "short", year: "numeric" }).format(date);
  };

  const formatMoney = (cents, currency = "EUR") => new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: currency || "EUR",
  }).format((Number(cents) || 0) / 100);

  const pluralize = (value, singular, plural) => `${value} ${value === 1 ? singular : plural}`;

  const createNode = (tagName, className = "", text = "") => {
    const node = document.createElement(tagName);
    if (className) node.className = className;
    if (text !== "") node.textContent = `${text}`;
    return node;
  };

  const firstRpcRow = (data) => Array.isArray(data) ? data[0] : data;

  const formatFileSize = (bytes) => {
    const value = Number(bytes);
    if (!Number.isFinite(value) || value <= 0) return "Tamaño no disponible";
    const units = ["B", "KB", "MB", "GB"];
    const unitIndex = Math.min(Math.floor(Math.log(value) / Math.log(1024)), units.length - 1);
    const amount = value / (1024 ** unitIndex);
    const precision = unitIndex === 0 || amount >= 10 ? 0 : 1;
    return `${amount.toFixed(precision)} ${units[unitIndex]}`;
  };

  const isImageMedia = (media) => media?.file_type === "image";
  const isVideoMedia = (media) => media?.file_type === "video";
  const isSupportedMedia = (media) => isImageMedia(media) || isVideoMedia(media);

  const mediaDomId = (reviewId) => `admin-review-media-${`${reviewId || ""}`.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const safeDownloadFileName = (value) => `${value || "archivo"}`
    .replace(/[\u0000-\u001f\u007f<>:"/\\|?*]+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 180)
    .trim() || "archivo";

  const getReviewMedia = (reviewId) => adminState.media.filter((media) => media.order_review_id === reviewId && isSupportedMedia(media));

  const hasReviewMedia = (review) => adminState.media.some((media) => media.order_review_id === review?.id && isSupportedMedia(media));

  const getReviewMediaContainer = () => {
    if (reviewDialog?.open) return reviewDialogBody;
    if (orderDialog?.open) return orderDialogBody;
    return reviewDialogBody || orderDialogBody;
  };

  const getReviewMediaPanel = (reviewId) => [...(getReviewMediaContainer()?.querySelectorAll("[data-review-media-panel]") || [])]
    .find((panel) => panel.dataset.reviewMediaPanel === reviewId) || null;

  const getReviewMediaButton = (reviewId) => [...(getReviewMediaContainer()?.querySelectorAll("[data-review-media-open]") || [])]
    .find((button) => button.dataset.reviewMediaOpen === reviewId) || null;

  const copyIconMarkup = `
    <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" focusable="false"><use href="assets/icons/ui.svg#copy"/></svg>
  `;

  const isWithinDays = (value, days) => {
    const timestamp = new Date(value).getTime();
    if (Number.isNaN(timestamp)) return false;
    return Date.now() - timestamp <= days * 24 * 60 * 60 * 1000;
  };

  const orderTone = (status) => ({
    pending: "warning",
    review: "warning",
    in_progress: "info",
    completed: "success",
    cancelled: "danger",
  })[status] || "neutral";

  const paymentTone = (status) => ({
    unpaid: "warning",
    pending: "warning",
    paid: "success",
    failed: "danger",
    refunded: "danger",
  })[status] || "neutral";

  const reviewTone = (status) => ({
    awaiting_client: "warning",
    draft: "warning",
    submitted: "warning",
    awaiting_team: "info",
    prepared: "success",
    approved: "success",
    completed: "success",
  })[status] || "neutral";

  const formatReviewStatus = (status) => reviewStatusLabels[status] || `${status || ""}`.trim() || "Sin estado";

  const formatReviewSource = (source) => ({
    client: "Cliente",
    team: "Equipo",
  })[source] || `${source || ""}`.trim() || "Sin origen";

  const getReviewBadgeType = (status) => reviewTone(status);

  const canPrepareTeamReview = (review) => Boolean(
    adminState.accessGranted
    && adminState.session?.user
    && adminState.dataReady
    && review?.source === "team"
    && ["awaiting_team", "prepared"].includes(review.status)
  );

  const canEditClientReview = (review) => Boolean(
    adminState.accessGranted
    && adminState.session?.user
    && adminState.dataReady
    && review?.source === "client"
    && review.status === "submitted"
  );

  const canCompleteReview = (review) => Boolean(
    adminState.accessGranted
    && adminState.session?.user
    && adminState.dataReady
    && (
      (review?.source === "team" && review.status === "prepared")
      || (review?.source === "client" && review.status === "submitted")
    )
  );

  const formatFreeTrialStatus = (status) => freeTrialStatusLabels[status] || "Sin estado";

  const getFreeTrialBadgeType = (status) => ({
    pending: "warning",
    review: "info",
    active: "active",
    completed: "success",
  })[status] || "neutral";

  const canManageFreeTrialRequest = (request) => Boolean(
    adminState.accessGranted
    && adminState.session?.user
    && adminState.dataReady
    && request?.id
  );

  const summarizeFreeTrialNote = (value, maxLength = 150) => {
    const note = `${value || ""}`.trim().replace(/\s+/g, " ");
    if (note.length <= maxLength) return note;
    return `${note.slice(0, Math.max(0, maxLength - 1)).trimEnd()}…`;
  };

  const managementLabel = (mode) => mode === "manual" ? "Cliente" : mode === "team" ? "Equipo" : "Sin modo";

  const getValidGoogleMapsUrl = (value) => {
    try {
      const url = new URL(`${value || ""}`);
      if (!['http:', 'https:'].includes(url.protocol)) return "";
      const hostname = url.hostname.toLowerCase();
      const pathname = url.pathname.toLowerCase();
      const isGoogleMapsPath = (hostname === "google.com" || hostname.endsWith(".google.com")) && pathname.startsWith("/maps");
      const isMapsGoogle = hostname === "maps.google.com";
      const isMapsShortLink = hostname === "maps.app.goo.gl";
      const isLegacyShortLink = hostname === "goo.gl" && pathname.startsWith("/maps");
      return isGoogleMapsPath || isMapsGoogle || isMapsShortLink || isLegacyShortLink ? url.href : "";
    } catch {
      return "";
    }
  };

  const getMailtoHref = (email) => {
    const value = `${email || ""}`.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "";
    return `mailto:${encodeURIComponent(value)}`;
  };

  const getWhatsappHref = (phone) => {
    const digits = `${phone || ""}`.replace(/\D/g, "");
    return digits.length >= 8 && digits.length <= 15 ? `https://wa.me/${digits}` : "";
  };

  const showState = (stateName) => {
    stateNodes.forEach((node) => {
      node.hidden = node.dataset.adminState !== stateName;
    });
    root.setAttribute("aria-busy", String(stateName === "loading"));
    document.body.dataset.adminState = stateName;
  };

  const setDataState = (stateName) => {
    if (dataLoading) dataLoading.hidden = stateName !== "loading";
    if (dataError) dataError.hidden = stateName !== "error";
    if (dashboard) dashboard.hidden = stateName !== "ready";
  };

  const activateAdminView = (viewName) => {
    const nextView = viewConfig[viewName] ? viewName : "summary";
    const config = viewConfig[nextView];
    adminState.activeView = nextView;

    navButtons.forEach((button) => {
      const isActive = button.dataset.adminViewTarget === nextView;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-selected", String(isActive));
      button.tabIndex = isActive ? 0 : -1;
    });

    viewNodes.forEach((view) => {
      const isActive = view.dataset.adminView === nextView;
      view.hidden = !isActive;
      view.classList.toggle("is-active", isActive);
    });

    if (viewTitle) viewTitle.textContent = config.title;
    if (viewDescription) viewDescription.textContent = config.description;
    if (viewMeta) viewMeta.textContent = config.meta;

    if (nextView === "support" && !adminState.supportInitialized && !adminState.supportListLoading) {
      void loadSupportWorkspace();
    }
    if (nextView === "clients" && !adminState.clientsInitialized && !adminState.clientsListLoading) {
      void loadCustomersWorkspace();
    }
  };

  const clearAdminData = () => {
    adminState.mediaExpiryTimers.forEach((timer) => window.clearTimeout(timer));
    window.clearTimeout(adminState.freeTrialStatusToastTimer);
    if (freeTrialStatusToast) freeTrialStatusToast.hidden = true;
    adminState.orders = [];
    adminState.items = [];
    adminState.reviews = [];
    adminState.media = [];
    adminState.viewOrders = [];
    adminState.viewReviews = [];
    adminState.freeTrialRequests = [];
    adminState.viewFreeTrialRequests = [];
    window.clearTimeout(adminState.clientsSearchTimer);
    adminState.clientsOverview = null;
    adminState.clients = [];
    adminState.clientsInitialized = false;
    adminState.clientsOverviewLoading = false;
    adminState.clientsListLoading = false;
    adminState.clientsDetailLoading = false;
    adminState.clientsOverviewError = "";
    adminState.clientsListError = "";
    adminState.clientsDetailError = "";
    adminState.clientSearch = "";
    adminState.clientsCursorActivityAt = null;
    adminState.clientsCursorUserId = null;
    adminState.clientsHasMore = false;
    adminState.clientsSearchTimer = null;
    adminState.clientsOverviewRequest += 1;
    adminState.clientsListRequest += 1;
    adminState.clientsDetailRequest += 1;
    adminState.partialErrors = {};
    adminState.dataReady = false;
    adminState.activeOrderId = "";
    adminState.activeReviewId = "";
    adminState.activePreparationReviewId = "";
    adminState.preparationOrigin = "";
    adminState.preparationSaving = false;
    adminState.activeClientEditReviewId = "";
    adminState.clientEditOrigin = "";
    adminState.clientEditSaving = false;
    adminState.activeFreeTrialId = "";
    adminState.activeFreeTrialStatusId = "";
    adminState.freeTrialStatusOrigin = "";
    adminState.freeTrialStatusSaving = false;
    adminState.activeClientUserId = "";
    adminState.activeClientDetail = null;
    window.clearTimeout(adminState.supportSearchTimer);
    window.clearTimeout(adminState.supportFeedbackTimer);
    adminState.supportOverview = null;
    adminState.supportThreads = [];
    adminState.supportMessages = [];
    adminState.supportInitialized = false;
    adminState.supportOverviewLoading = false;
    adminState.supportListLoading = false;
    adminState.supportMessagesLoading = false;
    adminState.supportOverviewError = "";
    adminState.supportListError = "";
    adminState.supportDetailError = "";
    adminState.supportFilters = { status: "", search: "" };
    adminState.activeSupportThreadId = "";
    adminState.activeSupportThread = null;
    adminState.supportDraft = "";
    adminState.supportReplyRequestId = "";
    adminState.supportAction = "";
    adminState.supportSearchTimer = null;
    adminState.supportFeedbackTimer = null;
    adminState.supportOverviewRequest += 1;
    adminState.supportListRequest += 1;
    adminState.supportMessagesRequest += 1;
    adminState.activeLightboxReviewId = "";
    adminState.mediaGalleryStates.clear();
    adminState.mediaExpiryTimers.clear();
  };

  const renderLoading = () => {
    showState("loading");
  };

  const renderSignedOut = () => {
    clearAdminData();
    showState("signed-out");
  };

  const renderForbidden = () => {
    clearAdminData();
    showState("forbidden");
  };

  const renderAdminShell = (session) => {
    const email = session?.user?.email || "Admin verificado";
    if (adminEmail) adminEmail.innerHTML = escapeHtml(email);
    adminState.dataReady = false;
    showState("shell");
    setDataState("loading");
  };

  const renderError = () => {
    clearAdminData();
    if (errorMessage) {
      errorMessage.textContent = "No hemos podido validar el acceso. Revisa tu conexión e inténtalo de nuevo.";
    }
    showState("error");
  };

  const getAdminSession = async () => {
    const supabase = getSupabaseClient();
    if (!supabase) throw new Error("Supabase no está disponible");
    const { data, error } = await supabase.auth.getSession();
    if (error) throw error;
    return data?.session || null;
  };

  const checkAdminAccess = async () => {
    const supabase = getSupabaseClient();
    if (!supabase) throw new Error("Supabase no está disponible");
    const { data, error } = await supabase.rpc("is_admin");
    if (error) throw error;
    return data === true;
  };

  const assertAdminAccess = () => {
    if (!adminState.accessGranted || !adminState.session?.user) {
      throw new Error("La lectura requiere acceso admin confirmado");
    }
  };

  const fetchOrders = async () => {
    assertAdminAccess();
    const supabase = getSupabaseClient();
    if (!supabase) throw new Error("Supabase no está disponible");
    const { data, error } = await supabase
      .from("orders")
      .select("id,user_id,customer_name,customer_email,whatsapp,google_maps_url,notes,management_mode,currency,total_cents,status,payment_status,created_at,updated_at")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return data || [];
  };

  const fetchOrderItems = async (orderIds) => {
    if (!orderIds.length) return [];
    assertAdminAccess();
    const supabase = getSupabaseClient();
    if (!supabase) throw new Error("Supabase no está disponible");
    const { data, error } = await supabase
      .from("order_items")
      .select("id,order_id,pack_slug,pack_name,reviews_count,quantity,unit_price_cents,subtotal_cents")
      .in("order_id", orderIds)
      .order("created_at", { ascending: true });
    if (error) throw error;
    return data || [];
  };

  const fetchOrderReviews = async (orderIds) => {
    if (!orderIds.length) return [];
    assertAdminAccess();
    const supabase = getSupabaseClient();
    if (!supabase) throw new Error("Supabase no está disponible");
    const { data, error } = await supabase
      .from("order_reviews")
      .select("id,order_id,review_index,source,rating,review_text,review_notes,status,created_at,updated_at")
      .in("order_id", orderIds)
      .order("created_at", { ascending: false })
      .order("review_index", { ascending: true });
    if (error) throw error;
    return data || [];
  };

  const fetchReviewMedia = async (orderIds) => {
    if (!orderIds.length) return [];
    assertAdminAccess();
    const supabase = getSupabaseClient();
    if (!supabase) throw new Error("Supabase no está disponible");
    const { data, error } = await supabase
      .from("review_media")
      .select("id,order_review_id,order_id,file_path,file_name,file_type,mime_type,file_size_bytes,sort_order,created_at")
      .in("order_id", orderIds)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true });
    if (error) throw error;
    return data || [];
  };

  const fetchFreeTrialRequests = async () => {
    assertAdminAccess();
    const supabase = getSupabaseClient();
    if (!supabase) throw new Error("Supabase no está disponible");
    const { data, error } = await supabase.rpc("admin_list_free_trial_requests");
    if (error) throw error;
    return Array.isArray(data) ? data : [];
  };

  const getRelevantReviewState = (order, reviews) => {
    if (!reviews.length) return { status: "", label: "Sin reseñas", tone: "neutral" };
    const statuses = new Set(reviews.map((review) => review.status));

    if (order.management_mode === "manual") {
      if (statuses.has("submitted")) return { status: "submitted", label: "Personalización enviada", tone: "warning" };
      if (statuses.has("awaiting_client") || statuses.has("draft")) return { status: "awaiting_client", label: "Esperando cliente", tone: "warning" };
    }

    if (order.management_mode === "team" && statuses.has("awaiting_team")) {
      return { status: "awaiting_team", label: "Pendiente de equipo", tone: "info" };
    }

    for (const status of ["prepared", "approved", "completed"]) {
      if (statuses.has(status)) return { status, label: reviewStatusLabels[status], tone: "success" };
    }

    const fallback = reviews[0]?.status || "";
    return { status: fallback, label: reviewStatusLabels[fallback] || "Sin estado", tone: reviewTone(fallback) };
  };

  const buildAdminViewModel = () => {
    const itemsByOrder = new Map();
    const reviewsByOrder = new Map();
    const mediaByReview = new Map();

    adminState.items.forEach((item) => {
      const current = itemsByOrder.get(item.order_id) || [];
      current.push(item);
      itemsByOrder.set(item.order_id, current);
    });

    adminState.media.forEach((media) => {
      const current = mediaByReview.get(media.order_review_id) || [];
      current.push(media);
      mediaByReview.set(media.order_review_id, current);
    });

    adminState.reviews.forEach((review) => {
      const current = reviewsByOrder.get(review.order_id) || [];
      current.push({ ...review, media: mediaByReview.get(review.id) || [] });
      reviewsByOrder.set(review.order_id, current);
    });

    adminState.viewOrders = adminState.orders.map((order) => {
      const items = itemsByOrder.get(order.id) || [];
      const reviews = reviewsByOrder.get(order.id) || [];
      const packItems = items.filter((item) => item.pack_slug !== "personalizacion-resenas");
      const fallbackReviewCount = packItems.reduce((total, item) => total + ((Number(item.reviews_count) || 0) * (Number(item.quantity) || 1)), 0);
      const packSummary = adminState.partialErrors.items
        ? "Packs no disponibles"
        : packItems.length
          ? packItems.map((item) => `${item.pack_name || "Pack"} ×${Math.max(1, Number(item.quantity) || 1)}`).join(", ")
          : "Sin packs disponibles";

      return {
        ...order,
        ref: shortRef(order.id),
        items,
        reviews,
        reviewCount: reviews.length || fallbackReviewCount,
        packSummary,
        reviewState: adminState.partialErrors.reviews
          ? { status: "", label: "Reseñas no disponibles", tone: "neutral" }
          : getRelevantReviewState(order, reviews),
      };
    }).sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

    return adminState.viewOrders;
  };

  const CUSTOMER_PAGE_SIZE = 50;

  const getCustomerDisplayName = (customer) => (
    `${customer?.full_name || ""}`.trim()
    || `${customer?.email || ""}`.trim()
    || "Cliente sin nombre"
  );

  const getCustomerInitials = (customer) => getCustomerDisplayName(customer)
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase()
    .slice(0, 2) || "CL";

  const formatCustomerActivityType = (type) => customerActivityLabels[type] || customerActivityLabels.unknown;
  const formatCustomerOrderStatus = (status) => customerOrderStatusLabels[status] || `${status || ""}`.trim() || "Sin estado";
  const formatCustomerPaymentStatus = (status) => customerPaymentStatusLabels[status] || `${status || ""}`.trim() || "Sin estado registrado";

  const getCustomerErrorMessage = (error, fallback) => {
    const source = [error?.message, error?.details, error?.hint, error?.code]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    if (source.includes("authentication_required")) return "La sesión ha caducado. Vuelve a iniciar sesión.";
    if (source.includes("admin_required")) return "Tu sesión ya no tiene permisos de administración.";
    if (source.includes("search_too_long")) return "La búsqueda no puede superar 120 caracteres.";
    if (source.includes("invalid_limit") || source.includes("invalid_customer_cursor")) return "No se pudo continuar la lista de clientes. Recarga la sección.";
    if (source.includes("customer_id_required") || source.includes("customer_not_available")) return "El cliente ya no está disponible.";
    return fallback;
  };

  const fetchCustomersOverview = async () => {
    assertAdminAccess();
    const supabase = getSupabaseClient();
    if (!supabase) throw new Error("Supabase no está disponible");
    const { data, error } = await supabase.rpc("admin_get_customers_overview");
    if (error) throw error;
    return firstRpcRow(data) || {
      total_customers: 0,
      customers_with_orders: 0,
      customers_with_open_trial: 0,
      customers_with_open_support: 0,
    };
  };

  const fetchCustomersPage = async ({ search, beforeActivityAt, beforeUserId }) => {
    assertAdminAccess();
    const supabase = getSupabaseClient();
    if (!supabase) throw new Error("Supabase no está disponible");
    const normalizedSearch = `${search || ""}`.trim().slice(0, 120);
    const { data, error } = await supabase.rpc("admin_list_customers", {
      p_search: normalizedSearch || null,
      p_limit: CUSTOMER_PAGE_SIZE,
      p_before_activity_at: beforeActivityAt || null,
      p_before_user_id: beforeUserId || null,
    });
    if (error) throw error;
    return Array.isArray(data) ? data.filter((customer) => customer?.user_id) : [];
  };

  const fetchCustomerDetail = async (userId) => {
    assertAdminAccess();
    const supabase = getSupabaseClient();
    if (!supabase) throw new Error("Supabase no está disponible");
    const { data, error } = await supabase.rpc("admin_get_customer_detail", {
      p_user_id: userId,
    });
    if (error) throw error;
    return firstRpcRow(data);
  };

  const loadCustomersOverview = async () => {
    const request = adminState.clientsOverviewRequest + 1;
    adminState.clientsOverviewRequest = request;
    adminState.clientsOverviewLoading = true;
    adminState.clientsOverviewError = "";
    renderClientsMetrics();

    try {
      const overview = await fetchCustomersOverview();
      if (request !== adminState.clientsOverviewRequest) return;
      adminState.clientsOverview = overview;
    } catch (error) {
      if (request !== adminState.clientsOverviewRequest) return;
      adminState.clientsOverview = null;
      adminState.clientsOverviewError = getCustomerErrorMessage(error, "No se pudo cargar el resumen de clientes.");
      console.error("No se pudo cargar el resumen de clientes.", error);
    } finally {
      if (request === adminState.clientsOverviewRequest) {
        adminState.clientsOverviewLoading = false;
        renderClientsMetrics();
        if (adminState.dataReady) renderAdminSummary();
      }
    }
  };

  const loadCustomersPage = async ({ reset = false } = {}) => {
    const request = adminState.clientsListRequest + 1;
    adminState.clientsListRequest = request;
    const search = adminState.clientSearch.trim().slice(0, 120);

    if (reset) {
      adminState.clients = [];
      adminState.clientsCursorActivityAt = null;
      adminState.clientsCursorUserId = null;
      adminState.clientsHasMore = false;
    }

    const beforeActivityAt = reset ? null : adminState.clientsCursorActivityAt;
    const beforeUserId = reset ? null : adminState.clientsCursorUserId;
    adminState.clientsListLoading = true;
    adminState.clientsListError = "";
    renderClientsView();

    try {
      const customers = await fetchCustomersPage({ search, beforeActivityAt, beforeUserId });
      if (request !== adminState.clientsListRequest || search !== adminState.clientSearch.trim().slice(0, 120)) return;

      const knownUserIds = new Set(reset ? [] : adminState.clients.map((customer) => customer.user_id));
      const newCustomers = customers.filter((customer) => !knownUserIds.has(customer.user_id));
      adminState.clients = reset ? newCustomers : [...adminState.clients, ...newCustomers];

      const lastCustomer = customers.at(-1);
      const hasCompleteCursor = Boolean(lastCustomer?.last_activity_at && lastCustomer?.user_id);
      adminState.clientsHasMore = customers.length === CUSTOMER_PAGE_SIZE && hasCompleteCursor;
      adminState.clientsCursorActivityAt = adminState.clientsHasMore ? lastCustomer.last_activity_at : null;
      adminState.clientsCursorUserId = adminState.clientsHasMore ? lastCustomer.user_id : null;
    } catch (error) {
      if (request !== adminState.clientsListRequest) return;
      adminState.clientsListError = getCustomerErrorMessage(error, "No se pudo cargar la lista de clientes.");
      console.error("No se pudo cargar la lista de clientes.", error);
    } finally {
      if (request === adminState.clientsListRequest) {
        adminState.clientsListLoading = false;
        renderClientsView();
      }
    }
  };

  const loadCustomersWorkspace = async () => {
    if (!adminState.accessGranted || !adminState.session?.user) return;
    adminState.clientsInitialized = true;
    await Promise.all([loadCustomersOverview(), loadCustomersPage({ reset: true })]);
  };

  const getReviewMediaCounts = (review) => {
    let images = 0;
    let videos = 0;
    if (Array.isArray(review?.media)) {
      review.media.forEach((media) => {
        if (isImageMedia(media)) images++;
        else if (isVideoMedia(media)) videos++;
      });
    }
    return { images, videos, total: images + videos };
  };

  const buildReviewsViewModel = () => {
    if (adminState.partialErrors.reviews) {
      adminState.viewReviews = [];
      return adminState.viewReviews;
    }

    const ordersById = new Map(adminState.viewOrders.map((order) => [order.id, order]));
    const mediaByReview = new Map();
    if (!adminState.partialErrors.media) {
      adminState.media.filter(isSupportedMedia).forEach((media) => {
        const current = mediaByReview.get(media.order_review_id) || [];
        current.push(media);
        mediaByReview.set(media.order_review_id, current);
      });
    }

    adminState.viewReviews = adminState.reviews.map((review) => {
      const order = ordersById.get(review.order_id) || null;
      const media = mediaByReview.get(review.id) || [];
      return {
        ...review,
        order,
        orderRef: order?.ref || shortRef(review.order_id),
        sourceLabel: formatReviewSource(review.source),
        statusLabel: formatReviewStatus(review.status),
        badgeType: getReviewBadgeType(review.status),
        media,
        mediaCounts: getReviewMediaCounts({ media }),
      };
    }).sort((a, b) => {
      const dateA = new Date(a.created_at || a.order?.created_at || 0).getTime();
      const dateB = new Date(b.created_at || b.order?.created_at || 0).getTime();
      return dateB - dateA || (Number(a.review_index) || 0) - (Number(b.review_index) || 0);
    });

    return adminState.viewReviews;
  };

  const summarizeReviewText = (value, maxLength = 190) => {
    const text = `${value || ""}`.trim().replace(/\s+/g, " ");
    if (text.length <= maxLength) return text;
    return `${text.slice(0, Math.max(0, maxLength - 1)).trimEnd()}…`;
  };

  const getReviewSearchText = (review) => normalizeSearch([
    review.orderRef,
    review.order_id,
    review.review_text,
    review.review_notes,
    review.status,
    review.statusLabel,
    review.source,
    review.sourceLabel,
    review.order?.customer_name,
    review.order?.customer_email,
  ].filter(Boolean).join(" "));

  const filterReviews = () => {
    const search = normalizeSearch(adminState.reviewFilters.search);
    return adminState.viewReviews.filter((review) => (
      (!search || getReviewSearchText(review).includes(search))
      && (!adminState.reviewFilters.source || review.source === adminState.reviewFilters.source)
      && (!adminState.reviewFilters.status || review.status === adminState.reviewFilters.status)
      && (!adminState.reviewFilters.rating || `${review.rating ?? ""}` === adminState.reviewFilters.rating)
      && (!adminState.reviewFilters.media
        || (adminState.reviewFilters.media === "with" ? review.mediaCounts.total > 0 : review.mediaCounts.total === 0))
    ));
  };

  const renderReviewStars = (review, compact = false) => {
    const rating = Number(review?.rating);
    const hasRating = Number.isInteger(rating) && rating >= 1 && rating <= 5;
    if (!hasRating) return "";
    const stars = Array.from({ length: 5 }, (_, index) => `<span class="${index < rating ? "is-filled" : ""}"><svg width="1em" height="1em" aria-hidden="true" focusable="false"><use href="assets/icons/ui.svg#rating-star"/></svg></span>`).join("");
    return `
      <div class="admin-review-stars-display${compact ? " admin-review-stars-display--compact" : ""}" aria-label="${rating} de 5 estrellas">
        <span class="admin-review-stars" aria-hidden="true">${stars}</span>
        <strong>${rating}/5</strong>
      </div>
    `;
  };

  const renderReviewMediaChips = (review) => {
    if (adminState.partialErrors.media || !review.mediaCounts.total) return "";
    return `
      <div class="admin-review-media-chips">
        ${review.mediaCounts.images ? `<span>${pluralize(review.mediaCounts.images, "imagen", "imágenes")}</span>` : ""}
        ${review.mediaCounts.videos ? `<span>${pluralize(review.mediaCounts.videos, "vídeo", "vídeos")}</span>` : ""}
      </div>
    `;
  };

  const renderReviewCard = (review) => {
    const reviewNumber = Number(review.review_index) || "";
    const text = summarizeReviewText(review.review_text);
    const note = summarizeReviewText(review.review_notes, 120);
    const context = getReviewContext(review);
    const order = review.order;

    return `
      <article class="admin-review-row">
        <header class="admin-review-row__head">
          <div class="admin-review-row__identity">
            <span class="admin-order-ref">${escapeHtml(review.orderRef)}</span>
            <div>
              <h4>Reseña ${escapeHtml(reviewNumber)}</h4>
              <p>${escapeHtml(order?.customer_name || order?.customer_email || "Pedido relacionado")}</p>
            </div>
          </div>
          <div class="admin-review-row__chips">
            <span class="admin-review-source-chip" data-source="${escapeHtml(review.source)}">${escapeHtml(review.sourceLabel)}</span>
            <span class="admin-state-chip" data-tone="${escapeHtml(review.badgeType)}">${escapeHtml(review.statusLabel)}</span>
          </div>
        </header>

        <div class="admin-review-row__content">
          <div class="admin-review-row__text${text ? "" : " is-empty"}">
            <span>${escapeHtml(context.label)}</span>
            <p>${escapeHtml(text || context.empty)}</p>
          </div>
          ${note ? `
            <div class="admin-review-row__note">
              <span>Nota</span>
              <p>${escapeHtml(note)}</p>
            </div>
          ` : ""}
        </div>

        <footer class="admin-review-row__foot">
          <div class="admin-review-row__facts">
            ${renderReviewStars(review, true)}
            ${renderReviewMediaChips(review)}
            ${review.created_at ? `<span class="admin-review-date">Creada ${escapeHtml(formatDate(review.created_at))}</span>` : ""}
          </div>
          <div class="admin-review-row__actions">
            <button class="admin-row-button" type="button" data-review-open="${escapeHtml(review.id)}">Ver detalle</button>
            ${order ? `<button class="admin-row-button admin-row-button--quiet" type="button" data-order-open="${escapeHtml(order.id)}">Abrir pedido</button>` : ""}
          </div>
        </footer>
      </article>
    `;
  };

  const renderReviewFilterOptions = () => {
    if (reviewsStatusInput) {
      const statuses = [...new Set(adminState.viewReviews.map((review) => review.status).filter(Boolean))]
        .sort((a, b) => {
          const indexA = reviewStatusOrder.indexOf(a);
          const indexB = reviewStatusOrder.indexOf(b);
          if (indexA === -1 && indexB === -1) return a.localeCompare(b);
          if (indexA === -1) return 1;
          if (indexB === -1) return -1;
          return indexA - indexB;
        });
      reviewsStatusInput.innerHTML = `
        <option value="">Todos</option>
        ${statuses.map((status) => `<option value="${escapeHtml(status)}">${escapeHtml(formatReviewStatus(status))}</option>`).join("")}
      `;
    }

    const ratingInput = reviewsFilterInputs.find((input) => input.dataset.adminReviewsFilter === "rating");
    const ratings = [...new Set(adminState.viewReviews
      .map((review) => Number(review.rating))
      .filter((rating) => Number.isInteger(rating) && rating >= 1 && rating <= 5))]
      .sort((a, b) => b - a);
    if (ratingInput) {
      ratingInput.innerHTML = `
        <option value="">Todas</option>
        ${ratings.map((rating) => `<option value="${rating}">${rating} ${rating === 1 ? "estrella" : "estrellas"}</option>`).join("")}
      `;
    }
    if (reviewsRatingFilter) reviewsRatingFilter.hidden = !ratings.length;
    if (!ratings.length) adminState.reviewFilters.rating = "";
    if (reviewsMediaFilter) reviewsMediaFilter.hidden = Boolean(adminState.partialErrors.media);
    if (adminState.partialErrors.media) adminState.reviewFilters.media = "";
  };

  const renderReviewsMetrics = () => {
    if (!reviewsMetrics) return;
    if (adminState.partialErrors.reviews) {
      reviewsMetrics.innerHTML = "";
      return;
    }

    const reviews = adminState.viewReviews;
    const metrics = [
      { label: "Reseñas totales", value: reviews.length, tone: "neutral" },
      { label: "Reseñas de cliente", value: reviews.filter((review) => review.source === "client").length, tone: "info" },
      { label: "Reseñas de equipo", value: reviews.filter((review) => review.source === "team").length, tone: "info" },
      { label: "Pendientes de cliente", value: reviews.filter((review) => review.source === "client" && ["awaiting_client", "draft"].includes(review.status)).length, tone: "warning" },
      { label: "Pendientes de equipo", value: reviews.filter((review) => review.source === "team" && review.status === "awaiting_team").length, tone: "warning" },
    ];
    if (!adminState.partialErrors.media) {
      metrics.push({ label: "Con multimedia", value: reviews.filter((review) => review.mediaCounts.total > 0).length, tone: "success" });
    }

    reviewsMetrics.innerHTML = metrics.map((metric) => `
      <article class="admin-metric" data-tone="${metric.tone}">
        <span>${escapeHtml(metric.label)}</span>
        <strong>${metric.value}</strong>
      </article>
    `).join("");
  };

  const renderReviewsWarning = () => {
    if (!reviewsWarning) return;
    const reviewsFailed = Boolean(adminState.partialErrors.reviews);
    const mediaFailed = Boolean(adminState.partialErrors.media);
    reviewsWarning.hidden = !reviewsFailed && !mediaFailed;
    if (reviewsFailed) {
      reviewsWarning.innerHTML = "<strong>Reseñas no disponibles</strong><span>No se pudieron recuperar las reseñas en esta carga.</span>";
      return;
    }
    if (mediaFailed) {
      reviewsWarning.innerHTML = "<strong>Carga parcial</strong><span>Los conteos y el visor multimedia no están disponibles en esta carga.</span>";
      return;
    }
    reviewsWarning.innerHTML = "";
  };

  const renderReviewsView = () => {
    if (!reviewsList) return;
    const hasError = Boolean(adminState.partialErrors.reviews);
    if (reviewsFiltersForm) reviewsFiltersForm.hidden = hasError;
    renderReviewsMetrics();
    renderReviewsWarning();
    renderReviewFilterOptions();

    if (hasError) {
      if (reviewsCount) reviewsCount.textContent = "Datos no disponibles";
      reviewsList.innerHTML = "";
      return;
    }

    if (reviewsSearchInput && reviewsSearchInput.value !== adminState.reviewFilters.search) {
      reviewsSearchInput.value = adminState.reviewFilters.search;
    }
    reviewsFilterInputs.forEach((input) => {
      const filterName = input.dataset.adminReviewsFilter;
      if (filterName && input.value !== adminState.reviewFilters[filterName]) {
        input.value = adminState.reviewFilters[filterName];
      }
    });

    const filteredReviews = filterReviews();
    const total = adminState.viewReviews.length;
    if (reviewsCount) {
      reviewsCount.textContent = filteredReviews.length === total
        ? pluralize(total, "reseña", "reseñas")
        : `${filteredReviews.length} de ${total} reseñas`;
    }

    if (!total) {
      reviewsList.innerHTML = `
        <div class="admin-reviews-empty">
          <span class="admin-reviews-empty__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" focusable="false"><use href="assets/icons/ui.svg#reviews"/></svg>
          </span>
          <h4>Todavía no hay reseñas</h4>
          <p>Las reseñas asociadas a pedidos aparecerán aquí.</p>
        </div>
      `;
      return;
    }

    if (!filteredReviews.length) {
      reviewsList.innerHTML = `
        <div class="admin-reviews-empty">
          <h4>No hay resultados con estos filtros</h4>
          <p>Prueba otra referencia, texto, nota, origen, estado o valoración.</p>
          <button class="admin-row-button" type="button" data-admin-reviews-clear>Limpiar filtros</button>
        </div>
      `;
      return;
    }

    reviewsList.innerHTML = filteredReviews.map(renderReviewCard).join("");
  };

  const buildFreeTrialsViewModel = () => {
    adminState.viewFreeTrialRequests = adminState.freeTrialRequests.map((request) => ({
      ...request,
      ref: shortFreeTrialRef(request.id),
      mapsUrl: getValidGoogleMapsUrl(request.google_maps_url),
      noteSummary: summarizeFreeTrialNote(request.note),
      statusLabel: formatFreeTrialStatus(request.status),
      badgeType: getFreeTrialBadgeType(request.status),
    })).sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

    return adminState.viewFreeTrialRequests;
  };

  const getFreeTrialSearchText = (request) => normalizeSearch([
    request.ref,
    request.id,
    request.google_maps_url,
    request.note,
    request.review_text,
    request.status,
    request.statusLabel,
  ].filter(Boolean).join(" "));

  const filterFreeTrialRequests = () => {
    const search = normalizeSearch(adminState.freeTrialFilters.search);
    return adminState.viewFreeTrialRequests.filter((request) => (
      (!search || getFreeTrialSearchText(request).includes(search))
      && (!adminState.freeTrialFilters.status || request.status === adminState.freeTrialFilters.status)
    ));
  };

  const renderFreeTrialCard = (request) => `
    <article class="admin-free-trial-row">
      <div class="admin-free-trial-row__identity">
        <span class="admin-order-ref">${escapeHtml(request.ref)}</span>
        <div>
          <h4>Solicitud de prueba gratuita</h4>
          <p>${escapeHtml(request.google_maps_url || "Google Maps no disponible")}</p>
        </div>
      </div>
      <div class="admin-free-trial-row__meta">
        <div><span>Recibida</span><strong>${escapeHtml(formatDate(request.created_at))}</strong></div>
        <div><span>Estado</span><strong><span class="admin-state-chip" data-tone="${request.badgeType}">${escapeHtml(request.statusLabel)}</span></strong></div>
      </div>
      <div class="admin-free-trial-row__note">
        <span>Nota del cliente</span>
        <p>${escapeHtml(request.noteSummary || "Sin nota del cliente.")}</p>
      </div>
      <div class="admin-free-trial-row__actions">
        ${request.mapsUrl ? `<a class="admin-row-button" href="${escapeHtml(request.mapsUrl)}" target="_blank" rel="noopener noreferrer">Abrir Google Maps</a>` : ""}
        <button class="admin-row-button admin-free-trial-manage-button" type="button" data-free-trial-manage="${escapeHtml(request.id)}">Gestionar</button>
        <button class="admin-row-button" type="button" data-free-trial-open="${escapeHtml(request.id)}">Ver detalle</button>
      </div>
    </article>
  `;

  const renderFreeTrialMetrics = () => {
    if (!freeTrialsMetrics) return;
    if (adminState.partialErrors.freeTrials) {
      freeTrialsMetrics.innerHTML = "";
      return;
    }

    const requests = adminState.viewFreeTrialRequests;
    const metrics = [
      { label: "Solicitudes totales", value: requests.length, tone: "neutral" },
      { label: "Últimos 7 días", value: requests.filter((request) => isWithinDays(request.created_at, 7)).length, tone: "info" },
      { label: "Pendientes", value: requests.filter((request) => request.status === "pending").length, tone: "warning" },
      { label: "En proceso o completadas", value: requests.filter((request) => ["active", "completed"].includes(request.status)).length, tone: "success" },
    ];

    freeTrialsMetrics.innerHTML = metrics.map((metric) => `
      <article class="admin-metric" data-tone="${metric.tone}">
        <span>${escapeHtml(metric.label)}</span>
        <strong>${metric.value}</strong>
      </article>
    `).join("");
  };

  const renderFreeTrialsView = () => {
    if (!freeTrialsList) return;
    const hasError = Boolean(adminState.partialErrors.freeTrials);
    if (freeTrialsError) freeTrialsError.hidden = !hasError;
    if (freeTrialsFilters) freeTrialsFilters.hidden = hasError;
    if (freeTrialsCount) {
      freeTrialsCount.textContent = hasError
        ? "Datos no disponibles"
        : pluralize(adminState.viewFreeTrialRequests.length, "solicitud", "solicitudes");
    }
    renderFreeTrialMetrics();

    if (hasError) {
      freeTrialsList.innerHTML = "";
      return;
    }

    if (freeTrialsSearch && freeTrialsSearch.value !== adminState.freeTrialFilters.search) {
      freeTrialsSearch.value = adminState.freeTrialFilters.search;
    }
    if (freeTrialsStatus && freeTrialsStatus.value !== adminState.freeTrialFilters.status) {
      freeTrialsStatus.value = adminState.freeTrialFilters.status;
    }

    const filteredRequests = filterFreeTrialRequests();
    if (!adminState.viewFreeTrialRequests.length) {
      freeTrialsList.innerHTML = `
        <div class="admin-free-trials-empty">
          <span class="admin-free-trials-empty__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" focusable="false"><use href="assets/icons/ui.svg#trial"/></svg>
          </span>
          <h4>Todavía no hay solicitudes de prueba gratuita.</h4>
          <p>Las nuevas solicitudes recibidas desde la web aparecerán aquí.</p>
        </div>
      `;
      return;
    }

    if (!filteredRequests.length) {
      freeTrialsList.innerHTML = `
        <div class="admin-free-trials-empty">
          <h4>No hay resultados con estos filtros</h4>
          <p>Prueba otra referencia, URL, nota del cliente, reseña o estado.</p>
          <button class="admin-row-button" type="button" data-free-trials-clear>Limpiar filtros</button>
        </div>
      `;
      return;
    }

    if (freeTrialsCount) {
      const total = adminState.viewFreeTrialRequests.length;
      freeTrialsCount.textContent = filteredRequests.length === total
        ? pluralize(total, "solicitud", "solicitudes")
        : `${filteredRequests.length} de ${total} solicitudes`;
    }
    freeTrialsList.innerHTML = filteredRequests.map(renderFreeTrialCard).join("");
  };

  const renderClientCard = (client) => {
    const displayName = getCustomerDisplayName(client);
    const initials = getCustomerInitials(client);
    const mailtoHref = getMailtoHref(client.email);
    const whatsappHref = getWhatsappHref(client.whatsapp);
    const currency = `${client.currency || "EUR"}`.trim().toUpperCase() || "EUR";
    const supportTotal = Number(client.support_thread_count) || 0;
    const supportOpen = Number(client.open_support_thread_count) || 0;
    const trialStatus = `${client.free_trial_status || ""}`.trim();

    return `
      <article class="admin-client-row">
        <div class="admin-client-row__identity">
          <span class="admin-client-avatar" aria-hidden="true">${escapeHtml(initials)}</span>
          <div>
            <h4>${escapeHtml(displayName)}</h4>
            <div class="admin-client-contact">
              ${client.email ? `
                <button type="button" data-copy-value="${escapeHtml(client.email)}" aria-label="Copiar email ${escapeHtml(client.email)}">
                  ${escapeHtml(client.email)}${copyIconMarkup}
                </button>
              ` : ""}
              ${client.whatsapp ? `
                <button type="button" data-copy-value="${escapeHtml(client.whatsapp)}" aria-label="Copiar WhatsApp ${escapeHtml(client.whatsapp)}">
                  ${escapeHtml(client.whatsapp)}${copyIconMarkup}
                </button>
              ` : ""}
            </div>
          </div>
        </div>
        <div class="admin-client-row__metrics">
          <div><span>Pedidos</span><strong>${Number(client.order_count) || 0}</strong></div>
          <div><span>Valor de pedidos</span><strong>${escapeHtml(formatMoney(client.order_value_cents, currency))}</strong></div>
          <div><span>Pagado según registro</span><strong>${escapeHtml(formatMoney(client.recorded_paid_total_cents, currency))}</strong></div>
          <div><span>Pendiente según registro</span><strong>${escapeHtml(formatMoney(client.recorded_pending_total_cents, currency))}</strong></div>
        </div>
        <div class="admin-client-row__status">
          <div class="admin-client-row__chips">
            ${trialStatus ? `<strong class="admin-state-chip" data-tone="${getFreeTrialBadgeType(trialStatus)}">Prueba: ${escapeHtml(formatFreeTrialStatus(trialStatus))}</strong>` : ""}
            <strong class="admin-state-chip" data-tone="${supportOpen ? "warning" : "neutral"}">Soporte: ${supportTotal} · ${supportOpen} abiertas</strong>
          </div>
          <span class="admin-client-activity"><strong>${escapeHtml(formatCustomerActivityType(client.last_activity_type))}</strong> · ${escapeHtml(formatDate(client.last_activity_at, true))}</span>
        </div>
        <div class="admin-client-row__actions">
          ${mailtoHref ? `<a class="admin-client-quick-action" href="${escapeHtml(mailtoHref)}" aria-label="Enviar email a ${escapeHtml(client.email)}">Email</a>` : ""}
          ${whatsappHref ? `<a class="admin-client-quick-action" href="${escapeHtml(whatsappHref)}" target="_blank" rel="noopener noreferrer" aria-label="Abrir WhatsApp de ${escapeHtml(client.whatsapp)}">WhatsApp</a>` : ""}
          <button class="admin-row-button" type="button" data-client-open="${escapeHtml(client.user_id)}">Ver cliente</button>
        </div>
      </article>
    `;
  };

  const renderClientsMetrics = () => {
    if (!clientsMetrics) return;
    clientsMetrics.setAttribute("aria-busy", String(adminState.clientsOverviewLoading));

    if (adminState.clientsOverviewLoading && !adminState.clientsOverview) {
      clientsMetrics.innerHTML = Array.from({ length: 4 }, () => `
        <article class="admin-metric admin-client-metric-skeleton" aria-hidden="true"><span>Cargando</span><strong>—</strong></article>
      `).join("");
      return;
    }

    const overview = adminState.clientsOverview || {};
    const metrics = [
      { label: "Total clientes", value: Number(overview.total_customers) || 0, tone: "neutral" },
      { label: "Con pedidos", value: Number(overview.customers_with_orders) || 0, tone: "info" },
      { label: "Prueba abierta", value: Number(overview.customers_with_open_trial) || 0, tone: "warning" },
      { label: "Soporte abierto", value: Number(overview.customers_with_open_support) || 0, tone: "warning" },
    ];

    clientsMetrics.innerHTML = metrics.map((metric) => `
      <article class="admin-metric" data-tone="${metric.tone}">
        <span>${escapeHtml(metric.label)}</span>
        <strong>${metric.value}</strong>
      </article>
    `).join("");
  };

  const renderClientsView = () => {
    if (!clientsList) return;
    const clients = adminState.clients;
    const totalCustomers = Number(adminState.clientsOverview?.total_customers) || 0;
    const feedbackMessage = [adminState.clientsOverviewError, adminState.clientsListError].filter(Boolean).join(" ");

    renderClientsMetrics();
    clientsList.setAttribute("aria-busy", String(adminState.clientsListLoading));

    if (clientsFeedback) {
      clientsFeedback.hidden = !feedbackMessage;
      clientsFeedback.textContent = feedbackMessage;
    }

    if (clientsCount) {
      clientsCount.textContent = totalCustomers && clients.length < totalCustomers
        ? `${clients.length} de ${totalCustomers} clientes`
        : pluralize(clients.length, "cliente", "clientes");
    }

    if (clientsSearchInput && clientsSearchInput.value !== adminState.clientSearch) {
      clientsSearchInput.value = adminState.clientSearch;
    }

    if (clientsLoadMore) {
      clientsLoadMore.hidden = !adminState.clientsHasMore;
      clientsLoadMore.disabled = adminState.clientsListLoading;
      clientsLoadMore.textContent = adminState.clientsListLoading ? "Cargando…" : "Cargar más";
    }

    if (adminState.clientsListLoading && !clients.length) {
      clientsList.innerHTML = `
        <div class="admin-clients-empty admin-clients-loading" role="status">
          <span class="admin-client-loader" aria-hidden="true"></span>
          <h4>Cargando clientes</h4>
          <p>Consultando cuentas y actividad reciente.</p>
        </div>
      `;
      return;
    }

    if (adminState.clientsListError && !clients.length) {
      clientsList.innerHTML = `
        <div class="admin-clients-empty">
          <span class="admin-client-avatar" aria-hidden="true"><svg width="1em" height="1em" aria-hidden="true" focusable="false"><use href="assets/icons/ui.svg#warning"/></svg></span>
          <h4>No se pudo cargar Clientes</h4>
          <p>${escapeHtml(adminState.clientsListError)}</p>
          <button class="admin-row-button" type="button" data-admin-clients-retry>Reintentar</button>
        </div>
      `;
      return;
    }

    if (!clients.length) {
      const hasSearch = Boolean(adminState.clientSearch.trim());
      clientsList.innerHTML = `
        <div class="admin-clients-empty">
          <span class="admin-client-avatar" aria-hidden="true">CL</span>
          <h4>${hasSearch ? "No hay clientes con esa búsqueda" : "Todavía no hay clientes"}</h4>
          <p>${hasSearch ? "Prueba con otro nombre, email, WhatsApp o referencia." : "Las cuentas con perfil, pedidos, prueba gratuita o soporte aparecerán aquí."}</p>
          ${hasSearch ? `<button class="admin-row-button" type="button" data-admin-clients-clear>Limpiar búsqueda</button>` : ""}
        </div>
      `;
      return;
    }

    clientsList.innerHTML = clients.map(renderClientCard).join("");
  };

  const customerCollectionItems = (collection) => Array.isArray(collection?.items) ? collection.items : [];

  const renderCustomerText = (label, value, emptyText = "No disponible") => {
    const text = `${value || ""}`.trim();
    if (!text) return `<div class="admin-customer-text"><span>${escapeHtml(label)}</span><p>${escapeHtml(emptyText)}</p></div>`;
    if (text.length <= 220) return `<div class="admin-customer-text"><span>${escapeHtml(label)}</span><p>${escapeHtml(text)}</p></div>`;
    return `
      <details class="admin-customer-text admin-customer-text--expandable">
        <summary>${escapeHtml(label)} · Ver texto completo</summary>
        <p>${escapeHtml(text)}</p>
      </details>
    `;
  };

  const formatTimelineLabel = (event) => {
    const label = `${event?.label || formatCustomerActivityType(event?.type)}`;
    const [prefix, rawStatus] = label.split(/\s·\s(?=[^·]+$)/);
    if (!rawStatus) return label;
    const translatedStatus = event.type === "order"
      ? formatCustomerOrderStatus(rawStatus)
      : event.type === "review"
        ? formatReviewStatus(rawStatus)
        : event.type === "free_trial"
          ? formatFreeTrialStatus(rawStatus)
          : event.type === "support"
            ? formatSupportStatus(rawStatus)
            : rawStatus;
    return `${prefix} · ${translatedStatus}`;
  };

  const renderCustomerDetail = (detail) => {
    if (!clientDialogBody) return;
    const customer = detail?.customer || {};
    const summary = detail?.summary || {};
    const orders = customerCollectionItems(detail?.orders);
    const reviews = customerCollectionItems(detail?.reviews);
    const supportThreads = customerCollectionItems(detail?.support_threads);
    const timeline = customerCollectionItems(detail?.timeline);
    const freeTrial = detail?.free_trial || null;
    const displayName = getCustomerDisplayName(customer);
    const mailtoHref = getMailtoHref(customer.email);
    const whatsappHref = getWhatsappHref(customer.whatsapp);
    const currency = `${summary.currency || "EUR"}`.trim().toUpperCase() || "EUR";

    if (clientDialogTitle) clientDialogTitle.textContent = displayName;
    if (clientDialogStatus) {
      clientDialogStatus.textContent = `${pluralize(Number(summary.order_count) || 0, "pedido", "pedidos")} · ${formatCustomerActivityType(summary.last_activity_type)} ${formatDate(summary.last_activity_at, true)}`;
    }
    clientDialogBody.setAttribute("aria-busy", "false");
    clientDialogBody.innerHTML = `
      <section class="admin-detail-section admin-client-detail-hero">
        <div class="admin-detail-section__head">
          <h3>Datos básicos</h3>
          <span class="admin-client-id">ID ${escapeHtml(customer.id_short || "—")}</span>
        </div>
        <div class="admin-detail-customer admin-customer-basics">
          <div><span>Nombre</span><strong>${escapeHtml(customer.full_name || "No disponible")}</strong></div>
          ${customer.email ? `<button class="admin-copy-value" type="button" data-copy-value="${escapeHtml(customer.email)}" aria-label="Copiar email ${escapeHtml(customer.email)}"><span>Email</span><strong>${escapeHtml(customer.email)}</strong>${copyIconMarkup}</button>` : `<div><span>Email</span><strong>No disponible</strong></div>`}
          ${customer.whatsapp ? `<button class="admin-copy-value" type="button" data-copy-value="${escapeHtml(customer.whatsapp)}" aria-label="Copiar WhatsApp ${escapeHtml(customer.whatsapp)}"><span>WhatsApp</span><strong>${escapeHtml(customer.whatsapp)}</strong>${copyIconMarkup}</button>` : `<div><span>WhatsApp</span><strong>No disponible</strong></div>`}
          <div><span>Fecha de alta</span><strong>${escapeHtml(formatDate(customer.registered_at, true))}</strong></div>
        </div>
        ${(mailtoHref || whatsappHref) ? `<div class="admin-detail-actions">${mailtoHref ? `<a href="${escapeHtml(mailtoHref)}">Enviar email</a>` : ""}${whatsappHref ? `<a href="${escapeHtml(whatsappHref)}" target="_blank" rel="noopener noreferrer">Abrir WhatsApp</a>` : ""}</div>` : ""}
      </section>

      <section class="admin-detail-section">
        <div class="admin-detail-section__head"><h3>Resumen</h3></div>
        <dl class="admin-detail-grid admin-customer-summary-grid">
          <div><dt>Pedidos</dt><dd>${Number(summary.order_count) || 0}</dd></div>
          <div><dt>Pedidos activos</dt><dd>${Number(summary.active_order_count) || 0}</dd></div>
          <div><dt>Pedidos completados</dt><dd>${Number(summary.completed_order_count) || 0}</dd></div>
          <div><dt>Valor de pedidos</dt><dd>${escapeHtml(formatMoney(summary.order_value_cents, currency))}</dd></div>
          <div><dt>Pagado según registro</dt><dd>${escapeHtml(formatMoney(summary.recorded_paid_total_cents, currency))}</dd></div>
          <div><dt>Pendiente según registro</dt><dd>${escapeHtml(formatMoney(summary.recorded_pending_total_cents, currency))}</dd></div>
          <div><dt>Prueba gratuita</dt><dd>${escapeHtml(summary.free_trial_status ? formatFreeTrialStatus(summary.free_trial_status) : "No solicitada")}</dd></div>
          <div><dt>Soporte</dt><dd>${Number(summary.open_support_thread_count) || 0} abiertas de ${Number(summary.support_thread_count) || 0}</dd></div>
          <div><dt>Última actividad</dt><dd>${escapeHtml(formatCustomerActivityType(summary.last_activity_type))} · ${escapeHtml(formatDate(summary.last_activity_at, true))}</dd></div>
        </dl>
      </section>

      <section class="admin-detail-section">
        <div class="admin-detail-section__head"><h3>Pedidos</h3><span>${orders.length} de ${Number(detail?.orders?.total_count) || 0}${detail?.orders?.has_more ? " · últimos 25" : ""}</span></div>
        <div class="admin-client-orders">
          ${orders.length ? orders.map((order) => {
            const mapsUrl = getValidGoogleMapsUrl(order.google_maps_url);
            const canOpenOrder = adminState.viewOrders.some((item) => item.id === order.id);
            return `
              <article class="admin-client-order admin-customer-detail-card">
                <div class="admin-client-order__ref"><button type="button" data-copy-value="${escapeHtml(order.reference || shortRef(order.id))}" aria-label="Copiar referencia ${escapeHtml(order.reference || shortRef(order.id))}">${escapeHtml(order.reference || shortRef(order.id))}${copyIconMarkup}</button><span>${escapeHtml(formatDate(order.created_at, true))}</span></div>
                <div class="admin-client-order__total"><span>Importe</span><strong>${escapeHtml(formatMoney(order.total_cents, order.currency || currency))}</strong></div>
                <div class="admin-client-order__chips"><span class="admin-state-chip" data-tone="${orderTone(order.status)}">${escapeHtml(formatCustomerOrderStatus(order.status))}</span><span class="admin-state-chip" data-tone="${paymentTone(order.payment_status)}">Estado registrado: ${escapeHtml(formatCustomerPaymentStatus(order.payment_status))}</span>${order.management_mode ? `<span class="admin-management-chip" data-mode="${escapeHtml(order.management_mode)}">${escapeHtml(managementLabel(order.management_mode))}</span>` : ""}</div>
                <div class="admin-customer-card-actions">${mapsUrl ? `<a class="admin-client-quick-action" href="${escapeHtml(mapsUrl)}" target="_blank" rel="noopener noreferrer">Google Maps</a>` : ""}${canOpenOrder ? `<button class="admin-row-button" type="button" data-client-order-open="${escapeHtml(order.id)}">Abrir pedido</button>` : ""}</div>
                ${`${order.notes || ""}`.trim() ? renderCustomerText("Nota del cliente", order.notes) : ""}
              </article>
            `;
          }).join("") : `<p class="admin-customer-section-empty">No hay pedidos asociados.</p>`}
        </div>
      </section>

      <section class="admin-detail-section">
        <div class="admin-detail-section__head"><h3>Reseñas y personalizaciones</h3><span>${reviews.length} de ${Number(detail?.reviews?.total_count) || 0}${detail?.reviews?.has_more ? " · últimas 25" : ""}</span></div>
        <div class="admin-customer-review-list">
          ${reviews.length ? reviews.map((review) => `
            <article class="admin-customer-review admin-customer-detail-card">
              <div class="admin-customer-card-head"><div><strong>${escapeHtml(shortRef(review.order_id))} · Reseña ${Number(review.review_index) || "—"}</strong><span>${escapeHtml(formatDate(review.updated_at || review.created_at, true))}</span></div><div class="admin-client-order__chips"><span class="admin-state-chip" data-tone="${getReviewBadgeType(review.status)}">${escapeHtml(formatReviewStatus(review.status))}</span><span class="admin-management-chip">${escapeHtml(formatReviewSource(review.source))}</span></div></div>
              <dl class="admin-customer-review-meta"><div><dt>Valoración</dt><dd>${Number(review.rating) ? `${Number(review.rating)}/5` : "Sin valoración"}</dd></div><div><dt>Archivos</dt><dd>${pluralize(Number(review.image_count) || 0, "imagen", "imágenes")} · ${pluralize(Number(review.video_count) || 0, "vídeo", "vídeos")}</dd></div></dl>
              ${renderCustomerText("Texto de la reseña", review.review_text, "Sin texto disponible")}
              ${`${review.review_notes || ""}`.trim() ? renderCustomerText("Notas asociadas", review.review_notes) : ""}
            </article>
          `).join("") : `<p class="admin-customer-section-empty">No hay reseñas asociadas.</p>`}
        </div>
      </section>

      <section class="admin-detail-section">
        <div class="admin-detail-section__head"><h3>Prueba gratuita</h3>${freeTrial ? `<span class="admin-state-chip" data-tone="${getFreeTrialBadgeType(freeTrial.status)}">${escapeHtml(formatFreeTrialStatus(freeTrial.status))}</span>` : ""}</div>
        ${freeTrial ? `
          <dl class="admin-detail-grid admin-customer-trial-grid"><div><dt>Creada</dt><dd>${escapeHtml(formatDate(freeTrial.created_at, true))}</dd></div><div><dt>Actualizada</dt><dd>${escapeHtml(formatDate(freeTrial.updated_at, true))}</dd></div>${getValidGoogleMapsUrl(freeTrial.google_maps_url) ? `<div><dt>Ficha</dt><dd><a href="${escapeHtml(getValidGoogleMapsUrl(freeTrial.google_maps_url))}" target="_blank" rel="noopener noreferrer">Abrir Google Maps</a></dd></div>` : ""}</dl>
          <div class="admin-customer-text-grid">${renderCustomerText("Nota del cliente", freeTrial.note, "Sin nota del cliente")}${renderCustomerText("Texto preparado", freeTrial.review_text, "Sin texto preparado")}</div>
        ` : `<p class="admin-customer-section-empty">Este cliente no tiene una prueba gratuita asociada.</p>`}
      </section>

      <section class="admin-detail-section">
        <div class="admin-detail-section__head"><h3>Soporte</h3><span>${supportThreads.length} de ${Number(detail?.support_threads?.total_count) || 0}${detail?.support_threads?.has_more ? " · últimos 25" : ""}</span></div>
        <div class="admin-customer-support-list">
          ${supportThreads.length ? supportThreads.map((thread) => `
            <article class="admin-customer-support admin-customer-detail-card"><div class="admin-customer-card-head"><div><strong>${escapeHtml(thread.reference_code || "Soporte")}</strong><span>${escapeHtml(thread.subject || "Sin asunto")}</span></div><span class="admin-state-chip" data-tone="${getSupportStatusTone(thread.status)}">${escapeHtml(formatSupportStatus(thread.status))}</span></div><dl class="admin-customer-review-meta"><div><dt>Pedido asociado</dt><dd>${thread.order_id ? escapeHtml(shortRef(thread.order_id)) : "Soporte general"}</dd></div><div><dt>Última actividad</dt><dd>${escapeHtml(formatDate(thread.last_message_at || thread.updated_at, true))}</dd></div></dl><button class="admin-row-button" type="button" data-customer-support-open="${escapeHtml(thread.id)}">Abrir en Soporte</button></article>
          `).join("") : `<p class="admin-customer-section-empty">No hay conversaciones de soporte asociadas.</p>`}
        </div>
      </section>

      <section class="admin-detail-section admin-customer-timeline-section">
        <div class="admin-detail-section__head"><h3>Actividad reciente</h3><span>${timeline.length} de ${Number(detail?.timeline?.total_count) || 0}</span></div>
        ${detail?.timeline?.is_audit === false ? `<p class="admin-customer-timeline-note">Resumen reconstruido desde los datos actuales, no auditoría completa.</p>` : ""}
        <ol class="admin-customer-timeline">
          ${timeline.length ? timeline.map((event) => `<li data-type="${escapeHtml(event.type || "unknown")}"><span class="admin-customer-timeline__dot" aria-hidden="true"></span><div><strong>${escapeHtml(formatTimelineLabel(event))}</strong><span>${escapeHtml(formatCustomerActivityType(event.type))} · ${escapeHtml(formatDate(event.date, true))}</span></div></li>`).join("") : `<li class="admin-customer-timeline__empty">No hay actividad reciente disponible.</li>`}
        </ol>
      </section>
    `;
  };

  const openCustomerDetail = async (userId) => {
    const listCustomer = adminState.clients.find((customer) => customer.user_id === userId);
    if (!userId || !clientDialog || !clientDialogBody) return;
    const request = adminState.clientsDetailRequest + 1;
    adminState.clientsDetailRequest = request;
    adminState.activeClientUserId = userId;
    adminState.activeClientDetail = null;
    adminState.clientsDetailLoading = true;
    adminState.clientsDetailError = "";

    if (clientDialogTitle) clientDialogTitle.textContent = getCustomerDisplayName(listCustomer);
    if (clientDialogStatus) clientDialogStatus.textContent = "Cargando actividad del cliente…";
    if (clientCopyFeedback) clientCopyFeedback.textContent = "";
    clientDialogBody.setAttribute("aria-busy", "true");
    clientDialogBody.innerHTML = `<div class="admin-client-detail-state"><span class="admin-client-loader" aria-hidden="true"></span><h3>Cargando cliente</h3><p>Consultando pedidos, reseñas, prueba gratuita y soporte.</p></div>`;
    if (!clientDialog.open) clientDialog.showModal();
    document.body.classList.add("admin-dialog-open");

    try {
      const detail = await fetchCustomerDetail(userId);
      if (request !== adminState.clientsDetailRequest || userId !== adminState.activeClientUserId) return;
      if (!detail?.customer?.user_id) throw new Error("customer_not_available");
      adminState.activeClientDetail = detail;
      renderCustomerDetail(detail);
    } catch (error) {
      if (request !== adminState.clientsDetailRequest || userId !== adminState.activeClientUserId) return;
      adminState.clientsDetailError = getCustomerErrorMessage(error, "No se pudo cargar el detalle del cliente.");
      clientDialogBody.setAttribute("aria-busy", "false");
      clientDialogBody.innerHTML = `<div class="admin-client-detail-state"><span class="admin-client-avatar" aria-hidden="true"><svg width="1em" height="1em" aria-hidden="true" focusable="false"><use href="assets/icons/ui.svg#warning"/></svg></span><h3>Detalle no disponible</h3><p>${escapeHtml(adminState.clientsDetailError)}</p><button class="admin-row-button" type="button" data-admin-client-detail-retry>Reintentar</button></div>`;
      if (clientDialogStatus) clientDialogStatus.textContent = "No se pudo completar la consulta.";
      console.error("No se pudo cargar el detalle del cliente.", error);
    } finally {
      if (request === adminState.clientsDetailRequest) adminState.clientsDetailLoading = false;
    }
  };

  const renderAdminSummary = () => {
    if (!summaryNode) return;
    const orders = adminState.viewOrders;
    const reviews = orders.flatMap((order) => order.reviews);
    const metrics = [
      { label: "Pedidos totales", value: orders.length, tone: "neutral" },
      { label: "Pedidos activos", value: orders.filter((order) => ["pending", "review", "in_progress"].includes(order.status)).length, tone: "info" },
      { label: "Personalizaciones enviadas", value: reviews.filter((review) => review.source === "client" && review.status === "submitted").length, tone: "warning" },
      { label: "Reseñas por preparar", value: reviews.filter((review) => review.status === "awaiting_team").length, tone: "warning" },
      { label: "Pedidos completados", value: orders.filter((order) => order.status === "completed").length, tone: "success" },
      { label: "Pedidos cancelados", value: orders.filter((order) => order.status === "cancelled").length, tone: "danger" },
      { label: "Clientes", value: adminState.clientsOverview ? Number(adminState.clientsOverview.total_customers) || 0 : "—", tone: "info" },
      { label: "Pruebas gratuitas", value: adminState.partialErrors.freeTrials ? "—" : adminState.viewFreeTrialRequests.length, tone: "info" },
    ];

    summaryNode.innerHTML = metrics.map((metric) => `
      <article class="admin-metric" data-tone="${metric.tone}">
        <span>${escapeHtml(metric.label)}</span>
        <strong>${metric.value}</strong>
      </article>
    `).join("");
  };

  const renderAttentionActions = () => {
    if (!attentionNode) return;
    const alerts = [];

    adminState.viewOrders.forEach((order) => {
      const submitted = order.reviews.filter((review) => review.source === "client" && review.status === "submitted").length;
      const awaitingTeam = order.reviews.filter((review) => review.status === "awaiting_team").length;

      if (order.payment_status === "failed") {
        alerts.push({ priority: 1, tone: "danger", order, title: "Pago fallido", text: `${order.ref} requiere comprobar el estado de pago.` });
      }
      if (submitted) {
        alerts.push({ priority: 2, tone: "warning", order, title: "Personalización enviada", text: `${order.ref} tiene ${pluralize(submitted, "reseña", "reseñas")} enviada por el cliente.` });
      }
      if (awaitingTeam) {
        alerts.push({ priority: 3, tone: "info", order, title: "Pendiente de equipo", text: `${order.ref} tiene ${pluralize(awaitingTeam, "reseña", "reseñas")} por preparar.` });
      }
      if (order.status === "cancelled" && isWithinDays(order.updated_at || order.created_at, 30)) {
        alerts.push({ priority: 4, tone: "danger", order, title: "Pedido cancelado", text: `${order.ref} fue cancelado el ${formatDate(order.updated_at || order.created_at)}.` });
      }
    });

    const visibleAlerts = alerts
      .sort((a, b) => a.priority - b.priority || new Date(b.order.created_at).getTime() - new Date(a.order.created_at).getTime())
      .slice(0, 5);

    if (!visibleAlerts.length) {
      attentionNode.innerHTML = `
        <div class="admin-calm-state">
          <span class="admin-status-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" focusable="false"><use href="assets/icons/ui.svg#check"/></svg></span>
          <div><strong>Todo bajo control</strong><p>No hay acciones urgentes ahora mismo.</p></div>
        </div>
      `;
      return;
    }

    attentionNode.innerHTML = visibleAlerts.map((alert) => `
      <article class="admin-attention-item" data-tone="${alert.tone}">
        <span class="admin-attention-item__marker" aria-hidden="true"></span>
        <div><strong>${escapeHtml(alert.title)}</strong><p>${escapeHtml(alert.text)}</p></div>
        <button type="button" data-order-open="${escapeHtml(alert.order.id)}">Ver pedido</button>
      </article>
    `).join("");
  };

  const renderSummaryShortcut = () => {
    if (!summaryShortcut) return;
    const total = adminState.viewOrders.length;

    if (!total) {
      summaryShortcut.innerHTML = "";
      summaryShortcut.hidden = true;
      return;
    }

    summaryShortcut.hidden = false;
    summaryShortcut.innerHTML = `
      <div>
        <span>Vista completa</span>
        <strong>${pluralize(total, "pedido disponible", "pedidos disponibles")}</strong>
        <p>Consulta la lista, aplica filtros y abre el detalle de cada pedido.</p>
      </div>
      <button class="admin-summary-shortcut__button" type="button" data-admin-go-orders>
        Ir a Pedidos
        <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" focusable="false"><use href="assets/icons/ui.svg#next"/></svg>
      </button>
    `;
  };

  const getFilteredOrders = () => {
    const search = normalizeSearch(adminState.filters.search);
    return adminState.viewOrders.filter((order) => {
      const searchable = normalizeSearch([order.ref, order.customer_name, order.customer_email, order.whatsapp].filter(Boolean).join(" "));
      return (!search || searchable.includes(search))
        && (!adminState.filters.status || order.status === adminState.filters.status)
        && (!adminState.filters.payment || order.payment_status === adminState.filters.payment)
        && (!adminState.filters.mode || order.management_mode === adminState.filters.mode);
    });
  };

  const renderOrderCard = (order) => `
    <article class="admin-order-row">
      <div class="admin-order-row__identity">
        <span class="admin-order-ref">${escapeHtml(order.ref)}</span>
        <div>
          <h4>${escapeHtml(order.customer_name || "Cliente sin nombre")}</h4>
          <p>${escapeHtml(order.customer_email || "Email no disponible")}</p>
        </div>
      </div>
      <div class="admin-order-row__meta">
        <div><span>Fecha</span><strong>${escapeHtml(formatDate(order.created_at))}</strong></div>
        <div><span>Total</span><strong>${escapeHtml(formatMoney(order.total_cents, order.currency))}</strong></div>
        <div><span>Reseñas</span><strong>${order.reviewCount}</strong></div>
      </div>
      <div class="admin-order-row__packs">
        <span>Packs</span>
        <p>${escapeHtml(order.packSummary)}</p>
      </div>
      <div class="admin-order-row__states">
        <span class="admin-state-chip" data-tone="${orderTone(order.status)}">${escapeHtml(orderStatusLabels[order.status] || "Sin estado")}</span>
        <span class="admin-state-chip" data-tone="${paymentTone(order.payment_status)}">${escapeHtml(paymentStatusLabels[order.payment_status] || "Pago sin estado")}</span>
        <span class="admin-state-chip" data-tone="${order.reviewState.tone}">${escapeHtml(order.reviewState.label)}</span>
        <span class="admin-management-chip" data-mode="${escapeHtml(order.management_mode)}" aria-label="Gestión: ${escapeHtml(managementLabel(order.management_mode))}">${escapeHtml(managementLabel(order.management_mode))}</span>
      </div>
      <div class="admin-order-row__action">
        <button class="admin-row-button" type="button" data-order-open="${escapeHtml(order.id)}">Ver pedido</button>
      </div>
    </article>
  `;

  const renderOrdersList = () => {
    if (!ordersList) return;
    const filteredOrders = getFilteredOrders();
    if (ordersCount) {
      const total = adminState.viewOrders.length;
      ordersCount.textContent = filteredOrders.length === total
        ? pluralize(total, "pedido", "pedidos")
        : `${filteredOrders.length} de ${total} pedidos`;
    }

    if (!adminState.viewOrders.length) {
      ordersList.innerHTML = `
        <div class="admin-orders-empty">
          <span class="admin-status-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" focusable="false"><use href="assets/icons/ui.svg#check"/></svg></span>
          <h4>No hay pedidos todavía</h4>
          <p>Los nuevos pedidos aparecerán aquí cuando se creen.</p>
        </div>
      `;
      return;
    }

    if (!filteredOrders.length) {
      ordersList.innerHTML = `
        <div class="admin-orders-empty">
          <h4>No hay resultados con estos filtros</h4>
          <p>Prueba otra referencia, estado, pago o modo de gestión.</p>
          <button class="admin-row-button" type="button" data-admin-clear-filters>Limpiar filtros</button>
        </div>
      `;
      return;
    }

    ordersList.innerHTML = filteredOrders.map(renderOrderCard).join("");
  };

  const renderFilters = () => {
    if (searchInput && searchInput.value !== adminState.filters.search) searchInput.value = adminState.filters.search;
    filterInputs.forEach((input) => {
      const filterName = input.dataset.adminFilter;
      if (filterName && input.value !== adminState.filters[filterName]) input.value = adminState.filters[filterName];
    });
    renderOrdersList();
  };

  const renderPartialWarning = () => {
    if (!partialWarning) return;
    const failedParts = Object.keys(adminState.partialErrors).filter((part) => part !== "freeTrials");
    if (!failedParts.length) {
      partialWarning.hidden = true;
      partialWarning.innerHTML = "";
      return;
    }
    const labels = { items: "packs", reviews: "reseñas", media: "conteos multimedia" };
    partialWarning.hidden = false;
    partialWarning.innerHTML = `<strong>Carga parcial</strong><span>No se pudieron recuperar ${escapeHtml(failedParts.map((part) => labels[part]).join(", "))}. El resto de la información sigue disponible.</span>`;
  };

  const renderAdminData = () => {
    buildAdminViewModel();
    buildReviewsViewModel();
    buildFreeTrialsViewModel();
    adminState.dataReady = true;
    renderAdminSummary();
    renderAttentionActions();
    renderSummaryShortcut();
    renderPartialWarning();
    renderFilters();
    renderReviewsView();
    renderFreeTrialsView();
    renderClientsView();
    setDataState("ready");
    activateAdminView(adminState.activeView);
    if (!adminState.clientsOverview && !adminState.clientsOverviewLoading) void loadCustomersOverview();
    if (adminState.activeView !== "support") void loadSupportOverview();
  };

  const loadAdminData = async () => {
    if (!adminState.accessGranted) return;
    adminState.dataReady = false;
    setDataState("loading");
    adminState.partialErrors = {};

    try {
      const [ordersResult, freeTrialsResult] = await Promise.allSettled([
        fetchOrders(),
        fetchFreeTrialRequests(),
      ]);

      if (ordersResult.status === "rejected") throw ordersResult.reason;
      adminState.orders = ordersResult.value;
      if (freeTrialsResult.status === "fulfilled") {
        adminState.freeTrialRequests = freeTrialsResult.value;
      } else {
        adminState.freeTrialRequests = [];
        adminState.partialErrors.freeTrials = true;
        console.error("No se pudieron cargar las solicitudes de prueba gratuita.", freeTrialsResult.reason);
      }

      const orderIds = adminState.orders.map((order) => order.id).filter(Boolean);
      const [itemsResult, reviewsResult, mediaResult] = await Promise.allSettled([
        fetchOrderItems(orderIds),
        fetchOrderReviews(orderIds),
        fetchReviewMedia(orderIds),
      ]);

      const assignResult = (result, key) => {
        if (result.status === "fulfilled") {
          adminState[key] = result.value;
        } else {
          adminState[key] = [];
          adminState.partialErrors[key] = true;
          console.error(`No se pudieron cargar ${key}.`, result.reason);
        }
      };

      assignResult(itemsResult, "items");
      assignResult(reviewsResult, "reviews");
      assignResult(mediaResult, "media");
      renderAdminData();
    } catch (error) {
      console.error("No se pudieron cargar los pedidos del panel admin.", error);
      setDataState("error");
    }
  };

  const reloadFreeTrialRequests = async () => {
    if (!adminState.accessGranted) return;
    if (freeTrialsError) freeTrialsError.hidden = true;

    try {
      adminState.freeTrialRequests = await fetchFreeTrialRequests();
      delete adminState.partialErrors.freeTrials;
    } catch (error) {
      adminState.freeTrialRequests = [];
      adminState.partialErrors.freeTrials = true;
      console.error("No se pudieron recargar las solicitudes de prueba gratuita.", error);
    }

    buildFreeTrialsViewModel();
    renderAdminSummary();
    renderFreeTrialsView();
  };

  const getReviewContext = (review) => {
    const hasText = Boolean(`${review.review_text || ""}`.trim());
    if (review.source === "client") {
      if (hasText) return { label: "Texto del cliente", empty: "El cliente todavía no ha enviado el texto." };
      return { label: "Pendiente del cliente", empty: "El cliente todavía no ha enviado el texto." };
    }
    if (review.status === "awaiting_team") return { label: "Pendiente del equipo", empty: "El texto está pendiente de preparación por el equipo." };
    if (["prepared", "approved", "completed"].includes(review.status)) {
      return { label: "Texto preparado por el equipo", empty: "No hay texto preparado disponible." };
    }
    return { label: "Texto de reseña", empty: "No hay texto disponible." };
  };

  const renderReviewRating = (review) => {
    const rating = Number(review.rating);
    const hasRating = Number.isInteger(rating) && rating >= 1 && rating <= 5;
    if (!hasRating) {
      return `
        <div class="admin-review-rating admin-review-rating--empty">
          <span class="admin-review-rating__label">Valoración</span>
          <strong>Sin valoración</strong>
        </div>
      `;
    }

    const stars = Array.from({ length: 5 }, (_, index) => `<span class="${index < rating ? "is-filled" : ""}"><svg width="1em" height="1em" aria-hidden="true" focusable="false"><use href="assets/icons/ui.svg#rating-star"/></svg></span>`).join("");
    return `
      <div class="admin-review-rating" aria-label="${rating} de 5 estrellas">
        <span class="admin-review-stars" aria-hidden="true">${stars}</span>
        <strong>${rating} ${rating === 1 ? "estrella" : "estrellas"}</strong>
        <small>${review.source === "client" ? "Valoración del cliente" : "Valoración registrada"}</small>
      </div>
    `;
  };

  const renderMediaError = (reviewId, message = "No se pudieron generar los enlaces temporales.") => `
    <div class="admin-review-media-state admin-review-media-state--error" role="alert">
      <span class="admin-review-media-state__icon" aria-hidden="true"><svg width="1em" height="1em" aria-hidden="true" focusable="false"><use href="assets/icons/ui.svg#warning"/></svg></span>
      <div>
        <strong>No se pudo cargar la multimedia</strong>
        <p>${escapeHtml(message)}</p>
      </div>
      <button class="admin-media-reload-button" type="button" data-review-media-reload="${escapeHtml(reviewId)}">Volver a cargar</button>
    </div>
  `;

  const renderMediaCard = (reviewId, item) => {
    const media = item.media;
    const typeLabel = isImageMedia(media) ? "Imagen" : "Vídeo";
    const fileName = `${media.file_name || ""}`.trim() || `${typeLabel} sin nombre`;
    const mimeType = `${media.mime_type || ""}`.trim();
    const metadata = [typeLabel, formatFileSize(media.file_size_bytes), mimeType].filter(Boolean);

    if (item.error || !item.signedUrl) {
      return `
        <article class="admin-media-card is-error">
          <div class="admin-media-preview admin-media-preview--error">
            <span class="admin-review-media-state__icon" aria-hidden="true"><svg width="1em" height="1em" aria-hidden="true" focusable="false"><use href="assets/icons/ui.svg#warning"/></svg></span>
            <strong>Enlace no disponible</strong>
            <span>Prueba a generar uno nuevo.</span>
          </div>
          <div class="admin-media-card__body">
            <strong title="${escapeHtml(fileName)}">${escapeHtml(fileName)}</strong>
            <span>${escapeHtml(metadata.join(" · "))}</span>
          </div>
          <button class="admin-media-reload-button" type="button" data-review-media-reload="${escapeHtml(reviewId)}">Reintentar</button>
        </article>
      `;
    }

    const preview = isImageMedia(media)
      ? `<button class="admin-media-image-trigger" type="button" data-image-lightbox-open="${escapeHtml(media.id)}" data-review-id="${escapeHtml(reviewId)}" aria-label="Ver imagen en grande: ${escapeHtml(fileName)}">
          <img src="${escapeHtml(item.signedUrl)}" alt="Vista previa de ${escapeHtml(fileName)}" loading="lazy" data-review-media-asset="${escapeHtml(media.id)}" />
          <span class="admin-media-image-trigger__overlay" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" focusable="false"><use href="assets/icons/ui.svg#expand"/></svg>
            Ver imagen
          </span>
        </button>`
      : `<video src="${escapeHtml(item.signedUrl)}" controls preload="metadata" aria-label="Vista previa de ${escapeHtml(fileName)}" data-review-media-asset="${escapeHtml(media.id)}"></video>`;

    return `
      <article class="admin-media-card">
        <div class="admin-media-preview" aria-busy="true">
          ${preview}
          <span class="admin-media-preview__status">Cargando vista previa…</span>
        </div>
        <div class="admin-media-card__body">
          <strong title="${escapeHtml(fileName)}">${escapeHtml(fileName)}</strong>
          <span>${escapeHtml(metadata.join(" · "))}</span>
        </div>
        <button class="admin-media-download-button" type="button" data-review-media-download="${escapeHtml(media.id)}" data-review-id="${escapeHtml(reviewId)}">
          <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" focusable="false"><use href="assets/icons/ui.svg#download"/></svg>
          <span>Descargar</span>
        </button>
      </article>
    `;
  };

  const bindReviewMediaAssets = (panel) => {
    panel.querySelectorAll("[data-review-media-asset]").forEach((asset) => {
      const preview = asset.closest(".admin-media-preview");
      const status = preview?.querySelector(".admin-media-preview__status");
      const markLoaded = () => {
        preview?.classList.add("is-loaded");
        preview?.setAttribute("aria-busy", "false");
      };
      const markError = () => {
        preview?.classList.add("is-error");
        preview?.setAttribute("aria-busy", "false");
        if (status) status.textContent = "No se pudo abrir. Vuelve a cargar el enlace.";
      };

      asset.addEventListener(asset.tagName === "VIDEO" ? "loadedmetadata" : "load", markLoaded, { once: true });
      asset.addEventListener("error", markError, { once: true });
      if (asset.tagName === "IMG" && asset.complete) {
        if (asset.naturalWidth) markLoaded();
        else markError();
      }
    });
  };

  const renderReviewMediaPreview = (reviewId) => {
    const panel = getReviewMediaPanel(reviewId);
    if (!panel) return;
    const state = adminState.mediaGalleryStates.get(reviewId) || { status: "idle", items: [] };
    panel.dataset.state = state.status;

    if (state.status === "loading") {
      panel.innerHTML = `
        <div class="admin-review-media-state" role="status">
          <span class="admin-media-spinner" aria-hidden="true"></span>
          <div><strong>Generando enlaces seguros</strong><p>Las vistas previas estarán disponibles en unos segundos.</p></div>
        </div>
      `;
      return;
    }

    if (state.status === "error") {
      panel.innerHTML = renderMediaError(reviewId, state.message);
      return;
    }

    if (state.status === "expired") {
      panel.innerHTML = `
        <div class="admin-review-media-state admin-review-media-state--expired" role="status">
          <span class="admin-review-media-state__icon" aria-hidden="true">↻</span>
          <div><strong>Los enlaces han caducado</strong><p>Genera enlaces nuevos para volver a ver o descargar estos archivos.</p></div>
          <button class="admin-media-reload-button" type="button" data-review-media-reload="${escapeHtml(reviewId)}">Volver a cargar</button>
        </div>
      `;
      return;
    }

    if (state.status === "empty") {
      panel.innerHTML = `
        <div class="admin-review-media-state" role="status">
          <div><strong>Sin multimedia</strong><p>Esta reseña no tiene archivos asociados.</p></div>
        </div>
      `;
      return;
    }

    if (state.status !== "loaded") {
      panel.innerHTML = "";
      return;
    }

    const successfulItems = state.items.filter((item) => item.signedUrl);
    if (!successfulItems.length) {
      panel.innerHTML = renderMediaError(reviewId);
      return;
    }

    panel.innerHTML = `
      <div class="admin-review-media-toolbar">
        <div>
          <strong>${pluralize(state.items.length, "archivo", "archivos")}</strong>
          <span><i aria-hidden="true"></i> Enlaces temporales, 10 minutos</span>
        </div>
        <button class="admin-media-reload-button" type="button" data-review-media-reload="${escapeHtml(reviewId)}">Volver a cargar</button>
      </div>
      <div class="admin-media-grid">
        ${state.items.map((item) => renderMediaCard(reviewId, item)).join("")}
      </div>
      <p class="admin-review-media-live" role="status" aria-live="polite" data-review-media-live></p>
    `;
    bindReviewMediaAssets(panel);
  };

  const createMediaSignedUrl = async (media, options = {}) => {
    if (!adminState.accessGranted || !adminState.session?.user) {
      throw new Error("La sesión admin ya no está validada.");
    }
    if (!isSupportedMedia(media) || !media?.file_path) {
      throw new Error("El archivo no tiene una ruta o un tipo válido.");
    }

    const supabase = getSupabaseClient();
    if (!supabase?.storage) throw new Error("Supabase Storage no está disponible.");
    const signedOptions = options.download
      ? { download: safeDownloadFileName(media.file_name) }
      : undefined;
    const { data, error } = await supabase.storage
      .from(REVIEW_MEDIA_BUCKET)
      .createSignedUrl(media.file_path, SIGNED_MEDIA_TTL_SECONDS, signedOptions);

    if (error) throw error;
    const signedUrl = data?.signedUrl || "";
    let parsedUrl;
    try {
      parsedUrl = new URL(signedUrl, window.location.origin);
    } catch {
      throw new Error("Storage devolvió un enlace no válido.");
    }
    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      throw new Error("Storage devolvió un enlace no válido.");
    }
    return {
      signedUrl: parsedUrl.href,
      expiresAt: Date.now() + (SIGNED_MEDIA_TTL_SECONDS * 1000),
    };
  };

  const resetImageLightbox = () => {
    adminState.activeLightboxReviewId = "";
    imageLightboxImage?.removeAttribute("src");
    if (imageLightboxImage) imageLightboxImage.alt = "";
    if (imageLightboxName) imageLightboxName.textContent = "";
  };

  const closeImageLightbox = () => {
    if (imageLightbox?.open) {
      imageLightbox.close();
      return;
    }
    resetImageLightbox();
  };

  const openImageLightbox = (reviewId, mediaId) => {
    if (!adminState.accessGranted || !adminState.session?.user || !imageLightbox || !imageLightboxImage) return;
    const state = adminState.mediaGalleryStates.get(reviewId);
    const item = state?.status === "loaded"
      ? state.items.find((candidate) => candidate.media.id === mediaId && isImageMedia(candidate.media))
      : null;
    const isActiveUrl = item?.signedUrl && state.expiresAt > Date.now();
    if (!isActiveUrl) {
      const liveRegion = getReviewMediaPanel(reviewId)?.querySelector("[data-review-media-live]");
      if (liveRegion) liveRegion.textContent = "La imagen ya no está disponible. Vuelve a cargar los enlaces.";
      return;
    }

    const fileName = `${item.media.file_name || ""}`.trim() || "Imagen sin nombre";
    adminState.activeLightboxReviewId = reviewId;
    imageLightboxImage.src = item.signedUrl;
    imageLightboxImage.alt = `Imagen ampliada: ${fileName}`;
    if (imageLightboxName) imageLightboxName.textContent = fileName;
    if (!imageLightbox.open) imageLightbox.showModal();
  };

  const scheduleReviewMediaExpiry = (reviewId, expiresAt) => {
    window.clearTimeout(adminState.mediaExpiryTimers.get(reviewId));
    const delay = Math.max(0, expiresAt - Date.now() + 250);
    const timer = window.setTimeout(() => {
      const current = adminState.mediaGalleryStates.get(reviewId);
      if (!current || current.expiresAt !== expiresAt) return;
      if (adminState.activeLightboxReviewId === reviewId) closeImageLightbox();
      adminState.mediaGalleryStates.set(reviewId, {
        status: "expired",
        items: current.items.map((item) => ({ media: item.media, signedUrl: "", error: null })),
      });
      renderReviewMediaPreview(reviewId);
    }, delay);
    adminState.mediaExpiryTimers.set(reviewId, timer);
  };

  const loadSignedMediaForReview = async (reviewId) => {
    if (!adminState.accessGranted || !adminState.session?.user) return;
    const mediaRows = getReviewMedia(reviewId);
    if (!mediaRows.length) {
      adminState.mediaGalleryStates.set(reviewId, { status: "empty", items: [] });
      renderReviewMediaPreview(reviewId);
      return;
    }

    adminState.mediaGalleryStates.set(reviewId, { status: "loading", items: [] });
    renderReviewMediaPreview(reviewId);

    const results = await Promise.allSettled(mediaRows.map((media) => createMediaSignedUrl(media)));
    if (!adminState.accessGranted) return;

    const items = results.map((result, index) => ({
      media: mediaRows[index],
      signedUrl: result.status === "fulfilled" ? result.value.signedUrl : "",
      error: result.status === "rejected" ? result.reason : null,
    }));
    const successfulResults = results.filter((result) => result.status === "fulfilled");
    const expiresAt = successfulResults.length
      ? Math.min(...successfulResults.map((result) => result.value.expiresAt))
      : 0;

    adminState.mediaGalleryStates.set(reviewId, successfulResults.length
      ? { status: "loaded", items, expiresAt }
      : { status: "error", items, message: "Storage no pudo crear ningún enlace temporal." });
    renderReviewMediaPreview(reviewId);
    if (expiresAt) scheduleReviewMediaExpiry(reviewId, expiresAt);
  };

  const openReviewMedia = async (reviewId) => {
    if (!adminState.accessGranted || !adminState.session?.user) return;
    const panel = getReviewMediaPanel(reviewId);
    const button = getReviewMediaButton(reviewId);
    if (!panel || !button || !getReviewMedia(reviewId).length) return;

    const willOpen = panel.hidden;
    panel.hidden = !willOpen;
    button.setAttribute("aria-expanded", String(willOpen));
    const label = button.querySelector("span");
    if (label) label.textContent = willOpen ? "Ocultar multimedia" : "Ver multimedia";
    if (!willOpen) return;

    const state = adminState.mediaGalleryStates.get(reviewId);
    if (state?.status === "loaded" && state.expiresAt > Date.now()) {
      renderReviewMediaPreview(reviewId);
      return;
    }
    await loadSignedMediaForReview(reviewId);
  };

  const downloadReviewMedia = async (reviewId, mediaId, button) => {
    if (!adminState.accessGranted || !adminState.session?.user) return;
    const media = getReviewMedia(reviewId).find((item) => item.id === mediaId);
    if (!media) return;
    const panel = getReviewMediaPanel(reviewId);
    const liveRegion = panel?.querySelector("[data-review-media-live]");
    const label = button.querySelector("span");
    const previousLabel = label?.textContent || "Descargar";
    button.disabled = true;
    if (label) label.textContent = "Preparando…";
    if (liveRegion) liveRegion.textContent = "Preparando descarga segura…";

    try {
      const { signedUrl } = await createMediaSignedUrl(media, { download: true });
      const link = document.createElement("a");
      link.href = signedUrl;
      link.download = safeDownloadFileName(media.file_name);
      link.rel = "noopener";
      document.body.appendChild(link);
      link.click();
      link.remove();
      if (liveRegion) liveRegion.textContent = `Descarga preparada: ${link.download}`;
    } catch (error) {
      console.error("No se pudo generar el enlace temporal de descarga.", error);
      if (liveRegion) liveRegion.textContent = "No se pudo preparar la descarga. Vuelve a intentarlo.";
    } finally {
      button.disabled = false;
      if (label) label.textContent = previousLabel;
    }
  };

  const renderTeamReviewPrepareAction = (review, variant = "detail") => {
    if (!canPrepareTeamReview(review)) return "";
    const isPrepared = review.status === "prepared";
    const label = variant === "order"
      ? (isPrepared ? "Editar preparación" : "Preparar")
      : (isPrepared ? "Editar preparación" : "Preparar reseña");

    if (variant === "order") {
      return `<button class="admin-review-prepare-link" type="button" data-review-prepare="${escapeHtml(review.id)}">${escapeHtml(label)}</button>`;
    }

    return `
      <section class="admin-team-prepare-callout">
        <div>
          <span>${isPrepared ? "Texto preparado" : "Preparación pendiente"}</span>
          <p>${isPrepared ? "Puedes corregir la valoración, el texto o la nota interna." : "Prepara la valoración y el texto interno de esta reseña de equipo."}</p>
        </div>
        <button class="admin-button admin-button--primary" type="button" data-review-prepare="${escapeHtml(review.id)}">${escapeHtml(label)}</button>
      </section>
    `;
  };

  const renderClientReviewEditAction = (review, variant = "detail") => {
    if (!canEditClientReview(review)) return "";

    if (variant === "order") {
      return `<button class="admin-review-edit-link" type="button" data-review-edit="${escapeHtml(review.id)}">Corregir</button>`;
    }

    return `
      <section class="admin-client-edit-callout">
        <div>
          <span>Texto enviado por el cliente</span>
          <p>Corrige la valoración, el texto o la nota interna. No publica nada ni inicia acciones externas.</p>
        </div>
        <button class="admin-button admin-button--primary" type="button" data-review-edit="${escapeHtml(review.id)}">Corregir reseña</button>
      </section>
    `;
  };

  const renderCompleteReviewAction = (review, variant = "detail") => {
    if (!canCompleteReview(review)) return "";

    if (variant === "order") {
      return `<button class="admin-review-complete-link" type="button" data-review-complete="${escapeHtml(review.id)}">Finalizar</button>`;
    }

    return `
      <section class="admin-review-complete-callout">
        <div>
          <span>Marcar como completada</span>
          <p>Marca esta reseña como completada dentro del panel, sin iniciar acciones externas.</p>
        </div>
        <button class="admin-button admin-button--primary" type="button" data-review-complete="${escapeHtml(review.id)}">Finalizar reseña</button>
      </section>
    `;
  };

  const renderReviewCardActions = (review) => {
    const actions = [
      renderTeamReviewPrepareAction(review, "order"),
      renderClientReviewEditAction(review, "order"),
      renderCompleteReviewAction(review, "order"),
    ].filter(Boolean);
    return actions.length
      ? `<div class="admin-review-card__actions">${actions.join("")}</div>`
      : "";
  };

  const renderReviewDetail = (review) => {
    const imageCount = review.media.filter((media) => media.file_type === "image").length;
    const videoCount = review.media.filter((media) => media.file_type === "video").length;
    const context = getReviewContext(review);
    const reviewHasMedia = hasReviewMedia(review);
    const mediaMarkup = !adminState.partialErrors.media && reviewHasMedia
        ? `<div class="admin-review-card__media">
            <div class="admin-review-card__media-chips">
              ${imageCount ? `<span>${pluralize(imageCount, "imagen", "imágenes")}</span>` : ""}
              ${videoCount ? `<span>${pluralize(videoCount, "vídeo", "vídeos")}</span>` : ""}
            </div>
            <button class="admin-review-media-button" type="button" data-review-media-open="${escapeHtml(review.id)}" aria-expanded="false" aria-controls="${escapeHtml(mediaDomId(review.id))}">
              <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" focusable="false"><use href="assets/icons/ui.svg#photo"/></svg>
              <span>Ver multimedia</span>
            </button>
          </div>
          <div class="admin-review-media-panel" id="${escapeHtml(mediaDomId(review.id))}" data-review-media-panel="${escapeHtml(review.id)}" data-state="idle" hidden></div>`
      : "";

    return `
      <article class="admin-review-card">
        <header>
          <div class="admin-review-card__identity"><span>Reseña ${Number(review.review_index) || ""}</span><strong>${escapeHtml(context.label)}</strong></div>
          <span class="admin-state-chip" data-tone="${reviewTone(review.status)}">${escapeHtml(reviewStatusLabels[review.status] || "Sin estado")}</span>
        </header>
        ${renderReviewRating(review)}
        <div class="admin-review-card__text"><span>${escapeHtml(context.label)}</span><p>${review.review_text ? escapeHtml(review.review_text) : escapeHtml(context.empty)}</p></div>
        ${review.review_notes ? `<div class="admin-review-card__note"><span>Nota específica</span><p>${escapeHtml(review.review_notes)}</p></div>` : ""}
        ${mediaMarkup}
        ${renderReviewCardActions(review)}
      </article>
    `;
  };

  const renderReviewDetailMedia = (review) => {
    if (adminState.partialErrors.media || !review.mediaCounts.total) return "";
    return `
      <section class="admin-detail-section">
        <div class="admin-detail-section__head">
          <h3>Multimedia</h3>
          ${renderReviewMediaChips(review)}
        </div>
        <button class="admin-review-media-button admin-review-media-button--detail" type="button" data-review-media-open="${escapeHtml(review.id)}" aria-expanded="false" aria-controls="${escapeHtml(mediaDomId(review.id))}">
          <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" focusable="false"><use href="assets/icons/ui.svg#photo"/></svg>
          <span>Ver multimedia</span>
        </button>
        <div class="admin-review-media-panel" id="${escapeHtml(mediaDomId(review.id))}" data-review-media-panel="${escapeHtml(review.id)}" data-state="idle" hidden></div>
      </section>
    `;
  };

  const renderReviewDetailModal = (reviewId) => {
    const review = adminState.viewReviews.find((item) => item.id === reviewId);
    if (!review || !reviewDialog || !reviewDialogBody) return;
    const order = review.order;
    const reviewNumber = Number(review.review_index) || "";
    const context = getReviewContext(review);
    const reviewText = `${review.review_text || ""}`.trim();
    const reviewNotes = `${review.review_notes || ""}`.trim();
    const mapsUrl = getValidGoogleMapsUrl(order?.google_maps_url);
    adminState.activeReviewId = reviewId;

    if (reviewDialogTitle) reviewDialogTitle.textContent = `${review.orderRef} · Reseña ${reviewNumber}`;
    if (reviewDialogStatus) reviewDialogStatus.textContent = `${review.sourceLabel} · ${review.statusLabel}`;
    if (reviewCopyRef) reviewCopyRef.dataset.copyValue = review.orderRef;

    reviewDialogBody.innerHTML = `
      <section class="admin-detail-section">
        <div class="admin-detail-section__head">
          <h3>Reseña</h3>
          <div class="admin-review-detail__chips">
            <span class="admin-review-source-chip" data-source="${escapeHtml(review.source)}">${escapeHtml(review.sourceLabel)}</span>
            <span class="admin-state-chip" data-tone="${escapeHtml(review.badgeType)}">${escapeHtml(review.statusLabel)}</span>
          </div>
        </div>
        <dl class="admin-detail-grid admin-review-detail-grid">
          <div><dt>Pedido</dt><dd>${escapeHtml(review.orderRef)}</dd></div>
          <div><dt>Número</dt><dd>Reseña ${escapeHtml(reviewNumber)}</dd></div>
          <div><dt>Origen</dt><dd>${escapeHtml(review.sourceLabel)}</dd></div>
          <div><dt>Estado</dt><dd>${escapeHtml(review.statusLabel)}</dd></div>
          <div><dt>Creada</dt><dd>${escapeHtml(formatDate(review.created_at, true))}</dd></div>
          <div><dt>Actualizada</dt><dd>${escapeHtml(formatDate(review.updated_at, true))}</dd></div>
        </dl>
        ${renderReviewStars(review)}
      </section>

      <section class="admin-detail-section">
        <div class="admin-detail-section__head">
          <h3>Texto completo</h3>
          ${reviewText ? `<button class="admin-copy-section-button" type="button" data-copy-value="${escapeHtml(reviewText)}">${copyIconMarkup}<span>Copiar texto</span></button>` : ""}
        </div>
        <div class="admin-review-detail__text${reviewText ? "" : " is-empty"}">
          <span>${escapeHtml(context.label)}</span>
          <p>${escapeHtml(reviewText || context.empty)}</p>
        </div>
      </section>

      ${renderTeamReviewPrepareAction(review)}
      ${renderClientReviewEditAction(review)}
      ${renderCompleteReviewAction(review)}

      ${reviewNotes ? `
        <section class="admin-detail-section">
          <div class="admin-detail-section__head">
            <h3>Nota</h3>
            <button class="admin-copy-section-button" type="button" data-copy-value="${escapeHtml(reviewNotes)}">${copyIconMarkup}<span>Copiar nota</span></button>
          </div>
          <div class="admin-review-detail__note">
            <p>${escapeHtml(reviewNotes)}</p>
          </div>
        </section>
      ` : ""}

      ${order ? `
        <section class="admin-detail-section">
          <div class="admin-detail-section__head"><h3>Pedido relacionado</h3></div>
          <dl class="admin-detail-grid admin-review-order-grid">
            <div><dt>Cliente</dt><dd>${escapeHtml(order.customer_name || "No disponible")}</dd></div>
            <div><dt>Email</dt><dd>${escapeHtml(order.customer_email || "No disponible")}</dd></div>
            <div><dt>Fecha</dt><dd>${escapeHtml(formatDate(order.created_at, true))}</dd></div>
            <div><dt>Gestión</dt><dd>${escapeHtml(managementLabel(order.management_mode))}</dd></div>
            <div><dt>Estado</dt><dd><span class="admin-state-chip" data-tone="${orderTone(order.status)}">${escapeHtml(orderStatusLabels[order.status] || "Sin estado")}</span></dd></div>
            <div><dt>Pago</dt><dd><span class="admin-state-chip" data-tone="${paymentTone(order.payment_status)}">${escapeHtml(paymentStatusLabels[order.payment_status] || "Pago sin estado")}</span></dd></div>
          </dl>
          <div class="admin-detail-actions">
            <button type="button" data-review-order-open="${escapeHtml(order.id)}">Abrir pedido</button>
            ${mapsUrl ? `<a href="${escapeHtml(mapsUrl)}" target="_blank" rel="noopener noreferrer">Abrir Google Maps</a>` : ""}
          </div>
        </section>
      ` : ""}

      ${renderReviewDetailMedia(review)}
    `;

    if (reviewCopyFeedback) reviewCopyFeedback.textContent = "";
    if (!reviewDialog.open) reviewDialog.showModal();
    document.body.classList.add("admin-dialog-open");
  };

  const renderFreeTrialDetail = (requestId) => {
    const request = adminState.viewFreeTrialRequests.find((item) => item.id === requestId);
    if (!request || !freeTrialDialog || !freeTrialDialogBody) return;
    adminState.activeFreeTrialId = requestId;

    if (freeTrialDialogTitle) freeTrialDialogTitle.textContent = request.ref;
    if (freeTrialDialogStatus) freeTrialDialogStatus.textContent = request.statusLabel;
    if (freeTrialCopyRef) freeTrialCopyRef.dataset.copyValue = request.ref;

    freeTrialDialogBody.innerHTML = `
      <section class="admin-detail-section">
        <div class="admin-detail-section__head">
          <h3>Solicitud</h3>
          <span class="admin-state-chip" data-tone="${request.badgeType}">${escapeHtml(request.statusLabel)}</span>
        </div>
        <dl class="admin-detail-grid admin-free-trial-detail-grid">
          <div><dt>Referencia</dt><dd>${escapeHtml(request.ref)}</dd></div>
          <div><dt>Fecha de solicitud</dt><dd>${escapeHtml(formatDate(request.created_at, true))}</dd></div>
          <div><dt>Estado</dt><dd>${escapeHtml(request.statusLabel)}</dd></div>
          <div><dt>Última actualización</dt><dd>${escapeHtml(formatDate(request.updated_at, true))}</dd></div>
        </dl>
        <div class="admin-detail-actions">
          <button type="button" data-free-trial-manage="${escapeHtml(request.id)}">Cambiar estado</button>
        </div>
      </section>

      <section class="admin-detail-section">
        <div class="admin-detail-section__head"><h3>Google Maps</h3></div>
        <div class="admin-free-trial-map">
          <span>URL recibida</span>
          <p>${escapeHtml(request.google_maps_url || "No disponible")}</p>
          ${request.google_maps_url && !request.mapsUrl ? `<small>El enlace guardado no cumple la validación para abrir Google Maps.</small>` : ""}
        </div>
        ${request.mapsUrl ? `
          <div class="admin-detail-actions">
            <a href="${escapeHtml(request.mapsUrl)}" target="_blank" rel="noopener noreferrer">Abrir Google Maps</a>
          </div>
        ` : ""}
      </section>

      <section class="admin-detail-section">
        <div class="admin-detail-section__head"><h3>Nota del cliente</h3></div>
        <div class="admin-detail-note">
          <span>Mensaje incluido al solicitar la prueba</span>
          <p>${request.note ? escapeHtml(request.note) : "Sin nota del cliente."}</p>
        </div>
      </section>

      <section class="admin-detail-section">
        <div class="admin-detail-section__head">
          <h3>Reseña gratuita</h3>
          ${renderReviewStars({ rating: 5 }, true)}
        </div>
        <div class="admin-detail-note">
          <span>Texto final preparado por el admin</span>
          <p>${request.review_text ? escapeHtml(request.review_text) : "Aún no hay texto final para esta prueba."}</p>
        </div>
      </section>
    `;

    if (freeTrialCopyFeedback) freeTrialCopyFeedback.textContent = "";
    if (!freeTrialDialog.open) freeTrialDialog.showModal();
    document.body.classList.add("admin-dialog-open");
  };

  const renderOrderDetail = (orderId) => {
    const order = adminState.viewOrders.find((item) => item.id === orderId);
    if (!order || !orderDialog || !orderDialogBody) return;
    adminState.activeOrderId = orderId;

    const mapsUrl = getValidGoogleMapsUrl(order.google_maps_url);
    const mailtoHref = getMailtoHref(order.customer_email);
    const whatsappHref = getWhatsappHref(order.whatsapp);
    const itemMarkup = adminState.partialErrors.items
      ? `<p class="admin-detail-muted">Los packs no están disponibles en esta carga.</p>`
      : order.items.length
        ? order.items.map((item) => `
          <article class="admin-detail-line">
            <div><strong>${escapeHtml(item.pack_name || "Pack")}</strong><span>${Number(item.quantity) || 1} × ${escapeHtml(formatMoney(item.unit_price_cents, order.currency))}</span></div>
            <strong>${escapeHtml(formatMoney(item.subtotal_cents, order.currency))}</strong>
          </article>
        `).join("")
        : `<p class="admin-detail-muted">No hay packs asociados.</p>`;

    const reviewsMarkup = adminState.partialErrors.reviews
      ? `<div class="admin-detail-inline-error">No se pudieron cargar las reseñas en esta consulta.</div>`
      : order.reviews.length
        ? order.reviews.map(renderReviewDetail).join("")
        : `<div class="admin-detail-empty"><strong>Sin reseñas asociadas</strong><p>Este pedido todavía no tiene reseñas disponibles.</p></div>`;

    if (orderDialogTitle) orderDialogTitle.textContent = order.ref;
    if (dialogCopyRef) dialogCopyRef.dataset.copyValue = order.ref;
    if (orderDialogStatus) orderDialogStatus.textContent = `${orderStatusLabels[order.status] || "Sin estado"} · ${paymentStatusLabels[order.payment_status] || "Pago sin estado"}`;

    orderDialogBody.innerHTML = `
      <section class="admin-detail-section admin-detail-section--customer">
        <div class="admin-detail-section__head"><h3>Cliente</h3><span class="admin-management-chip" data-mode="${escapeHtml(order.management_mode)}" aria-label="Gestión: ${escapeHtml(managementLabel(order.management_mode))}">${escapeHtml(managementLabel(order.management_mode))}</span></div>
        <div class="admin-detail-customer">
          <div><span>Nombre</span><strong>${escapeHtml(order.customer_name || "No disponible")}</strong></div>
          ${order.customer_email ? `
            <button class="admin-copy-value" type="button" data-copy-value="${escapeHtml(order.customer_email)}" aria-label="Copiar email ${escapeHtml(order.customer_email)}">
              <span>Email</span><strong>${escapeHtml(order.customer_email)}</strong>${copyIconMarkup}
            </button>
          ` : `<div><span>Email</span><strong>No disponible</strong></div>`}
          ${order.whatsapp ? `
            <button class="admin-copy-value" type="button" data-copy-value="${escapeHtml(order.whatsapp)}" aria-label="Copiar WhatsApp ${escapeHtml(order.whatsapp)}">
              <span>WhatsApp</span><strong>${escapeHtml(order.whatsapp)}</strong>${copyIconMarkup}
            </button>
          ` : `<div><span>WhatsApp</span><strong>No disponible</strong></div>`}
        </div>
        <div class="admin-detail-actions">
          ${mailtoHref ? `<a href="${escapeHtml(mailtoHref)}">Enviar email</a>` : ""}
          ${whatsappHref ? `<a href="${escapeHtml(whatsappHref)}" target="_blank" rel="noopener noreferrer">Abrir WhatsApp</a>` : ""}
          ${mapsUrl ? `<a href="${escapeHtml(mapsUrl)}" target="_blank" rel="noopener noreferrer">Abrir Google Maps</a>` : ""}
        </div>
      </section>

      <section class="admin-detail-section">
        <div class="admin-detail-section__head"><h3>Resumen</h3></div>
        <dl class="admin-detail-grid">
          <div><dt>Fecha</dt><dd>${escapeHtml(formatDate(order.created_at, true))}</dd></div>
          <div><dt>Total</dt><dd>${escapeHtml(formatMoney(order.total_cents, order.currency))}</dd></div>
          <div><dt>Estado</dt><dd><span class="admin-state-chip" data-tone="${orderTone(order.status)}">${escapeHtml(orderStatusLabels[order.status] || "Sin estado")}</span></dd></div>
          <div><dt>Pago</dt><dd><span class="admin-state-chip" data-tone="${paymentTone(order.payment_status)}">${escapeHtml(paymentStatusLabels[order.payment_status] || "Pago sin estado")}</span></dd></div>
          <div><dt>Gestión</dt><dd><span class="admin-management-chip" data-mode="${escapeHtml(order.management_mode)}">${escapeHtml(managementLabel(order.management_mode))}</span></dd></div>
          <div><dt>Reseñas</dt><dd>${order.reviewCount}</dd></div>
        </dl>
        <div class="admin-detail-note"><span>Notas generales</span><p>${order.notes ? escapeHtml(order.notes) : "Sin notas generales."}</p></div>
      </section>

      <section class="admin-detail-section">
        <div class="admin-detail-section__head"><h3>Packs comprados</h3></div>
        <div class="admin-detail-lines">${itemMarkup}</div>
      </section>

      <section class="admin-detail-section">
        <div class="admin-detail-section__head"><h3>Reseñas asociadas</h3><span>${order.reviewCount}</span></div>
        <div class="admin-detail-reviews">${reviewsMarkup}</div>
      </section>
    `;

    if (copyFeedback) copyFeedback.textContent = "";
    if (!orderDialog.open) orderDialog.showModal();
    document.body.classList.add("admin-dialog-open");
  };

  const getPreparationErrorMessage = (error) => {
    const errorText = [error?.message, error?.details, error?.hint, error?.code]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    const knownErrors = [
      ["review_text_required", "Escribe el texto de la reseña."],
      ["invalid_rating", "Elige una valoración entre 3 y 5 estrellas."],
      ["invalid_review_status", "Esta reseña ya no se puede preparar desde aquí."],
      ["only_team_reviews_can_be_prepared", "Solo se pueden preparar reseñas del equipo."],
      ["admin_required", "No tienes permisos para esta acción."],
      ["authentication_required", "No tienes permisos para esta acción."],
    ];
    return knownErrors.find(([errorKey]) => errorText.includes(errorKey))?.[1]
      || "No se pudo guardar la preparación.";
  };

  const showPreparationFeedback = (message = "") => {
    if (!reviewPrepareFeedback) return;
    reviewPrepareFeedback.textContent = message;
    reviewPrepareFeedback.hidden = !message;
  };

  const setPreparationSaving = (isSaving) => {
    adminState.preparationSaving = isSaving;
    if (reviewPrepareSave) {
      reviewPrepareSave.disabled = isSaving;
      reviewPrepareSave.setAttribute("aria-busy", String(isSaving));
      const label = reviewPrepareSave.querySelector("span");
      if (label) label.textContent = isSaving ? "Guardando…" : "Guardar preparación";
    }
    if (reviewPrepareCancel) reviewPrepareCancel.disabled = isSaving;
    if (reviewPrepareDialogClose) reviewPrepareDialogClose.disabled = isSaving;
  };

  const resetPreparationState = () => {
    reviewPrepareForm?.reset();
    showPreparationFeedback();
    setPreparationSaving(false);
    adminState.activePreparationReviewId = "";
    adminState.preparationOrigin = "";
  };

  const closeReviewPreparationDialog = () => {
    if (!reviewPrepareDialog?.open || adminState.preparationSaving) return;
    reviewPrepareDialog.close();
  };

  const openReviewPreparationDialog = (reviewId, origin) => {
    const review = adminState.viewReviews.find((item) => item.id === reviewId);
    if (!reviewPrepareDialog || !reviewPrepareForm || !canPrepareTeamReview(review)) return;
    if (!['review', 'order'].includes(origin)) return;

    adminState.activePreparationReviewId = review.id;
    adminState.preparationOrigin = origin;
    setPreparationSaving(false);
    reviewPrepareForm.reset();
    showPreparationFeedback();

    const isPrepared = review.status === "prepared";
    if (reviewPrepareDialogTitle) reviewPrepareDialogTitle.textContent = isPrepared ? "Editar preparación" : "Preparar reseña";
    if (reviewPrepareDialogStatus) reviewPrepareDialogStatus.textContent = "Solo prepara el texto; no inicia ninguna acción externa.";
    if (reviewPrepareOrder) reviewPrepareOrder.textContent = review.orderRef;
    if (reviewPrepareNumber) reviewPrepareNumber.textContent = `Reseña ${Number(review.review_index) || "—"}`;
    if (reviewPrepareCurrentStatus) reviewPrepareCurrentStatus.textContent = review.statusLabel;

    const rating = Number(review.rating);
    if ([3, 4, 5].includes(rating)) {
      const ratingInput = reviewPrepareForm.querySelector(`input[name="review-rating"][value="${rating}"]`);
      if (ratingInput) ratingInput.checked = true;
    }
    if (reviewPrepareText) reviewPrepareText.value = review.review_text || "";
    if (reviewPrepareNotes) reviewPrepareNotes.value = review.review_notes || "";

    if (!reviewPrepareDialog.open) reviewPrepareDialog.showModal();
    document.body.classList.add("admin-dialog-open");
    window.requestAnimationFrame(() => {
      if (reviewPrepareText?.value) reviewPrepareText.focus();
      else reviewPrepareForm.querySelector('input[name="review-rating"]:checked, input[name="review-rating"]')?.focus();
    });
  };

  const replacePreparedReviewInMemory = (updatedReview) => {
    adminState.reviews = adminState.reviews.map((review) => (
      review.id === updatedReview.id ? { ...review, ...updatedReview } : review
    ));
  };

  const submitReviewPreparation = async () => {
    if (adminState.preparationSaving || !reviewPrepareForm) return;
    const review = adminState.reviews.find((item) => item.id === adminState.activePreparationReviewId);

    if (!adminState.accessGranted || !adminState.session?.user || !adminState.dataReady) {
      showPreparationFeedback("No tienes permisos para esta acción.");
      return;
    }
    if (!review || !["awaiting_team", "prepared"].includes(review.status)) {
      showPreparationFeedback("Esta reseña ya no se puede preparar desde aquí.");
      return;
    }
    if (review.source !== "team") {
      showPreparationFeedback("Solo se pueden preparar reseñas del equipo.");
      return;
    }

    const ratingInput = reviewPrepareForm.querySelector('input[name="review-rating"]:checked');
    const rating = Number(ratingInput?.value);
    const reviewText = `${reviewPrepareText?.value || ""}`.trim();
    const reviewNotes = `${reviewPrepareNotes?.value || ""}`.trim();

    if (![3, 4, 5].includes(rating)) {
      showPreparationFeedback("Elige una valoración entre 3 y 5 estrellas.");
      reviewPrepareForm.querySelector('input[name="review-rating"]')?.focus();
      return;
    }
    if (!reviewText) {
      showPreparationFeedback("Escribe el texto de la reseña.");
      reviewPrepareText?.focus();
      return;
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      showPreparationFeedback("No se pudo guardar la preparación.");
      return;
    }

    setPreparationSaving(true);
    showPreparationFeedback();
    try {
      const { data, error } = await supabase.rpc("admin_prepare_team_review", {
        p_review_id: review.id,
        p_rating: rating,
        p_review_text: reviewText,
        p_review_notes: reviewNotes || null,
      });
      if (error) throw error;

      const updatedReview = Array.isArray(data) ? data[0] : data;
      if (!updatedReview || updatedReview.id !== review.id) {
        throw new Error("invalid_prepare_response");
      }

      const origin = adminState.preparationOrigin;
      replacePreparedReviewInMemory(updatedReview);
      setPreparationSaving(false);
      reviewPrepareDialog?.close();
      renderAdminData();

      if (origin === "review" && reviewDialog?.open) {
        renderReviewDetailModal(updatedReview.id);
      } else if (origin === "order" && orderDialog?.open) {
        renderOrderDetail(updatedReview.order_id);
      }
      showCopyFeedback("Preparación guardada.");
    } catch (error) {
      console.error("No se pudo guardar la preparación de la reseña.", error);
      showPreparationFeedback(getPreparationErrorMessage(error));
      setPreparationSaving(false);
    }
  };

  const getClientEditErrorMessage = (error) => {
    const errorText = [error?.message, error?.details, error?.hint, error?.code]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    const knownErrors = [
      ["review_text_required", "Escribe el texto de la reseña."],
      ["invalid_rating", "Elige una valoración entre 3 y 5 estrellas."],
      ["invalid_review_status", "Esta reseña ya no se puede corregir desde aquí."],
      ["only_client_reviews_can_be_edited", "Solo se pueden corregir reseñas enviadas por clientes."],
      ["admin_required", "No tienes permisos para esta acción."],
      ["authentication_required", "No tienes permisos para esta acción."],
    ];
    return knownErrors.find(([errorKey]) => errorText.includes(errorKey))?.[1]
      || "No se pudo guardar la corrección.";
  };

  const showClientEditFeedback = (message = "") => {
    if (!reviewEditFeedback) return;
    reviewEditFeedback.textContent = message;
    reviewEditFeedback.hidden = !message;
  };

  const setClientEditSaving = (isSaving) => {
    adminState.clientEditSaving = isSaving;
    if (reviewEditSave) {
      reviewEditSave.disabled = isSaving;
      reviewEditSave.setAttribute("aria-busy", String(isSaving));
      const label = reviewEditSave.querySelector("span");
      if (label) label.textContent = isSaving ? "Guardando…" : "Guardar corrección";
    }
    if (reviewEditCancel) reviewEditCancel.disabled = isSaving;
    if (reviewEditDialogClose) reviewEditDialogClose.disabled = isSaving;
  };

  const resetClientEditState = () => {
    reviewEditForm?.reset();
    showClientEditFeedback();
    setClientEditSaving(false);
    adminState.activeClientEditReviewId = "";
    adminState.clientEditOrigin = "";
  };

  const closeClientReviewEditDialog = () => {
    if (!reviewEditDialog?.open || adminState.clientEditSaving) return;
    reviewEditDialog.close();
  };

  const openClientReviewEditDialog = (reviewId, origin) => {
    const review = adminState.viewReviews.find((item) => item.id === reviewId);
    if (!reviewEditDialog || !reviewEditForm || !canEditClientReview(review)) return;
    if (!["review", "order"].includes(origin)) return;

    adminState.activeClientEditReviewId = review.id;
    adminState.clientEditOrigin = origin;
    setClientEditSaving(false);
    reviewEditForm.reset();
    showClientEditFeedback();

    if (reviewEditDialogTitle) reviewEditDialogTitle.textContent = "Corregir reseña";
    if (reviewEditDialogStatus) reviewEditDialogStatus.textContent = "Corrige el texto enviado por el cliente. No publica nada ni inicia acciones externas.";
    if (reviewEditOrder) reviewEditOrder.textContent = review.orderRef;
    if (reviewEditNumber) reviewEditNumber.textContent = `Reseña ${Number(review.review_index) || "—"}`;
    if (reviewEditCurrentStatus) reviewEditCurrentStatus.textContent = review.statusLabel;

    const rating = Number(review.rating);
    if ([3, 4, 5].includes(rating)) {
      const ratingInput = reviewEditForm.querySelector(`input[name="review-edit-rating"][value="${rating}"]`);
      if (ratingInput) ratingInput.checked = true;
    }
    if (reviewEditText) reviewEditText.value = review.review_text || "";
    if (reviewEditNotes) reviewEditNotes.value = review.review_notes || "";

    if (!reviewEditDialog.open) reviewEditDialog.showModal();
    document.body.classList.add("admin-dialog-open");
    window.requestAnimationFrame(() => {
      if (reviewEditText?.value) reviewEditText.focus();
      else reviewEditForm.querySelector('input[name="review-edit-rating"]:checked, input[name="review-edit-rating"]')?.focus();
    });
  };

  const replaceClientReviewContentInMemory = (updatedReview) => {
    adminState.reviews = adminState.reviews.map((review) => (
      review.id === updatedReview.id
        ? {
            ...review,
            rating: updatedReview.rating,
            review_text: updatedReview.review_text,
            review_notes: updatedReview.review_notes,
            updated_at: updatedReview.updated_at,
          }
        : review
    ));
  };

  const submitClientReviewEdit = async () => {
    if (adminState.clientEditSaving || !reviewEditForm) return;
    const review = adminState.reviews.find((item) => item.id === adminState.activeClientEditReviewId);

    if (!adminState.accessGranted || !adminState.session?.user || !adminState.dataReady) {
      showClientEditFeedback("No tienes permisos para esta acción.");
      return;
    }
    if (!review) {
      showClientEditFeedback("No se pudo guardar la corrección.");
      return;
    }
    if (review.source !== "client") {
      showClientEditFeedback("Solo se pueden corregir reseñas enviadas por clientes.");
      return;
    }
    if (review.status !== "submitted") {
      showClientEditFeedback("Esta reseña ya no se puede corregir desde aquí.");
      return;
    }

    const ratingInput = reviewEditForm.querySelector('input[name="review-edit-rating"]:checked');
    const rating = Number(ratingInput?.value);
    const reviewText = `${reviewEditText?.value || ""}`.trim();
    const reviewNotes = `${reviewEditNotes?.value || ""}`.trim();

    if (![3, 4, 5].includes(rating)) {
      showClientEditFeedback("Elige una valoración entre 3 y 5 estrellas.");
      reviewEditForm.querySelector('input[name="review-edit-rating"]')?.focus();
      return;
    }
    if (!reviewText) {
      showClientEditFeedback("Escribe el texto de la reseña.");
      reviewEditText?.focus();
      return;
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      showClientEditFeedback("No se pudo guardar la corrección.");
      return;
    }

    setClientEditSaving(true);
    showClientEditFeedback();
    try {
      const { data, error } = await supabase.rpc("admin_update_client_review_content", {
        p_review_id: review.id,
        p_rating: rating,
        p_review_text: reviewText,
        p_review_notes: reviewNotes || null,
      });
      if (error) throw error;

      const updatedReview = Array.isArray(data) ? data[0] : data;
      if (
        !updatedReview
        || updatedReview.id !== review.id
        || updatedReview.source !== "client"
        || updatedReview.status !== "submitted"
      ) {
        throw new Error("invalid_client_edit_response");
      }

      const origin = adminState.clientEditOrigin;
      replaceClientReviewContentInMemory(updatedReview);
      setClientEditSaving(false);
      reviewEditDialog?.close();
      renderAdminData();

      if (origin === "review" && reviewDialog?.open) {
        renderReviewDetailModal(updatedReview.id);
      } else if (origin === "order" && orderDialog?.open) {
        renderOrderDetail(updatedReview.order_id);
      }
      showCopyFeedback("Corrección guardada.");
    } catch (error) {
      console.error("No se pudo guardar la corrección de la reseña.", error);
      showClientEditFeedback(getClientEditErrorMessage(error));
      setClientEditSaving(false);
    }
  };

  const getCompletionErrorMessage = (error) => {
    const errorText = [error?.message, error?.details, error?.hint, error?.code]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    const knownErrors = [
      ["invalid_review_status", "Esta reseña ya no se puede finalizar desde aquí."],
      ["invalid_review_source", "No se puede finalizar esta reseña desde aquí."],
      ["admin_required", "No tienes permisos para esta acción."],
      ["authentication_required", "No tienes permisos para esta acción."],
      ["review_not_found", "No se encontró la reseña."],
    ];
    return knownErrors.find(([errorKey]) => errorText.includes(errorKey))?.[1]
      || "No se pudo finalizar la reseña.";
  };

  const showCompletionFeedback = (message = "") => {
    if (!reviewCompleteFeedback) return;
    reviewCompleteFeedback.textContent = message;
    reviewCompleteFeedback.hidden = !message;
  };

  const setCompletionSaving = (isSaving) => {
    adminState.completionSaving = isSaving;
    if (reviewCompleteSave) {
      reviewCompleteSave.disabled = isSaving;
      reviewCompleteSave.setAttribute("aria-busy", String(isSaving));
      const label = reviewCompleteSave.querySelector("span");
      if (label) label.textContent = isSaving ? "Finalizando…" : "Finalizar reseña";
    }
    if (reviewCompleteCancel) reviewCompleteCancel.disabled = isSaving;
    if (reviewCompleteDialogClose) reviewCompleteDialogClose.disabled = isSaving;
  };

  const resetCompletionState = () => {
    showCompletionFeedback();
    setCompletionSaving(false);
    adminState.activeCompletionReviewId = "";
    adminState.completionOrigin = "";
  };

  const closeReviewCompletionDialog = () => {
    if (!reviewCompleteDialog?.open || adminState.completionSaving) return;
    reviewCompleteDialog.close();
  };

  const openReviewCompletionDialog = (reviewId, origin) => {
    const review = adminState.viewReviews.find((item) => item.id === reviewId);
    if (!reviewCompleteDialog || !reviewCompleteForm || !canCompleteReview(review)) return;
    if (!["review", "order"].includes(origin)) return;

    adminState.activeCompletionReviewId = review.id;
    adminState.completionOrigin = origin;
    setCompletionSaving(false);
    showCompletionFeedback();

    if (reviewCompleteOrder) reviewCompleteOrder.textContent = review.orderRef;
    if (reviewCompleteNumber) reviewCompleteNumber.textContent = `Reseña ${Number(review.review_index) || "—"}`;
    if (reviewCompleteSource) reviewCompleteSource.textContent = review.sourceLabel;
    if (reviewCompleteCurrentStatus) reviewCompleteCurrentStatus.textContent = review.statusLabel;

    if (!reviewCompleteDialog.open) reviewCompleteDialog.showModal();
    document.body.classList.add("admin-dialog-open");
    window.requestAnimationFrame(() => reviewCompleteCancel?.focus());
  };

  const replaceCompletedReviewInMemory = (updatedReview) => {
    adminState.reviews = adminState.reviews.map((review) => (
      review.id === updatedReview.id
        ? {
            ...review,
            status: updatedReview.status,
            updated_at: updatedReview.updated_at,
          }
        : review
    ));
  };

  const submitReviewCompletion = async () => {
    if (adminState.completionSaving || !reviewCompleteForm) return;
    const review = adminState.reviews.find((item) => item.id === adminState.activeCompletionReviewId);

    if (!adminState.accessGranted || !adminState.session?.user || !adminState.dataReady) {
      showCompletionFeedback("No tienes permisos para esta acción.");
      return;
    }
    if (!review) {
      showCompletionFeedback("No se encontró la reseña.");
      return;
    }
    if (!["team", "client"].includes(review.source)) {
      showCompletionFeedback("No se puede finalizar esta reseña desde aquí.");
      return;
    }
    if (
      (review.source === "team" && review.status !== "prepared")
      || (review.source === "client" && review.status !== "submitted")
    ) {
      showCompletionFeedback("Esta reseña ya no se puede finalizar desde aquí.");
      return;
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      showCompletionFeedback("No se pudo finalizar la reseña.");
      return;
    }

    setCompletionSaving(true);
    showCompletionFeedback();
    try {
      const { data, error } = await supabase.rpc("admin_complete_review", {
        p_review_id: review.id,
      });
      if (error) throw error;

      const updatedReview = Array.isArray(data) ? data[0] : data;
      if (
        !updatedReview
        || updatedReview.id !== review.id
        || updatedReview.order_id !== review.order_id
        || updatedReview.source !== review.source
        || updatedReview.status !== "completed"
      ) {
        throw new Error("invalid_complete_response");
      }

      const origin = adminState.completionOrigin;
      replaceCompletedReviewInMemory(updatedReview);
      setCompletionSaving(false);
      reviewCompleteDialog.close();
      renderAdminData();

      if (origin === "review" && reviewDialog?.open) {
        renderReviewDetailModal(updatedReview.id);
      } else if (origin === "order" && orderDialog?.open) {
        renderOrderDetail(updatedReview.order_id);
      }
      showCopyFeedback("Reseña completada.");
    } catch (error) {
      console.error("No se pudo finalizar la reseña.", error);
      showCompletionFeedback(getCompletionErrorMessage(error));
      setCompletionSaving(false);
    }
  };

  const getFreeTrialStatusErrorMessage = (error) => {
    const errorText = [error?.message, error?.details, error?.hint, error?.code]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    const knownErrors = [
      ["invalid_free_trial_status", "El estado seleccionado no es válido."],
      ["request_not_found", "No se encontró la solicitud."],
      ["admin_required", "No tienes permisos para esta acción."],
      ["authentication_required", "No tienes permisos para esta acción."],
      ["review_text_required", "Escribe el texto final de la reseña."],
    ];
    return knownErrors.find(([errorKey]) => errorText.includes(errorKey))?.[1]
      || "No se pudo guardar el estado.";
  };

  const showFreeTrialStatusFeedback = (message = "") => {
    if (!freeTrialStatusFeedback) return;
    freeTrialStatusFeedback.textContent = message;
    freeTrialStatusFeedback.hidden = !message;
  };

  const showFreeTrialStatusToast = () => {
    if (!freeTrialStatusToast) return;
    window.clearTimeout(adminState.freeTrialStatusToastTimer);
    freeTrialStatusToast.hidden = false;
    adminState.freeTrialStatusToastTimer = window.setTimeout(() => {
      freeTrialStatusToast.hidden = true;
    }, 2400);
  };

  const syncFreeTrialReviewTextState = () => {
    const selectedStatus = freeTrialStatusForm
      ?.querySelector('input[name="free-trial-status"]:checked')
      ?.value;
    const canPrepareReview = selectedStatus === "active" || selectedStatus === "completed";
    const isCompleted = selectedStatus === "completed";

    if (freeTrialStatusReviewText) {
      freeTrialStatusReviewText.required = isCompleted;
      freeTrialStatusReviewText.setAttribute("aria-required", String(isCompleted));
      freeTrialStatusReviewText.disabled = adminState.freeTrialStatusSaving || !canPrepareReview;
      freeTrialStatusReviewText.closest(".admin-free-trial-review-field")
        ?.classList.toggle("is-disabled", !canPrepareReview);
    }
    if (freeTrialReviewRequirement) {
      freeTrialReviewRequirement.textContent = isCompleted
        ? "Obligatorio"
        : selectedStatus === "active"
          ? "Opcional en En proceso"
          : "Disponible en En proceso";
    }
  };

  const setFreeTrialStatusSaving = (isSaving) => {
    adminState.freeTrialStatusSaving = isSaving;
    if (freeTrialStatusSave) {
      freeTrialStatusSave.disabled = isSaving;
      freeTrialStatusSave.setAttribute("aria-busy", String(isSaving));
      const label = freeTrialStatusSave.querySelector("span");
      if (label) label.textContent = isSaving ? "Guardando…" : "Guardar estado";
    }
    if (freeTrialStatusCancel) freeTrialStatusCancel.disabled = isSaving;
    if (freeTrialStatusDialogClose) freeTrialStatusDialogClose.disabled = isSaving;
    freeTrialStatusForm?.querySelectorAll('input[name="free-trial-status"]').forEach((control) => {
      control.disabled = isSaving;
    });
    syncFreeTrialReviewTextState();
  };

  const resetFreeTrialStatusState = () => {
    freeTrialStatusForm?.reset();
    showFreeTrialStatusFeedback();
    setFreeTrialStatusSaving(false);
    adminState.activeFreeTrialStatusId = "";
    adminState.freeTrialStatusOrigin = "";
  };

  const closeFreeTrialStatusDialog = () => {
    if (!freeTrialStatusDialog?.open || adminState.freeTrialStatusSaving) return;
    freeTrialStatusDialog.close();
  };

  const openFreeTrialStatusDialog = (requestId, origin) => {
    const request = adminState.viewFreeTrialRequests.find((item) => item.id === requestId);
    if (!freeTrialStatusDialog || !freeTrialStatusForm || !canManageFreeTrialRequest(request)) return;
    if (!["list", "detail"].includes(origin)) return;

    adminState.activeFreeTrialStatusId = request.id;
    adminState.freeTrialStatusOrigin = origin;
    freeTrialStatusForm.reset();
    setFreeTrialStatusSaving(false);
    showFreeTrialStatusFeedback();

    if (freeTrialStatusRef) freeTrialStatusRef.textContent = request.ref;
    if (freeTrialStatusCurrent) {
      freeTrialStatusCurrent.textContent = request.statusLabel;
      freeTrialStatusCurrent.dataset.tone = request.badgeType;
    }

    const mapsUrl = `${request.google_maps_url || ""}`.trim();
    if (freeTrialStatusMapsRow) freeTrialStatusMapsRow.hidden = !mapsUrl;
    if (freeTrialStatusMaps) freeTrialStatusMaps.textContent = mapsUrl;

    const clientNote = `${request.note || ""}`.trim();
    if (freeTrialStatusClientNote) {
      freeTrialStatusClientNote.textContent = clientNote || "Sin nota del cliente.";
    }
    if (freeTrialStatusReviewText) {
      freeTrialStatusReviewText.value = request.review_text || "";
    }

    if (validFreeTrialStatuses.has(request.status)) {
      const statusInput = freeTrialStatusForm.querySelector(`input[name="free-trial-status"][value="${request.status}"]`);
      if (statusInput) statusInput.checked = true;
    }
    syncFreeTrialReviewTextState();

    if (!freeTrialStatusDialog.open) freeTrialStatusDialog.showModal();
    document.body.classList.add("admin-dialog-open");
    window.requestAnimationFrame(() => {
      freeTrialStatusForm.querySelector('input[name="free-trial-status"]:checked, input[name="free-trial-status"]')?.focus();
    });
  };

  const replaceFreeTrialRequestInMemory = (requestId, updatedRequest) => {
    adminState.freeTrialRequests = adminState.freeTrialRequests.map((request) => (
      request.id === requestId
        ? {
          ...request,
          status: updatedRequest.status,
          review_text: updatedRequest.review_text,
          updated_at: updatedRequest.updated_at,
        }
        : request
    ));
  };

  const submitFreeTrialStatus = async () => {
    if (adminState.freeTrialStatusSaving || !freeTrialStatusForm) return;
    const request = adminState.freeTrialRequests.find((item) => item.id === adminState.activeFreeTrialStatusId);

    if (!adminState.accessGranted || !adminState.session?.user || !adminState.dataReady) {
      showFreeTrialStatusFeedback("No tienes permisos para esta acción.");
      return;
    }
    if (!request) {
      showFreeTrialStatusFeedback("No se encontró la solicitud.");
      return;
    }

    const statusInput = freeTrialStatusForm.querySelector('input[name="free-trial-status"]:checked');
    const status = `${statusInput?.value || ""}`.trim();
    const reviewTextInput = `${freeTrialStatusReviewText?.value || ""}`.trim();
    const canPrepareReview = status === "active" || status === "completed";
    const reviewText = canPrepareReview ? reviewTextInput : "";

    if (!status) {
      showFreeTrialStatusFeedback("Selecciona un estado.");
      freeTrialStatusForm.querySelector('input[name="free-trial-status"]')?.focus();
      return;
    }
    if (!validFreeTrialStatuses.has(status)) {
      showFreeTrialStatusFeedback("El estado seleccionado no es válido.");
      freeTrialStatusForm.querySelector('input[name="free-trial-status"]')?.focus();
      return;
    }
    if (status === "completed" && !reviewText) {
      showFreeTrialStatusFeedback("Escribe el texto final de la reseña.");
      freeTrialStatusReviewText?.focus();
      return;
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      showFreeTrialStatusFeedback("No se pudo guardar el estado.");
      return;
    }

    setFreeTrialStatusSaving(true);
    showFreeTrialStatusFeedback();
    try {
      const { data, error } = await supabase.rpc("admin_update_free_trial_request", {
        p_request_id: request.id,
        p_status: status,
        p_review_text: reviewText || null,
      });
      if (error) throw error;

      const updatedRequest = Array.isArray(data) ? data[0] : data;
      const updatedReviewText = `${updatedRequest?.review_text || ""}`.trim();
      const clearsReviewText = status === "pending" || status === "review";
      if (
        !updatedRequest
        || updatedRequest.id !== request.id
        || updatedRequest.status !== status
        || !validFreeTrialStatuses.has(updatedRequest.status)
        || (clearsReviewText && updatedRequest.review_text !== null)
        || (status === "active" && updatedReviewText !== reviewText)
        || (status === "completed" && updatedReviewText !== reviewText)
      ) {
        throw new Error("invalid_free_trial_status_response");
      }

      const origin = adminState.freeTrialStatusOrigin;
      replaceFreeTrialRequestInMemory(request.id, updatedRequest);
      setFreeTrialStatusSaving(false);
      freeTrialStatusDialog.close();
      renderAdminData();

      if (origin === "detail" && freeTrialDialog?.open) {
        renderFreeTrialDetail(updatedRequest.id);
      }
      showFreeTrialStatusToast();
    } catch (error) {
      console.error("No se pudo guardar el estado de la solicitud.", error);
      showFreeTrialStatusFeedback(getFreeTrialStatusErrorMessage(error));
      setFreeTrialStatusSaving(false);
    }
  };

  const syncDialogOpenClass = () => {
    document.body.classList.toggle("admin-dialog-open", Boolean(
      orderDialog?.open || reviewDialog?.open || reviewPrepareDialog?.open || reviewEditDialog?.open || reviewCompleteDialog?.open || freeTrialDialog?.open || freeTrialStatusDialog?.open || clientDialog?.open,
    ));
  };

  const closeOrderDialog = () => {
    if (!orderDialog?.open) return;
    closeImageLightbox();
    orderDialog.close();
    syncDialogOpenClass();
    adminState.activeOrderId = "";
  };

  const closeReviewDialog = () => {
    if (!reviewDialog?.open) return;
    closeImageLightbox();
    reviewDialog.close();
    syncDialogOpenClass();
    adminState.activeReviewId = "";
  };

  const closeFreeTrialDialog = () => {
    if (!freeTrialDialog?.open) return;
    freeTrialDialog.close();
    syncDialogOpenClass();
    adminState.activeFreeTrialId = "";
  };

  const closeClientDialog = () => {
    if (!clientDialog?.open) return;
    adminState.clientsDetailRequest += 1;
    clientDialog.close();
    syncDialogOpenClass();
    adminState.activeClientUserId = "";
    adminState.activeClientDetail = null;
    adminState.clientsDetailLoading = false;
    adminState.clientsDetailError = "";
  };

  const copyText = async (value) => {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
      return;
    }
    const textarea = document.createElement("textarea");
    textarea.value = value;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
  };

  const showCopyFeedback = (message) => {
    const feedback = clientDialog?.open
      ? clientCopyFeedback
      : reviewDialog?.open
      ? reviewCopyFeedback
      : freeTrialDialog?.open
        ? freeTrialCopyFeedback
        : copyFeedback;
    if (!feedback) return;
    feedback.textContent = message;
    window.clearTimeout(adminState.copyFeedbackTimer);
    adminState.copyFeedbackTimer = window.setTimeout(() => {
      feedback.textContent = "";
    }, 1600);
  };

  const clearFilters = () => {
    adminState.filters = { search: "", status: "", payment: "", mode: "" };
    renderFilters();
  };

  const clearReviewFilters = () => {
    adminState.reviewFilters = { search: "", source: "", status: "", rating: "", media: "" };
    renderReviewsView();
  };

  const clearFreeTrialFilters = () => {
    adminState.freeTrialFilters = { search: "", status: "" };
    renderFreeTrialsView();
  };

  const clearClientFilters = () => {
    window.clearTimeout(adminState.clientsSearchTimer);
    adminState.clientSearch = "";
    if (clientsSearchInput) clientsSearchInput.value = "";
    void loadCustomersPage({ reset: true });
  };

  const formatSupportStatus = (status) => supportStatusLabels[status] || "Estado desconocido";

  const getSupportStatusTone = (status) => supportStatusTones[status] || "neutral";

  const getSupportErrorMessage = (error, fallback) => {
    const source = [error?.message, error?.details, error?.hint, error?.code]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    if (source.includes("authentication_required")) return "La sesión ha caducado. Vuelve a iniciar sesión.";
    if (source.includes("admin_required")) return "Tu sesión ya no tiene permisos de administración.";
    if (source.includes("thread_not_available")) return "La conversación ya no está disponible.";
    if (source.includes("thread_closed")) return "La conversación está cerrada. Reábrela antes de responder.";
    if (source.includes("message_required")) return "Escribe un mensaje antes de enviarlo.";
    if (source.includes("message_too_long")) return "El mensaje no puede superar los 4000 caracteres.";
    if (source.includes("idempotency_conflict")) return "La solicitud ya se utilizó con otro contenido. Modifica el mensaje e inténtalo de nuevo.";
    if (source.includes("invalid_support_status")) return "El estado seleccionado no es válido.";
    if (source.includes("search_too_long")) return "La búsqueda no puede superar los 120 caracteres.";
    return fallback;
  };

  const setSupportFeedback = (message = "", tone = "") => {
    if (!supportFeedback) return;
    window.clearTimeout(adminState.supportFeedbackTimer);
    supportFeedback.textContent = message;
    supportFeedback.hidden = !message;
    if (tone) supportFeedback.dataset.tone = tone;
    else delete supportFeedback.dataset.tone;
    if (message && tone === "success") {
      adminState.supportFeedbackTimer = window.setTimeout(() => setSupportFeedback(), 4200);
    }
  };

  const appendSupportState = (container, { icon = "help", title, body, retry = "" }) => {
    const state = createNode("div", "admin-support-state");
    const mark = createNode("span", "admin-support-state__icon");
    mark.innerHTML = `<svg width="1em" height="1em" aria-hidden="true" focusable="false"><use href="assets/icons/ui.svg#${icon}"/></svg>`;
    mark.setAttribute("aria-hidden", "true");
    state.append(mark, createNode("h4", "", title), createNode("p", "", body));
    if (retry) {
      const button = createNode("button", "admin-row-button", "Reintentar");
      button.type = "button";
      button.dataset.adminSupportRetry = retry;
      state.appendChild(button);
    }
    container.appendChild(state);
  };

  const updateSupportNavCount = () => {
    if (!supportNavCount) return;
    const count = Number(adminState.supportOverview?.waiting_support_count) || 0;
    supportNavCount.textContent = `${count}`;
    supportNavCount.hidden = count < 1;
    supportNavCount.setAttribute("aria-label", `${pluralize(count, "conversación esperando soporte", "conversaciones esperando soporte")}`);
  };

  const renderSupportOverview = () => {
    if (!supportOverview) return;
    supportOverview.replaceChildren();
    supportOverview.setAttribute("aria-busy", String(adminState.supportOverviewLoading));

    if (adminState.supportOverviewLoading && !adminState.supportOverview) {
      const skeleton = createNode("div", "admin-support-overview-skeleton");
      skeleton.setAttribute("aria-label", "Cargando resumen de soporte");
      for (let index = 0; index < 4; index += 1) skeleton.appendChild(createNode("span"));
      supportOverview.appendChild(skeleton);
      return;
    }

    if (adminState.supportOverviewError && !adminState.supportOverview) {
      appendSupportState(supportOverview, {
        icon: "warning",
        title: "No se pudo cargar el resumen",
        body: adminState.supportOverviewError,
        retry: "overview",
      });
      return;
    }

    const overview = adminState.supportOverview || {};
    const metrics = [
      { label: "En espera de soporte", value: Number(overview.waiting_support_count) || 0, tone: "warning", isPriority: Number(overview.waiting_support_count) > 0 },
      { label: "Esperando cliente", value: Number(overview.waiting_customer_count) || 0, tone: "info" },
      { label: "Cerradas", value: Number(overview.closed_count) || 0, tone: "closed" },
      { label: "Total", value: Number(overview.total_count) || 0, tone: "neutral" },
    ];

    metrics.forEach((metric) => {
      const card = createNode("article", "admin-support-metric");
      card.dataset.tone = metric.tone;
      card.classList.toggle("is-priority", metric.isPriority === true);
      card.append(createNode("span", "", metric.label), createNode("strong", "", metric.value));
      supportOverview.appendChild(card);
    });
    updateSupportNavCount();
  };

  const renderSupportFilters = () => {
    if (supportSearchInput && supportSearchInput.value !== adminState.supportFilters.search) {
      supportSearchInput.value = adminState.supportFilters.search;
    }
    supportStatusButtons.forEach((button) => {
      const isActive = button.dataset.adminSupportStatus === adminState.supportFilters.status;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
  };

  const renderSupportList = () => {
    if (!supportList) return;
    supportList.replaceChildren();
    supportList.setAttribute("aria-busy", String(adminState.supportListLoading));

    if (supportListCount) {
      supportListCount.textContent = adminState.supportListLoading
        ? "Actualizando…"
        : pluralize(adminState.supportThreads.length, "conversación", "conversaciones");
    }

    if (adminState.supportListLoading) {
      const skeleton = createNode("div", "admin-support-list-skeleton");
      skeleton.setAttribute("aria-label", "Cargando conversaciones");
      for (let index = 0; index < 4; index += 1) skeleton.appendChild(createNode("span"));
      supportList.appendChild(skeleton);
      return;
    }

    if (adminState.supportListError) {
      appendSupportState(supportList, {
        icon: "warning",
        title: "No se pudieron cargar las conversaciones",
        body: adminState.supportListError,
        retry: "list",
      });
      return;
    }

    if (!adminState.supportThreads.length) {
      const hasFilters = Boolean(adminState.supportFilters.status || adminState.supportFilters.search.trim());
      appendSupportState(supportList, {
        icon: hasFilters ? "help" : "check",
        title: hasFilters ? "No hay resultados" : "No hay conversaciones todavía",
        body: hasFilters
          ? "Prueba otro estado o término de búsqueda."
          : "Las conversaciones abiertas por clientes aparecerán aquí.",
      });
      return;
    }

    adminState.supportThreads.forEach((thread) => {
      const button = createNode("button", "admin-support-thread");
      button.type = "button";
      button.dataset.adminSupportThread = thread.id;
      const isActive = thread.id === adminState.activeSupportThreadId;
      const isWaitingSupport = thread.status === "waiting_support";
      button.classList.toggle("is-active", isActive);
      button.classList.toggle("is-waiting-support", isWaitingSupport);
      if (isActive) button.setAttribute("aria-current", "true");
      button.setAttribute("aria-label", `Ver conversación ${thread.reference_code || "de soporte"}: ${thread.subject || "Sin asunto"}`);

      const top = createNode("span", "admin-support-thread__top");
      top.appendChild(createNode("strong", "admin-support-thread__reference", thread.reference_code || "Soporte"));
      const activity = createNode("time", "", formatDate(thread.last_message_at, true));
      if (thread.last_message_at) activity.dateTime = thread.last_message_at;
      top.appendChild(activity);

      const identity = createNode("span", "admin-support-thread__identity");
      identity.appendChild(createNode("strong", "", thread.customer_name || "Cliente sin nombre"));
      if (thread.customer_email) identity.appendChild(createNode("span", "", thread.customer_email));

      const subject = createNode("span", "admin-support-thread__subject", thread.subject || "Sin asunto");
      const preview = createNode("span", "admin-support-thread__preview", thread.last_message_preview || "Sin vista previa del mensaje.");

      const footer = createNode("span", "admin-support-thread__footer");
      const facts = createNode("span", "admin-support-thread__facts");
      const status = createNode("span", "admin-support-chip", formatSupportStatus(thread.status));
      status.dataset.tone = getSupportStatusTone(thread.status);
      facts.appendChild(status);
      facts.appendChild(createNode("span", "", thread.order_reference ? `Pedido ${thread.order_reference}` : "Soporte general"));
      footer.append(facts, createNode("span", "admin-support-thread__open", "Ver conversación"));

      button.append(top, identity, subject, preview, footer);
      supportList.appendChild(button);
    });
  };

  const renderSupportDetail = () => {
    if (!supportDetail) return;
    supportDetail.replaceChildren();
    supportDetail.setAttribute("aria-busy", String(adminState.supportMessagesLoading));

    if (!adminState.activeSupportThreadId || !adminState.activeSupportThread) {
      appendSupportState(supportDetail, {
        title: "Selecciona una conversación",
        body: "Abre un hilo para consultar sus mensajes y responder al cliente.",
      });
      return;
    }

    if (adminState.supportMessagesLoading) {
      appendSupportState(supportDetail, {
        icon: "more",
        title: "Cargando conversación",
        body: "Estamos recuperando los mensajes más recientes.",
      });
      return;
    }

    if (adminState.supportDetailError) {
      appendSupportState(supportDetail, {
        icon: "warning",
        title: "No se pudo abrir la conversación",
        body: adminState.supportDetailError,
        retry: "messages",
      });
      return;
    }

    const thread = adminState.activeSupportThread;
    const isClosed = thread.status === "closed";
    const busy = Boolean(adminState.supportAction);
    const header = createNode("header", "admin-support-detail__header");
    const heading = createNode("div", "admin-support-detail__heading");
    heading.append(
      createNode("span", "admin-support-detail__reference", thread.reference_code || "Soporte"),
      createNode("h4", "", thread.subject || "Sin asunto"),
    );

    const status = createNode("span", "admin-support-chip", formatSupportStatus(thread.status));
    status.dataset.tone = getSupportStatusTone(thread.status);
    heading.appendChild(status);

    const headerActions = createNode("div", "admin-support-detail__actions");
    const refreshButton = createNode("button", "admin-row-button admin-row-button--quiet", adminState.supportAction === "refresh-thread" ? "Actualizando…" : "Actualizar");
    refreshButton.type = "button";
    refreshButton.dataset.adminSupportRefreshThread = "";
    refreshButton.disabled = busy;
    const statusButton = createNode(
      "button",
      `admin-row-button ${isClosed ? "admin-support-action--reopen" : "admin-support-action--close"}`,
      adminState.supportAction === "status" ? "Actualizando…" : (isClosed ? "Reabrir conversación" : "Cerrar conversación"),
    );
    statusButton.type = "button";
    statusButton.dataset.adminSupportSetStatus = isClosed ? "waiting_support" : "closed";
    statusButton.disabled = busy;
    headerActions.append(refreshButton, statusButton);
    header.append(heading, headerActions);
    supportDetail.appendChild(header);

    const customer = createNode("dl", "admin-support-customer");
    const appendCustomerFact = (label, value) => {
      const item = createNode("div");
      item.append(createNode("dt", "", label), createNode("dd", "", value));
      customer.appendChild(item);
    };
    appendCustomerFact("Cliente", thread.customer_name || "Sin nombre disponible");
    appendCustomerFact("Email", thread.customer_email || "No disponible");
    appendCustomerFact("Pedido", thread.order_reference ? `Pedido ${thread.order_reference}` : "Soporte general");
    appendCustomerFact("Última actividad", formatDate(thread.last_message_at, true));
    supportDetail.appendChild(customer);

    const messages = createNode("div", "admin-support-messages");
    messages.setAttribute("role", "log");
    messages.setAttribute("aria-label", `Mensajes de ${thread.reference_code || "la conversación"}`);
    if (!adminState.supportMessages.length) {
      appendSupportState(messages, {
        title: "No hay mensajes disponibles",
        body: "Actualiza la conversación para volver a intentarlo.",
      });
    } else {
      adminState.supportMessages.forEach((message) => {
        const isAdmin = message.author_role === "admin";
        const item = createNode("article", `admin-support-message admin-support-message--${isAdmin ? "admin" : "client"}`);
        const author = createNode("strong", "", isAdmin ? "Soporte" : "Cliente");
        const body = createNode("p", "", message.body || "");
        const time = createNode("time", "", formatDate(message.created_at, true));
        if (message.created_at) time.dateTime = message.created_at;
        item.append(author, body, time);
        messages.appendChild(item);
      });
    }
    supportDetail.appendChild(messages);

    if (isClosed) {
      const closedState = createNode("div", "admin-support-closed-note");
      closedState.append(
        createNode("strong", "", "Conversación cerrada"),
        createNode("p", "", "Reábrela para responder y devolverla a la cola de soporte."),
      );
      supportDetail.appendChild(closedState);
      return;
    }

    const form = createNode("form", "admin-support-reply");
    form.dataset.adminSupportReplyForm = "";
    form.noValidate = true;
    const label = createNode("label", "admin-support-reply__field");
    label.appendChild(createNode("span", "", "Responder como soporte"));
    const textarea = createNode("textarea");
    textarea.name = "support-message";
    textarea.rows = 4;
    textarea.maxLength = 4000;
    textarea.required = true;
    textarea.placeholder = "Escribe una respuesta para el cliente.";
    textarea.value = adminState.supportDraft;
    textarea.disabled = busy;
    label.appendChild(textarea);
    const counter = createNode("small", "", `${adminState.supportDraft.length} / 4000`);
    counter.dataset.adminSupportReplyCount = "";
    label.appendChild(counter);
    form.appendChild(label);
    const replyActions = createNode("div", "admin-support-reply__actions");
    const submitButton = createNode("button", "admin-button admin-button--primary", adminState.supportAction === "reply" ? "Enviando…" : "Enviar respuesta");
    submitButton.type = "submit";
    submitButton.disabled = busy;
    replyActions.appendChild(submitButton);
    form.appendChild(replyActions);
    supportDetail.appendChild(form);

    window.requestAnimationFrame(() => {
      messages.scrollTop = messages.scrollHeight;
    });
  };

  const updateSupportRefreshButton = () => {
    if (!supportRefreshButton) return;
    const isBusy = adminState.supportAction === "refresh-workspace";
    supportRefreshButton.disabled = isBusy;
    supportRefreshButton.textContent = isBusy ? "Actualizando…" : "Actualizar soporte";
  };

  const fetchSupportOverview = async () => {
    assertAdminAccess();
    const supabase = getSupabaseClient();
    if (!supabase) throw new Error("Supabase no está disponible");
    const { data, error } = await supabase.rpc("admin_get_support_overview");
    if (error) throw error;
    return firstRpcRow(data) || {
      waiting_support_count: 0,
      waiting_customer_count: 0,
      closed_count: 0,
      total_count: 0,
    };
  };

  const fetchSupportThreads = async () => {
    assertAdminAccess();
    const supabase = getSupabaseClient();
    if (!supabase) throw new Error("Supabase no está disponible");
    const status = validSupportStatuses.has(adminState.supportFilters.status)
      ? adminState.supportFilters.status
      : null;
    const search = adminState.supportFilters.search.trim().slice(0, 120);
    const { data, error } = await supabase.rpc("admin_list_support_threads", {
      p_status: status,
      p_search: search || null,
      p_limit: 50,
    });
    if (error) throw error;
    return Array.isArray(data) ? data.filter((thread) => thread?.id) : [];
  };

  const fetchSupportMessages = async (threadId) => {
    assertAdminAccess();
    const supabase = getSupabaseClient();
    if (!supabase) throw new Error("Supabase no está disponible");
    const { data, error } = await supabase.rpc("admin_get_support_thread_messages", {
      p_thread_id: threadId,
      p_limit: 100,
    });
    if (error) throw error;
    return Array.isArray(data) ? data : [];
  };

  const loadSupportOverview = async () => {
    const request = adminState.supportOverviewRequest + 1;
    adminState.supportOverviewRequest = request;
    adminState.supportOverviewLoading = true;
    adminState.supportOverviewError = "";
    renderSupportOverview();

    try {
      const overview = await fetchSupportOverview();
      if (request !== adminState.supportOverviewRequest) return;
      adminState.supportOverview = overview;
    } catch (error) {
      if (request !== adminState.supportOverviewRequest) return;
      adminState.supportOverviewError = getSupportErrorMessage(error, "Reintenta la consulta del resumen.");
      console.error("No se pudo cargar el resumen de soporte.", error);
    } finally {
      if (request === adminState.supportOverviewRequest) {
        adminState.supportOverviewLoading = false;
        renderSupportOverview();
      }
    }
  };

  const loadSupportThreads = async () => {
    const request = adminState.supportListRequest + 1;
    adminState.supportListRequest = request;
    adminState.supportListLoading = true;
    adminState.supportListError = "";
    renderSupportFilters();
    renderSupportList();

    try {
      const threads = await fetchSupportThreads();
      if (request !== adminState.supportListRequest) return;
      adminState.supportThreads = threads;
      const refreshedActive = threads.find((thread) => thread.id === adminState.activeSupportThreadId);
      if (refreshedActive) adminState.activeSupportThread = { ...adminState.activeSupportThread, ...refreshedActive };
    } catch (error) {
      if (request !== adminState.supportListRequest) return;
      adminState.supportThreads = [];
      adminState.supportListError = getSupportErrorMessage(error, "Reintenta la carga de conversaciones.");
      console.error("No se pudieron cargar las conversaciones de soporte.", error);
    } finally {
      if (request === adminState.supportListRequest) {
        adminState.supportListLoading = false;
        renderSupportList();
        renderSupportDetail();
      }
    }
  };

  const loadSupportMessages = async (threadId) => {
    const request = adminState.supportMessagesRequest + 1;
    adminState.supportMessagesRequest = request;
    adminState.supportMessagesLoading = true;
    adminState.supportDetailError = "";
    renderSupportDetail();

    try {
      const messages = await fetchSupportMessages(threadId);
      if (request !== adminState.supportMessagesRequest || threadId !== adminState.activeSupportThreadId) return;
      adminState.supportMessages = messages;
    } catch (error) {
      if (request !== adminState.supportMessagesRequest || threadId !== adminState.activeSupportThreadId) return;
      adminState.supportMessages = [];
      adminState.supportDetailError = getSupportErrorMessage(error, "Reintenta la carga de mensajes.");
      console.error("No se pudieron cargar los mensajes de soporte.", error);
    } finally {
      if (request === adminState.supportMessagesRequest && threadId === adminState.activeSupportThreadId) {
        adminState.supportMessagesLoading = false;
        renderSupportDetail();
      }
    }
  };

  const loadSupportWorkspace = async () => {
    if (!adminState.accessGranted || !adminState.session?.user) return;
    adminState.supportInitialized = true;
    renderSupportFilters();
    updateSupportRefreshButton();
    await Promise.all([loadSupportOverview(), loadSupportThreads()]);
  };

  const openSupportThread = async (threadId) => {
    if (adminState.supportAction) return;
    const thread = adminState.supportThreads.find((item) => item.id === threadId);
    if (!thread) return;
    adminState.activeSupportThreadId = thread.id;
    adminState.activeSupportThread = { ...thread };
    adminState.supportMessages = [];
    adminState.supportDraft = "";
    adminState.supportReplyRequestId = "";
    setSupportFeedback();
    renderSupportList();
    await loadSupportMessages(thread.id);
  };

  const openCustomerSupportThread = async (threadId) => {
    const detailThread = customerCollectionItems(adminState.activeClientDetail?.support_threads)
      .find((thread) => thread.id === threadId);
    if (!detailThread) return;

    const reference = `${detailThread.reference_code || ""}`.trim().slice(0, 120);
    closeClientDialog();
    adminState.supportFilters = { status: "", search: reference };
    adminState.supportInitialized = true;
    activateAdminView("support");
    renderSupportFilters();
    await Promise.all([loadSupportOverview(), loadSupportThreads()]);

    if (!adminState.supportThreads.some((thread) => thread.id === threadId)) {
      setSupportFeedback("La conversación ya no está disponible en la lista de soporte.", "error");
      return;
    }
    await openSupportThread(threadId);
  };

  const refreshSupportWorkspace = async () => {
    if (adminState.supportAction) return;
    adminState.supportAction = "refresh-workspace";
    updateSupportRefreshButton();
    renderSupportDetail();
    const threadId = adminState.activeSupportThreadId;
    try {
      await Promise.all([
        loadSupportOverview(),
        loadSupportThreads(),
        threadId ? loadSupportMessages(threadId) : Promise.resolve(),
      ]);
      setSupportFeedback("Soporte actualizado.", "success");
    } finally {
      adminState.supportAction = "";
      updateSupportRefreshButton();
      renderSupportDetail();
    }
  };

  const refreshSupportThread = async () => {
    const threadId = adminState.activeSupportThreadId;
    if (!threadId || adminState.supportAction) return;
    adminState.supportAction = "refresh-thread";
    renderSupportDetail();
    try {
      await Promise.all([loadSupportMessages(threadId), loadSupportOverview(), loadSupportThreads()]);
      setSupportFeedback("Conversación actualizada.", "success");
    } finally {
      adminState.supportAction = "";
      renderSupportDetail();
    }
  };

  const updateActiveSupportThread = (changes) => {
    if (!adminState.activeSupportThread) return;
    adminState.activeSupportThread = { ...adminState.activeSupportThread, ...changes };
    const thread = adminState.supportThreads.find((item) => item.id === adminState.activeSupportThreadId);
    if (thread) Object.assign(thread, changes);
  };

  const submitSupportReply = async (event) => {
    event.preventDefault();
    if (adminState.supportAction || !adminState.activeSupportThread || adminState.activeSupportThread.status === "closed") return;
    const form = event.target.closest("[data-admin-support-reply-form]");
    const textarea = form?.elements?.["support-message"];
    adminState.supportDraft = `${textarea?.value || ""}`;
    const message = adminState.supportDraft.trim();
    textarea?.removeAttribute("aria-invalid");

    if (!message) {
      textarea?.setAttribute("aria-invalid", "true");
      setSupportFeedback("Escribe un mensaje antes de enviarlo.", "error");
      textarea?.focus();
      return;
    }
    if (message.length > 4000) {
      textarea?.setAttribute("aria-invalid", "true");
      setSupportFeedback("El mensaje no puede superar los 4000 caracteres.", "error");
      textarea?.focus();
      return;
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      setSupportFeedback("El servicio de soporte no está disponible ahora mismo.", "error");
      return;
    }

    const threadId = adminState.activeSupportThread.id;
    try {
      adminState.supportReplyRequestId ||= crypto.randomUUID();
      adminState.supportAction = "reply";
      renderSupportDetail();
      const { data, error } = await supabase.rpc("admin_add_support_message", {
        p_thread_id: threadId,
        p_message: message,
        p_request_id: adminState.supportReplyRequestId,
      });
      if (error) throw error;
      const result = firstRpcRow(data);
      if (!result?.message_id || result.thread_id !== threadId) throw new Error("thread_not_available");

      updateActiveSupportThread({
        status: result.thread_status || "waiting_customer",
        updated_at: result.thread_updated_at,
        last_message_at: result.thread_last_message_at,
        last_admin_reply_at: result.created_at,
        last_message_preview: result.body,
      });
      adminState.supportDraft = "";
      adminState.supportReplyRequestId = "";
      setSupportFeedback("Respuesta enviada al cliente.", "success");
      await Promise.all([loadSupportMessages(threadId), loadSupportOverview(), loadSupportThreads()]);
    } catch (error) {
      setSupportFeedback(getSupportErrorMessage(error, "No se pudo enviar la respuesta. Vuelve a intentarlo."), "error");
    } finally {
      adminState.supportAction = "";
      renderSupportDetail();
    }
  };

  const updateSupportThreadStatus = async (nextStatus) => {
    const thread = adminState.activeSupportThread;
    if (!thread || adminState.supportAction || !["closed", "waiting_support"].includes(nextStatus)) return;
    const isClosing = nextStatus === "closed";
    const confirmed = window.confirm(isClosing
      ? "¿Cerrar esta conversación? El cliente no podrá añadir mensajes hasta que se reabra."
      : "¿Reabrir esta conversación y devolverla a la cola de soporte?");
    if (!confirmed) return;

    const supabase = getSupabaseClient();
    if (!supabase) {
      setSupportFeedback("El servicio de soporte no está disponible ahora mismo.", "error");
      return;
    }

    try {
      adminState.supportAction = "status";
      renderSupportDetail();
      const { data, error } = await supabase.rpc("admin_update_support_thread_status", {
        p_thread_id: thread.id,
        p_status: nextStatus,
      });
      if (error) throw error;
      const result = firstRpcRow(data);
      if (!result?.id || result.id !== thread.id) throw new Error("thread_not_available");
      updateActiveSupportThread({
        status: result.status,
        updated_at: result.updated_at,
        closed_at: result.closed_at,
      });
      setSupportFeedback(isClosing ? "Conversación cerrada." : "Conversación reabierta y en espera de soporte.", "success");
      await Promise.all([loadSupportOverview(), loadSupportThreads()]);
    } catch (error) {
      setSupportFeedback(getSupportErrorMessage(error, "No se pudo actualizar el estado. Vuelve a intentarlo."), "error");
    } finally {
      adminState.supportAction = "";
      renderSupportDetail();
    }
  };

  const initAdminPanel = async () => {
    renderLoading();
    adminState.accessGranted = false;
    adminState.dataReady = false;
    adminState.session = null;

    try {
      const session = await getAdminSession();
      if (!session?.user) {
        renderSignedOut();
        return;
      }

      const hasAdminAccess = await checkAdminAccess();
      if (!hasAdminAccess) {
        renderForbidden();
        return;
      }

      adminState.session = session;
      adminState.accessGranted = true;
      renderAdminShell(session);
      await loadAdminData();
    } catch (error) {
      console.error("No se pudo validar el acceso al panel admin.", error);
      renderError();
    }
  };

  retryButton?.addEventListener("click", initAdminPanel);
  dataRetryButton?.addEventListener("click", loadAdminData);

  filtersForm?.addEventListener("submit", (event) => event.preventDefault());
  searchInput?.addEventListener("input", () => {
    adminState.filters.search = searchInput.value;
    renderOrdersList();
  });
  filterInputs.forEach((input) => {
    input.addEventListener("change", () => {
      adminState.filters[input.dataset.adminFilter] = input.value;
      renderOrdersList();
    });
  });
  reviewsFiltersForm?.addEventListener("submit", (event) => event.preventDefault());
  reviewsSearchInput?.addEventListener("input", () => {
    adminState.reviewFilters.search = reviewsSearchInput.value;
    renderReviewsView();
  });
  reviewsFilterInputs.forEach((input) => {
    input.addEventListener("change", () => {
      adminState.reviewFilters[input.dataset.adminReviewsFilter] = input.value;
      renderReviewsView();
    });
  });
  freeTrialsFilters?.addEventListener("submit", (event) => event.preventDefault());
  freeTrialsSearch?.addEventListener("input", () => {
    adminState.freeTrialFilters.search = freeTrialsSearch.value;
    renderFreeTrialsView();
  });
  freeTrialsStatus?.addEventListener("change", () => {
    adminState.freeTrialFilters.status = freeTrialsStatus.value;
    renderFreeTrialsView();
  });
  clientsFiltersForm?.addEventListener("submit", (event) => event.preventDefault());
  clientsSearchInput?.addEventListener("input", () => {
    adminState.clientSearch = clientsSearchInput.value.slice(0, 120);
    window.clearTimeout(adminState.clientsSearchTimer);
    adminState.clientsSearchTimer = window.setTimeout(() => {
      void loadCustomersPage({ reset: true });
    }, 320);
  });

  supportFiltersForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    window.clearTimeout(adminState.supportSearchTimer);
    adminState.supportFilters.search = `${supportSearchInput?.value || ""}`.slice(0, 120);
    void loadSupportThreads();
  });
  supportSearchInput?.addEventListener("input", () => {
    adminState.supportFilters.search = supportSearchInput.value.slice(0, 120);
    window.clearTimeout(adminState.supportSearchTimer);
    adminState.supportSearchTimer = window.setTimeout(() => {
      void loadSupportThreads();
    }, 320);
  });
  supportStatusButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const nextStatus = button.dataset.adminSupportStatus || "";
      if (nextStatus && !validSupportStatuses.has(nextStatus)) return;
      if (adminState.supportFilters.status === nextStatus) return;
      adminState.supportFilters.status = nextStatus;
      renderSupportFilters();
      void loadSupportThreads();
    });
  });
  supportRefreshButton?.addEventListener("click", () => {
    void refreshSupportWorkspace();
  });
  supportOverview?.addEventListener("click", (event) => {
    if (event.target.closest('[data-admin-support-retry="overview"]')) void loadSupportOverview();
  });
  supportList?.addEventListener("click", (event) => {
    if (event.target.closest('[data-admin-support-retry="list"]')) {
      void loadSupportThreads();
      return;
    }
    const threadButton = event.target.closest("[data-admin-support-thread]");
    if (threadButton) void openSupportThread(threadButton.dataset.adminSupportThread);
  });
  supportDetail?.addEventListener("click", (event) => {
    if (event.target.closest('[data-admin-support-retry="messages"]')) {
      const threadId = adminState.activeSupportThreadId;
      if (threadId) void loadSupportMessages(threadId);
      return;
    }
    if (event.target.closest("[data-admin-support-refresh-thread]")) {
      void refreshSupportThread();
      return;
    }
    const statusButton = event.target.closest("[data-admin-support-set-status]");
    if (statusButton) void updateSupportThreadStatus(statusButton.dataset.adminSupportSetStatus);
  });
  supportDetail?.addEventListener("submit", submitSupportReply);
  supportDetail?.addEventListener("input", (event) => {
    if (!event.target.matches('textarea[name="support-message"]')) return;
    adminState.supportDraft = event.target.value;
    adminState.supportReplyRequestId = "";
    event.target.removeAttribute("aria-invalid");
    const counter = supportDetail.querySelector("[data-admin-support-reply-count]");
    if (counter) counter.textContent = `${adminState.supportDraft.length} / 4000`;
  });

  navButtons.forEach((button) => {
    button.addEventListener("click", () => activateAdminView(button.dataset.adminViewTarget));
  });

  reviewPrepareForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    void submitReviewPreparation();
  });
  reviewPrepareForm?.addEventListener("input", () => {
    if (!adminState.preparationSaving) showPreparationFeedback();
  });
  reviewEditForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    void submitClientReviewEdit();
  });
  reviewEditForm?.addEventListener("input", () => {
    if (!adminState.clientEditSaving) showClientEditFeedback();
  });
  reviewCompleteForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    void submitReviewCompletion();
  });
  freeTrialStatusForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    void submitFreeTrialStatus();
  });
  freeTrialStatusForm?.addEventListener("input", (event) => {
    if (event.target.matches('input[name="free-trial-status"]')) {
      syncFreeTrialReviewTextState();
    }
    if (!adminState.freeTrialStatusSaving) showFreeTrialStatusFeedback();
  });

  root.addEventListener("click", async (event) => {
    const reviewCompleteButton = event.target.closest("[data-review-complete]");
    if (reviewCompleteButton) {
      const origin = reviewCompleteButton.closest("[data-admin-review-dialog]")
        ? "review"
        : reviewCompleteButton.closest("[data-admin-order-dialog]")
          ? "order"
          : "";
      openReviewCompletionDialog(reviewCompleteButton.dataset.reviewComplete, origin);
      return;
    }

    const reviewEditButton = event.target.closest("[data-review-edit]");
    if (reviewEditButton) {
      const origin = reviewEditButton.closest("[data-admin-review-dialog]")
        ? "review"
        : reviewEditButton.closest("[data-admin-order-dialog]")
          ? "order"
          : "";
      openClientReviewEditDialog(reviewEditButton.dataset.reviewEdit, origin);
      return;
    }

    const reviewPrepareButton = event.target.closest("[data-review-prepare]");
    if (reviewPrepareButton) {
      const origin = reviewPrepareButton.closest("[data-admin-review-dialog]")
        ? "review"
        : reviewPrepareButton.closest("[data-admin-order-dialog]")
          ? "order"
          : "";
      openReviewPreparationDialog(reviewPrepareButton.dataset.reviewPrepare, origin);
      return;
    }

    const clientOpenButton = event.target.closest("[data-client-open]");
    if (clientOpenButton) {
      void openCustomerDetail(clientOpenButton.dataset.clientOpen);
      return;
    }

    const clientsLoadMoreButton = event.target.closest("[data-admin-clients-load-more]");
    if (clientsLoadMoreButton) {
      await loadCustomersPage();
      return;
    }

    const clientsRetryButton = event.target.closest("[data-admin-clients-retry]");
    if (clientsRetryButton) {
      await Promise.all([loadCustomersOverview(), loadCustomersPage({ reset: true })]);
      return;
    }

    const clientDetailRetryButton = event.target.closest("[data-admin-client-detail-retry]");
    if (clientDetailRetryButton) {
      void openCustomerDetail(adminState.activeClientUserId);
      return;
    }

    const customerSupportButton = event.target.closest("[data-customer-support-open]");
    if (customerSupportButton) {
      await openCustomerSupportThread(customerSupportButton.dataset.customerSupportOpen);
      return;
    }

    const clientOrderOpenButton = event.target.closest("[data-client-order-open]");
    if (clientOrderOpenButton) {
      const orderId = clientOrderOpenButton.dataset.clientOrderOpen;
      closeClientDialog();
      renderOrderDetail(orderId);
      return;
    }

    const reviewOpenButton = event.target.closest("[data-review-open]");
    if (reviewOpenButton) {
      renderReviewDetailModal(reviewOpenButton.dataset.reviewOpen);
      return;
    }

    const reviewOrderOpenButton = event.target.closest("[data-review-order-open]");
    if (reviewOrderOpenButton) {
      const orderId = reviewOrderOpenButton.dataset.reviewOrderOpen;
      closeReviewDialog();
      renderOrderDetail(orderId);
      return;
    }

    const freeTrialManageButton = event.target.closest("[data-free-trial-manage]");
    if (freeTrialManageButton) {
      const origin = freeTrialManageButton.closest("[data-free-trial-dialog]") ? "detail" : "list";
      openFreeTrialStatusDialog(freeTrialManageButton.dataset.freeTrialManage, origin);
      return;
    }

    const freeTrialOpenButton = event.target.closest("[data-free-trial-open]");
    if (freeTrialOpenButton) {
      renderFreeTrialDetail(freeTrialOpenButton.dataset.freeTrialOpen);
      return;
    }

    const freeTrialsRetryButton = event.target.closest("[data-free-trials-retry]");
    if (freeTrialsRetryButton) {
      await reloadFreeTrialRequests();
      return;
    }

    const clearFreeTrialsButton = event.target.closest("[data-free-trials-clear]");
    if (clearFreeTrialsButton) {
      clearFreeTrialFilters();
      return;
    }

    const clearReviewsButton = event.target.closest("[data-admin-reviews-clear]");
    if (clearReviewsButton) {
      clearReviewFilters();
      return;
    }

    const clearClientsButton = event.target.closest("[data-admin-clients-clear]");
    if (clearClientsButton) {
      clearClientFilters();
      return;
    }

    const openButton = event.target.closest("[data-order-open]");
    if (openButton) {
      renderOrderDetail(openButton.dataset.orderOpen);
      return;
    }

    const mediaButton = event.target.closest("[data-review-media-open]");
    if (mediaButton) {
      await openReviewMedia(mediaButton.dataset.reviewMediaOpen);
      return;
    }

    const mediaReloadButton = event.target.closest("[data-review-media-reload]");
    if (mediaReloadButton) {
      await loadSignedMediaForReview(mediaReloadButton.dataset.reviewMediaReload);
      return;
    }

    const mediaDownloadButton = event.target.closest("[data-review-media-download]");
    if (mediaDownloadButton) {
      await downloadReviewMedia(
        mediaDownloadButton.dataset.reviewId,
        mediaDownloadButton.dataset.reviewMediaDownload,
        mediaDownloadButton,
      );
      return;
    }

    const imageLightboxButton = event.target.closest("[data-image-lightbox-open]");
    if (imageLightboxButton) {
      openImageLightbox(
        imageLightboxButton.dataset.reviewId,
        imageLightboxButton.dataset.imageLightboxOpen,
      );
      return;
    }

    const clearButton = event.target.closest("[data-admin-clear-filters]");
    if (clearButton) {
      clearFilters();
      return;
    }

    const ordersButton = event.target.closest("[data-admin-go-orders]");
    if (ordersButton) {
      activateAdminView("orders");
      return;
    }

    const copyButton = event.target.closest("[data-copy-value]");
    if (copyButton) {
      try {
        await copyText(copyButton.dataset.copyValue || "");
        showCopyFeedback("Copiado");
      } catch {
        showCopyFeedback("No se pudo copiar automáticamente.");
      }
    }
  });

  orderDialogClose?.addEventListener("click", closeOrderDialog);
  orderDialog?.addEventListener("close", syncDialogOpenClass);
  orderDialog?.addEventListener("click", (event) => {
    if (event.target !== orderDialog) return;
    const rect = orderDialog.getBoundingClientRect();
    const inside = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
    if (!inside) closeOrderDialog();
  });
  reviewDialogClose?.addEventListener("click", closeReviewDialog);
  reviewDialog?.addEventListener("close", syncDialogOpenClass);
  reviewDialog?.addEventListener("click", (event) => {
    if (event.target !== reviewDialog) return;
    const rect = reviewDialog.getBoundingClientRect();
    const inside = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
    if (!inside) closeReviewDialog();
  });
  reviewPrepareDialogClose?.addEventListener("click", closeReviewPreparationDialog);
  reviewPrepareCancel?.addEventListener("click", closeReviewPreparationDialog);
  reviewPrepareDialog?.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeReviewPreparationDialog();
  });
  reviewPrepareDialog?.addEventListener("close", () => {
    resetPreparationState();
    syncDialogOpenClass();
  });
  reviewPrepareDialog?.addEventListener("click", (event) => {
    if (event.target !== reviewPrepareDialog) return;
    const rect = reviewPrepareDialog.getBoundingClientRect();
    const inside = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
    if (!inside) closeReviewPreparationDialog();
  });
  reviewEditDialogClose?.addEventListener("click", closeClientReviewEditDialog);
  reviewEditCancel?.addEventListener("click", closeClientReviewEditDialog);
  reviewEditDialog?.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeClientReviewEditDialog();
  });
  reviewEditDialog?.addEventListener("close", () => {
    resetClientEditState();
    syncDialogOpenClass();
  });
  reviewEditDialog?.addEventListener("click", (event) => {
    if (event.target !== reviewEditDialog) return;
    const rect = reviewEditDialog.getBoundingClientRect();
    const inside = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
    if (!inside) closeClientReviewEditDialog();
  });
  reviewCompleteDialogClose?.addEventListener("click", closeReviewCompletionDialog);
  reviewCompleteCancel?.addEventListener("click", closeReviewCompletionDialog);
  reviewCompleteDialog?.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeReviewCompletionDialog();
  });
  reviewCompleteDialog?.addEventListener("close", () => {
    resetCompletionState();
    syncDialogOpenClass();
  });
  reviewCompleteDialog?.addEventListener("click", (event) => {
    if (event.target !== reviewCompleteDialog) return;
    const rect = reviewCompleteDialog.getBoundingClientRect();
    const inside = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
    if (!inside) closeReviewCompletionDialog();
  });
  freeTrialDialogClose?.addEventListener("click", closeFreeTrialDialog);
  freeTrialDialog?.addEventListener("close", syncDialogOpenClass);
  freeTrialDialog?.addEventListener("click", (event) => {
    if (event.target !== freeTrialDialog) return;
    const rect = freeTrialDialog.getBoundingClientRect();
    const inside = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
    if (!inside) closeFreeTrialDialog();
  });
  freeTrialStatusDialogClose?.addEventListener("click", closeFreeTrialStatusDialog);
  freeTrialStatusCancel?.addEventListener("click", closeFreeTrialStatusDialog);
  freeTrialStatusDialog?.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeFreeTrialStatusDialog();
  });
  freeTrialStatusDialog?.addEventListener("close", () => {
    resetFreeTrialStatusState();
    syncDialogOpenClass();
  });
  freeTrialStatusDialog?.addEventListener("click", (event) => {
    if (event.target !== freeTrialStatusDialog) return;
    const rect = freeTrialStatusDialog.getBoundingClientRect();
    const inside = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
    if (!inside) closeFreeTrialStatusDialog();
  });
  clientDialogClose?.addEventListener("click", closeClientDialog);
  clientDialog?.addEventListener("close", () => {
    if (adminState.activeClientUserId || adminState.activeClientDetail || adminState.clientsDetailLoading) {
      adminState.clientsDetailRequest += 1;
      adminState.activeClientUserId = "";
      adminState.activeClientDetail = null;
      adminState.clientsDetailLoading = false;
      adminState.clientsDetailError = "";
    }
    syncDialogOpenClass();
  });
  clientDialog?.addEventListener("click", (event) => {
    if (event.target !== clientDialog) return;
    const rect = clientDialog.getBoundingClientRect();
    const inside = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
    if (!inside) closeClientDialog();
  });
  imageLightboxClose?.addEventListener("click", closeImageLightbox);
  imageLightbox?.addEventListener("close", resetImageLightbox);
  imageLightbox?.addEventListener("click", (event) => {
    if (event.target !== imageLightbox) return;
    const rect = imageLightbox.getBoundingClientRect();
    const inside = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
    if (!inside) closeImageLightbox();
  });
  imageLightboxImage?.addEventListener("error", () => {
    const reviewId = adminState.activeLightboxReviewId;
    closeImageLightbox();
    const liveRegion = getReviewMediaPanel(reviewId)?.querySelector("[data-review-media-live]");
    if (liveRegion) liveRegion.textContent = "No se pudo abrir la imagen ampliada. Vuelve a cargar los enlaces.";
  });

  window.DestroyerAdmin = {
    adminState,
    initAdminPanel,
    getAdminSession,
    checkAdminAccess,
    loadAdminData,
    fetchOrders,
    fetchOrderItems,
    fetchOrderReviews,
    fetchReviewMedia,
    fetchFreeTrialRequests,
    getReviewMedia,
    hasReviewMedia,
    openReviewMedia,
    loadSignedMediaForReview,
    createMediaSignedUrl,
    renderReviewMediaPreview,
    renderMediaError,
    openImageLightbox,
    closeImageLightbox,
    formatFileSize,
    isImageMedia,
    isVideoMedia,
    buildAdminViewModel,
    buildReviewsViewModel,
    buildFreeTrialsViewModel,
    renderLoading,
    renderSignedOut,
    renderForbidden,
    renderAdminShell,
    renderError,
    renderAdminSummary,
    renderAttentionActions,
    renderSummaryShortcut,
    renderOrdersList,
    renderOrderDetail,
    renderClientsView,
    renderClientsMetrics,
    renderClientCard,
    renderCustomerDetail,
    openCustomerDetail,
    loadCustomersWorkspace,
    loadCustomersOverview,
    loadCustomersPage,
    fetchCustomersOverview,
    fetchCustomersPage,
    fetchCustomerDetail,
    renderReviewsView,
    renderReviewCard,
    renderReviewDetailModal,
    canCompleteReview,
    openReviewCompletionDialog,
    submitReviewCompletion,
    filterReviews,
    getReviewSearchText,
    formatReviewStatus,
    formatReviewSource,
    getReviewBadgeType,
    renderReviewStars,
    getReviewMediaCounts,
    renderFreeTrialsView,
    renderFreeTrialCard,
    renderFreeTrialDetail,
    filterFreeTrialRequests,
    getFreeTrialSearchText,
    formatFreeTrialStatus,
    getFreeTrialBadgeType,
    fetchSupportOverview,
    fetchSupportThreads,
    fetchSupportMessages,
    loadSupportWorkspace,
    loadSupportOverview,
    loadSupportThreads,
    loadSupportMessages,
    renderSupportOverview,
    renderSupportList,
    renderSupportDetail,
    openSupportThread,
    refreshSupportWorkspace,
    submitSupportReply,
    updateSupportThreadStatus,
    renderFilters,
    activateAdminView,
  };

  initAdminPanel();
})();
