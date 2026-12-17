const STORAGE_KEY = "soguasphar_pharmacy_requests";
const ORDER_TEMPLATE_KEY = "soguasphar_order_template";
const POLL_RESPONSES_KEY = "soguasphar_poll_responses";
const POLL_ANSWERED_KEY = "soguasphar_answered_polls";
const INFO_FORMS_KEY = "soguasphar_info_forms_preview";
const INFO_RESPONSES_KEY = "soguasphar_info_responses_preview";
const BAT_RESPONSES_KEY = "soguasphar_bat_responses_preview";
const VALIDATION_DOCUMENTS_KEY = "soguasphar_validation_documents_preview";
const VALIDATION_TITLE_KEY = "soguasphar_validation_title_preview";
const VALIDATION_MESSAGE_KEY = "soguasphar_validation_message_preview";
const VALIDATION_ARCHIVED_KEY = "soguasphar_validation_archived_preview";
const ADMIN_CODE = ""; // Compatibilité des appels historiques ; autorisation par session serveur.
const API_AVAILABLE = location.protocol === "http:" || location.protocol === "https:";
const PHARMACY_SESSION_KEY = "soguasphar_current_pharmacy";
// Préfixe du dossier où la page est servie (ex. "/preco-test/" en copie de test, "/" sur le vrai site),
// pour que les appels à "/api/..." fonctionnent aussi quand l'app est servie dans un sous-dossier.
const BASE_PREFIX = (() => {
  const path = location.pathname;
  return path.endsWith("/") ? path : path.slice(0, path.lastIndexOf("/") + 1);
})();

// Les URL de documents BAT ("/bat-2027/...") stockées côté serveur sont racine-relatives ;
// il faut les faire pointer sous le sous-dossier de la copie (ex. "/preco-test/") sinon
// le navigateur les cherche à la racine du domaine et Traefik répond 404.
function resolveBatDocumentUrl(url) {
  if (!url) return url;
  return url.startsWith("/") ? `${BASE_PREFIX}${url.slice(1)}` : url;
}

const form = document.querySelector("#requestForm");
const pharmacyGate = document.querySelector("#pharmacyGate");
const pharmacyLoginForm = document.querySelector("#pharmacyLoginForm");
const pharmacyPassword = document.querySelector("#pharmacyPassword");
const togglePharmacyPassword = document.querySelector("#togglePharmacyPassword");
const forgotPharmacyPasswordBtn = document.querySelector("#forgotPharmacyPasswordBtn");
const forgotPharmacyPasswordForm = document.querySelector("#forgotPharmacyPasswordForm");
const forgotPharmacyName = document.querySelector("#forgotPharmacyName");
const pharmacyPasswordChangeForm = document.querySelector("#pharmacyPasswordChangeForm");
const newPharmacyPassword = document.querySelector("#newPharmacyPassword");
const confirmPharmacyPassword = document.querySelector("#confirmPharmacyPassword");
const pharmacyLoginMessage = document.querySelector("#pharmacyLoginMessage");
const pharmacySessionBar = document.querySelector("#pharmacySessionBar");
const currentPharmacyName = document.querySelector("#currentPharmacyName");
const logoutPharmacyBtn = document.querySelector("#logoutPharmacyBtn");
// Nouveau système de connexion (email + mot de passe), en test en parallèle de
// l'ancienne connexion par mot de passe pharmacie ci-dessus.
const newAuthGate = document.querySelector("#newAuthGate");
const newAuthLoginForm = document.querySelector("#newAuthLoginForm");
const newAuthEmail = document.querySelector("#newAuthEmail");
const newAuthPassword = document.querySelector("#newAuthPassword");
const toggleNewAuthPassword = document.querySelector("#toggleNewAuthPassword");
const forgotNewAuthPasswordBtn = document.querySelector("#forgotNewAuthPasswordBtn");
const forgotNewAuthPasswordForm = document.querySelector("#forgotNewAuthPasswordForm");
const forgotNewAuthEmail = document.querySelector("#forgotNewAuthEmail");
const resetPasswordGate = document.querySelector("#resetPasswordGate");
const resetPasswordForm = document.querySelector("#resetPasswordForm");
const resetPasswordNew = document.querySelector("#resetPasswordNew");
const resetPasswordConfirm = document.querySelector("#resetPasswordConfirm");
const resetPasswordMessage = document.querySelector("#resetPasswordMessage");
const newAuthPasswordChangeForm = document.querySelector("#newAuthPasswordChangeForm");
const newAuthNewPassword = document.querySelector("#newAuthNewPassword");
const newAuthConfirmPassword = document.querySelector("#newAuthConfirmPassword");
const newAuthLoginMessage = document.querySelector("#newAuthLoginMessage");
const switchToNewAuthBtn = document.querySelector("#switchToNewAuthBtn");
const switchToOldAuthBtn = document.querySelector("#switchToOldAuthBtn");
const newAuthAdminStatus = document.querySelector("#newAuthAdminStatus");
const userMenu = document.querySelector("#userMenu");
const userMenuBtn = document.querySelector("#userMenuBtn");
const userMenuPanel = document.querySelector("#userMenuPanel");
const userMenuName = document.querySelector("#userMenuName");
const userMenuEmail = document.querySelector("#userMenuEmail");
const userMenuPharmacy = document.querySelector("#userMenuPharmacy");
const userMenuTeamBtn = document.querySelector("#userMenuTeamBtn");
const userMenuLogoutBtn = document.querySelector("#userMenuLogoutBtn");
// Fenêtre "Mon équipe" : une pharmacie (titulaire) peut créer des comptes
// pour ses collaborateurs, qui se connectent avec leur propre e-mail.
const teamModal = document.querySelector("#teamModal");
const teamModalClose = document.querySelector("#teamModalClose");
const teamMembersList = document.querySelector("#teamMembersList");
const teamAddForm = document.querySelector("#teamAddForm");
const teamNewFirstName = document.querySelector("#teamNewFirstName");
const teamNewLastName = document.querySelector("#teamNewLastName");
const teamNewEmail = document.querySelector("#teamNewEmail");
const teamNewJobTitle = document.querySelector("#teamNewJobTitle");
const teamModalMessage = document.querySelector("#teamModalMessage");
const heroActionsRow = document.querySelector(".hero-actions-row");
const heroBand = document.querySelector(".hero-band");
const campaignPicker = document.querySelector("#campaignPicker");
const campaignCards = document.querySelector("#campaignCards");
const viewAwardsBtn = document.querySelector("#viewAwards");
const awardsPromoBlock = document.querySelector("#awardsPromoBlock");
const awardsModal = document.querySelector("#awardsModal");
const awardsModalFrame = document.querySelector("#awardsModalFrame");
const awardsModalClose = document.querySelector("#awardsModalClose");
const awardsModalCloseBtn = document.querySelector("#awardsModalCloseBtn");
const awardsModalError = document.querySelector("#awardsModalError");
const awardsModalPreviewNote = document.querySelector("#awardsModalPreviewNote");
const viewPrecommandesBtn = document.querySelector("#viewPrecommandes");
const viewSondagesBtn = document.querySelector("#viewSondages");
const viewPendingDocumentsBtn = document.querySelector("#viewPendingDocuments");
const viewUpcomingBtn = document.querySelector("#viewUpcoming");
const viewArchivesBtn = document.querySelector("#viewArchives");
const toggleArchivedOrdersBtn = document.querySelector("#toggleArchivedOrdersBtn");
const archivedOrdersPanel = document.querySelector("#archivedOrdersPanel");
const backToArchivedOrdersMenuBtn = document.querySelector("#backToArchivedOrdersMenuBtn");
const downloadArchivedOrdersPdfBtn = document.querySelector("#downloadArchivedOrdersPdfBtn");
const archivedOrdersRows = document.querySelector("#archivedOrdersRows");
const archivedOrdersEmpty = document.querySelector("#archivedOrdersEmpty");
const archivedOrdersSearch = document.querySelector("#archivedOrdersSearch");
const archivedOrdersNoMatch = document.querySelector("#archivedOrdersNoMatch");
const precommandandesListPage = document.querySelector("#precommandandesListPage");
const backToPrecomandesMenuBtn = document.querySelector("#backToPrecomandesMenuBtn");
const precommandandesListRows = document.querySelector("#precommandandesListRows");
const precommandandesEmpty = document.querySelector("#precommandandesEmpty");
const precommandesCountBadge = document.querySelector("#precommandesCountBadge");
const satisfactionListPage = document.querySelector("#satisfactionListPage");
const backToSatisfactionListMenuBtn = document.querySelector("#backToSatisfactionListMenuBtn");
const satisfactionCard = document.querySelector("#satisfactionCard");
const sondagesListPage = document.querySelector("#sondagesListPage");
const backToSondagesMenuBtn = document.querySelector("#backToSondagesMenuBtn");
const sondagesListRows = document.querySelector("#sondagesListRows");
const sondagesEmpty = document.querySelector("#sondagesEmpty");
const sondagesCountBadge = document.querySelector("#sondagesCountBadge");
const pendingDocumentsListPage = document.querySelector("#pendingDocumentsListPage");
const backToPendingDocumentsMenuBtn = document.querySelector("#backToPendingDocumentsMenuBtn");
const pendingDocumentsListRows = document.querySelector("#pendingDocumentsListRows");
const pendingDocumentsEmpty = document.querySelector("#pendingDocumentsEmpty");
const pendingDocumentsCountBadge = document.querySelector("#pendingDocumentsCountBadge");
const upcomingListPage = document.querySelector("#upcomingListPage");
const backToUpcomingMenuBtn = document.querySelector("#backToUpcomingMenuBtn");
const upcomingListRows = document.querySelector("#upcomingListRows");
const upcomingEmpty = document.querySelector("#upcomingEmpty");
const upcomingCountBadge = document.querySelector("#upcomingCountBadge");
const viewAttestation = document.querySelector("#viewAttestation");
const attestationCountBadge = document.querySelector("#attestationCountBadge");
const attestationPage = document.querySelector("#attestationPage");
const backToAttestationMenuBtn = document.querySelector("#backToAttestationMenuBtn");
const attestationPageTitle = document.querySelector("#attestationPageTitle");
const attestationPageIntro = document.querySelector("#attestationPageIntro");
const attestationPageInstructions = document.querySelector("#attestationPageInstructions");
const attestationAlreadySigned = document.querySelector("#attestationAlreadySigned");
const attestationSignedDate = document.querySelector("#attestationSignedDate");
const attestationDownloadLink = document.querySelector("#attestationDownloadLink");
const attestationPreviewLink = document.querySelector("#attestationPreviewLink");
const attestationViewRequiredNotice = document.querySelector("#attestationViewRequiredNotice");
const attestationSubmitBtn = document.querySelector("#attestationSubmitBtn");
const attestationForm = document.querySelector("#attestationForm");
const attestationPharmacyName = document.querySelector("#attestationPharmacyName");
const attestationSocieteExploitante = document.querySelector("#attestationSocieteExploitante");
const attestationSiren = document.querySelector("#attestationSiren");
const attestationRepresentant = document.querySelector("#attestationRepresentant");
const attestationQualite = document.querySelector("#attestationQualite");
const attestationFaitA = document.querySelector("#attestationFaitA");
const attestationYearInline = document.querySelector("#attestationYearInline");
const attestationSignatureFile = document.querySelector("#attestationSignatureFile");
const attestationSignaturePreview = document.querySelector("#attestationSignaturePreview");
const attestationSignaturePreviewImg = document.querySelector("#attestationSignaturePreviewImg");
const attestationSignaturePreviewPdfLabel = document.querySelector("#attestationSignaturePreviewPdfLabel");
const attestationFormMessage = document.querySelector("#attestationFormMessage");
const batCards = document.querySelector("#batCards");
const batPickerBlock = document.querySelector("#batPickerBlock");
const pollCards = document.querySelector("#pollCards");
const infoCards = document.querySelector("#infoCards");
const satisfactionEntryBtn = document.querySelector("#satisfactionEntryBtn");
const satisfactionEntryStatus = document.querySelector("#satisfactionEntryStatus");
const satisfactionPage = document.querySelector("#satisfactionPage");
const backToSatisfactionMenuBtn = document.querySelector("#backToSatisfactionMenuBtn");
const satisfactionPageTitle = document.querySelector("#satisfactionPageTitle");
const satisfactionPageIntro = document.querySelector("#satisfactionPageIntro");
const satisfactionForm = document.querySelector("#satisfactionForm");
const satisfactionQuestions = document.querySelector("#satisfactionQuestions");
const satisfactionFreeTextBlock = document.querySelector("#satisfactionFreeTextBlock");
const satisfactionFreeTextLabel = document.querySelector("#satisfactionFreeTextLabel");
const satisfactionFreeText = document.querySelector("#satisfactionFreeText");
const satisfactionSubmitRow = document.querySelector("#satisfactionSubmitRow");
const satisfactionFormMessage = document.querySelector("#satisfactionFormMessage");
const backToCampaignsBtn = document.querySelector("#backToCampaignsBtn");
const campaignNotice = document.querySelector("#campaignNotice");
const campaignDatesInfo = document.querySelector("#campaignDatesInfo");
const campaignDirectLink = document.querySelector("#campaignDirectLink");
const satisfactionDirectLink = document.querySelector("#satisfactionDirectLink");
const responseSuccess = document.querySelector("#responseSuccess");
const returnToMenuBtn = document.querySelector("#returnToMenuBtn");
const batValidationForm = document.querySelector("#batValidationForm");
const backToBatListBtn = document.querySelector("#backToBatListBtn");
const batFormTitle = document.querySelector("#batFormTitle");
const batPdfTitle = document.querySelector("#batPdfTitle");
const batDocumentPreview = document.querySelector("#batDocumentPreview");
const batDocumentPdfPreview = document.querySelector("#batDocumentPdfPreview");
const batPdfOpenLink = document.querySelector("#batPdfOpenLink");
const batPharmacyName = document.querySelector("#batPharmacyName");
const batOrderSummaryBlock = document.querySelector("#batOrderSummaryBlock");
const batOrderSummaryContent = document.querySelector("#batOrderSummaryContent");
const batComment = document.querySelector("#batComment");
const batMessage = document.querySelector("#batMessage");
const pollForm = document.querySelector("#pollForm");
const backToPollsBtn = document.querySelector("#backToPollsBtn");
const pollPharmacyName = document.querySelector("#pollPharmacyName");
const pollQuestionTitle = document.querySelector("#pollQuestionTitle");
const pollOptions = document.querySelector("#pollOptions");
const pollFreeTextBlock = document.querySelector("#pollFreeTextBlock");
const pollFreeTextLabel = document.querySelector("#pollFreeTextLabel");
const pollFreeText = document.querySelector("#pollFreeText");
const pollMessage = document.querySelector("#pollMessage");
const profileUpdateForm = document.querySelector("#profileUpdateForm");
const backToInfoFormsBtn = document.querySelector("#backToInfoFormsBtn");
const profileFormTitle = document.querySelector("#profileFormTitle");
const profileFormIntro = document.querySelector("#profileFormIntro");
const profilePharmacyName = document.querySelector("#profilePharmacyName");
const profileAddress = document.querySelector("#profileAddress");
const profilePostalCode = document.querySelector("#profilePostalCode");
const profileCity = document.querySelector("#profileCity");
const profilePhone = document.querySelector("#profilePhone");
const profileOwnerEmail = document.querySelector("#profileOwnerEmail");
const profileTeamEmail = document.querySelector("#profileTeamEmail");
const profileFacebook = document.querySelector("#profileFacebook");
const profileInstagram = document.querySelector("#profileInstagram");
const profileLinkedin = document.querySelector("#profileLinkedin");
const profileTiktok = document.querySelector("#profileTiktok");
const profileWebsite = document.querySelector("#profileWebsite");
const profileHoursGrid = document.querySelector("#profileHoursGrid");
const profileServicesGrid = document.querySelector("#profileServicesGrid");
const profileOtherServices = document.querySelector("#profileOtherServices");
const profileNotes = document.querySelector("#profileNotes");
const profileMessage = document.querySelector("#profileMessage");
const formMessage = document.querySelector("#formMessage");
const productRows = document.querySelector("#productRows");
const orderTableHeadRow = document.querySelector("#orderTableHeadRow");
const quantitySection = document.querySelector("#quantitySection");
const orderMessage = document.querySelector("#orderMessage");
const lineCount = document.querySelector("#lineCount");
const mixedDiscountSummary = document.querySelector("#mixedDiscountSummary");
const deliveryDatesSection = document.querySelector("#deliveryDatesSection");
const deliveryDatesFields = document.querySelector("#deliveryDatesFields");
const adminLogin = document.querySelector("#adminLogin");
const adminPanel = document.querySelector(".admin-panel");
const adminContent = document.querySelector("#adminContent");
const adminCampaignPicker = document.querySelector("#adminCampaignPicker");
const adminDashboardNav = document.querySelector("#adminDashboardNav");
const adminResetAlert = document.querySelector("#adminResetAlert");
const adminCampaignTitle = document.querySelector("#adminCampaignTitle");
const adminSectionIntro = document.querySelector("#adminSectionIntro");
const adminCampaignCards = document.querySelector("#adminCampaignCards");
const createValidationForm = document.querySelector("#createValidationForm");
const adminBatBlock = document.querySelector("#adminBatBlock");
const adminBatCards = document.querySelector("#adminBatCards");
const adminBatDetail = document.querySelector("#adminBatDetail");
const backToAdminBatBtn = document.querySelector("#backToAdminBatBtn");
const batAdminMessage = document.querySelector("#batAdminMessage");
const saveBatAdminMessageBtn = document.querySelector("#saveBatAdminMessageBtn");
const validationDocumentInput = document.querySelector("#validationDocumentInput");
const validationImportMessage = document.querySelector("#validationImportMessage");
const adminValidationDocumentInput = document.querySelector("#adminValidationDocumentInput");
const adminValidationImportMessage = document.querySelector("#adminValidationImportMessage");
const batResultsSummary = document.querySelector("#batResultsSummary");
const batValidatedPharmacies = document.querySelector("#batValidatedPharmacies");
const batCorrectionPharmacies = document.querySelector("#batCorrectionPharmacies");
const batUnansweredPharmacies = document.querySelector("#batUnansweredPharmacies");
const batDocumentsTable = document.querySelector("#batDocumentsTable");
const batResponsesTable = document.querySelector("#batResponsesTable");
let batDocumentsExpanded = false;
const createCampaignForm = document.querySelector("#createCampaignForm");
const newCampaignTitle = document.querySelector("#newCampaignTitle");
const createPollForm = document.querySelector("#createPollForm");
const newPollQuestion = document.querySelector("#newPollQuestion");
const newPollClosingDate = document.querySelector("#newPollClosingDate");
const newPollIsSatisfaction = document.querySelector("#newPollIsSatisfaction");
const pollQuestionBlocks = document.querySelector("#pollQuestionBlocks");
const addPollQuestionBtn = document.querySelector("#addPollQuestionBtn");
const newPollFreeLabel = document.querySelector("#newPollFreeLabel");
const newPollFreeRequired = document.querySelector("#newPollFreeRequired");
const newPollImageFile = document.querySelector("#newPollImageFile");
const removeNewPollImageBtn = document.querySelector("#removeNewPollImageBtn");
const newPollImagePreview = document.querySelector("#newPollImagePreview");
const newPollImagePreviewImg = document.querySelector("#newPollImagePreviewImg");
const newPollImageMessage = document.querySelector("#newPollImageMessage");
let newPollImageData = "";
const createPollMessage = document.querySelector("#createPollMessage");
const createInfoForm = document.querySelector("#createInfoForm");
const newInfoTitle = document.querySelector("#newInfoTitle");
const newInfoIntro = document.querySelector("#newInfoIntro");
const createPharmacyForm = document.querySelector("#createPharmacyForm");
const newPharmacyName = document.querySelector("#newPharmacyName");
const pharmacyAccountsList = document.querySelector("#pharmacyAccountsList");
const createAdminAccountForm = document.querySelector("#createAdminAccountForm");
const newAdminFirstName = document.querySelector("#newAdminFirstName");
const newAdminLastName = document.querySelector("#newAdminLastName");
const newAdminEmail = document.querySelector("#newAdminEmail");
const createAdminAccountMessage = document.querySelector("#createAdminAccountMessage");
const newAdminJobTitle = document.querySelector("#newAdminJobTitle");
const adminAccountsList = document.querySelector("#adminAccountsList");
const settingsCreateChoice = document.querySelector("#settingsCreateChoice");
const settingsCreatePharmacyCard = document.querySelector("#settingsCreatePharmacyCard");
const settingsCreateAdminCard = document.querySelector("#settingsCreateAdminCard");
const createPharmacyAccessForm = document.querySelector("#createPharmacyAccessForm");
const pharmacyAccessPharmacySelect = document.querySelector("#pharmacyAccessPharmacySelect");
const pharmacyAccessNewName = document.querySelector("#pharmacyAccessNewName");
const pharmacyAccessEmail = document.querySelector("#pharmacyAccessEmail");
const createPharmacyAccessMessage = document.querySelector("#createPharmacyAccessMessage");
const createTeamAccessForm = document.querySelector("#createTeamAccessForm");
const teamAccessPharmacySelect = document.querySelector("#teamAccessPharmacySelect");
const teamAccessFirstName = document.querySelector("#teamAccessFirstName");
const teamAccessLastName = document.querySelector("#teamAccessLastName");
const teamAccessEmail = document.querySelector("#teamAccessEmail");
const createTeamAccessMessage = document.querySelector("#createTeamAccessMessage");
const settingsCreateSection = document.querySelector("#settingsCreateSection");
const pharmacyOverviewSection = document.querySelector("#pharmacyOverviewSection");
const adminAccountsSection = document.querySelector("#adminAccountsSection");
const pharmacyOverviewCount = document.querySelector("#pharmacyOverviewCount");
const pharmacyOverviewSearch = document.querySelector("#pharmacyOverviewSearch");
const pharmacyOverviewExportBtn = document.querySelector("#pharmacyOverviewExportBtn");
const pharmacyOverviewTable = document.querySelector("#pharmacyOverviewTable");
const pharmacyOverviewRows = document.querySelector("#pharmacyOverviewRows");
const pharmacyOverviewDetail = document.querySelector("#pharmacyOverviewDetail");
const pharmacyOverviewDetailBody = document.querySelector("#pharmacyOverviewDetailBody");
const pharmacyOverviewDetailClose = document.querySelector("#pharmacyOverviewDetailClose");
const teamOverviewSection = document.querySelector("#teamOverviewSection");
const teamOverviewCount = document.querySelector("#teamOverviewCount");
const teamOverviewSearch = document.querySelector("#teamOverviewSearch");
const teamOverviewExportBtn = document.querySelector("#teamOverviewExportBtn");
const teamOverviewTable = document.querySelector("#teamOverviewTable");
const teamOverviewRows = document.querySelector("#teamOverviewRows");
const showClosedCampaignsBtn = document.querySelector("#showClosedCampaignsBtn");
const adminPollCards = document.querySelector("#adminPollCards");
const adminPollBlock = document.querySelector("#adminPollBlock");
const adminInfoBlock = document.querySelector("#adminInfoBlock");
const adminInfoCards = document.querySelector("#adminInfoCards");
const adminAttestationBlock = document.querySelector("#adminAttestationBlock");
const adminAttestationCardBlock = document.querySelector("#adminAttestationCardBlock");
const adminAttestationCards = document.querySelector("#adminAttestationCards");
const backToDocumentsFromAttestationBtn = document.querySelector("#backToDocumentsFromAttestationBtn");
const attestationStatusBadge = document.querySelector("#attestationStatusBadge");
const attestationAdminIntro = document.querySelector("#attestationAdminIntro");
const attestationPublishBtn = document.querySelector("#attestationPublishBtn");
const attestationArchiveBtn = document.querySelector("#attestationArchiveBtn");
const attestationReopenBtn = document.querySelector("#attestationReopenBtn");
const attestationSignedCount = document.querySelector("#attestationSignedCount");
const attestationTableRows = document.querySelector("#attestationTableRows");
const attestationSaveEditsBtn = document.querySelector("#attestationSaveEditsBtn");
const attestationAdminMessage = document.querySelector("#attestationAdminMessage");
const adminInfoDetail = document.querySelector("#adminInfoDetail");
const backToAdminInfoBtn = document.querySelector("#backToAdminInfoBtn");
const adminInfoTitle = document.querySelector("#adminInfoTitle");
const infoResultsSummary = document.querySelector("#infoResultsSummary");
const infoAnsweredPharmacies = document.querySelector("#infoAnsweredPharmacies");
const infoUnansweredPharmacies = document.querySelector("#infoUnansweredPharmacies");
const infoResponsesTable = document.querySelector("#infoResponsesTable");
const exportInfoExcelBtn = document.querySelector("#exportInfoExcelBtn");
const adminPollDetail = document.querySelector("#adminPollDetail");
const backToAdminPollsBtn = document.querySelector("#backToAdminPollsBtn");
const adminPollTitle = document.querySelector("#adminPollTitle");
const pollResultsSummary = document.querySelector("#pollResultsSummary");
const pollChartsContainer = document.querySelector("#pollChartsContainer");
const publicPollResultsPage = document.querySelector("#publicPollResultsPage");
const publicPollResultsTitle = document.querySelector("#publicPollResultsTitle");
const publicPollResultsMeta = document.querySelector("#publicPollResultsMeta");
const publicPollResultsCharts = document.querySelector("#publicPollResultsCharts");
const publicPollResultsEmpty = document.querySelector("#publicPollResultsEmpty");
const pollResponsesTable = document.querySelector("#pollResponsesTable");
const exportPollExcelBtn = document.querySelector("#exportPollExcelBtn");
const pollImageFile = document.querySelector("#pollImageFile");
const removePollImageBtn = document.querySelector("#removePollImageBtn");
const pollImageAdminPreview = document.querySelector("#pollImageAdminPreview");
const pollImageAdminLink = document.querySelector("#pollImageAdminLink");
const pollImageAdmin = document.querySelector("#pollImageAdmin");
const pollImageMessage = document.querySelector("#pollImageMessage");
const pollTitleEdit = document.querySelector("#pollTitleEdit");
const pollClosingDateEdit = document.querySelector("#pollClosingDateEdit");
const pollIntroEdit = document.querySelector("#pollIntroEdit");
const pollAttachmentFile = document.querySelector("#pollAttachmentFile");
const pollAttachmentReplaceFile = document.querySelector("#pollAttachmentReplaceFile");
const pollAttachmentsList = document.querySelector("#pollAttachmentsList");
const pollAttachmentsMessage = document.querySelector("#pollAttachmentsMessage");
const campaignAttachmentFile = document.querySelector("#campaignAttachmentFile");
const campaignAttachmentReplaceFile = document.querySelector("#campaignAttachmentReplaceFile");
const campaignAttachmentsList = document.querySelector("#campaignAttachmentsList");
const campaignAttachmentsMessage = document.querySelector("#campaignAttachmentsMessage");
const campaignAttachmentsDisplay = document.querySelector("#campaignAttachmentsDisplay");
const pollTitleMessage = document.querySelector("#pollTitleMessage");
const savePollTitleBtn = document.querySelector("#savePollTitleBtn");
const adminDetail = document.querySelector("#adminDetail");
const backToAdminCampaignsBtn = document.querySelector("#backToAdminCampaignsBtn");
const adminSelectedCampaignName = document.querySelector("#adminSelectedCampaignName");
const campaignPharmacyMessage = document.querySelector("#campaignPharmacyMessage");
const campaignDeliveryDate = document.querySelector("#campaignDeliveryDate");
const saveCampaignMessageBtn = document.querySelector("#saveCampaignMessageBtn");
const campaignImageBlock = document.querySelector("#campaignImageBlock");
const campaignImageLink = document.querySelector("#campaignImageLink");
const campaignImage = document.querySelector("#campaignImage");
const campaignImageBlock2 = document.querySelector("#campaignImageBlock2");
const campaignImageLink2 = document.querySelector("#campaignImageLink2");
const campaignImage2 = document.querySelector("#campaignImage2");
const campaignImageFile = document.querySelector("#campaignImageFile");
const campaignImageFile2 = document.querySelector("#campaignImageFile2");
const campaignImageAdminPreview = document.querySelector("#campaignImageAdminPreview");
const campaignImageAdminLink = document.querySelector("#campaignImageAdminLink");
const campaignImageAdmin = document.querySelector("#campaignImageAdmin");
const campaignImageAdminPreview2 = document.querySelector("#campaignImageAdminPreview2");
const campaignImageAdminLink2 = document.querySelector("#campaignImageAdminLink2");
const campaignImageAdmin2 = document.querySelector("#campaignImageAdmin2");
const campaignImageMessage = document.querySelector("#campaignImageMessage");
const campaignPeriodsList = document.querySelector("#campaignPeriodsList");
const addCampaignPeriodForm = document.querySelector("#addCampaignPeriodForm");
const newPeriodStart = document.querySelector("#newPeriodStart");
const newPeriodEnd = document.querySelector("#newPeriodEnd");
const campaignPeriodsMessage = document.querySelector("#campaignPeriodsMessage");
const campaignPeriodFilterLabel = document.querySelector("#campaignPeriodFilterLabel");
const campaignPeriodFilter = document.querySelector("#campaignPeriodFilter");
const removeCampaignImageBtn = document.querySelector("#removeCampaignImageBtn");
const removeCampaignImageBtn2 = document.querySelector("#removeCampaignImageBtn2");
const adminMessage = document.querySelector("#adminMessage");
const responsesTable = document.querySelector("#responsesTable");
const answeredPharmacies = document.querySelector("#answeredPharmacies");
const notInterestedPharmacies = document.querySelector("#notInterestedPharmacies");
const exportExcelBtn = document.querySelector("#exportExcelBtn");
const quantitySummaryBtn = document.querySelector("#quantitySummaryBtn");
const exportQuantitySummaryPdfBtn = document.querySelector("#exportQuantitySummaryPdfBtn");
const exportQuantitySummaryExcelBtn = document.querySelector("#exportQuantitySummaryExcelBtn");
const quantitySummary = document.querySelector("#quantitySummary");
const quantitySummaryTable = document.querySelector("#quantitySummaryTable");
const quantitySummaryHeadRow = document.querySelector("#quantitySummaryHeadRow");
const orderFile = document.querySelector("#orderFile");
const orderTemplateTable = document.querySelector("#orderTemplateTable");
const orderTemplateHeadRow = document.querySelector("#orderTemplateHeadRow");
const orderAdminMessage = document.querySelector("#orderAdminMessage");
const downloadTemplateBtn = document.querySelector("#downloadTemplateBtn");
const orderImportConfirm = document.querySelector("#orderImportConfirm");
const orderImportColumnsSummary = document.querySelector("#orderImportColumnsSummary");
const orderImportColisageSelect = document.querySelector("#orderImportColisageSelect");
const orderImportPreviewHead = document.querySelector("#orderImportPreviewHead");
const orderImportPreviewBody = document.querySelector("#orderImportPreviewBody");
const orderImportRowCount = document.querySelector("#orderImportRowCount");
const orderImportConfirmBtn = document.querySelector("#orderImportConfirmBtn");
const orderImportCancelBtn = document.querySelector("#orderImportCancelBtn");
let pendingOrderImport = null;
const imagePreviewModal = document.querySelector("#imagePreviewModal");
const imagePreviewImg = document.querySelector("#imagePreviewImg");
const imagePreviewClose = document.querySelector("#imagePreviewClose");
const imagePreviewCloseBtn = document.querySelector("#imagePreviewCloseBtn");
const pdfPreviewModal = document.querySelector("#pdfPreviewModal");
const pdfPreviewFrame = document.querySelector("#pdfPreviewFrame");
const pdfPreviewClose = document.querySelector("#pdfPreviewClose");
const pdfPreviewCloseBtn = document.querySelector("#pdfPreviewCloseBtn");
const adminPreviewPicker = document.querySelector("#adminPreviewPicker");
const adminPreviewSelect = document.querySelector("#adminPreviewSelect");
let preserveSubmitMessage = false;
let adminUnlocked = false;
let campaigns = [];
let polls = [];
let infoForms = [];
let infoResponses = [];
let batResponses = [];
let validationConfigState = {
  title: "",
  description: "",
  draft: false,
  archived: false
};
let pharmacies = [];
let currentPharmacy = JSON.parse(localStorage.getItem(PHARMACY_SESSION_KEY) || "null");
// Nouveau système de connexion (email + mot de passe) : compte individuel courant,
// retrouvé via le cookie de session (GET /api/auth/me), indépendant de currentPharmacy
// ci-dessus (ancien système), même si pour les rôles pharmacie on fait pointer
// currentPharmacy vers la bonne pharmacie pour réutiliser tout le tableau de bord existant.
let currentUser = null;
let showingNewAuthScreen = false;
let pendingPasswordPharmacy = null;
let pendingInitialPassword = "";
let pendingInitialUserPassword = ""; // mot de passe provisoire d'un compte nominatif, avant son changement obligatoire
let teamMembers = [];
let pharmacyPollAnswers = {};
// Commentaire libre déjà enregistré par la pharmacie (pour le pré-remplir quand
// elle modifie sa réponse) et sondages en cours de modification côté pharmacie.
let pharmacyPollFreeText = {};
const pollsBeingEdited = new Set();
let pharmacyCampaignResponses = {};
let pharmacyPeriodResponses = {};
let selectedCampaign = null;
let selectedPoll = null;
let selectedInfoForm = null;
let selectedBatDocument = null;
// Attestation d'engagement (module séparé de "Validation") : fiche pré-remplie de la
// pharmacie connectée + sa réponse (si déjà signée) + la photo choisie (pas encore
// envoyée tant que le formulaire n'est pas soumis).
let currentAttestation = null;
let currentAttestationResponse = null;
let currentAttestationSignatureDataUrl = "";
// true seulement après que la pharmacie a cliqué sur "Voir le document complet"
// (obligatoire avant de pouvoir signer — demandé par Hélène le 13/10/2026).
let attestationDocumentViewed = false;
// Admin : campagne complète (toutes pharmacies) + réponses, pour le tableau de suivi.
let adminAttestationCampaign = null;
let adminAttestationResponses = [];
let selectedAdminCampaign = null;
let selectedAdminPeriodId = "";
let selectedAdminPoll = null;
let selectedAdminInfoForm = null;
// Bon de commande à colonnes libres : { columns: [...], colisageColumn: "..."|null,
// rows: [{ id, values: {<colonne>: <valeur>} }] }. Le serveur renvoie toujours cette
// forme (il migre les anciennes campagnes en mémoire), donc le reste de ce fichier ne
// doit plus jamais lire des champs fixes comme item.designation/item.cip/item.colisage.
function emptyOrderTemplate() {
  return { columns: [], colisageColumn: null, rows: [] };
}

// Valeur "titre" d'une ligne de produit (première colonne renseignée), utilisée
// uniquement dans les résumés/historiques trop étroits pour afficher toutes les
// colonnes (ex. carte "réponse déjà envoyée", historique archivé).
function productDisplayLabel(values) {
  const entries = Object.entries(values || {});
  // On préfère la colonne "désignation" (nom du produit) si le fichier importé en a une,
  // même si elle n'est pas en première colonne (ex : EAN en 1ère colonne, Désignation en 2e,
  // comme sur Oxyprolane) — sinon les résumés affichaient le code EAN au lieu du nom.
  const designationEntry = entries.find(([key, value]) =>
    String(value || "").trim() && TEMPLATE_HEADER_ALIASES.designation.some((alias) => normalizeHeader(key).includes(alias))
  );
  if (designationEntry) return designationEntry[1];
  const firstValue = entries.map(([, value]) => value).find((value) => String(value || "").trim());
  return firstValue || "Produit";
}

let currentOrderTemplate = emptyOrderTemplate();
let adminShowingClosedCampaigns = false;
let pollResponseCounts = {};
let activeAdminSection = "campaign-new";
let archivedOrdersVisible = false;
let archivedOrdersFilterId = "";
let archivedOrdersSearchTerm = "";
let requestedOperationId = "";
let adminValidationRefreshTimer = null;
let lastValidationResponseSource = "";
let lastValidationResponseError = "";
let validationServerSummary = null;

// Navigation admin : 4 grandes catégories (précommande / sondage / document / paramètre),
// et à l'intérieur de chacune (sauf paramètre) 4 sous-onglets : nouveau / brouillon / en cours / archivé.
const ADMIN_SECTIONS = {
  "campaign-new": {
    title: "Créer une précommande",
    intro: "Indiquez le nom de la campagne, puis ouvrez-la pour importer son bon de commande."
  },
  "campaign-draft": {
    title: "Précommandes en brouillon",
    intro: "Campagnes créées mais pas encore publiées aux pharmacies."
  },
  "campaign-current": {
    title: "Précommandes en cours",
    intro: "Retrouvez les précommandes actives, leur suivi et leurs exports."
  },
  "campaign-upcoming": {
    title: "Précommandes à venir",
    intro: "Campagnes programmées dont la période de saisie n’est pas encore ouverte."
  },
  "campaign-archived": {
    title: "Précommandes archivées",
    intro: "Campagnes clôturées, avec possibilité de les relancer."
  },
  "poll-new": {
    title: "Créer un sondage",
    intro: "Créez un sondage rapide pour les pharmacies."
  },
  "poll-draft": {
    title: "Sondages en brouillon",
    intro: "Sondages créés mais pas encore publiés aux pharmacies."
  },
  "poll-current": {
    title: "Sondages en cours",
    intro: "Consultez les sondages actifs et les réponses reçues."
  },
  "poll-archived": {
    title: "Sondages archivés",
    intro: "Sondages clôturés, avec possibilité de les rouvrir."
  },
  "document-new": {
    title: "Créer un document",
    intro: "Créez une validation de document (ex. BAT) ou une demande de mise à jour de fiche pharmacie."
  },
  "document-draft": {
    title: "Documents en brouillon",
    intro: "Documents créés mais pas encore publiés aux pharmacies."
  },
  "document-current": {
    title: "Documents en cours",
    intro: "Suivez les documents à valider et les fiches pharmacies en cours."
  },
  "document-archived": {
    title: "Documents archivés",
    intro: "Validations et fiches pharmacies clôturées, avec possibilité de les rouvrir."
  },
  parametre: {
    title: "Paramètres",
    intro: "Accès pharmacies et réglages généraux (à configurer)."
  },
  "attestation-main": {
    title: "Attestation d'engagement",
    intro: "Suivez qui a signé l'attestation d'engagement de l'année, et publiez-la aux pharmacies quand elle est prête."
  }
};

const ADMIN_GROUP_DEFAULT_SECTION = {
  campaign: "campaign-new",
  poll: "poll-new",
  document: "document-new",
  parametre: "parametre",
  attestation: "attestation-main"
};

function adminGroupForSection(section) {
  if (section === "parametre") return "parametre";
  if (section === "attestation-main") return "document";
  if (String(section).startsWith("campaign")) return "campaign";
  if (String(section).startsWith("poll")) return "poll";
  if (String(section).startsWith("document")) return "document";
  return "campaign";
}

// "campaign-draft" -> "draft", "poll-current" -> "current", etc.
function adminStateForSection(section) {
  const parts = String(section).split("-");
  return parts.length > 1 ? parts[1] : "";
}

const BAT_VALIDATION = {
  id: "bat-cadeaux-fin-annee-2026",
  title: "Validation en attente",
  description: "Validation et contrôle."
};

// Détail (quantité / format / prix) de la précommande "Calendriers 2027" (data/orders.json,
// campagne "calendriers-2027") repris depuis les réponses pharmacie (data/responses.json).
// GAMBETTA, DE DOUVILLE et ISSA ont commandé les deux formats (Souple + Rigide) : leur BAT
// contient les deux visuels à la suite (Souple puis Rigide), donc les deux lignes sont affichées.
// SAMINADIN avait demandé un format différent (55x40cm) en commentaire libre de précommande,
// mais le BAT reçu du graphiste est au format Rigide standard 43x33cm : c'est celui-ci qui est
// retenu ici, à l'identique de ce qui a été validé avec Hélène.
const BAT_ORDER_DETAILS_CALENDRIERS_2027 = {
  "VILA": [{ format: "42x30cm Souple", quantity: 1000, unitPrice: 0.49 }],
  "GAMBETTA": [
    { format: "42x30cm Souple", quantity: 500, unitPrice: 0.49 },
    { format: "43x33cm Rigide", quantity: 2000, unitPrice: 1.40 }
  ],
  "PORT LOUIS": [{ format: "42x30cm Souple", quantity: 1500, unitPrice: 0.49 }],
  "DU SEMAPHORE": [{ format: "42x30cm Souple", quantity: 1000, unitPrice: 0.49 }],
  "SAINTE ANNE": [{ format: "42x30cm Souple", quantity: 500, unitPrice: 0.49 }],
  "DU MARCHE": [{ format: "42x30cm Souple", quantity: 1500, unitPrice: 0.49 }],
  "DE LA SOURCE": [{ format: "42x30cm Souple", quantity: 500, unitPrice: 0.49 }],
  "DORVILLE": [{ format: "42x30cm Souple", quantity: 500, unitPrice: 0.49 }],
  "BAMBOU VERT": [{ format: "42x30cm Souple", quantity: 500, unitPrice: 0.49 }],
  "FLEUR DE CANNE": [{ format: "42x30cm Souple", quantity: 2500, unitPrice: 0.49 }],
  "DU PELICAN": [{ format: "42x30cm Souple", quantity: 1000, unitPrice: 0.49 }],
  "DU STADE": [{ format: "42x30cm Souple", quantity: 1000, unitPrice: 0.49 }],
  "MANGOU": [{ format: "42x30cm Souple", quantity: 500, unitPrice: 0.49 }],
  "COMBE": [{ format: "42x30cm Souple", quantity: 1500, unitPrice: 0.49 }],
  "DE DOUVILLE": [
    { format: "42x30cm Souple", quantity: 500, unitPrice: 0.49 },
    { format: "43x33cm Rigide", quantity: 500, unitPrice: 1.40 }
  ],
  "ISSA": [
    { format: "42x30cm Souple", quantity: 500, unitPrice: 0.49 },
    { format: "43x33cm Rigide", quantity: 500, unitPrice: 1.40 }
  ],
  "DE LA POINTE": [{ format: "42x30cm Souple", quantity: 500, unitPrice: 0.49 }],
  "HELIOS": [{ format: "43x33cm Rigide", quantity: 1500, unitPrice: 1.40 }],
  "DE RIGAUD": [{ format: "43x33cm Rigide", quantity: 500, unitPrice: 1.40 }],
  "DU CENTRE": [{ format: "43x33cm Rigide", quantity: 1000, unitPrice: 1.40 }],
  "BERTHELOT F": [{ format: "43x33cm Rigide", quantity: 500, unitPrice: 1.40 }],
  "ROSE DES VENTS": [{ format: "43x33cm Rigide", quantity: 1000, unitPrice: 1.40 }],
  "DU PLATEAU": [{ format: "43x33cm Rigide", quantity: 1000, unitPrice: 1.40 }],
  "DU GOSIER": [{ format: "43x33cm Rigide", quantity: 500, unitPrice: 1.40 }],
  "DE LA CITÉ DES MÉTIERS": [{ format: "43x33cm Rigide", quantity: 500, unitPrice: 1.40 }],
  "GIRARD DUGAMIN": [{ format: "43x33cm Rigide", quantity: 500, unitPrice: 1.40 }],
  "DE LA MELISSE": [{ format: "43x33cm Rigide", quantity: 1500, unitPrice: 1.40 }],
  "DEVAUX Sylvie": [{ format: "43x33cm Rigide", quantity: 1500, unitPrice: 1.40 }],
  "LA LICORNE": [{ format: "43x33cm Rigide", quantity: 1000, unitPrice: 1.40 }],
  "MEDICIS": [{ format: "43x33cm Rigide", quantity: 1000, unitPrice: 1.40 }],
  "EBOUE": [{ format: "43x33cm Rigide", quantity: 500, unitPrice: 1.40 }],
  "SAMINADIN": [{ format: "43x33cm Rigide", quantity: 1000, unitPrice: 1.40 }]
};

function batOrderDetailsForPharmacyName(pharmacyName) {
  const key = pharmacyNameKey(pharmacyName || "");
  const entry = Object.keys(BAT_ORDER_DETAILS_CALENDRIERS_2027)
    .find((name) => pharmacyNameKey(name) === key);
  return entry ? BAT_ORDER_DETAILS_CALENDRIERS_2027[entry] : null;
}

function formatEuros(amount) {
  return `${amount.toFixed(2).replace(".", ",")} €`;
}

function renderBatOrderSummary(pharmacyName) {
  if (!batOrderSummaryBlock || !batOrderSummaryContent) return;
  const items = batOrderDetailsForPharmacyName(pharmacyName);
  if (!items || !items.length) {
    batOrderSummaryBlock.hidden = true;
    batOrderSummaryContent.innerHTML = "";
    return;
  }
  const ambiguousNote = items.length > 1
    ? `<p class="bat-order-summary-note">Deux formats ont été commandés pour cette pharmacie : les deux visuels sont réunis dans ce document (Souple puis Rigide).</p>`
    : "";
  batOrderSummaryContent.innerHTML = items.map((item) => `
    <div class="bat-order-summary-line">
      <span>Quantité commandée : ${item.quantity.toLocaleString("fr-FR")} ex.</span>
      <span>Format : ${escapeHtml(item.format)}</span>
      <span>Prix unitaire : ${formatEuros(item.unitPrice)}</span>
    </div>
  `).join("") + ambiguousNote;
  batOrderSummaryBlock.hidden = false;
}

function currentValidationConfig() {
  // Quand l'API serveur est disponible, validationConfigState (rafraîchi à chaque
  // chargement par getValidationState()) fait foi : ne JAMAIS le mélanger avec un
  // ancien indicateur "archived" resté dans le localStorage du navigateur (il peut
  // dater d'une précédente campagne archivée sur ce même poste et bloquer à tort
  // l'affichage d'une nouvelle campagne pourtant active côté serveur).
  // Le localStorage ne sert de secours que pour les serveurs de prévisualisation
  // sans API (API_AVAILABLE === false).
  const title = validationConfigState.title || (!API_AVAILABLE && localStorage.getItem(VALIDATION_TITLE_KEY)) || "";
  const description = validationConfigState.description || (!API_AVAILABLE && localStorage.getItem(VALIDATION_MESSAGE_KEY)) || "";
  const archived = API_AVAILABLE
    ? Boolean(validationConfigState.archived)
    : (Boolean(validationConfigState.archived) || localStorage.getItem(VALIDATION_ARCHIVED_KEY) === "true");
  return {
    title: title || BAT_VALIDATION.title,
    description: description || BAT_VALIDATION.description,
    archived,
    draft: Boolean(validationConfigState.draft),
    exists: Boolean(title || description || batDocuments.length || batResponses.length)
  };
}

let batDocuments = [];

const PROFILE_DAYS = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];

const PROFILE_SERVICE_CATEGORIES = [
  {
    category: "Services divers",
    services: [
      "Livraison à domicile",
      "Paiement à distance VAD",
      "Scan ordonnance",
      "Click and collect",
      "Site ecommerce",
      "PDA",
      "Drive",
      "La carte de fidélité SOGUASCARD",
      "Téléconsultation",
      "Préparation magistrale"
    ]
  },
  {
    category: "Matériel médical, contention et orthopédie",
    services: [
      "Vente et location de matériel médical",
      "Location de tire-lait",
      "Contention",
      "Orthopédie de série",
      "Orthopédie : attelles thermoformées",
      "Chaussures de confort et orthopédiques",
      "Spécialité vétérinaire",
      "Semelle orthopédique"
    ]
  },
  {
    category: "Prothèses",
    services: [
      "Prothèses mammaires",
      "Prothèses capillaires"
    ]
  },
  {
    category: "Nouvelles missions : vaccinations",
    services: [
      "Vaccination grippe",
      "Vaccination covid",
      "Autres vaccinations à partir de 11 ans (HPV, dTcP, pneumocoque, méningite...)",
      "Suivi du statut vaccinal du patient et prescription des vaccins"
    ]
  },
  {
    category: "Nouvelles missions : entretiens, BPM et bilans de prévention",
    services: [
      "Entretien femmes enceintes",
      "Entretien antalgiques opioïdes",
      "Entretien anticoagulants AOD",
      "Entretien asthme",
      "Entretien anticancéreux",
      "BPM - Bilan partagé de médication",
      "Bilan de prévention pour les différentes tranches d'âge",
      "Entretien diététique et nutrition"
    ]
  },
  {
    category: "Nouvelles missions : TROD et kits",
    services: [
      "TROD covid",
      "TROD angine",
      "Prescription suite au TROD angine +",
      "TROD cystite",
      "Prescription suite au TROD cystite +",
      "TROD dengue",
      "Kit cancer colorectal"
    ]
  }
];

function localResponses() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
}

function saveLocalResponses(responses) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(responses));
}

function localOrderTemplate() {
  const stored = JSON.parse(localStorage.getItem(ORDER_TEMPLATE_KEY) || "null");
  // L'ancien cache local (mode hors API) stockait un tableau plat ; on ne le
  // réutilise pas tel quel pour éviter de mélanger les deux formats côté écran.
  return (stored && typeof stored === "object" && !Array.isArray(stored) && Array.isArray(stored.rows))
    ? stored
    : emptyOrderTemplate();
}

function saveLocalOrderTemplate(template) {
  localStorage.setItem(ORDER_TEMPLATE_KEY, JSON.stringify(template));
}

function localPolls() {
  return JSON.parse(localStorage.getItem("soguasphar_polls") || "[]");
}

function saveLocalPolls(nextPolls) {
  localStorage.setItem("soguasphar_polls", JSON.stringify(nextPolls));
}

function localInfoForms() {
  const saved = JSON.parse(localStorage.getItem(INFO_FORMS_KEY) || "[]");
  if (saved.length) return saved;

  return [{
    id: "fiche-pharmacie-2026",
    title: "Mise à jour du site internet SOGUASPHAR : informations pharmacies",
    intro: "Merci de noter vos coordonnées, réseaux sociaux, horaires et services proposés.",
    type: "Fiche pharmacie",
    closed: false
  }];
}

function saveLocalInfoForms(nextForms) {
  localStorage.setItem(INFO_FORMS_KEY, JSON.stringify(nextForms));
}

function localInfoResponses() {
  return JSON.parse(localStorage.getItem(INFO_RESPONSES_KEY) || "[]");
}

function saveLocalInfoResponses(nextResponses) {
  localStorage.setItem(INFO_RESPONSES_KEY, JSON.stringify(nextResponses));
}

function localBatResponses() {
  return JSON.parse(localStorage.getItem(BAT_RESPONSES_KEY) || "[]");
}

function saveLocalBatResponses(nextResponses) {
  localStorage.setItem(BAT_RESPONSES_KEY, JSON.stringify(nextResponses));
}

function localValidationDocuments() {
  return JSON.parse(localStorage.getItem(VALIDATION_DOCUMENTS_KEY) || "[]");
}

function saveLocalValidationDocuments(nextDocuments) {
  localStorage.setItem(VALIDATION_DOCUMENTS_KEY, JSON.stringify(nextDocuments));
}

function localValidationState() {
  return {
    title: localStorage.getItem(VALIDATION_TITLE_KEY) || "",
    description: localStorage.getItem(VALIDATION_MESSAGE_KEY) || "",
    archived: localStorage.getItem(VALIDATION_ARCHIVED_KEY) === "true",
    documents: localValidationDocuments()
  };
}

function saveLocalValidationState(state) {
  localStorage.setItem(VALIDATION_TITLE_KEY, state.title || "");
  localStorage.setItem(VALIDATION_MESSAGE_KEY, state.description || "");
  localStorage.setItem(VALIDATION_ARCHIVED_KEY, state.archived ? "true" : "false");
  saveLocalValidationDocuments(state.documents || []);
}

async function getValidationState() {
  if (API_AVAILABLE) {
    try {
      const remote = await requestJson("/api/validation");
      if (remote && typeof remote === "object") return remote;
    } catch {
      // Fallback for preview servers without validation API.
    }
  }
  if (validationConfigState.title || validationConfigState.description || batDocuments.length) {
    return {
      ...validationConfigState,
      documents: batDocuments
    };
  }
  return localValidationState();
}

async function saveValidationState(nextState) {
  const payload = {
    title: nextState.title || "",
    description: nextState.description || "",
    draft: Boolean(nextState.draft),
    archived: Boolean(nextState.archived),
    documents: Array.isArray(nextState.documents) ? nextState.documents : []
  };

  if (API_AVAILABLE) {
    try {
      const saved = await requestJson("/api/validation", {
        method: "PUT",
        headers: { "X-Admin-Code": ADMIN_CODE },
        body: JSON.stringify(payload)
      });
      validationConfigState = {
        title: saved.title || "",
        description: saved.description || "",
        draft: Boolean(saved.draft),
        archived: Boolean(saved.archived)
      };
      batDocuments = Array.isArray(saved.documents) ? saved.documents : [];
      saveLocalValidationState(saved);
      return saved;
    } catch {
      // Fallback for preview servers without validation API.
    }
  }

  saveLocalValidationState(payload);
  validationConfigState = {
    title: payload.title || "",
    description: payload.description || "",
    draft: Boolean(payload.draft),
    archived: Boolean(payload.archived)
  };
  batDocuments = payload.documents || [];
  return payload;
}

async function getValidationResponses(options = {}) {
  const allowLocalFallback = options.allowLocalFallback !== false;
  if (API_AVAILABLE && adminUnlocked) {
    try {
      const responses = await requestJson("/api/validation-responses", {
        headers: { "X-Admin-Code": ADMIN_CODE }
      });
      if (Array.isArray(responses)) {
        saveLocalBatResponses(responses);
        lastValidationResponseSource = "serveur";
        lastValidationResponseError = "";
        return responses;
      }
    } catch (error) {
      lastValidationResponseSource = "local";
      lastValidationResponseError = error.message || "Lecture serveur impossible.";
      if (!allowLocalFallback) throw error;
    }
  }
  if (!API_AVAILABLE) {
    lastValidationResponseSource = "aperçu local";
    lastValidationResponseError = "";
  }
  return batResponses.length ? batResponses : localBatResponses();
}

async function getValidationSummary() {
  if (!API_AVAILABLE || !adminUnlocked) return null;
  return requestJson("/api/validation-summary", {
    headers: { "X-Admin-Code": ADMIN_CODE }
  });
}

async function refreshAdminValidationData() {
  if (!adminUnlocked) return;
  const validationState = await getValidationState();
  const nextDocuments = Array.isArray(validationState.documents) ? validationState.documents : [];
  validationConfigState = {
    title: validationState.title || "",
    description: validationState.description || "",
    draft: Boolean(validationState.draft),
    archived: Boolean(validationState.archived)
  };
  if (nextDocuments.length || !batDocuments.length) {
    batDocuments = nextDocuments;
  }
  batResponses = await getValidationResponses();
}

async function refreshAdminValidationResponses() {
  if (!adminUnlocked) return;
  const [responses, summary] = await Promise.all([
    getValidationResponses({ allowLocalFallback: false }),
    getValidationSummary()
  ]);
  batResponses = responses;
  validationServerSummary = summary;
}

async function refreshPharmacyValidationResponses() {
  if (!API_AVAILABLE || !currentPharmacy?.id) {
    batResponses = localBatResponses();
    return;
  }

  try {
    const params = new URLSearchParams({
      pharmacyId: currentPharmacy.id || "",
      pharmacyName: currentPharmacy.name || ""
    });
    const responses = await requestJson(`/api/pharmacy-validation-responses?${params.toString()}`);
    batResponses = Array.isArray(responses) ? responses : [];
  } catch {
    batResponses = localBatResponses();
  }
}

async function saveValidationResponses(nextResponses) {
  if (API_AVAILABLE && adminUnlocked) {
    try {
      const saved = await requestJson("/api/validation-responses", {
        method: "PUT",
        headers: { "X-Admin-Code": ADMIN_CODE },
        body: JSON.stringify(nextResponses)
      });
      saveLocalBatResponses(saved);
      return saved;
    } catch {
      // Fallback for preview servers without validation API.
    }
  }

  saveLocalBatResponses(nextResponses);
  return nextResponses;
}

async function submitValidationResponse(response) {
  if (API_AVAILABLE) {
    return requestJson("/api/validation-responses", {
      method: "POST",
      body: JSON.stringify(response)
    });
  }
  const previousResponse = batResponses.find((item) => item.documentId === response.documentId);
  const saved = {
    ...response,
    id: previousResponse?.id || response.id,
    createdAt: previousResponse?.createdAt || response.createdAt,
    updatedAt: previousResponse ? new Date().toLocaleString("fr-FR") : ""
  };
  batResponses = batResponses.filter((item) => item.documentId !== response.documentId).concat(saved);
  saveLocalBatResponses(batResponses);
  return saved;
}

function resetValidationState() {
  localStorage.removeItem(VALIDATION_TITLE_KEY);
  localStorage.removeItem(VALIDATION_MESSAGE_KEY);
  localStorage.removeItem(VALIDATION_ARCHIVED_KEY);
  localStorage.removeItem(VALIDATION_DOCUMENTS_KEY);
  localStorage.removeItem(BAT_RESPONSES_KEY);
  validationConfigState = { title: "", description: "", archived: false };
  batDocuments = [];
  batResponses = [];
  const validationTitleInput = document.querySelector("#newValidationTitle");
  if (validationTitleInput) validationTitleInput.value = "";
  if (batAdminMessage) batAdminMessage.value = "";
  if (validationDocumentInput) validationDocumentInput.value = "";
  if (adminValidationDocumentInput) adminValidationDocumentInput.value = "";
  if (validationImportMessage) validationImportMessage.textContent = "";
  if (adminValidationImportMessage) adminValidationImportMessage.textContent = "";
}

function setValidationArchived(archived) {
  validationConfigState = {
    ...validationConfigState,
    archived: Boolean(archived)
  };
  localStorage.setItem(VALIDATION_ARCHIVED_KEY, archived ? "true" : "false");
}

function setValidationDraft(draft) {
  validationConfigState = {
    ...validationConfigState,
    draft: Boolean(draft)
  };
}

async function getInfoForms() {
  if (API_AVAILABLE) {
    try {
      const remoteForms = await requestJson("/api/info-forms");
      if (Array.isArray(remoteForms)) return remoteForms;
    } catch {
      // Fallback for preview servers without info form API.
    }
  }

  return localInfoForms();
}

async function saveInfoForms(nextForms) {
  if (API_AVAILABLE) {
    try {
      const savedForms = await requestJson("/api/info-forms", {
        method: "PUT",
        headers: { "X-Admin-Code": ADMIN_CODE },
        body: JSON.stringify(nextForms)
      });
      saveLocalInfoForms(savedForms);
      return savedForms;
    } catch {
      // Fallback for preview servers without info form API.
    }
  }

  saveLocalInfoForms(nextForms);
  return nextForms;
}

async function getInfoResponses() {
  if (!API_AVAILABLE) return localInfoResponses();

  try {
    const responses = await requestJson("/api/info-responses", {
      headers: adminUnlocked ? { "X-Admin-Code": ADMIN_CODE } : {}
    });
    if (Array.isArray(responses)) saveLocalInfoResponses(responses);
    return responses;
  } catch {
    return localInfoResponses();
  }
}

async function saveInfoResponses(nextResponses) {
  if (API_AVAILABLE) {
    try {
      const savedResponses = await requestJson("/api/info-responses", {
        method: "PUT",
        headers: { "X-Admin-Code": ADMIN_CODE },
        body: JSON.stringify(nextResponses)
      });
      saveLocalInfoResponses(savedResponses);
      return savedResponses;
    } catch {
      // Fallback for preview servers without info response API.
    }
  }

  saveLocalInfoResponses(nextResponses);
  return nextResponses;
}

async function refreshPharmacyInfoResponses() {
  if (!currentPharmacy) return;

  try {
    if (API_AVAILABLE) {
      const params = new URLSearchParams({
        pharmacyId: currentPharmacy.id || "",
        pharmacyName: currentPharmacy.name || ""
      });
      const responses = await requestJson(`/api/pharmacy-info-responses?${params.toString()}`);
      const localOthers = localInfoResponses().filter((item) => !responses.some((remote) => remote.id === item.id));
      infoResponses = [...localOthers, ...responses];
      return;
    }
  } catch {
    // Fallback to local preview data.
  }

  infoResponses = localInfoResponses();
}

async function appendInfoResponse(response) {
  if (API_AVAILABLE) {
    return requestJson("/api/info-responses", {
      method: "POST",
      body: JSON.stringify(response)
    });
  }

  const existing = localInfoResponses().find((item) => item.formId === response.formId && responseOwnerKey(item) === responseOwnerKey(response));
  const savedResponse = {
    ...response,
    id: existing?.id || response.id,
    createdAt: existing?.createdAt || response.createdAt,
    updatedAt: existing ? new Date().toLocaleString("fr-FR") : ""
  };
  const responses = localInfoResponses()
    .filter((item) => !(item.formId === savedResponse.formId && responseOwnerKey(item) === responseOwnerKey(savedResponse)))
    .concat(savedResponse);
  saveLocalInfoResponses(responses);
  return savedResponse;
}

function localPollResponses() {
  return JSON.parse(localStorage.getItem(POLL_RESPONSES_KEY) || "[]");
}

function saveLocalPollResponses(responses) {
  localStorage.setItem(POLL_RESPONSES_KEY, JSON.stringify(responses));
}

function localAnsweredPolls() {
  return JSON.parse(localStorage.getItem(POLL_ANSWERED_KEY) || "{}");
}

function saveLocalAnsweredPoll(pollId, answer) {
  const answered = localAnsweredPolls();
  answered[pollId] = answer;
  localStorage.setItem(POLL_ANSWERED_KEY, JSON.stringify(answered));
}

function buildDefaultCampaigns(orderTemplate = emptyOrderTemplate()) {
  return [
    {
      id: "herboristerie",
      title: "Herboristerie",
      type: "Précommande",
      description: "Bon de commande Herboristerie extrait du PDF.",
      pharmacyMessage: "",
      imageData: "",
      imageData2: "",
      closed: false,
      template: orderTemplate
    }
  ];
}

function slugify(value) {
  const slug = String(value || "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return slug || `precommande-${Date.now()}`;
}

function normalizeOperationId(value) {
  return String(value || "").trim().toLowerCase();
}

function findCampaignByOperationId(operationId) {
  const normalizedId = normalizeOperationId(operationId);
  if (!normalizedId) return null;

  // Toutes les campagnes qui correspondent, par identifiant OU par slug de titre.
  const matches = campaigns.filter((campaign) =>
    normalizeOperationId(campaign.id) === normalizedId ||
    normalizeOperationId(slugify(campaign.title)) === normalizedId);
  if (!matches.length) return null;

  // S'il y en a plusieurs (cas d'une « relance à zéro » : l'ancienne campagne
  // clôturée porte souvent l'identifiant = slug du titre, identique à la
  // nouvelle), on privilégie TOUJOURS celle réellement commandable maintenant,
  // pour ne jamais ouvrir l'ancienne campagne clôturée au lieu de la nouvelle.
  return matches.find((campaign) => !campaign.draft && !campaignIsEffectivelyClosed(campaign))
    || matches[matches.length - 1];
}

function findPollByOperationId(operationId) {
  const normalizedId = normalizeOperationId(operationId);
  if (!normalizedId) return null;

  return polls.find((poll) => {
    if (poll.category !== "satisfaction") return false;
    const pollId = normalizeOperationId(poll.id);
    const pollSlug = normalizeOperationId(slugify(poll.question));
    return pollId === normalizedId || pollSlug === normalizedId;
  }) || null;
}

async function requestJson(url, options = {}) {
  const method = String(options.method || "GET").toUpperCase();
  const attempts = method === "GET" ? 2 : 1;
  const resolvedUrl = url.startsWith("/api/") ? `${BASE_PREFIX}${url.slice(1)}` : url;
  const requestUrl = method === "GET" && url.startsWith("/api/")
    ? `${resolvedUrl}${resolvedUrl.includes("?") ? "&" : "?"}_=${Date.now()}`
    : resolvedUrl;
  let lastError = null;
  const { headers: optionHeaders = {}, ...fetchOptions } = options;

  for (let attempt = 0; attempt < attempts; attempt += 1) {
    if (attempt > 0) {
      await new Promise((resolve) => setTimeout(resolve, 450));
    }

    try {
      const response = await fetch(requestUrl, {
        ...fetchOptions,
        credentials: "same-origin",
        cache: method === "GET" ? "no-store" : "default",
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "no-cache",
          ...optionHeaders
        }
      });

      if (!response.ok) {
        let message = `Erreur serveur ${response.status}`;
        try {
          const payload = await response.json();
          if (payload?.error) message = payload.error;
        } catch {
          // Keep the generic server error if the response is not JSON.
        }
        const error = new Error(message);
        error.status = response.status;
        throw error;
      }

      return response.json();
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError;
}

async function getCampaigns() {
  if (API_AVAILABLE) {
    try {
      const remoteCampaigns = await requestJson("/api/orders");
      if (Array.isArray(remoteCampaigns) && remoteCampaigns.length) return remoteCampaigns;
    } catch {
      // Fallback for preview servers without multi-campaign API.
    }
  }

  return buildDefaultCampaigns(await getOrderTemplate());
}

async function saveCampaigns(nextCampaigns) {
  if (API_AVAILABLE) {
    try {
      await requestJson("/api/orders", {
        method: "PUT",
        headers: { "X-Admin-Code": ADMIN_CODE },
        body: JSON.stringify(nextCampaigns)
      });
      return;
    } catch {
      // Fallback for preview servers without multi-campaign API.
    }
  }

  const active = selectedAdminCampaign || selectedCampaign;
  if (active) saveLocalOrderTemplate(active.template || []);
}

async function getPolls() {
  if (API_AVAILABLE) {
    try {
      const remotePolls = await requestJson("/api/polls");
      if (Array.isArray(remotePolls)) return remotePolls;
    } catch {
      // Fallback for preview servers without poll API.
    }
  }

  return localPolls();
}

async function savePolls(nextPolls) {
  if (API_AVAILABLE) {
    const savedPolls = await requestJson("/api/polls", {
      method: "PUT",
      headers: { "X-Admin-Code": ADMIN_CODE },
      body: JSON.stringify(nextPolls)
    });
    saveLocalPolls(savedPolls);
    return savedPolls;
  }

  saveLocalPolls(nextPolls);
  return nextPolls;
}

async function getPharmacies(admin = false) {
  if (!API_AVAILABLE) return [];

  try {
    return await requestJson("/api/pharmacies", {
      headers: admin ? { "X-Admin-Code": ADMIN_CODE } : {}
    });
  } catch {
    return admin ? [] : { count: 0 };
  }
}

async function savePharmacies(nextPharmacies) {
  if (!API_AVAILABLE) return nextPharmacies;

  return requestJson("/api/pharmacies", {
    method: "PUT",
    headers: { "X-Admin-Code": ADMIN_CODE },
    body: JSON.stringify(nextPharmacies)
  });
}

async function loginPharmacy(password) {
  return requestJson("/api/pharmacy-login", {
    method: "POST",
    body: JSON.stringify({ password })
  });
}

// --- Nouveau système de connexion (email + mot de passe), en test ----------

async function loginWithEmail(email, password) {
  const result = await requestJson("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password })
  });
  return result.user;
}

async function fetchCurrentUser() {
  try {
    const result = await requestJson("/api/auth/me");
    return result.user || null;
  } catch {
    return null;
  }
}

async function logoutNewAuth() {
  try {
    await requestJson("/api/auth/logout", { method: "POST" });
  } catch {
    // Non bloquant : même si la requête échoue, l'écran se réinitialise quand même.
  }
}

async function changeOwnPassword(oldPassword, newPassword) {
  const result = await requestJson("/api/auth/password", {
    method: "PUT",
    body: JSON.stringify({ oldPassword, newPassword })
  });
  return result.user;
}

async function requestPasswordResetLink(email) {
  return requestJson("/api/auth/forgot-password", {
    method: "POST",
    body: JSON.stringify({ email })
  });
}

async function resetPasswordWithToken(token, newPassword) {
  const result = await requestJson("/api/auth/reset-password", {
    method: "POST",
    body: JSON.stringify({ token, newPassword })
  });
  return result.user;
}

// --- Comptes d'équipe (une pharmacie peut créer des comptes collaborateurs) -

async function fetchTeam() {
  const result = await requestJson("/api/team");
  return result.members || [];
}

async function createTeamMember(member) {
  return requestJson("/api/team", {
    method: "POST",
    body: JSON.stringify(member)
  });
}

async function resetTeamMemberPassword(memberId) {
  return requestJson(`/api/team/${encodeURIComponent(memberId)}/reset-password`, {
    method: "POST"
  });
}

// --- Comptes administrateurs SOGUASPHAR (distincts des comptes pharmacie) --

async function fetchAdminTeam() {
  const result = await requestJson("/api/admin-team");
  return result.members || [];
}

async function createAdminTeamMember(member) {
  return requestJson("/api/admin-team", {
    method: "POST",
    body: JSON.stringify(member)
  });
}

// --- Rubrique "Paramètres" : vue d'ensemble des accès pharmacies -----------

async function fetchPharmacyOverview() {
  const result = await requestJson("/api/pharmacy-overview");
  return result.pharmacies || [];
}

async function createPharmacyAccess({ pharmacyId, newPharmacyName, email }) {
  return requestJson("/api/pharmacy-overview", {
    method: "POST",
    body: JSON.stringify({ pharmacyId, newPharmacyName, email })
  });
}

async function createPharmacyTeamAccess({ pharmacyId, firstName, lastName, email }) {
  return requestJson("/api/pharmacy-team", {
    method: "POST",
    body: JSON.stringify({ pharmacyId, firstName, lastName, email })
  });
}

async function resendUserInvite(userId) {
  const result = await requestJson(`/api/users/${encodeURIComponent(userId)}/resend-invite`, { method: "POST" });
  return result.user;
}

async function updateUserAccount(userId, payload) {
  const result = await requestJson(`/api/users/${encodeURIComponent(userId)}`, {
    method: "PUT",
    body: JSON.stringify(payload)
  });
  return result.user;
}

// Date/heure de dernière connexion au fuseau Guadeloupe (UTC-4 toute l'année,
// pas d'heure d'été) ; "Jamais connecté" si le compte n'a jamais été utilisé.
function formatLastLogin(iso) {
  if (!iso) return "Jamais connecté";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Jamais connecté";
  const datePart = date.toLocaleDateString("fr-FR", { timeZone: "America/Guadeloupe" });
  const timePart = date.toLocaleTimeString("fr-FR", { timeZone: "America/Guadeloupe", hour: "2-digit", minute: "2-digit" });
  return `${datePart} à ${timePart}`;
}

async function setTeamMemberActive(memberId, active) {
  const result = await requestJson(`/api/team/${encodeURIComponent(memberId)}`, {
    method: "PUT",
    body: JSON.stringify({ active })
  });
  return result.member;
}

async function deleteTeamMember(memberId) {
  return requestJson(`/api/team/${encodeURIComponent(memberId)}`, { method: "DELETE" });
}

async function changePharmacyPassword(pharmacyId, oldPassword, newPassword) {
  return requestJson("/api/pharmacy-password", {
    method: "PUT",
    body: JSON.stringify({ pharmacyId, oldPassword, newPassword })
  });
}

async function requestPharmacyPasswordReset(pharmacyName) {
  return requestJson("/api/pharmacy-password-reset-request", {
    method: "POST",
    body: JSON.stringify({ pharmacyName })
  });
}

async function refreshPharmacyPollAnswers() {
  pharmacyPollAnswers = {};
  pharmacyPollFreeText = {};
  if (!API_AVAILABLE || !currentPharmacy?.id) return;

  try {
    const params = new URLSearchParams({
      pharmacyId: currentPharmacy.id,
      pharmacyName: currentPharmacy.name || ""
    });
    const responses = await requestJson(`/api/pharmacy-poll-responses?${params.toString()}`);
    responses.forEach((response) => {
      pharmacyPollAnswers[response.pollId] = (response.answers && Object.keys(response.answers).length)
        ? response.answers
        : response.answer;
      if (response.freeText) pharmacyPollFreeText[response.pollId] = response.freeText;
    });
  } catch {
    pharmacyPollAnswers = {};
    pharmacyPollFreeText = {};
  }
}

async function refreshPharmacyCampaignResponses() {
  pharmacyCampaignResponses = {};
  pharmacyPeriodResponses = {};
  if (!currentPharmacy) return;

  try {
    let responses = [];
    if (API_AVAILABLE) {
      const params = new URLSearchParams();
      if (currentPharmacy.id) params.set("pharmacyId", currentPharmacy.id);
      if (currentPharmacy.name) params.set("pharmacyName", currentPharmacy.name);
      responses = await requestJson(`/api/pharmacy-responses?${params.toString()}`);
    } else {
      responses = localResponses().filter((response) => response.pharmacyName === currentPharmacy.name);
    }

    latestResponses(responses).forEach((response) => {
      if (!response.campaignId) return;
      pharmacyPeriodResponses[`${response.campaignId}|${response.periodId || ""}`] = response;
      const campaign = campaigns.find((item) => item.id === response.campaignId);
      const activePeriod = campaign ? currentPeriod(campaign) : null;
      const expectedPeriodId = activePeriod ? activePeriod.id : "";
      if (String(response.periodId || "") !== String(expectedPeriodId)) return;
      pharmacyCampaignResponses[response.campaignId] = response;
    });
  } catch {
    pharmacyCampaignResponses = {};
    pharmacyPeriodResponses = {};
  }
}

function generatePharmacyPassword(name) {
  const prefix = slugify(name).replace(/-/g, "").slice(0, 4).toUpperCase() || "PHAR";
  const random = Math.random().toString(36).slice(2, 6).toUpperCase();
  const symbols = "!@#$%&*?";
  const symbol = symbols[Math.floor(Math.random() * symbols.length)];
  // Respecte la règle imposée aux pharmacies : au moins 6 caractères,
  // une majuscule et un symbole.
  return `${prefix}${random}${symbol}`;
}

// Règle de mot de passe commune (pharmacies et comptes nominatifs) : au moins
// 6 caractères, une majuscule, un chiffre, un symbole. Renvoie un message
// d'erreur en français si la règle n'est pas respectée, ou "" si tout est bon.
function passwordRuleError(password) {
  if (!password || password.length < 6) {
    return "Le mot de passe doit contenir au moins 6 caractères.";
  }
  if (!/[A-Z]/.test(password)) {
    return "Le mot de passe doit contenir au moins une majuscule.";
  }
  if (!/[0-9]/.test(password)) {
    return "Le mot de passe doit contenir au moins un chiffre.";
  }
  if (!/[^A-Za-z0-9]/.test(password)) {
    return "Le mot de passe doit contenir au moins un symbole (ex : ! ? @ # &).";
  }
  return "";
}

function pharmacyAccessRequired() {
  // Une administratrice SOGUASPHAR déjà connectée ne doit JAMAIS retomber sur
  // l'écran "Identifiez votre pharmacie" (mot de passe), même en retournant
  // sur l'onglet "Formulaire" : elle n'a pas de mot de passe pharmacie à
  // donner, ça n'avait pas de sens de le lui redemander.
  if (currentUser && currentUser.role === "soguasphar_admin") return false;
  return pharmacies.length > 0 && (!currentPharmacy || pendingPasswordPharmacy);
}

// Une administratrice SOGUASPHAR peut choisir de "voir comme" une pharmacie
// (menu déroulant #adminPreviewSelect) pour vérifier ce qui est en ligne côté
// pharmacie, SANS compte pharmacie de test : on réutilise currentPharmacy (tout
// l'affichage existant marche donc tel quel), avec ce marqueur `isAdminPreview`
// qui sert à bloquer tout envoi réel (voir blockIfAdminPreview) — lecture seule.
function isAdminPreviewMode() {
  return Boolean(currentPharmacy && currentPharmacy.isAdminPreview);
}

function blockIfAdminPreview(messageEl) {
  if (!isAdminPreviewMode()) return false;
  if (messageEl) {
    messageEl.textContent = "Mode aperçu administrateur : lecture seule, rien n'est envoyé ni enregistré.";
  }
  return true;
}

function renderAdminPreviewPharmacyOptions() {
  if (!adminPreviewSelect) return;
  const previousValue = adminPreviewSelect.value;
  const sorted = pharmacies
    .filter((pharmacy) => pharmacy && pharmacy.id)
    .slice()
    .sort((a, b) => String(a.name || "").localeCompare(String(b.name || ""), "fr"));
  adminPreviewSelect.innerHTML = `<option value="">— Choisir une pharmacie —</option>${sorted
    .map((pharmacy) => `<option value="${escapeHtml(pharmacy.id)}">${escapeHtml(pharmacy.name || pharmacy.id)}</option>`)
    .join("")}`;
  adminPreviewSelect.value = previousValue && sorted.some((pharmacy) => pharmacy.id === previousValue) ? previousValue : "";
}

async function getOrderTemplate() {
  if (!API_AVAILABLE) return localOrderTemplate();

  try {
    return await requestJson("/api/order-template");
  } catch {
    return localOrderTemplate();
  }
}

async function saveOrderTemplate(template) {
  if (API_AVAILABLE) {
    try {
      await requestJson("/api/order-template", {
        method: "PUT",
        headers: { "X-Admin-Code": ADMIN_CODE },
        body: JSON.stringify(template)
      });
      saveLocalOrderTemplate(template);
      return;
    } catch {
      // Fallback for direct preview servers without API routes.
    }
  }

  saveLocalOrderTemplate(template);
}

async function getResponses() {
  if (!API_AVAILABLE) return latestResponses(localResponses());

  try {
    const responses = await requestJson("/api/responses", {
      headers: adminUnlocked ? { "X-Admin-Code": ADMIN_CODE } : {}
    });
    const latest = latestResponses(responses);
    saveLocalResponses(latest);
    return latest;
  } catch {
    return latestResponses(localResponses());
  }
}

async function appendResponse(response) {
  if (API_AVAILABLE) {
    return requestJson("/api/responses", {
      method: "POST",
      body: JSON.stringify(response)
    });
  }

  const responses = localResponses().filter((item) => responseOwnerKey(item) !== responseOwnerKey(response));
  responses.push(response);
  saveLocalResponses(responses);
  return response;
}

async function clearResponses() {
  if (API_AVAILABLE) {
    try {
      await requestJson("/api/responses", {
        method: "DELETE",
        headers: { "X-Admin-Code": ADMIN_CODE }
      });
      saveLocalResponses([]);
      return;
    } catch {
      // Fallback for direct preview servers without API routes.
    }
  }

  saveLocalResponses([]);
}

async function deleteResponse(responseId) {
  if (API_AVAILABLE) {
    await requestJson(`/api/responses/${encodeURIComponent(responseId)}`, {
      method: "DELETE",
      headers: { "X-Admin-Code": ADMIN_CODE }
    });
    return;
  }

  saveLocalResponses(localResponses().filter((response) => response.id !== responseId));
}

async function getPollResponses() {
  if (!API_AVAILABLE) return localPollResponses();

  try {
    const responses = await requestJson("/api/poll-responses", {
      headers: adminUnlocked ? { "X-Admin-Code": ADMIN_CODE } : {}
    });
    if (Array.isArray(responses)) saveLocalPollResponses(responses);
    return responses;
  } catch {
    return localPollResponses();
  }
}

async function refreshPollResponseCounts() {
  pollResponseCounts = {};
  if (!adminUnlocked) return;

  const responses = await getPollResponses();
  const countsByPoll = new Map();

  responses.forEach((response) => {
    if (!response.pollId) return;
    const pharmacyKey = responsePharmacyCountKey(response) || response.id;
    const pollPharmacies = countsByPoll.get(response.pollId) || new Set();
    pollPharmacies.add(pharmacyKey);
    countsByPoll.set(response.pollId, pollPharmacies);
  });

  countsByPoll.forEach((pharmaciesSet, pollId) => {
    pollResponseCounts[pollId] = pharmaciesSet.size;
  });
}

async function appendPollResponse(response) {
  if (API_AVAILABLE) {
    return requestJson("/api/poll-responses", {
      method: "POST",
      body: JSON.stringify(response)
    });
  }

  const responses = [...localPollResponses(), response];
  saveLocalPollResponses(responses);
  return responses;
}

function createId() {
  if (globalThis.crypto && typeof globalThis.crypto.randomUUID === "function") {
    return globalThis.crypto.randomUUID();
  }

  return `response-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function escapeHtml(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function safeDownloadName(value, fallback = "document.pdf") {
  const cleaned = String(value || fallback)
    .replace(/[\\/:*?"<>|]+/g, "-")
    .replace(/\s+/g, " ")
    .trim();
  return cleaned || fallback;
}

function validationDocumentDownloadName(document) {
  const fileName = document?.fileName;
  if (fileName) return safeDownloadName(fileName);

  const fileType = String(document?.fileType || "").toLowerCase();
  const extension = fileType.includes("pdf")
    ? "pdf"
    : (fileType.startsWith("image/") ? (fileType.split("/")[1] || "png") : "pdf");
  return safeDownloadName(`${document?.pharmacyName || "document"}.${extension}`);
}

function pharmacyNameKey(name) {
  return String(name || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’'`´]/g, " ")
    .replace(/[^a-z0-9]+/gi, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function pharmacyNamesMatch(firstName, secondName) {
  const firstKey = pharmacyNameKey(firstName);
  const secondKey = pharmacyNameKey(secondName);
  if (!firstKey || !secondKey) return false;
  return firstKey === secondKey
    || firstKey.replace(/\s+/g, "") === secondKey.replace(/\s+/g, "");
}

function activePharmacies() {
  return pharmacies
    .filter((pharmacy) => pharmacy && pharmacy.active !== false && pharmacy.name);
}

function activePharmacyNames() {
  return activePharmacies()
    .map((pharmacy) => String(pharmacy.name).trim())
    .filter(Boolean)
    .sort((a, b) => a.localeCompare(b, "fr"));
}

function pharmacyIdentityKeys(pharmacy) {
  return [
    pharmacy?.id ? `id:${String(pharmacy.id).trim()}` : "",
    pharmacy?.name ? `name:${pharmacyNameKey(pharmacy.name)}` : ""
  ].filter(Boolean);
}

function responseIdentityKeys(response) {
  return [
    response?.pharmacyId ? `id:${String(response.pharmacyId).trim()}` : "",
    response?.pharmacyName ? `name:${pharmacyNameKey(response.pharmacyName)}` : ""
  ].filter(Boolean);
}

function responseMatchesPharmacy(response, pharmacy) {
  const responseKeys = new Set(responseIdentityKeys(response));
  return pharmacyIdentityKeys(pharmacy).some((key) => responseKeys.has(key))
    || pharmacyNamesMatch(response?.pharmacyName, pharmacy?.name);
}

function pharmacyNamesForResponses(responses = []) {
  return activePharmacies()
    .filter((pharmacy) => responses.some((response) => responseMatchesPharmacy(response, pharmacy)))
    .map((pharmacy) => String(pharmacy.name).trim())
    .filter(Boolean)
    .sort((a, b) => a.localeCompare(b, "fr"));
}

function responsePharmacyCountKey(response) {
  const matchedPharmacy = activePharmacies()
    .find((pharmacy) => responseMatchesPharmacy(response, pharmacy));
  if (matchedPharmacy?.id) return `id:${String(matchedPharmacy.id).trim()}`;
  return response.pharmacyId ? `id:${String(response.pharmacyId).trim()}` : `name:${pharmacyNameKey(response.pharmacyName)}`;
}

function batDocumentForPharmacy(pharmacy) {
  if (!pharmacy?.name) return null;
  return batDocuments.find((document) => pharmacyNamesMatch(document.pharmacyName, pharmacy.name)) || null;
}

function batResponseForDocument(document) {
  if (!document) return null;
  const responses = [...batResponses].reverse();
  const exactResponse = responses.find((response) => response.documentId === document.id);
  if (exactResponse) return exactResponse;
  const urlResponse = responses.find((response) => response.documentUrl && response.documentUrl === document.url);
  if (urlResponse) return urlResponse;

  const documentPharmacy = activePharmacies()
    .find((pharmacy) => pharmacyNamesMatch(pharmacy.name, document.pharmacyName));
  if (documentPharmacy) {
    const pharmacyResponse = responses.find((response) => responseMatchesPharmacy(response, documentPharmacy));
    if (pharmacyResponse) return pharmacyResponse;
  }

  return responses.find((response) => pharmacyNamesMatch(response.pharmacyName, document.pharmacyName)) || null;
}

function normalizeValidationStatus(status) {
  const cleanStatus = String(status || "").replace(/^BAT\s+/i, "").trim();
  if (cleanStatus === "Validé" || cleanStatus === "Valid\u00c3\u00a9") return "Validé";
  if (cleanStatus === "Correction demandée" || cleanStatus === "Correction demand\u00c3\u00a9e") return "Correction demandée";
  return cleanStatus;
}

function batDocumentsForActivePharmacies() {
  return batDocuments.filter((document) => activePharmacies()
    .some((pharmacy) => pharmacyNamesMatch(pharmacy.name, document.pharmacyName)));
}

function unmatchedValidationDocuments() {
  return batDocuments.filter((document) => !document.matched);
}

function pharmaciesWithoutValidationDocument() {
  const documentedKeys = new Set(batDocuments
    .filter((document) => document.matched)
    .map((document) => pharmacyNameKey(document.pharmacyName)));
  return activePharmacyNames().filter((name) => ![...documentedKeys].some((key) => pharmacyNamesMatch(key, name)));
}

function bestPharmacyMatchForFile(fileName) {
  const fileKey = pharmacyNameKey(String(fileName || "").replace(/\.[^.]+$/, "")
    .replace(/\b(bat|validation|document|calendrier|cadeaux?|noel|noël|controle|contrôle|pdf|image)\b/gi, " "));
  const candidates = activePharmacies()
    .map((pharmacy) => {
      const key = pharmacyNameKey(pharmacy.name);
      const score = fileKey.includes(key) ? key.length : key.includes(fileKey) ? fileKey.length : 0;
      return { pharmacy, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);
  return candidates[0]?.pharmacy || null;
}

function readValidationFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const matchedPharmacy = bestPharmacyMatchForFile(file.name);
      const fallbackName = String(file.name || "Document").replace(/\.[^.]+$/, "");
      resolve({
        id: `validation-${createId()}`,
        pharmacyId: matchedPharmacy?.id || "",
        pharmacyName: matchedPharmacy?.name || fallbackName,
        matched: Boolean(matchedPharmacy),
        fileName: file.name,
        fileType: file.type || "application/octet-stream",
        url: reader.result,
        thumbnailUrl: file.type?.startsWith("image/") ? reader.result : "",
        importedAt: new Date().toLocaleString("fr-FR")
      });
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

async function importValidationDocuments(fileList, messageElement) {
  const files = Array.from(fileList || []);
  if (!files.length) {
    if (messageElement) messageElement.textContent = "Sélectionnez au moins un PDF ou une image.";
    return [];
  }

  const imported = await Promise.all(files.map(readValidationFile));
  const byKey = new Map(batDocuments.map((document) => [document.matched ? pharmacyNameKey(document.pharmacyName) : document.fileName, document]));
  imported.forEach((document) => {
    const key = document.matched ? pharmacyNameKey(document.pharmacyName) : document.fileName;
    byKey.set(key, document);
  });
  batDocuments = Array.from(byKey.values());
  saveLocalValidationDocuments(batDocuments);
  const config = currentValidationConfig();
  await saveValidationState({
    title: config.exists ? config.title : "",
    description: config.exists ? config.description : "",
    draft: config.draft,
    archived: config.archived,
    documents: batDocuments
  });
  renderCampaignPickers();
  renderBatResults();

  const matchedCount = imported.filter((document) => document.matched).length;
  const unmatchedCount = imported.length - matchedCount;
  if (messageElement) {
    messageElement.textContent = `${imported.length} document${imported.length > 1 ? "s" : ""} importé${imported.length > 1 ? "s" : ""} : ${matchedCount} rattaché${matchedCount > 1 ? "s" : ""}, ${unmatchedCount} non reconnu${unmatchedCount > 1 ? "s" : ""}.`;
  }
  return imported;
}

function renderProfileHoursFields(hours = []) {
  if (!profileHoursGrid) return;
  const byDay = new Map((Array.isArray(hours) ? hours : []).map((item) => [item.day, item]));
  profileHoursGrid.innerHTML = PROFILE_DAYS.map((day) => {
    const row = byDay.get(day) || {};
    const split = Boolean(row.split);
    return `
      <div class="hours-row" data-hours-day="${escapeHtml(day)}">
        <strong>${escapeHtml(day)}</strong>
        <label class="closed-day">
          <input type="checkbox" data-hours-closed ${row.closed ? "checked" : ""}>
          <span>Fermé</span>
        </label>
        <label>Ouverture
          <input type="time" data-hours-open value="${escapeHtml(row.open || "")}" ${row.closed ? "disabled" : ""}>
        </label>
        <label>Fermeture
          <input type="time" data-hours-close value="${escapeHtml(row.close || "")}" ${row.closed ? "disabled" : ""}>
        </label>
        <label class="split-day">
          <input type="checkbox" data-hours-split ${split ? "checked" : ""} ${row.closed ? "disabled" : ""}>
          <span>Coupure</span>
        </label>
        <div class="split-hours" ${split ? "" : "hidden"}>
          <label>Matin début
            <input type="time" data-hours-morning-open value="${escapeHtml(row.morningOpen || "")}" ${row.closed ? "disabled" : ""}>
          </label>
          <label>Matin fin
            <input type="time" data-hours-morning-close value="${escapeHtml(row.morningClose || "")}" ${row.closed ? "disabled" : ""}>
          </label>
          <label>Après-midi début
            <input type="time" data-hours-afternoon-open value="${escapeHtml(row.afternoonOpen || "")}" ${row.closed ? "disabled" : ""}>
          </label>
          <label>Après-midi fin
            <input type="time" data-hours-afternoon-close value="${escapeHtml(row.afternoonClose || "")}" ${row.closed ? "disabled" : ""}>
          </label>
        </div>
      </div>
    `;
  }).join("");
}

function renderProfileServiceFields(selectedServices = []) {
  if (!profileServicesGrid) return;
  const selected = new Set(Array.isArray(selectedServices) ? selectedServices : []);
  profileServicesGrid.innerHTML = PROFILE_SERVICE_CATEGORIES.map((group) => `
    <fieldset class="services-category">
      <legend>${escapeHtml(group.category)}</legend>
      <div class="services-options">
        ${group.services.map((service) => `
          <label>
            <input type="checkbox" name="profileService" value="${escapeHtml(service)}" ${selected.has(service) ? "checked" : ""}>
            <span>${escapeHtml(service)}</span>
          </label>
        `).join("")}
      </div>
    </fieldset>
  `).join("");
}

function collectProfileHours() {
  return Array.from(profileHoursGrid?.querySelectorAll("[data-hours-day]") || []).map((row) => ({
    day: row.dataset.hoursDay,
    closed: Boolean(row.querySelector("[data-hours-closed]")?.checked),
    split: Boolean(row.querySelector("[data-hours-split]")?.checked),
    open: row.querySelector("[data-hours-open]")?.value || "",
    close: row.querySelector("[data-hours-close]")?.value || "",
    morningOpen: row.querySelector("[data-hours-morning-open]")?.value || "",
    morningClose: row.querySelector("[data-hours-morning-close]")?.value || "",
    afternoonOpen: row.querySelector("[data-hours-afternoon-open]")?.value || "",
    afternoonClose: row.querySelector("[data-hours-afternoon-close]")?.value || ""
  }));
}

function collectProfileServices() {
  return Array.from(profileServicesGrid?.querySelectorAll('input[name="profileService"]:checked') || [])
    .map((input) => input.value);
}

function formatProfileHours(hours = []) {
  return (Array.isArray(hours) ? hours : []).map((row) => {
    if (row.closed) return `${row.day} : fermé`;
    if (row.split) {
      return `${row.day} : ${row.morningOpen || "--:--"}-${row.morningClose || "--:--"} / ${row.afternoonOpen || "--:--"}-${row.afternoonClose || "--:--"}`;
    }
    return `${row.day} : ${row.open || "--:--"}-${row.close || "--:--"}`;
  }).join("\n");
}

function pharmacyListMarkup(names, emptyMessage) {
  return names.length
    ? names.map((name) => `<li>${escapeHtml(name)}</li>`).join("")
    : `<li>${escapeHtml(emptyMessage)}</li>`;
}

function unansweredNamesForResponses(responses = []) {
  return activePharmacies()
    .filter((pharmacy) => !responses.some((response) => responseMatchesPharmacy(response, pharmacy)))
    .map((pharmacy) => String(pharmacy.name).trim())
    .filter(Boolean)
    .sort((a, b) => a.localeCompare(b, "fr"));
}

function campaignIsNotInterested(response) {
  return String(response.interest || "").trim().toLowerCase().includes("pas int");
}

function campaignIsInterested(response) {
  return !campaignIsNotInterested(response);
}

function archivedPeriodsForCampaign(campaign) {
  const periods = sortedPeriods(campaign);
  if (!periods.length) return (campaign.closed && !campaign.draft) ? [{ id: "" }] : [];
  const today = todayIso();
  const active = (campaign.closed || campaign.draft) ? null : currentPeriod(campaign);
  return periods.filter((period) => period.startDate <= today && period !== active);
}

// Une opération archivée = une réponse (précommande) de la pharmacie sur une période
// close d'une campagne. Une carte par opération (avec photo), pas une ligne par produit.
// Les dates de réponse sont enregistrées au format français ("09/10/2026, 17:30:00"),
// pas trié alphabétiquement dans le bon ordre : on les reconvertit en vraie date pour
// classer les archives de la plus récente à la plus ancienne.
function parseFrenchDateTime(value) {
  const match = String(value || "").match(/(\d{1,2})\/(\d{1,2})\/(\d{4})(?:,?\s+(\d{1,2}):(\d{2})(?::(\d{2}))?)?/);
  if (!match) return 0;
  const [, day, month, year, hour = "0", minute = "0", second = "0"] = match;
  const timestamp = new Date(Number(year), Number(month) - 1, Number(day), Number(hour), Number(minute), Number(second)).getTime();
  return Number.isNaN(timestamp) ? 0 : timestamp;
}

function archivedOperationSortTime(entry) {
  return parseFrenchDateTime(entry.response.updatedAt)
    || parseFrenchDateTime(entry.response.createdAt)
    || 0;
}

function archivedOperationsForCurrentPharmacy() {
  const entries = campaigns
    .filter((campaign) => !archivedOrdersFilterId || campaign.id === archivedOrdersFilterId)
    .flatMap((campaign) => archivedPeriodsForCampaign(campaign).flatMap((period) => {
      const response = pharmacyPeriodResponses[`${campaign.id}|${period.id || ""}`];
      if (!response) return [];
      return [{ campaign, period, response }];
    }));
  return entries.sort((a, b) => archivedOperationSortTime(b) - archivedOperationSortTime(a));
}

function archivedOperationCard({ campaign, period, response }) {
  const imageMarkup = [campaign.imageData, campaign.imageData2]
    .filter(Boolean)
    .map((imageData, index) => `<a class="campaign-card-image" href="${resolveBatDocumentUrl(imageData)}" data-preview-image title="Voir la photo ${index + 1}"><img src="${resolveBatDocumentUrl(imageData)}" alt="Image ${index + 1} ${escapeHtml(campaign.title)}"></a>`)
    .join("");
  const operationLabel = `${response.campaignTitle || campaign.title || "Précommande"}${period.id ? ` — ${periodLabel(period)}` : ""}`;
  const completedDate = response.updatedAt
    ? `Modifiée le ${escapeHtml(response.updatedAt)}`
    : `Réalisée le ${escapeHtml(response.createdAt || "")}`;
  const summary = campaignResponseSummary(response);
  const deliveryDateMarkup = campaign.deliveryDate
    ? `<p class="delivery-date-info">Livraison prévisionnelle le <strong>${escapeHtml(formatDateFr(campaign.deliveryDate))}</strong></p>`
    : "";
  return `
    <article class="campaign-card completed archived-order-card">
      ${imageMarkup}
      <div>
        <div class="campaign-card-top">
          <span class="campaign-type closed">Archivée</span>
          <button class="delete-campaign-btn" type="button" title="Supprimer cette archive" aria-label="Supprimer ${escapeHtml(operationLabel)}" data-hide-archived-response="${escapeHtml(response.id)}">&#128465;</button>
        </div>
        <h3>${escapeHtml(operationLabel)}</h3>
        ${deliveryDateMarkup}
        <div class="campaign-done-summary"><strong>Réponse envoyée</strong><span>${escapeHtml(summary)}</span></div>
      </div>
      <div class="campaign-foot">
        <span>${completedDate}</span>
      </div>
    </article>
  `;
}

// Une pharmacie supprime une opération de SA liste "Archivés" une fois la commande
// reçue et vérifiée. On ne détruit rien : la réponse reste visible côté admin, elle
// disparaît seulement de la vue de cette pharmacie (voir route /api/pharmacy-responses/hide).
async function hideArchivedResponse(responseId) {
  if (!currentPharmacy) return;
  try {
    await requestJson("/api/pharmacy-responses/hide", {
      method: "POST",
      body: JSON.stringify({
        id: responseId,
        pharmacyId: currentPharmacy.id,
        pharmacyName: currentPharmacy.name || ""
      })
    });
  } catch {
    alert("Impossible de supprimer cette archive pour le moment. Réessayez dans un instant.");
    return;
  }
  Object.keys(pharmacyPeriodResponses).forEach((key) => {
    if (pharmacyPeriodResponses[key]?.id === responseId) delete pharmacyPeriodResponses[key];
  });
  renderArchivedOrdersHistory();
}

function archivedOrderRowsForCurrentPharmacy() {
  return archivedOperationsForCurrentPharmacy()
    .flatMap(({ campaign, period, response }) => {
      const operation = `${response.campaignTitle || campaign.title || "Précommande"}${period.id ? ` — ${periodLabel(period)}` : ""}`;
      const completedAt = response.updatedAt || response.createdAt || "-";
      if (campaignIsNotInterested(response)) {
        return [{ completedAt, operation, designation: "Pas intéressé", quantity: "-" }];
      }

      const products = Array.isArray(response.products)
        ? response.products.filter((product) => Number(product.quantity) > 0)
        : [];

      if (!products.length) {
        return [{ completedAt, operation, designation: "Réponse enregistrée sans quantité", quantity: "-" }];
      }

      return products.map((product) => ({
        completedAt,
        operation,
        designation: productDisplayLabel(product.values),
        quantity: product.quantity || ""
      }));
    });
}

// Recherche simple (insensible à la casse et aux accents) sur le nom de l'opération
// et le contenu de la commande, pour retrouver vite une archive dans une longue liste.
function normalizeSearchText(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function archivedOperationMatchesSearch(entry, term) {
  if (!term) return true;
  const haystack = normalizeSearchText([
    entry.response.campaignTitle,
    entry.campaign?.title,
    campaignResponseSummary(entry.response)
  ].join(" "));
  return haystack.includes(term);
}

function renderArchivedOrdersHistory() {
  if (!archivedOrdersPanel || !archivedOrdersRows || !archivedOrdersEmpty) return;

  const allOperations = archivedOperationsForCurrentPharmacy();
  const searchTerm = normalizeSearchText(archivedOrdersSearchTerm);
  const operations = allOperations.filter((entry) => archivedOperationMatchesSearch(entry, searchTerm));
  if (toggleArchivedOrdersBtn) {
    const archivedOrdersBlock = toggleArchivedOrdersBtn.closest(".archived-orders-block");
    if (archivedOrdersBlock) archivedOrdersBlock.hidden = !currentPharmacy;
    toggleArchivedOrdersBtn.hidden = !currentPharmacy;
    toggleArchivedOrdersBtn.setAttribute("aria-expanded", archivedOrdersVisible ? "true" : "false");
  }
  // Note : ce panneau (avec son bouton "← Retour au menu") doit rester visible
  // même sans pharmacie sélectionnée (ex. administratrice SOGUASPHAR qui clique
  // sur la tuile "Archivés" sans avoir choisi de pharmacie) : sinon l'écran
  // paraît vide, sans aucun moyen de revenir en arrière (corrigé le 13/10/2026).
  archivedOrdersPanel.hidden = !archivedOrdersVisible;
  if (archivedOrdersSearch) archivedOrdersSearch.closest(".archived-orders-search").hidden = !allOperations.length;
  archivedOrdersRows.innerHTML = operations.length ? operations.map((entry) => archivedOperationCard(entry)).join("") : "";
  archivedOrdersEmpty.hidden = Boolean(allOperations.length);
  if (archivedOrdersNoMatch) archivedOrdersNoMatch.hidden = !(allOperations.length && !operations.length);
}

function setHeroVisible(visible) {
  if (heroBand) heroBand.hidden = !visible;
  if (heroActionsRow) heroActionsRow.hidden = !visible;
  if (visible) {
    updateAllMenuCountBadges();
    refreshAttestationVisibility();
  }
  if (!visible && archivedOrdersVisible) {
    archivedOrdersVisible = false;
    renderArchivedOrdersHistory();
  }
}

function showArchivedOrdersPage(operationId = "") {
  if (pharmacyAccessRequired()) {
    renderPharmacyAccess();
    return;
  }

  selectedCampaign = null;
  selectedPoll = null;
  selectedInfoForm = null;
  selectedBatDocument = null;
  archivedOrdersFilterId = operationId || "";
  archivedOrdersSearchTerm = "";
  if (archivedOrdersSearch) archivedOrdersSearch.value = "";
  setHeroVisible(false);
  archivedOrdersVisible = true;
  campaignPicker.hidden = true;
  form.hidden = true;
  pollForm.hidden = true;
  if (satisfactionPage) satisfactionPage.hidden = true;
  profileUpdateForm.hidden = true;
  batValidationForm.hidden = true;
  responseSuccess.hidden = true;
  if (precommandandesListPage) precommandandesListPage.hidden = true;
  if (sondagesListPage) sondagesListPage.hidden = true;
  if (pendingDocumentsListPage) pendingDocumentsListPage.hidden = true;
  if (upcomingListPage) upcomingListPage.hidden = true;
  if (attestationPage) attestationPage.hidden = true;
  renderArchivedOrdersHistory();
  archivedOrdersPanel.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderPrecommandesListPage() {
  if (!precommandandesListRows || !precommandandesEmpty) return;
  const validationConfig = currentValidationConfig();
  const currentBatDocument = currentPharmacy ? batDocumentForPharmacy(currentPharmacy) : null;
  const showBatToPharmacy = Boolean(currentBatDocument) && validationConfig.exists && !validationConfig.draft && !validationConfig.archived;
  const openCampaigns = campaigns.filter((campaign) => campaignIsOpenForPharmacy(campaign));
  const sorted = [...openCampaigns].reverse();
  const cardsToDisplay = [];
  if (showBatToPharmacy) cardsToDisplay.push(batValidationCard(currentBatDocument, "form"));
  cardsToDisplay.push(...sorted.map((campaign) => campaignCard(campaign, "form")));
  precommandandesListRows.innerHTML = cardsToDisplay.length ? cardsToDisplay.join("") : "";
  precommandandesEmpty.hidden = Boolean(cardsToDisplay.length);
}

// "Document en attente" : regroupe les documents de validation (BAT calendriers)
// ET l'attestation d'engagement de la pharmacie connectée — tout document qu'elle
// n'a pas encore traité (ni approuvé/signé, ni demandé de correction), ainsi que
// ceux déjà traités pour pouvoir les revoir/retélécharger.
function renderPendingDocumentsListPage() {
  if (!pendingDocumentsListRows || !pendingDocumentsEmpty) return;
  const currentBatDocument = currentPharmacy ? batDocumentForPharmacy(currentPharmacy) : null;
  const cards = [];
  if (currentBatDocument && isBatDocumentPending()) {
    cards.push(batValidationCard(currentBatDocument, "form"));
  }
  if (isAttestationVisibleForPharmacy()) {
    cards.push(attestationCard());
  }
  pendingDocumentsListRows.innerHTML = cards.join("");
  pendingDocumentsEmpty.hidden = Boolean(cards.length);
}

function showPendingDocumentsListPage() {
  if (pharmacyAccessRequired()) {
    renderPharmacyAccess();
    return;
  }

  selectedCampaign = null;
  selectedPoll = null;
  selectedInfoForm = null;
  selectedBatDocument = null;
  archivedOrdersVisible = false;
  setHeroVisible(false);
  campaignPicker.hidden = true;
  form.hidden = true;
  pollForm.hidden = true;
  if (satisfactionPage) satisfactionPage.hidden = true;
  profileUpdateForm.hidden = true;
  batValidationForm.hidden = true;
  responseSuccess.hidden = true;
  if (archivedOrdersPanel) archivedOrdersPanel.hidden = true;
  if (precommandandesListPage) precommandandesListPage.hidden = true;
  if (sondagesListPage) sondagesListPage.hidden = true;
  if (upcomingListPage) upcomingListPage.hidden = true;
  if (attestationPage) attestationPage.hidden = true;
  renderPendingDocumentsListPage();
  pendingDocumentsListPage.hidden = false;
  pendingDocumentsListPage.scrollIntoView({ behavior: "smooth", block: "start" });
}

// Pastille numérique sur le bouton "Bientôt disponible" : nombre d'opérations à venir
// (même règle que renderUpcomingListPage ci-dessous).
function updateUpcomingCountBadge() {
  if (!upcomingCountBadge) return;
  const count = campaigns.filter(
    (campaign) => campaignIsVisibleForPharmacy(campaign) && !campaignIsOpenForPharmacy(campaign)
  ).length;
  upcomingCountBadge.textContent = String(count);
  upcomingCountBadge.hidden = count === 0;
}

// Pastilles "non lu" : une précommande/un sondage/un document est compté tant que
// la pharmacie n'y a pas encore répondu (dès qu'elle répond, la pastille disparaît).
function updatePrecommandesCountBadge() {
  if (!precommandesCountBadge) return;
  const count = campaigns.filter(
    (campaign) => campaignIsOpenForPharmacy(campaign) && !pharmacyCampaignResponses[campaign.id]
  ).length;
  precommandesCountBadge.textContent = String(count);
  precommandesCountBadge.hidden = count === 0;
}

function updateSondagesCountBadge() {
  if (!sondagesCountBadge) return;
  const count = polls.filter(
    (poll) => !poll.closed && !poll.draft && !pharmacyPollAnswers[poll.id]
  ).length;
  sondagesCountBadge.textContent = String(count);
  sondagesCountBadge.hidden = count === 0;
}

// "Document en attente" regroupe désormais DEUX types de documents pour la
// pharmacie connectée : la validation BAT calendriers ET l'attestation
// d'engagement (fusionnées à la demande d'Hélène le 13/10/2026 — l'attestation
// avait sa propre tuile de menu séparée, ce qui n'était pas voulu).
function isBatDocumentPending() {
  const validationConfig = currentValidationConfig();
  const currentBatDocument = currentPharmacy ? batDocumentForPharmacy(currentPharmacy) : null;
  return Boolean(currentBatDocument)
    && validationConfig.exists
    && !validationConfig.draft
    && !validationConfig.archived
    && !batResponseForDocument(currentBatDocument);
}

function isAttestationVisibleForPharmacy() {
  return Boolean(currentAttestation?.document) && !currentAttestation?.draft && !currentAttestation?.archived;
}

function isAttestationPending() {
  return isAttestationVisibleForPharmacy() && !currentAttestationResponse;
}

function updatePendingDocumentsCountBadge() {
  if (!pendingDocumentsCountBadge) return;
  const count = (isBatDocumentPending() ? 1 : 0) + (isAttestationPending() ? 1 : 0);
  pendingDocumentsCountBadge.textContent = String(count);
  pendingDocumentsCountBadge.hidden = count === 0;
}

// Chiffre sur l'icône de l'appli (écran d'accueil du téléphone), quand le téléphone le
// permet (iPhone récent iOS 16.4+, Android avec Chrome, appli "ajoutée à l'écran
// d'accueil"). Reprend le total des pastilles "non lu" déjà affichées dans le menu
// (précommandes + sondages + document en attente). Ne compte pas "à venir" : rien à
// faire tant que ce n'est pas ouvert. Se met à jour à chaque ouverture/rafraîchissement
// de l'appli ; ne se met pas à jour tout seul si l'appli reste fermée (ça demanderait des
// notifications push, pas en place).
function updateAppIconBadge() {
  if (!("setAppBadge" in navigator)) return;
  let total = 0;
  [precommandesCountBadge, sondagesCountBadge, pendingDocumentsCountBadge].forEach((badge) => {
    if (badge && !badge.hidden) total += Number(badge.textContent) || 0;
  });
  try {
    if (total > 0) {
      navigator.setAppBadge(total).catch(() => {});
    } else {
      navigator.clearAppBadge().catch(() => {});
    }
  } catch (e) {
    // Téléphone/navigateur qui dit supporter la fonction mais refuse à l'usage : on ignore.
  }
}

function updateAllMenuCountBadges() {
  updatePrecommandesCountBadge();
  updateSondagesCountBadge();
  updatePendingDocumentsCountBadge();
  updateUpcomingCountBadge();
  updateAppIconBadge();
}

// "Bientôt disponible" : précommandes dont la pharmacie peut voir l'existence (périodes
// programmées) mais qui ne sont pas encore ouvertes aujourd'hui.
function renderUpcomingListPage() {
  if (!upcomingListRows || !upcomingEmpty) return;
  const upcomingCampaigns = campaigns.filter(
    (campaign) => campaignIsVisibleForPharmacy(campaign) && !campaignIsOpenForPharmacy(campaign)
  );
  const sorted = [...upcomingCampaigns].reverse();
  upcomingListRows.innerHTML = sorted.length ? sorted.map((campaign) => campaignCard(campaign, "form")).join("") : "";
  upcomingEmpty.hidden = Boolean(sorted.length);
}

function showUpcomingListPage() {
  if (pharmacyAccessRequired()) {
    renderPharmacyAccess();
    return;
  }

  selectedCampaign = null;
  selectedPoll = null;
  selectedInfoForm = null;
  selectedBatDocument = null;
  archivedOrdersVisible = false;
  setHeroVisible(false);
  campaignPicker.hidden = true;
  form.hidden = true;
  pollForm.hidden = true;
  if (satisfactionPage) satisfactionPage.hidden = true;
  profileUpdateForm.hidden = true;
  batValidationForm.hidden = true;
  responseSuccess.hidden = true;
  if (archivedOrdersPanel) archivedOrdersPanel.hidden = true;
  if (precommandandesListPage) precommandandesListPage.hidden = true;
  if (sondagesListPage) sondagesListPage.hidden = true;
  if (pendingDocumentsListPage) pendingDocumentsListPage.hidden = true;
  if (attestationPage) attestationPage.hidden = true;
  renderUpcomingListPage();
  upcomingListPage.hidden = false;
  upcomingListPage.scrollIntoView({ behavior: "smooth", block: "start" });
}

// --- Attestation d'engagement (module séparé de "Validation") -------------

async function getAttestation() {
  try {
    // Pour une pharmacie connectée normalement, le serveur retrouve son
    // pharmacyId via la session. Pour une administratrice SOGUASPHAR qui
    // "voit comme" une pharmacie (currentPharmacy, lecture seule), il faut le
    // préciser explicitement : son compte admin n'a pas de pharmacyId propre.
    const params = currentPharmacy?.id ? `?pharmacyId=${encodeURIComponent(currentPharmacy.id)}` : "";
    return await requestJson(`/api/attestation${params}`);
  } catch {
    return null;
  }
}

// Charge l'attestation de la pharmacie connectée. Depuis le 13/10/2026, il n'y a
// plus de tuile de menu séparée pour l'attestation : elle apparaît dans la tuile
// "Document en attente" (voir renderPendingDocumentsListPage / attestationCard).
// Cette fonction garde viewAttestation/attestationCountBadge cachés en
// permanence (anciens éléments gardés dans le HTML pour compatibilité) et
// rafraîchit le compteur + la liste fusionnés une fois les données chargées.
async function refreshAttestationVisibility() {
  if (!currentPharmacy) return;
  const data = await getAttestation();
  currentAttestation = data;
  currentAttestationResponse = data?.response || null;
  if (viewAttestation) viewAttestation.hidden = true;
  if (attestationCountBadge) attestationCountBadge.hidden = true;
  updatePendingDocumentsCountBadge();
  if (pendingDocumentsListPage && !pendingDocumentsListPage.hidden) {
    renderPendingDocumentsListPage();
  }
  if (infoCards && heroBand && !heroBand.hidden) {
    renderCampaignPickers();
  }
}

function showAttestationPage() {
  if (pharmacyAccessRequired()) {
    renderPharmacyAccess();
    return;
  }
  selectedCampaign = null;
  selectedPoll = null;
  selectedInfoForm = null;
  selectedBatDocument = null;
  archivedOrdersVisible = false;
  setHeroVisible(false);
  campaignPicker.hidden = true;
  form.hidden = true;
  pollForm.hidden = true;
  if (satisfactionPage) satisfactionPage.hidden = true;
  profileUpdateForm.hidden = true;
  batValidationForm.hidden = true;
  responseSuccess.hidden = true;
  if (archivedOrdersPanel) archivedOrdersPanel.hidden = true;
  if (precommandandesListPage) precommandandesListPage.hidden = true;
  if (sondagesListPage) sondagesListPage.hidden = true;
  if (pendingDocumentsListPage) pendingDocumentsListPage.hidden = true;
  if (upcomingListPage) upcomingListPage.hidden = true;

  renderAttestationPage();
  attestationPage.hidden = false;
  attestationPage.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderAttestationPage() {
  if (!attestationPage || !currentAttestation?.document) return;
  const doc = currentAttestation.document;
  const response = currentAttestationResponse;
  if (attestationPageTitle) attestationPageTitle.textContent = currentAttestation.title || attestationPageTitle.textContent;
  // La description peut contenir deux paragraphes séparés par une ligne vide
  // (pourquoi le document est nécessaire, puis quoi faire) — affichés chacun
  // dans leur propre paragraphe plutôt que collés ensemble.
  const descriptionParts = String(currentAttestation.description || "").split(/\n{2,}/).map((part) => part.trim()).filter(Boolean);
  if (attestationPageIntro) attestationPageIntro.textContent = descriptionParts[0] || attestationPageIntro.textContent;
  if (attestationPageInstructions) attestationPageInstructions.textContent = descriptionParts[1] || attestationPageInstructions.textContent;
  if (attestationYearInline) attestationYearInline.textContent = String(currentAttestation.year || "");

  attestationPharmacyName.value = doc.pharmacyName;
  attestationSocieteExploitante.value = response?.societeExploitante || doc.societeExploitante || "";
  attestationSiren.value = response?.siren || doc.siren || "";
  attestationRepresentant.value = response?.representant || doc.representant || "";
  attestationQualite.value = response?.qualite || doc.qualite || "Titulaire";
  attestationFaitA.value = response?.faitA || doc.ville || "";

  // Lien vers le PDF complet (texte entier de l'attestation), pour que la
  // pharmacie puisse le lire avant de signer, pas seulement les quelques
  // champs du formulaire (demandé par Hélène le 13/10/2026). Tant qu'elle n'a
  // pas cliqué ce lien, le bouton de signature reste désactivé.
  if (attestationPreviewLink) {
    attestationPreviewLink.href = isAdminPreviewMode()
      ? `${BASE_PREFIX}api/attestation/preview?pharmacyId=${encodeURIComponent(currentPharmacy.id)}`
      : `${BASE_PREFIX}api/attestation/preview`;
  }
  attestationDocumentViewed = false;
  if (attestationSubmitBtn) attestationSubmitBtn.disabled = true;
  if (attestationViewRequiredNotice) attestationViewRequiredNotice.hidden = false;

  currentAttestationSignatureDataUrl = "";
  if (attestationSignatureFile) attestationSignatureFile.value = "";
  if (attestationSignaturePreview) attestationSignaturePreview.hidden = true;
  if (attestationFormMessage) attestationFormMessage.textContent = "";

  if (attestationAlreadySigned) {
    attestationAlreadySigned.hidden = !response;
    if (response) {
      attestationSignedDate.textContent = response.signedAt || "";
      attestationDownloadLink.href = response.pdfUrl ? `${BASE_PREFIX}${response.pdfUrl.slice(1)}` : "#";
    }
  }
}

// Garde le lien "Voir le document complet" à jour avec ce que la pharmacie est
// en train de saisir, pour qu'elle relise bien ce qu'elle va signer.
function updateAttestationPreviewLink() {
  if (!attestationPreviewLink) return;
  const params = new URLSearchParams({
    societeExploitante: attestationSocieteExploitante?.value || "",
    siren: attestationSiren?.value || "",
    representant: attestationRepresentant?.value || "",
    qualite: attestationQualite?.value || "",
    faitA: attestationFaitA?.value || ""
  });
  if (isAdminPreviewMode()) params.set("pharmacyId", currentPharmacy.id);
  attestationPreviewLink.href = `${BASE_PREFIX}api/attestation/preview?${params.toString()}`;
}
[attestationSocieteExploitante, attestationSiren, attestationRepresentant, attestationQualite, attestationFaitA]
  .forEach((field) => field?.addEventListener("input", updateAttestationPreviewLink));

// Débloque le bouton de signature seulement une fois que la pharmacie a
// cliqué pour ouvrir le document complet (lecture obligatoire avant de
// signer — demandé par Hélène le 13/10/2026).
attestationPreviewLink?.addEventListener("click", (event) => {
  event.preventDefault();
  openPdfPreview(attestationPreviewLink.href, "Attestation d'engagement SOGUASPHAR — aperçu");
  attestationDocumentViewed = true;
  if (attestationSubmitBtn) attestationSubmitBtn.disabled = false;
  if (attestationViewRequiredNotice) attestationViewRequiredNotice.hidden = true;
});

attestationSignatureFile?.addEventListener("change", async () => {
  const file = attestationSignatureFile.files?.[0];
  if (!file) return;
  try {
    currentAttestationSignatureDataUrl = await attestationSignatureFileToDataUrl(file);
  } catch (error) {
    attestationFormMessage.textContent = error.message || "Fichier invalide. Choisissez une photo ou un PDF.";
    attestationSignatureFile.value = "";
    return;
  }
  const isPdf = file.type === "application/pdf";
  if (attestationSignaturePreview && attestationSignaturePreviewImg) {
    attestationSignaturePreviewImg.hidden = isPdf;
    attestationSignaturePreviewImg.src = isPdf ? "" : currentAttestationSignatureDataUrl;
    if (attestationSignaturePreviewPdfLabel) attestationSignaturePreviewPdfLabel.hidden = !isPdf;
    attestationSignaturePreview.hidden = false;
  }
});

attestationForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (blockIfAdminPreview(attestationFormMessage)) return;
  if (!attestationDocumentViewed) {
    attestationFormMessage.textContent = "Merci d'abord d'ouvrir et de lire le document complet (lien ci-dessus) avant de signer.";
    if (attestationViewRequiredNotice) attestationViewRequiredNotice.hidden = false;
    return;
  }
  if (!currentAttestationSignatureDataUrl) {
    attestationFormMessage.textContent = "Ajoutez une photo (ou un PDF) de votre signature et cachet avant d'envoyer.";
    return;
  }
  attestationFormMessage.textContent = "Envoi en cours...";
  try {
    const saved = await requestJson("/api/attestation/sign", {
      method: "POST",
      body: JSON.stringify({
        societeExploitante: attestationSocieteExploitante.value.trim(),
        siren: attestationSiren.value.trim(),
        representant: attestationRepresentant.value.trim(),
        qualite: attestationQualite.value.trim(),
        faitA: attestationFaitA.value.trim(),
        signatureImage: currentAttestationSignatureDataUrl
      })
    });
    currentAttestationResponse = saved;
    attestationFormMessage.textContent = "Attestation signée et enregistrée. Merci !";
    renderAttestationPage();
    await refreshAttestationVisibility();
  } catch (error) {
    attestationFormMessage.textContent = `Erreur : ${error.message}`;
  }
});

viewAttestation?.addEventListener("click", showAttestationPage);
backToAttestationMenuBtn?.addEventListener("click", showCampaignPicker);

// --- Admin : suivi de l'attestation d'engagement ---------------------------

const attestationExportZipBtn = document.querySelector("#attestationExportZipBtn");
attestationExportZipBtn?.addEventListener("click", async () => {
  attestationExportZipBtn.disabled = true;
  attestationAdminMessage.textContent = "Préparation des attestations signées…";
  try {
    const response = await fetch(`${BASE_PREFIX}api/attestations/export.zip`, {
      credentials: "same-origin",
      cache: "no-store",
      headers: { "X-Admin-Code": ADMIN_CODE }
    });
    if (!response.ok) {
      const payload = await response.json();
      throw new Error(payload.error || "Impossible de télécharger les attestations.");
    }
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `attestations-engagement-${adminAttestationCampaign?.year || 2027}.zip`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    attestationAdminMessage.textContent = "Téléchargement ZIP des attestations signées lancé.";
  } catch (error) {
    attestationAdminMessage.textContent = `Erreur : ${error.message}`;
  } finally {
    attestationExportZipBtn.disabled = false;
  }
});

async function refreshAdminAttestation() {
  try {
    const [campaign, responses] = await Promise.all([
      requestJson("/api/attestations", { headers: { "X-Admin-Code": ADMIN_CODE } }),
      requestJson("/api/attestation-responses", { headers: { "X-Admin-Code": ADMIN_CODE } })
    ]);
    adminAttestationCampaign = campaign;
    adminAttestationResponses = Array.isArray(responses) ? responses : [];
  } catch (error) {
    adminAttestationCampaign = null;
    adminAttestationResponses = [];
    if (attestationAdminMessage) attestationAdminMessage.textContent = `Erreur de chargement : ${error.message}`;
  }
  renderAdminAttestation();
}

function renderAdminAttestation() {
  if (!adminAttestationBlock) return;
  const campaign = adminAttestationCampaign;
  if (!campaign) {
    attestationTableRows.innerHTML = `<tr><td colspan="6">Aucune attestation préparée.</td></tr>`;
    return;
  }
  const statusLabel = campaign.draft ? "Brouillon" : (campaign.archived ? "Archivée" : "Publiée");
  if (attestationStatusBadge) attestationStatusBadge.textContent = statusLabel;
  if (attestationPublishBtn) attestationPublishBtn.hidden = !campaign.draft;
  if (attestationArchiveBtn) attestationArchiveBtn.hidden = campaign.draft || campaign.archived;
  if (attestationReopenBtn) attestationReopenBtn.hidden = campaign.draft || !campaign.archived;

  const signedCount = adminAttestationResponses.length;
  const totalCount = campaign.documents.length;
  if (attestationSignedCount) {
    attestationSignedCount.textContent = `${signedCount} / ${totalCount} pharmacie${totalCount > 1 ? "s" : ""} ont signé.`;
  }

  const rows = [...campaign.documents]
    .sort((a, b) => a.pharmacyName.localeCompare(b.pharmacyName, "fr"))
    .map((doc) => {
      const response = adminAttestationResponses.find((item) => item.pharmacyId === doc.pharmacyId);
      const statusCell = response
        ? `<span class="status-ok">Signée le ${escapeHtml(response.signedAt)}</span>`
        : `<span class="status-pending">En attente</span>`;
      const docCell = response?.pdfUrl
        ? `<a href="${BASE_PREFIX}${response.pdfUrl.slice(1)}" target="_blank" rel="noopener">⇩ PDF</a>`
        : "—";
      return `
        <tr data-attestation-row="${escapeHtml(doc.pharmacyId)}">
          <td>${escapeHtml(doc.pharmacyName)}</td>
          <td>${escapeHtml(doc.representant)}</td>
          <td>${escapeHtml(doc.siren)}</td>
          <td><input type="text" data-field="societeExploitante" value="${escapeHtml(doc.societeExploitante)}" placeholder="(à compléter par la pharmacie)"></td>
          <td>${statusCell}</td>
          <td>${docCell}</td>
        </tr>
      `;
    });
  attestationTableRows.innerHTML = rows.join("");
}

attestationPublishBtn?.addEventListener("click", async () => {
  if (!adminAttestationCampaign) return;
  await requestJson("/api/attestations", {
    method: "PUT",
    headers: { "X-Admin-Code": ADMIN_CODE },
    body: JSON.stringify({ ...adminAttestationCampaign, draft: false, archived: false })
  });
  attestationAdminMessage.textContent = "Attestation publiée : les pharmacies peuvent désormais signer.";
  await refreshAdminAttestation();
});

attestationArchiveBtn?.addEventListener("click", async () => {
  if (!adminAttestationCampaign) return;
  await requestJson("/api/attestations", {
    method: "PUT",
    headers: { "X-Admin-Code": ADMIN_CODE },
    body: JSON.stringify({ ...adminAttestationCampaign, draft: false, archived: true })
  });
  attestationAdminMessage.textContent = "Attestation archivée.";
  await refreshAdminAttestation();
});

attestationReopenBtn?.addEventListener("click", async () => {
  if (!adminAttestationCampaign) return;
  await requestJson("/api/attestations", {
    method: "PUT",
    headers: { "X-Admin-Code": ADMIN_CODE },
    body: JSON.stringify({ ...adminAttestationCampaign, draft: false, archived: false })
  });
  attestationAdminMessage.textContent = "Attestation rouverte.";
  await refreshAdminAttestation();
});

attestationSaveEditsBtn?.addEventListener("click", async () => {
  if (!adminAttestationCampaign) return;
  const updatedDocuments = adminAttestationCampaign.documents.map((doc) => {
    const row = attestationTableRows.querySelector(`[data-attestation-row="${CSS.escape(doc.pharmacyId)}"]`);
    const input = row?.querySelector('[data-field="societeExploitante"]');
    return input ? { ...doc, societeExploitante: input.value.trim() } : doc;
  });
  const saved = await requestJson("/api/attestations", {
    method: "PUT",
    headers: { "X-Admin-Code": ADMIN_CODE },
    body: JSON.stringify({ ...adminAttestationCampaign, documents: updatedDocuments })
  });
  adminAttestationCampaign = saved;
  attestationAdminMessage.textContent = "Modifications enregistrées.";
  renderAdminAttestation();
});

function showPrecommandesListPage() {
  if (pharmacyAccessRequired()) {
    renderPharmacyAccess();
    return;
  }

  selectedCampaign = null;
  selectedPoll = null;
  selectedInfoForm = null;
  selectedBatDocument = null;
  archivedOrdersVisible = false;
  setHeroVisible(false);
  campaignPicker.hidden = true;
  form.hidden = true;
  pollForm.hidden = true;
  if (satisfactionPage) satisfactionPage.hidden = true;
  profileUpdateForm.hidden = true;
  batValidationForm.hidden = true;
  responseSuccess.hidden = true;
  if (archivedOrdersPanel) archivedOrdersPanel.hidden = true;
  if (sondagesListPage) sondagesListPage.hidden = true;
  if (pendingDocumentsListPage) pendingDocumentsListPage.hidden = true;
  if (upcomingListPage) upcomingListPage.hidden = true;
  if (attestationPage) attestationPage.hidden = true;
  renderPrecommandesListPage();
  precommandandesListPage.hidden = false;
  precommandandesListPage.scrollIntoView({ behavior: "smooth", block: "start" });
}

function satisfactionListCard(poll) {
  const answered = Boolean(getPollLocalAnswers(poll));
  return `
    <article class="whatsapp-poll-card satisfaction-list-card ${answered ? "answered" : "is-open"}" data-open-satisfaction="${escapeHtml(poll.id)}" role="button" tabindex="0">
      <img src="logo-soguasphar.png" alt="Soguasphar" class="satisfaction-logo">
      <div class="whatsapp-poll-head">
        <div class="whatsapp-poll-title">${escapeHtml(poll.question)}</div>
      </div>
      <div class="whatsapp-poll-answered">${answered ? "Déjà répondu — merci !" : "Enquête de satisfaction Soguasphar — à remplir"}</div>
      <div class="satisfaction-card-description">Cette enquête a pour objectif de recueillir votre avis sur la centrale SOGUASPHAR afin d'identifier les points à améliorer et de mieux répondre aux besoins des pharmacies. Merci pour votre participation !</div>
    </article>
  `;
}

function renderSondagesListPage() {
  if (!sondagesListRows || !sondagesEmpty) return;
  const openPolls = polls.filter((poll) => !poll.closed && !poll.draft);
  const sorted = [...openPolls].reverse();
  sondagesListRows.innerHTML = sorted.length
    ? sorted.map((poll) => poll.category === "satisfaction" ? satisfactionListCard(poll) : pollCard(poll, "form")).join("")
    : "";
  sondagesEmpty.hidden = Boolean(sorted.length);
}

function showSondagesListPage() {
  if (pharmacyAccessRequired()) {
    renderPharmacyAccess();
    return;
  }

  selectedCampaign = null;
  selectedPoll = null;
  selectedInfoForm = null;
  selectedBatDocument = null;
  archivedOrdersVisible = false;
  setHeroVisible(false);
  campaignPicker.hidden = true;
  form.hidden = true;
  pollForm.hidden = true;
  if (satisfactionPage) satisfactionPage.hidden = true;
  profileUpdateForm.hidden = true;
  batValidationForm.hidden = true;
  responseSuccess.hidden = true;
  if (archivedOrdersPanel) archivedOrdersPanel.hidden = true;
  if (precommandandesListPage) precommandandesListPage.hidden = true;
  if (pendingDocumentsListPage) pendingDocumentsListPage.hidden = true;
  if (upcomingListPage) upcomingListPage.hidden = true;
  if (attestationPage) attestationPage.hidden = true;
  renderSondagesListPage();
  sondagesListPage.hidden = false;
  sondagesListPage.scrollIntoView({ behavior: "smooth", block: "start" });
}

function showRequestedOperationOrMenu() {
  if (pharmacyAccessRequired()) {
    renderPharmacyAccess();
    return;
  }

  const requestedCampaign = findCampaignByOperationId(requestedOperationId);
  if (requestedCampaign) {
    if (!campaignIsOpenForPharmacy(requestedCampaign)) {
      showArchivedOrdersPage(requestedCampaign.id);
      return;
    }
    selectCampaign(requestedCampaign.id);
    return;
  }

  const requestedPoll = findPollByOperationId(requestedOperationId);
  if (requestedPoll) {
    openSatisfactionPage(requestedPoll.id);
    return;
  }

  showCampaignPicker();
}

function exportArchivedOrdersPdf() {
  const rows = archivedOrderRowsForCurrentPharmacy();
  if (!rows.length) {
    alert("Aucune précommande archivée à exporter.");
    return;
  }

  const printedAt = new Date().toLocaleString("fr-FR");
  const pharmacyName = currentPharmacy?.name || "Pharmacie";
  const tableRows = rows.map((row) => `
    <tr>
      <td>${escapeHtml(row.completedAt)}</td>
      <td>${escapeHtml(row.operation)}</td>
      <td>${escapeHtml(row.designation)}</td>
      <td>${escapeHtml(row.quantity)}</td>
    </tr>
  `).join("");
  const printWindow = window.open("", "_blank", "width=980,height=720");
  if (!printWindow) {
    alert("Autorisez l'ouverture de la fenêtre pour télécharger le PDF.");
    return;
  }

  printWindow.document.write(`
    <!doctype html>
    <html lang="fr">
      <head>
        <meta charset="utf-8">
        <title>Historique précommandes - ${escapeHtml(pharmacyName)}</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 28px; color: #142032; }
          h1 { margin: 0 0 6px; color: #007a3d; font-size: 24px; }
          p { margin: 0 0 18px; color: #5f6b84; }
          table { width: 100%; border-collapse: collapse; font-size: 12px; }
          th { color: #fff; background: #008c45; text-align: left; }
          th, td { border: 1px solid #cfd8d3; padding: 8px; vertical-align: top; }
          tbody tr:nth-child(even) { background: #f4fbf7; }
          @page { size: A4; margin: 14mm; }
        </style>
      </head>
      <body>
        <h1>Historique des précommandes</h1>
        <p>${escapeHtml(pharmacyName)} - généré le ${escapeHtml(printedAt)}</p>
        <table>
          <thead>
            <tr>
              <th>Date de remplissage</th>
              <th>Opération</th>
              <th>Désignation du produit</th>
              <th>Quantité</th>
            </tr>
          </thead>
          <tbody>${tableRows}</tbody>
        </table>
        <script>
          window.addEventListener("load", () => {
            window.print();
          });
        <\/script>
      </body>
    </html>
  `);
  printWindow.document.close();
}

function campaignResponseSummary(response) {
  if (!response) return "";
  if (String(response.interest || "").toLowerCase().includes("pas int")) {
    return "Réponse : pas intéressé.";
  }

  const products = Array.isArray(response.products) ? response.products.filter((product) => Number(product.quantity) > 0) : [];
  const productSummary = products.slice(0, 4).map((product) => `${productDisplayLabel(product.values)} : ${product.quantity}`).join(", ");
  const extraCount = products.length > 4 ? `, + ${products.length - 4} autre${products.length - 4 > 1 ? "s" : ""}` : "";
  const notes = response.notes ? ` Commentaire : ${response.notes}` : "";

  if (!products.length) {
    return `Réponse enregistrée sans quantité.${notes}`;
  }

  return `Commande : ${productSummary}${extraCount}.${notes}`;
}

function responseOwnerKey(response) {
  return `${response.campaignId || "herboristerie"}|${response.periodId || ""}|${response.pharmacyId || pharmacyNameKey(response.pharmacyName)}`;
}

function todayIso() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function addDaysToIso(iso, days) {
  const date = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(date.getTime())) return iso;
  date.setDate(date.getDate() + days);
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function isValidIsoDate(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(new Date(`${value}T00:00:00`).getTime());
}

function sortedPeriods(campaign) {
  return Array.isArray(campaign?.periods)
    ? [...campaign.periods].filter((period) => period && period.startDate).sort((a, b) => a.startDate.localeCompare(b.startDate))
    : [];
}

function currentPeriod(campaign) {
  const today = todayIso();
  const matches = sortedPeriods(campaign).filter((period) => period.startDate <= today && (!period.endDate || period.endDate >= today));
  return matches.length ? matches[matches.length - 1] : null;
}

function futurePeriods(campaign) {
  const today = todayIso();
  return sortedPeriods(campaign).filter((period) => period.startDate > today);
}

function pastPeriods(campaign) {
  const today = todayIso();
  const active = currentPeriod(campaign);
  return sortedPeriods(campaign).filter((period) => period !== active && (period.endDate ? period.endDate < today : period.startDate <= today));
}

function formatDateFr(iso) {
  if (!iso) return "";
  const date = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}

function periodLabel(period) {
  if (!period?.startDate) return "";
  const date = new Date(`${period.startDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) return "";
  const formatted = date.toLocaleDateString("fr-FR", { month: "long", year: "numeric" });
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

function campaignIsOpenForPharmacy(campaign) {
  if (!campaign || campaign.closed || campaign.draft) return false;
  if (!Array.isArray(campaign.periods) || !campaign.periods.length) return true;
  return Boolean(currentPeriod(campaign));
}

// Accueil : campagnes ouvertes, ou annoncées au maximum 14 jours avant leur ouverture.
// L'onglet « À venir » conserve toutes les campagnes futures publiées.
function campaignIsVisibleOnHome(campaign) {
  if (!campaignIsVisibleForPharmacy(campaign)) return false;
  if (campaignIsOpenForPharmacy(campaign)) return true;
  const next = futurePeriods(campaign)[0];
  if (!next?.startDate) return false;
  const start = new Date(`${next.startDate}T00:00:00Z`);
  if (Number.isNaN(start.getTime())) return false;
  start.setUTCDate(start.getUTCDate() - 14);
  return todayIso() >= start.toISOString().slice(0, 10);
}

function campaignIsVisibleForPharmacy(campaign) {
  if (!campaign || campaign.closed || campaign.draft) return false;
  if (!Array.isArray(campaign.periods) || !campaign.periods.length) return true;
  return Boolean(currentPeriod(campaign)) || futurePeriods(campaign).length > 0;
}

// Une opération est "clôturée dans les faits" si elle a été fermée à la main,
// OU si elle a des périodes mais qu'elles sont toutes passées (personne n'a pensé
// à cliquer "Clôturer" ni à programmer une nouvelle période) : dans les deux cas
// elle est invisible pour les pharmacies et doit apparaître comme clôturée côté admin.
function campaignIsEffectivelyClosed(campaign) {
  if (!campaign || campaign.draft) return false;
  if (campaign.closed) return true;
  if (!Array.isArray(campaign.periods) || !campaign.periods.length) return false;
  return !currentPeriod(campaign) && futurePeriods(campaign).length === 0;
}

function periodStatusLabel(campaign, period) {
  const today = todayIso();
  if (period.startDate > today) return "À venir";
  if (period.id === currentPeriod(campaign)?.id) return "En cours";
  return "Terminée";
}

function renderCampaignPeriodsAdmin(campaign) {
  if (!campaignPeriodsList) return;
  const periods = sortedPeriods(campaign).slice().reverse();

  campaignPeriodsList.innerHTML = periods.length
    ? periods.map((period) => {
        const status = periodStatusLabel(campaign, period);
        return `
          <div class="period-row">
            <span class="period-dates">${escapeHtml(formatDateFr(period.startDate))} → ${escapeHtml(formatDateFr(period.endDate) || "sans date de clôture")}</span>
            <span class="period-status period-status-${status === "En cours" ? "active" : status === "À venir" ? "upcoming" : "past"}">${status}</span>
            <button class="ghost-btn" type="button" data-delete-period="${escapeHtml(period.id)}">Supprimer</button>
          </div>
        `;
      }).join("")
    : '<p class="empty-campaigns">Aucune période programmée pour le moment. L\'opération reste visible en continu jusqu\'à ce qu\'une période soit ajoutée.</p>';

  if (!campaignPeriodFilterLabel || !campaignPeriodFilter) return;
  if (!periods.length) {
    campaignPeriodFilterLabel.hidden = true;
    campaignPeriodFilter.hidden = true;
    selectedAdminPeriodId = "";
    return;
  }

  const preferredId = currentPeriod(campaign)?.id || periods[0].id;
  if (!periods.some((period) => period.id === selectedAdminPeriodId)) {
    selectedAdminPeriodId = preferredId;
  }

  campaignPeriodFilterLabel.hidden = false;
  campaignPeriodFilter.hidden = false;
  campaignPeriodFilter.innerHTML = periods.map((period) => `
    <option value="${escapeHtml(period.id)}" ${period.id === selectedAdminPeriodId ? "selected" : ""}>
      ${escapeHtml(periodLabel(period))} (${escapeHtml(periodStatusLabel(campaign, period))}) — clôture ${escapeHtml(formatDateFr(period.endDate) || "non définie")}
    </option>
  `).join("");
}

function responseMatchesAdminPeriod(item) {
  if (!selectedAdminCampaign || !Array.isArray(selectedAdminCampaign.periods) || !selectedAdminCampaign.periods.length) return true;
  return String(item.periodId || "") === String(selectedAdminPeriodId);
}

function responseMatchesCampaign(response, campaign) {
  if (!response || !campaign) return false;
  if (response.campaignId === campaign.id) return true;
  if (!response.campaignId && campaign.id === "herboristerie") return true;
  return pharmacyNameKey(response.campaignTitle) === pharmacyNameKey(campaign.title);
}

function responseMatchesPoll(response, poll) {
  if (!response || !poll) return false;
  if (response.pollId === poll.id) return true;
  return pharmacyNameKey(response.pollQuestion) === pharmacyNameKey(poll.question);
}

function responseMatchesInfoForm(response, infoForm) {
  if (!response || !infoForm) return false;
  if (response.formId === infoForm.id) return true;
  return pharmacyNameKey(response.formTitle) === pharmacyNameKey(infoForm.title);
}

function latestResponses(responses = []) {
  const byOwner = new Map();
  responses.forEach((response) => {
    const key = responseOwnerKey(response);
    const previous = byOwner.get(key);
    if (!previous) {
      byOwner.set(key, response);
      return;
    }

    const previousDate = Date.parse(previous.updatedAt || previous.createdAt || "") || 0;
    const nextDate = Date.parse(response.updatedAt || response.createdAt || "") || 0;
    if (nextDate >= previousDate) byOwner.set(key, response);
  });
  return [...byOwner.values()];
}

function parseColisageMinimum(value) {
  const match = String(value || "").replace(",", ".").match(/\d+(?:\.\d+)?/);
  return match ? Number(match[0]) : 0;
}

function colisageErrorMessage(minimum) {
  return minimum ? `Veuillez inscrire au minimum le colisage indiqué (${minimum} unités).` : "Inscrire le colisage minimum.";
}

function refreshCampaignImagePreview(campaign) {
  const imageData = campaign?.imageData || "";
  const imageData2 = campaign?.imageData2 || "";
  if (campaignImageBlock && campaignImage) {
    campaignImageBlock.hidden = !imageData;
    campaignImageLink.href = imageData ? resolveBatDocumentUrl(imageData) : "#";
    campaignImage.src = resolveBatDocumentUrl(imageData);
    campaignImage.alt = imageData ? `Image ${campaign?.title || "commande"}` : "";
  }

  if (campaignImageBlock2 && campaignImage2) {
    campaignImageBlock2.hidden = !imageData2;
    campaignImageLink2.href = imageData2 ? resolveBatDocumentUrl(imageData2) : "#";
    campaignImage2.src = resolveBatDocumentUrl(imageData2);
    campaignImage2.alt = imageData2 ? `Deuxième image ${campaign?.title || "commande"}` : "";
  }

  if (campaignImageAdminPreview && campaignImageAdmin) {
    campaignImageAdminPreview.hidden = !imageData;
    campaignImageAdminLink.href = imageData ? resolveBatDocumentUrl(imageData) : "#";
    campaignImageAdmin.src = resolveBatDocumentUrl(imageData);
    campaignImageAdmin.alt = imageData ? `Image ${campaign?.title || "commande"}` : "";
  }

  if (campaignImageAdminPreview2 && campaignImageAdmin2) {
    campaignImageAdminPreview2.hidden = !imageData2;
    campaignImageAdminLink2.href = imageData2 ? resolveBatDocumentUrl(imageData2) : "#";
    campaignImageAdmin2.src = resolveBatDocumentUrl(imageData2);
    campaignImageAdmin2.alt = imageData2 ? `Deuxième image ${campaign?.title || "commande"}` : "";
  }
}

function refreshPollImagePreview(poll) {
  const imageData = poll?.imageData || "";
  if (pollImageAdminPreview && pollImageAdmin) {
    pollImageAdminPreview.hidden = !imageData;
    pollImageAdminLink.href = imageData || "#";
    pollImageAdmin.src = imageData;
    pollImageAdmin.alt = imageData ? `Image ${poll?.question || "sondage"}` : "";
  }
}

function openImagePreview(src, alt = "Image") {
  if (!src || !imagePreviewModal || !imagePreviewImg) return;
  imagePreviewImg.src = src;
  imagePreviewImg.alt = alt;
  imagePreviewModal.hidden = false;
  document.body.classList.add("modal-open");
  imagePreviewClose?.focus();
}

function closeImagePreview() {
  if (!imagePreviewModal || imagePreviewModal.hidden) return;
  imagePreviewModal.hidden = true;
  imagePreviewImg.src = "";
  imagePreviewImg.alt = "";
  document.body.classList.remove("modal-open");
}

// Affiche un document PDF directement dans une fenêtre du site (au lieu de le
// télécharger dans le dossier Téléchargements du navigateur) — demandé par
// Hélène le 14/10/2026, pour l'attestation d'engagement 2027.
function openPdfPreview(src, title = "Document") {
  if (!src || !pdfPreviewModal || !pdfPreviewFrame) return;
  pdfPreviewFrame.src = src;
  const titleEl = document.querySelector("#pdfPreviewTitle");
  if (titleEl) titleEl.textContent = title;
  pdfPreviewModal.hidden = false;
  document.body.classList.add("modal-open");
  pdfPreviewClose?.focus();
}

function closePdfPreview() {
  if (!pdfPreviewModal || pdfPreviewModal.hidden) return;
  pdfPreviewModal.hidden = true;
  pdfPreviewFrame.src = "about:blank";
  document.body.classList.remove("modal-open");
}

pdfPreviewClose?.addEventListener("click", closePdfPreview);
pdfPreviewCloseBtn?.addEventListener("click", closePdfPreview);
pdfPreviewModal?.addEventListener("click", (event) => {
  if (event.target.closest("[data-close-pdf-preview]")) closePdfPreview();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && pdfPreviewModal && !pdfPreviewModal.hidden) closePdfPreview();
});

// Nom complet d'une personne (titulaire ou membre d'équipe), avec civilité si
// connue (ex. "Mme Isabelle AZAR"). Repli sur l'e-mail si aucun nom n'est
// renseigné.
function formatUserFullName(user) {
  if (!user) return "";
  const civility = user.civility ? `${user.civility} ` : "";
  const name = [user.firstName, user.lastName].filter(Boolean).join(" ");
  return `${civility}${name}`.trim() || user.email || "";
}

function renderUserMenu() {
  if (!userMenu) return;
  userMenu.hidden = !currentUser;
  if (!currentUser) {
    if (userMenuPanel) userMenuPanel.hidden = true;
    return;
  }
  const fullName = formatUserFullName(currentUser);
  if (userMenuName) userMenuName.textContent = fullName;
  if (userMenuEmail) userMenuEmail.textContent = currentUser.email;
  if (userMenuPharmacy) {
    userMenuPharmacy.textContent = currentUser.role === "soguasphar_admin"
      ? "Administration SOGUASPHAR"
      : (currentUser.pharmacyName || "Pharmacie non rattachée");
  }
  if (userMenuTeamBtn) {
    const isPharmacyRole = currentUser.role === "pharmacy_admin" || currentUser.role === "pharmacy_collaborator";
    userMenuTeamBtn.hidden = !isPharmacyRole;
    userMenuTeamBtn.textContent = currentUser.role === "pharmacy_admin" ? "Gérer mon équipe" : "Mon équipe";
  }
}

// Espace SOGUASPHAR Awards (23/10/2026) — ouvre une fenêtre DANS le site (même
// motif que l'aperçu PDF), avec un retour explicite vers Préco.
// - Pharmacie vraiment connectée : aucune nouvelle identification, lien signé
//   (60s) qui l'amène directement sur SA fiche invité côté Awards, modifiable.
// - Administratrice en aperçu "voir comme pharmacie" (complété le 23/10/2026) :
//   un lien DIFFÉRENT (/api/awards-link-preview), qui ouvre la même fiche mais en
//   lecture seule côté Awards (aucun jeton personnel transmis, donc aucune
//   écriture possible depuis cet écran).
async function openAwardsSpace() {
  // SOGUASPHAR Awards est TERMINÉ (27/11/2026) : on n'ouvre plus JAMAIS l'espace
  // (ni pharmacie connectée, ni aperçu administrateur). Le point d'entrée a été
  // retiré de l'interface ; si un ancien lien/déclencheur appelle encore cette
  // fonction, on affiche simplement le message, sans aucun appel réseau.
  if (!awardsModal) return;
  awardsModal.hidden = false;
  document.body.classList.add("modal-open");
  if (awardsModalFrame) awardsModalFrame.src = "about:blank";
  if (awardsModalPreviewNote) awardsModalPreviewNote.hidden = true;
  if (awardsModalError) {
    awardsModalError.hidden = false;
    awardsModalError.textContent = "Soguasphar Awards est terminé.";
  }
  awardsModalClose?.focus();
}

function closeAwardsSpace() {
  if (!awardsModal || awardsModal.hidden) return;
  awardsModal.hidden = true;
  awardsModalFrame.src = "about:blank";
  document.body.classList.remove("modal-open");
}

viewAwardsBtn?.addEventListener("click", openAwardsSpace);
awardsModalClose?.addEventListener("click", closeAwardsSpace);
awardsModalCloseBtn?.addEventListener("click", closeAwardsSpace);
awardsModal?.addEventListener("click", (event) => {
  if (event.target.closest("[data-close-awards]")) closeAwardsSpace();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && awardsModal && !awardsModal.hidden) closeAwardsSpace();
});

// --- Fenêtre "Mon équipe" ---------------------------------------------------
// Un titulaire (pharmacy_admin) peut créer, réinitialiser le mot de passe de,
// désactiver ou supprimer des comptes collaborateurs de sa propre pharmacie.
// Un collaborateur (pharmacy_collaborator) peut seulement consulter la liste.

async function openTeamModal() {
  if (!teamModal) return;
  teamModal.hidden = false;
  document.body.classList.add("modal-open");
  teamModalMessage.textContent = "Chargement...";
  await refreshTeamModal();
}

function closeTeamModal() {
  if (!teamModal || teamModal.hidden) return;
  teamModal.hidden = true;
  document.body.classList.remove("modal-open");
  if (teamModalMessage) teamModalMessage.textContent = "";
}

async function refreshTeamModal() {
  try {
    teamMembers = await fetchTeam();
    renderTeamModal();
  } catch (error) {
    teamMembersList.innerHTML = "";
    teamModalMessage.textContent = error.message || "Impossible de charger l'équipe pour le moment.";
  }
}

function renderTeamModal() {
  if (!teamMembersList) return;
  const isAdmin = currentUser?.role === "pharmacy_admin";
  if (teamAddForm) teamAddForm.hidden = !isAdmin;

  if (!teamMembers.length) {
    teamMembersList.innerHTML = '<p class="empty-campaigns">Personne d\'autre n\'a encore de compte pour cette pharmacie.</p>';
    return;
  }

  teamMembersList.innerHTML = `
    <table>
      <thead><tr><th>Nom</th><th>E-mail</th><th>Fonction</th><th>Statut</th>${isAdmin ? "<th>Action</th>" : ""}</tr></thead>
      <tbody>
        ${teamMembers.map((member) => {
          const fullName = [member.firstName, member.lastName].filter(Boolean).join(" ") || "-";
          const fonctionLabel = member.jobTitle || (member.role === "pharmacy_admin" ? "Titulaire" : "Collaborateur");
          const statusLabel = member.active === false ? "Désactivé" : (member.mustChangePassword ? "Invitation envoyée" : "Actif");
          const isSelf = currentUser && member.id === currentUser.id;
          const actions = isAdmin && member.role === "pharmacy_collaborator" ? `
            <button class="ghost-btn small-btn" type="button" data-reset-team-member="${escapeHtml(member.id)}">Réinitialiser le mot de passe</button>
            <button class="ghost-btn small-btn" type="button" data-toggle-team-member="${escapeHtml(member.id)}" data-next-active="${member.active === false ? "true" : "false"}">${member.active === false ? "Réactiver" : "Désactiver"}</button>
            <button class="delete-response-btn" type="button" data-delete-team-member="${escapeHtml(member.id)}" aria-label="Supprimer ${escapeHtml(fullName)}">&#128465;</button>
          ` : (isAdmin && isSelf ? "<em>Vous</em>" : "");
          return `
            <tr>
              <td><strong>${escapeHtml(fullName)}</strong></td>
              <td>${escapeHtml(member.email)}</td>
              <td>${escapeHtml(fonctionLabel)}</td>
              <td>${statusLabel}</td>
              ${isAdmin ? `<td class="pharmacy-actions">${actions}</td>` : ""}
            </tr>
          `;
        }).join("")}
      </tbody>
    </table>
  `;
}

teamMembersList?.addEventListener("click", async (event) => {
  const resetButton = event.target.closest("[data-reset-team-member]");
  if (resetButton) {
    const member = teamMembers.find((item) => item.id === resetButton.dataset.resetTeamMember);
    if (!member) return;
    const fullName = [member.firstName, member.lastName].filter(Boolean).join(" ") || member.email;
    if (!confirm(`Réinitialiser le mot de passe de ${fullName} ?`)) return;
    try {
      await resetTeamMemberPassword(member.id);
      teamModalMessage.textContent = `Un e-mail avec un lien pour créer un nouveau mot de passe vient d'être envoyé à ${fullName}.`;
      await refreshTeamModal();
    } catch (error) {
      teamModalMessage.textContent = error.message || "Impossible de réinitialiser ce mot de passe.";
    }
    return;
  }

  const toggleButton = event.target.closest("[data-toggle-team-member]");
  if (toggleButton) {
    const member = teamMembers.find((item) => item.id === toggleButton.dataset.toggleTeamMember);
    if (!member) return;
    const nextActive = toggleButton.dataset.nextActive === "true";
    const fullName = [member.firstName, member.lastName].filter(Boolean).join(" ") || member.email;
    if (!confirm(`${nextActive ? "Réactiver" : "Désactiver"} l'accès de ${fullName} ?`)) return;
    try {
      await setTeamMemberActive(member.id, nextActive);
      teamModalMessage.textContent = `Accès ${nextActive ? "réactivé" : "désactivé"} pour ${fullName}.`;
      await refreshTeamModal();
    } catch (error) {
      teamModalMessage.textContent = error.message || "Impossible de modifier cet accès.";
    }
    return;
  }

  const deleteButton = event.target.closest("[data-delete-team-member]");
  if (deleteButton) {
    const member = teamMembers.find((item) => item.id === deleteButton.dataset.deleteTeamMember);
    if (!member) return;
    const fullName = [member.firstName, member.lastName].filter(Boolean).join(" ") || member.email;
    if (!confirm(`Supprimer l'accès de ${fullName} ? Cette action est définitive.`)) return;
    try {
      await deleteTeamMember(member.id);
      teamModalMessage.textContent = `Accès supprimé pour ${fullName}.`;
      await refreshTeamModal();
    } catch (error) {
      teamModalMessage.textContent = error.message || "Impossible de supprimer cet accès.";
    }
  }
});

// Bascule vers le nouvel écran de connexion (email + mot de passe), en test
// en parallèle de l'ancienne connexion par mot de passe pharmacie.
function showNewAuthScreen() {
  showingNewAuthScreen = true;
  if (pharmacyGate) pharmacyGate.hidden = true;
  if (newAuthGate) newAuthGate.hidden = false;
  if (newAuthLoginMessage) newAuthLoginMessage.textContent = "";
  resetNewAuthLoginScreen();
}

// Remet l'écran de connexion (nouveau système) dans son état normal : le
// formulaire de connexion visible, celui de changement de mot de passe
// provisoire masqué. À appeler après une connexion réussie, une déconnexion,
// ou un retour à cet écran.
function resetNewAuthLoginScreen() {
  if (newAuthLoginForm) newAuthLoginForm.hidden = false;
  if (forgotNewAuthPasswordBtn) forgotNewAuthPasswordBtn.hidden = false;
  if (newAuthPasswordChangeForm) newAuthPasswordChangeForm.hidden = true;
  pendingInitialUserPassword = "";
}

function showOldAuthScreen() {
  showingNewAuthScreen = false;
  if (newAuthGate) newAuthGate.hidden = true;
  if (newAuthAdminStatus) newAuthAdminStatus.hidden = true;
  renderPharmacyAccess();
}

// Vrai si AU MOINS une zone de contenu de l'onglet "Formulaire" est actuellement
// affichée (menu principal, ou une page spécifique déjà ouverte). Sert à
// détecter l'écran totalement vide que voyait une administratrice SOGUASPHAR
// en revenant sur "Formulaire" (corrigé le 13/10/2026).
function isFormViewContentVisible() {
  const isVisible = (el) => Boolean(el) && el.hidden === false;
  return (
    isVisible(heroBand)
    || isVisible(campaignPicker)
    || isVisible(form)
    || isVisible(pollForm)
    || isVisible(satisfactionPage)
    || isVisible(profileUpdateForm)
    || isVisible(batValidationForm)
    || isVisible(responseSuccess)
    || isVisible(precommandandesListPage)
    || isVisible(sondagesListPage)
    || isVisible(pendingDocumentsListPage)
    || isVisible(upcomingListPage)
    || isVisible(archivedOrdersPanel)
  );
}

function renderPharmacyAccess() {
  if (showingNewAuthScreen) {
    // L'écran du nouveau système de connexion gère lui-même sa visibilité ;
    // on s'assure juste que l'ancien écran reste masqué pendant ce temps.
    if (pharmacyGate) pharmacyGate.hidden = true;
    return;
  }
  // Une administratrice SOGUASPHAR n'a pas de mot de passe pharmacie : cet
  // écran de connexion (ancien système) ne doit jamais lui être montré,
  // elle doit directement voir le contenu (précommandes, sondages…) pour
  // vérifier que ses publications sont bien passées.
  const requiresLogin = pharmacyAccessRequired();
  pharmacyGate.hidden = !requiresLogin;

  // Une vraie pharmacie connectée (nouveau système, compte nominatif) voit
  // son nom complet, sans bouton "Changer de pharmacie" (elle n'a qu'une
  // seule pharmacie — ce bouton n'a de sens que pour une administratrice
  // SOGUASPHAR qui prévisualise différentes pharmacies). Elle se déconnecte
  // via le menu ⚙️ en haut à droite.
  const isNewSystemPharmacy = Boolean(currentUser) && (currentUser.role === "pharmacy_admin" || currentUser.role === "pharmacy_collaborator");
  const isAdmin = Boolean(currentUser && currentUser.role === "soguasphar_admin");
  pharmacySessionBar.hidden = !currentPharmacy;
  currentPharmacyName.textContent = currentPharmacy
    ? `Connecté : ${isNewSystemPharmacy ? formatUserFullName(currentUser) : currentPharmacy.name}${isAdminPreviewMode() ? " (aperçu administrateur, lecture seule)" : ""}`
    : "";
  if (logoutPharmacyBtn) logoutPharmacyBtn.hidden = isNewSystemPharmacy;

  // SOGUASPHAR Awards (23/10/2026, complété le 23/10/2026 pour l'aperçu admin) :
  // visible pour une vraie pharmacie connectée (pont SSO vers SA propre fiche,
  // lecture/écriture jusqu'à la clôture) ET pour une administratrice en aperçu
  // "voir comme pharmacie" (pont SSO dédié vers la MÊME fiche, mais strictement
  // lecture seule côté Awards — voir /api/awards-link-preview et
  // /api/preview/pharmacy côté Awards : aucun jeton personnel n'est jamais transmis
  // dans ce cas, donc aucune écriture n'est possible, pas seulement des boutons
  // grisés).
  if (awardsPromoBlock) {
    // SOGUASPHAR Awards est TERMINÉ (27/11/2026) : le bandeau est retiré de
    // l'interface pharmacie DANS LES DEUX MODES (pharmacie connectée directement
    // ET aperçu administrateur). Le bloc HTML a été supprimé d'index.html ; ce
    // masquage inconditionnel est un filet de sécurité si le bloc réapparaissait.
    awardsPromoBlock.hidden = true;
  }

  // Sélecteur "Voir comme pharmacie" : seulement pour une administratrice
  // SOGUASPHAR qui n'a pas encore choisi de pharmacie à prévisualiser (une
  // fois choisie, le bandeau pharmacySessionBar ci-dessus prend le relais).
  if (adminPreviewPicker) adminPreviewPicker.hidden = !(isAdmin && !currentPharmacy);
  if (newAuthAdminStatus) newAuthAdminStatus.hidden = !isAdmin || Boolean(currentPharmacy);
  // Grise les boutons d'envoi/signature du formulaire pharmacie tant qu'une
  // administratrice SOGUASPHAR est en train de "voir comme" une pharmacie
  // (voir isAdminPreviewMode / styles.css .admin-preview-mode) : lecture seule.
  document.body.classList.toggle("admin-preview-mode", isAdminPreviewMode());

  // Idem pour l'onglet "Administration" : une pharmacie (ancien ou nouveau
  // système) ne doit pas le voir. Une administratrice SOGUASPHAR qui
  // prévisualise une pharmacie depuis l'onglet "Formulaire" doit, elle,
  // continuer à voir les deux onglets.
  const viewSwitch = document.querySelector(".view-switch");
  if (viewSwitch) {
    viewSwitch.hidden = Boolean(currentPharmacy) && !isAdmin;
  }
  // Le bouton "Administration" lui-même ne doit apparaître qu'à une
  // administratrice SOGUASPHAR déjà connectée avec son compte personnel.
  // Avant toute connexion (visiteur anonyme, ou pharmacie), ce bouton ne
  // menait qu'à l'ancien écran "Code administrateur" fermé le 13/10/2026 et
  // induisait en erreur — retiré à la demande d'Hélène le 19/10/2026.
  const adminViewBtn = document.querySelector('.switch-btn[data-view="adminView"]');
  if (adminViewBtn) {
    adminViewBtn.hidden = !isAdmin;
    if (!isAdmin) {
      const adminViewSection = document.querySelector("#adminView");
      const formViewSection = document.querySelector("#formView");
      if (adminViewSection && adminViewSection.classList.contains("active")) {
        // On a perdu les droits admin (déconnexion, session expirée) pendant
        // qu'on était sur l'onglet Administration : on revient sur
        // "Formulaire" plutôt que de laisser un onglet actif mais caché.
        adminViewSection.classList.remove("active");
        formViewSection?.classList.add("active");
        document.querySelectorAll(".switch-btn").forEach((btn) => {
          btn.classList.toggle("active", btn.dataset.view === "formView");
        });
      }
    }
  }
  if (pendingPasswordPharmacy) {
    pharmacyLoginForm.hidden = true;
    pharmacyPasswordChangeForm.hidden = false;
    forgotPharmacyPasswordBtn.hidden = true;
    forgotPharmacyPasswordForm.hidden = true;
    pharmacyGate.querySelector("h2").textContent = "Créez votre mot de passe";
    pharmacyGate.querySelector(".pharmacy-gate-card > p:not(.eyebrow):not(.status-message)").textContent =
      `Première connexion pour ${pendingPasswordPharmacy.name}. Choisissez un nouveau mot de passe personnel.`;
  } else {
    pharmacyLoginForm.hidden = false;
    pharmacyPasswordChangeForm.hidden = true;
    forgotPharmacyPasswordBtn.hidden = false;
    pharmacyGate.querySelector("h2").textContent = "Identifiez votre pharmacie";
    pharmacyGate.querySelector(".pharmacy-gate-card > p:not(.eyebrow):not(.status-message)").textContent =
      "Entrez le mot de passe transmis par SOGUASPHAR pour accéder aux commandes et sondages.";
  }

  if (requiresLogin) {
    setHeroVisible(false);
    campaignPicker.hidden = true;
    form.hidden = true;
    pollForm.hidden = true;
  if (satisfactionPage) satisfactionPage.hidden = true;
    profileUpdateForm.hidden = true;
    batValidationForm.hidden = true;
    responseSuccess.hidden = true;
  if (precommandandesListPage) precommandandesListPage.hidden = true;
  if (sondagesListPage) sondagesListPage.hidden = true;
  if (pendingDocumentsListPage) pendingDocumentsListPage.hidden = true;
  if (upcomingListPage) upcomingListPage.hidden = true;
  if (attestationPage) attestationPage.hidden = true;
  }
}

function applyCurrentPharmacyToForms() {
  const name = currentPharmacy?.name || "";
  if (!name) return;
  const pharmacyInput = document.querySelector("#pharmacyName");
  pharmacyInput.value = name;
  pharmacyInput.readOnly = true;
  pollPharmacyName.value = name;
  pollPharmacyName.readOnly = true;
  profilePharmacyName.value = name;
  profilePharmacyName.readOnly = true;
}

function renderAdminResetAlert() {
  if (!adminResetAlert) return;
  const requests = pharmacies.filter((pharmacy) => pharmacy && pharmacy.passwordResetRequested);
  adminResetAlert.hidden = requests.length === 0;
  if (!requests.length) {
    adminResetAlert.innerHTML = "";
    return;
  }

  const names = requests
    .map((pharmacy) => pharmacy.name)
    .filter(Boolean)
    .slice(0, 4)
    .join(", ");
  const extra = requests.length > 4 ? `, +${requests.length - 4}` : "";
  adminResetAlert.innerHTML = `
    <div>
      <strong>${requests.length} demande${requests.length > 1 ? "s" : ""} de réinitialisation de mot de passe</strong>
      <p>${escapeHtml(names)}${escapeHtml(extra)}</p>
    </div>
    <button class="primary-btn small-btn" type="button" data-open-reset-requests>Voir les demandes</button>
  `;
}

function renderPharmacyAccounts() {
  if (!pharmacyAccountsList) return;
  if (!pharmacies.length) {
    pharmacyAccountsList.innerHTML = '<p class="empty-campaigns">Aucun accès pharmacie créé pour le moment.</p>';
    return;
  }

  const resetRequestCount = pharmacies.filter((pharmacy) => pharmacy.passwordResetRequested).length;
  const resetNotice = resetRequestCount
    ? `<p class="admin-alert">${resetRequestCount} demande${resetRequestCount > 1 ? "s" : ""} de réinitialisation de mot de passe en attente.</p>`
    : "";

  pharmacyAccountsList.innerHTML = `
    ${resetNotice}
    <div class="table-toolbar pharmacy-export-toolbar">
      <div>
        <h2>Accès pharmacies</h2>
        <p>Les mots de passe ne sont plus stockés en clair : ils ne s'affichent qu'une fois, à la création ou à la réinitialisation.</p>
      </div>
      <button class="primary-btn" type="button" data-export-pharmacy-passwords>Exporter Excel</button>
    </div>
    <div class="table-wrap compact">
      <table>
        <thead><tr><th>Pharmacie</th><th>Mot de passe</th><th>Statut</th><th>Demande</th><th>Action</th></tr></thead>
        <tbody>
          ${pharmacies.map((pharmacy) => {
            const resetRequested = Boolean(pharmacy.passwordResetRequested);
            const requestDate = pharmacy.passwordResetRequestedAt ? `<small>${escapeHtml(pharmacy.passwordResetRequestedAt)}</small>` : "";
            const requestLabel = resetRequested ? `<span class="request-badge">Réinitialisation demandée</span>${requestDate}` : "-";
            const resetButton = `<button class="ghost-btn small-btn" type="button" data-reset-pharmacy-password="${escapeHtml(pharmacy.id)}">Réinitialiser</button>`;
            return `
              <tr class="${resetRequested ? "needs-reset" : ""}">
                <td><strong>${escapeHtml(pharmacy.name)}</strong></td>
                <td><em>Masqué</em></td>
                <td>${pharmacy.mustChangePassword === false ? "Personnalisé" : "À changer"}</td>
                <td>${requestLabel}</td>
                <td class="pharmacy-actions">
                  ${resetButton}
                  <button class="delete-response-btn" type="button" data-delete-pharmacy="${escapeHtml(pharmacy.id)}" aria-label="Supprimer ${escapeHtml(pharmacy.name)}">&#128465;</button>
                </td>
              </tr>
            `;
          }).join("")}
        </tbody>
      </table>
    </div>
  `;
}

let adminAccounts = [];

async function refreshAdminAccounts() {
  if (!adminAccountsList) return;
  try {
    adminAccounts = await fetchAdminTeam();
  } catch (error) {
    adminAccounts = [];
  }
  renderAdminAccounts();
}

function renderAdminAccounts() {
  if (!adminAccountsList) return;
  if (!adminAccounts.length) {
    adminAccountsList.innerHTML = '<p class="empty-campaigns">Aucun compte administrateur créé pour le moment.</p>';
    return;
  }
  adminAccountsList.innerHTML = `
    <div class="table-wrap compact">
      <table>
        <thead><tr><th>Nom</th><th>E-mail</th><th>Rôle</th><th>Dernière connexion</th><th>Action</th></tr></thead>
        <tbody>
          ${adminAccounts.map((account) => `
            <tr class="${account.active === false ? "account-inactive" : ""}">
              <td><strong>${escapeHtml(formatUserFullName(account))}</strong></td>
              <td>${escapeHtml(account.email)}</td>
              <td>${escapeHtml(account.jobTitle || "Administrateur")}</td>
              <td>${escapeHtml(formatLastLogin(account.lastLoginAt))}</td>
              <td class="pharmacy-actions">
                ${account.active === false ? "<span class=\"request-badge\">Désactivé</span>" : ""}
                <button class="ghost-btn small-btn" type="button" data-resend-admin="${escapeHtml(account.id)}">Renvoyer le lien</button>
                <button class="ghost-btn small-btn" type="button" data-edit-admin-role="${escapeHtml(account.id)}">Modifier le rôle</button>
                <button class="ghost-btn small-btn" type="button" data-toggle-admin-active="${escapeHtml(account.id)}">${account.active === false ? "Réactiver" : "Désactiver"}</button>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

createAdminAccountForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const firstName = newAdminFirstName.value.trim();
  const lastName = newAdminLastName.value.trim();
  const email = newAdminEmail.value.trim();
  const jobTitle = newAdminJobTitle ? newAdminJobTitle.value.trim() : "";
  if (!firstName || !lastName || !email) {
    createAdminAccountMessage.textContent = "Indiquez le prénom, le nom et l'e-mail.";
    return;
  }
  try {
    await createAdminTeamMember({ firstName, lastName, email, jobTitle });
    createAdminAccountMessage.textContent = `Accès créé : un e-mail a été envoyé à ${email} pour créer son mot de passe.`;
    createAdminAccountForm.reset();
    await refreshAdminAccounts();
  } catch (error) {
    createAdminAccountMessage.textContent = error.message || "Impossible de créer ce compte.";
  }
});

adminAccountsList?.addEventListener("click", async (event) => {
  const resendBtn = event.target.closest("[data-resend-admin]");
  if (resendBtn) {
    try {
      await resendUserInvite(resendBtn.dataset.resendAdmin);
      createAdminAccountMessage.textContent = "Lien renvoyé par e-mail.";
      await refreshAdminAccounts();
    } catch (error) {
      createAdminAccountMessage.textContent = error.message || "Impossible de renvoyer le lien.";
    }
    return;
  }

  const editBtn = event.target.closest("[data-edit-admin-role]");
  if (editBtn) {
    const account = adminAccounts.find((item) => item.id === editBtn.dataset.editAdminRole);
    if (!account) return;
    const nextRole = prompt(`Profil / niveau d'autorisation pour ${formatUserFullName(account)} :`, account.jobTitle || "");
    if (nextRole === null) return;
    try {
      await updateUserAccount(account.id, { jobTitle: nextRole.trim() });
      await refreshAdminAccounts();
    } catch (error) {
      createAdminAccountMessage.textContent = error.message || "Impossible de modifier le rôle.";
    }
    return;
  }

  const toggleBtn = event.target.closest("[data-toggle-admin-active]");
  if (toggleBtn) {
    const account = adminAccounts.find((item) => item.id === toggleBtn.dataset.toggleAdminActive);
    if (!account) return;
    const nextActive = account.active === false;
    const confirmed = confirm(nextActive
      ? `Réactiver le compte de ${formatUserFullName(account)} ?`
      : `Désactiver le compte de ${formatUserFullName(account)} ? Cette personne ne pourra plus se connecter.`);
    if (!confirmed) return;
    try {
      await updateUserAccount(account.id, { active: nextActive });
      await refreshAdminAccounts();
    } catch (error) {
      createAdminAccountMessage.textContent = error.message || "Impossible de modifier ce compte.";
    }
  }
});

// --- Rubrique "Paramètres" : tableau "Utilisateurs - Pharmacies" -----------

let pharmacyOverview = [];
let pharmacyOverviewSearchTerm = "";
let pharmacyOverviewSort = { key: "name", direction: "asc" };
let pharmacyOverviewDetailId = null;

async function refreshPharmacyOverview() {
  if (!pharmacyOverviewRows) return;
  try {
    pharmacyOverview = await fetchPharmacyOverview();
  } catch (error) {
    pharmacyOverview = [];
  }
  renderPharmacyOverviewTable();
  renderPharmacyAccessSelect();
  renderTeamAccessPharmacySelect();
  renderTeamOverviewTable();
}

// Liste à plat de tous les comptes équipe (pharmacy_collaborator), tous
// réseaux confondus, avec le nom de la pharmacie rattachée — calculée à
// partir des mêmes données que le tableau "Utilisateurs - Pharmacies"
// (pas d'appel serveur séparé).
function allTeamAccounts() {
  return pharmacyOverview.flatMap((pharmacy) => (pharmacy.accounts || [])
    .filter((account) => account.role === "pharmacy_collaborator")
    .map((account) => ({ ...account, pharmacyName: pharmacy.name, pharmacyId: pharmacy.id })));
}

function renderPharmacyAccessSelect() {
  if (!pharmacyAccessPharmacySelect) return;
  const current = pharmacyAccessPharmacySelect.value;
  const sorted = [...pharmacyOverview].sort((a, b) => String(a.name || "").localeCompare(String(b.name || ""), "fr"));
  pharmacyAccessPharmacySelect.innerHTML = `
    <option value="">— Nouvelle pharmacie —</option>
    ${sorted.map((pharmacy) => `<option value="${escapeHtml(pharmacy.id)}">${escapeHtml(pharmacy.name)}${pharmacy.primaryEmail ? " (a déjà un accès)" : ""}</option>`).join("")}
  `;
  if (current && sorted.some((pharmacy) => pharmacy.id === current)) pharmacyAccessPharmacySelect.value = current;
}

function renderTeamAccessPharmacySelect() {
  if (!teamAccessPharmacySelect) return;
  const current = teamAccessPharmacySelect.value;
  const sorted = [...pharmacyOverview].sort((a, b) => String(a.name || "").localeCompare(String(b.name || ""), "fr"));
  teamAccessPharmacySelect.innerHTML = `
    <option value="">— Choisir une pharmacie —</option>
    ${sorted.map((pharmacy) => `<option value="${escapeHtml(pharmacy.id)}">${escapeHtml(pharmacy.name)}</option>`).join("")}
  `;
  if (current && sorted.some((pharmacy) => pharmacy.id === current)) teamAccessPharmacySelect.value = current;
}

function sortedFilteredPharmacyOverview() {
  const term = normalizeSearchText(pharmacyOverviewSearchTerm);
  const filtered = pharmacyOverview.filter((pharmacy) => {
    if (!term) return true;
    const haystack = normalizeSearchText(`${pharmacy.name || ""} ${pharmacy.primaryEmail || ""}`);
    return haystack.includes(term);
  });
  const { key, direction } = pharmacyOverviewSort;
  const factor = direction === "desc" ? -1 : 1;
  return filtered.sort((a, b) => {
    if (key === "email") return factor * String(a.primaryEmail || "").localeCompare(String(b.primaryEmail || ""), "fr");
    if (key === "lastLoginAt") return factor * String(a.lastLoginAt || "").localeCompare(String(b.lastLoginAt || ""), "fr");
    return factor * String(a.name || "").localeCompare(String(b.name || ""), "fr");
  });
}

function renderPharmacyOverviewTable() {
  if (!pharmacyOverviewRows) return;
  if (pharmacyOverviewCount) pharmacyOverviewCount.textContent = String(pharmacyOverview.length);
  const rows = sortedFilteredPharmacyOverview();
  if (!rows.length) {
    pharmacyOverviewRows.innerHTML = `<tr><td colspan="3" class="empty-campaigns">${pharmacyOverview.length ? "Aucune pharmacie ne correspond à la recherche." : "Aucune pharmacie enregistrée."}</td></tr>`;
    return;
  }
  pharmacyOverviewRows.innerHTML = rows.map((pharmacy) => `
    <tr data-pharmacy-row="${escapeHtml(pharmacy.id)}" tabindex="0">
      <td><strong>${escapeHtml(pharmacy.name)}</strong>${pharmacy.accounts.length > 1 ? ` <span class="pharmacy-accounts-count">(${pharmacy.accounts.length} comptes)</span>` : ""}</td>
      <td>${pharmacy.primaryEmail ? escapeHtml(pharmacy.primaryEmail) : "<em>Aucun accès créé</em>"}</td>
      <td>${pharmacy.primaryEmail ? escapeHtml(formatLastLogin(pharmacy.lastLoginAt)) : "-"}</td>
    </tr>
  `).join("");
}

pharmacyOverviewSearch?.addEventListener("input", () => {
  pharmacyOverviewSearchTerm = pharmacyOverviewSearch.value;
  renderPharmacyOverviewTable();
});

pharmacyOverviewTable?.addEventListener("click", (event) => {
  const sortHeader = event.target.closest("[data-sort-key]");
  if (sortHeader) {
    const key = sortHeader.dataset.sortKey;
    pharmacyOverviewSort = {
      key,
      direction: pharmacyOverviewSort.key === key && pharmacyOverviewSort.direction === "asc" ? "desc" : "asc"
    };
    renderPharmacyOverviewTable();
    return;
  }
  const row = event.target.closest("[data-pharmacy-row]");
  if (row) openPharmacyOverviewDetail(row.dataset.pharmacyRow);
});

pharmacyOverviewExportBtn?.addEventListener("click", () => {
  const rows = sortedFilteredPharmacyOverview();
  if (!rows.length) return;
  const headings = ["Pharmacie", "E-mail (identifiant)", "Dernière connexion"];
  const body = rows.map((pharmacy) => `
    <tr>
      <td>${escapeHtml(pharmacy.name || "")}</td>
      <td>${escapeHtml(pharmacy.primaryEmail || "")}</td>
      <td>${pharmacy.primaryEmail ? escapeHtml(formatLastLogin(pharmacy.lastLoginAt)) : ""}</td>
    </tr>
  `).join("");
  const workbook = `
    <html>
      <head><meta charset="utf-8"></head>
      <body>
        <table border="1">
          <thead><tr>${headings.map((heading) => `<th>${heading}</th>`).join("")}</tr></thead>
          <tbody>${body}</tbody>
        </table>
      </body>
    </html>
  `;
  const blob = new Blob([workbook], { type: "application/vnd.ms-excel;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "preco-utilisateurs-pharmacies.xls";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
});

function openPharmacyOverviewDetail(pharmacyId) {
  pharmacyOverviewDetailId = pharmacyId;
  renderPharmacyOverviewDetail();
  if (pharmacyOverviewDetail) pharmacyOverviewDetail.hidden = false;
}

function closePharmacyOverviewDetail() {
  pharmacyOverviewDetailId = null;
  if (pharmacyOverviewDetail) pharmacyOverviewDetail.hidden = true;
}

function renderPharmacyOverviewDetail() {
  if (!pharmacyOverviewDetailBody) return;
  const pharmacy = pharmacyOverview.find((item) => item.id === pharmacyOverviewDetailId);
  if (!pharmacy) {
    pharmacyOverviewDetailBody.innerHTML = "";
    return;
  }
  const accountsRows = pharmacy.accounts.length
    ? pharmacy.accounts.map((account) => `
        <tr class="${account.active === false ? "account-inactive" : ""}">
          <td>${escapeHtml(account.email)}</td>
          <td>${account.role === "pharmacy_admin" ? "Titulaire" : "Collaborateur"}</td>
          <td>${escapeHtml(formatLastLogin(account.lastLoginAt))}</td>
          <td class="pharmacy-actions">
            ${account.active === false ? "<span class=\"request-badge\">Désactivé</span>" : ""}
            <button class="ghost-btn small-btn" type="button" data-resend-pharmacy-account="${escapeHtml(account.id)}">Renvoyer l'invitation</button>
            <button class="ghost-btn small-btn" type="button" data-edit-pharmacy-account-email="${escapeHtml(account.id)}">Modifier l'e-mail</button>
            <button class="ghost-btn small-btn" type="button" data-toggle-pharmacy-account-active="${escapeHtml(account.id)}">${account.active === false ? "Réactiver" : "Désactiver"}</button>
          </td>
        </tr>
      `).join("")
    : '<tr><td colspan="4" class="empty-campaigns">Aucun compte créé pour cette pharmacie.</td></tr>';

  pharmacyOverviewDetailBody.innerHTML = `
    <h3>${escapeHtml(pharmacy.name)}</h3>
    <div class="table-wrap compact">
      <table>
        <thead><tr><th>E-mail (identifiant)</th><th>Profil</th><th>Dernière connexion</th><th>Action</th></tr></thead>
        <tbody>${accountsRows}</tbody>
      </table>
    </div>
    <p id="pharmacyOverviewDetailMessage" class="status-message" role="status"></p>
  `;
}

pharmacyOverviewDetailClose?.addEventListener("click", closePharmacyOverviewDetail);

pharmacyOverviewDetailBody?.addEventListener("click", async (event) => {
  const message = document.querySelector("#pharmacyOverviewDetailMessage");

  const resendBtn = event.target.closest("[data-resend-pharmacy-account]");
  if (resendBtn) {
    try {
      await resendUserInvite(resendBtn.dataset.resendPharmacyAccount);
      if (message) message.textContent = "Invitation renvoyée par e-mail.";
      await refreshPharmacyOverview();
      renderPharmacyOverviewDetail();
    } catch (error) {
      if (message) message.textContent = error.message || "Impossible de renvoyer l'invitation.";
    }
    return;
  }

  const editBtn = event.target.closest("[data-edit-pharmacy-account-email]");
  if (editBtn) {
    const pharmacy = pharmacyOverview.find((item) => item.id === pharmacyOverviewDetailId);
    const account = pharmacy?.accounts.find((item) => item.id === editBtn.dataset.editPharmacyAccountEmail);
    if (!account) return;
    const nextEmail = prompt(`Nouvelle adresse e-mail pour ce compte :`, account.email);
    if (!nextEmail || !nextEmail.trim()) return;
    try {
      await updateUserAccount(account.id, { email: nextEmail.trim() });
      await refreshPharmacyOverview();
      renderPharmacyOverviewDetail();
    } catch (error) {
      if (message) message.textContent = error.message || "Impossible de modifier cette adresse.";
    }
    return;
  }

  const toggleBtn = event.target.closest("[data-toggle-pharmacy-account-active]");
  if (toggleBtn) {
    const pharmacy = pharmacyOverview.find((item) => item.id === pharmacyOverviewDetailId);
    const account = pharmacy?.accounts.find((item) => item.id === toggleBtn.dataset.togglePharmacyAccountActive);
    if (!account) return;
    const nextActive = account.active === false;
    const confirmed = confirm(nextActive ? "Réactiver ce compte ?" : "Désactiver ce compte ? La pharmacie ne pourra plus se connecter avec.");
    if (!confirmed) return;
    try {
      await updateUserAccount(account.id, { active: nextActive });
      await refreshPharmacyOverview();
      renderPharmacyOverviewDetail();
    } catch (error) {
      if (message) message.textContent = error.message || "Impossible de modifier ce compte.";
    }
  }
});

// --- Rubrique "Paramètres" : tableau "Utilisateurs - Équipe" ---------------

let teamOverviewSearchTerm = "";
let teamOverviewSort = { key: "pharmacyName", direction: "asc" };

function sortedFilteredTeamAccounts() {
  const term = normalizeSearchText(teamOverviewSearchTerm);
  const filtered = allTeamAccounts().filter((account) => {
    if (!term) return true;
    const haystack = normalizeSearchText(`${account.pharmacyName || ""} ${formatUserFullName(account)} ${account.email || ""}`);
    return haystack.includes(term);
  });
  const { key, direction } = teamOverviewSort;
  const factor = direction === "desc" ? -1 : 1;
  return filtered.sort((a, b) => {
    if (key === "name") return factor * formatUserFullName(a).localeCompare(formatUserFullName(b), "fr");
    if (key === "email") return factor * String(a.email || "").localeCompare(String(b.email || ""), "fr");
    if (key === "lastLoginAt") return factor * String(a.lastLoginAt || "").localeCompare(String(b.lastLoginAt || ""), "fr");
    return factor * String(a.pharmacyName || "").localeCompare(String(b.pharmacyName || ""), "fr");
  });
}

function renderTeamOverviewTable() {
  if (!teamOverviewRows) return;
  const all = allTeamAccounts();
  if (teamOverviewCount) teamOverviewCount.textContent = String(all.length);
  const rows = sortedFilteredTeamAccounts();
  if (!rows.length) {
    teamOverviewRows.innerHTML = `<tr><td colspan="5" class="empty-campaigns">${all.length ? "Aucun compte équipe ne correspond à la recherche." : "Aucun compte équipe créé pour le moment."}</td></tr>`;
    return;
  }
  teamOverviewRows.innerHTML = rows.map((account) => `
    <tr class="${account.active === false ? "account-inactive" : ""}">
      <td><strong>${escapeHtml(account.pharmacyName || "")}</strong></td>
      <td>${escapeHtml(formatUserFullName(account))}</td>
      <td>${escapeHtml(account.email)}</td>
      <td>${escapeHtml(formatLastLogin(account.lastLoginAt))}</td>
      <td class="pharmacy-actions">
        ${account.active === false ? "<span class=\"request-badge\">Désactivé</span>" : ""}
        <button class="ghost-btn small-btn" type="button" data-resend-team="${escapeHtml(account.id)}">Renvoyer l'invitation</button>
        <button class="ghost-btn small-btn" type="button" data-edit-team-email="${escapeHtml(account.id)}">Modifier l'e-mail</button>
        <button class="ghost-btn small-btn" type="button" data-toggle-team-active="${escapeHtml(account.id)}">${account.active === false ? "Réactiver" : "Désactiver"}</button>
      </td>
    </tr>
  `).join("");
}

teamOverviewSearch?.addEventListener("input", () => {
  teamOverviewSearchTerm = teamOverviewSearch.value;
  renderTeamOverviewTable();
});

teamOverviewTable?.addEventListener("click", async (event) => {
  const sortHeader = event.target.closest("[data-sort-key]");
  if (sortHeader) {
    const key = sortHeader.dataset.sortKey;
    teamOverviewSort = {
      key,
      direction: teamOverviewSort.key === key && teamOverviewSort.direction === "asc" ? "desc" : "asc"
    };
    renderTeamOverviewTable();
    return;
  }

  const resendBtn = event.target.closest("[data-resend-team]");
  if (resendBtn) {
    try {
      await resendUserInvite(resendBtn.dataset.resendTeam);
      await refreshPharmacyOverview();
    } catch (error) {
      alert(error.message || "Impossible de renvoyer l'invitation.");
    }
    return;
  }

  const editBtn = event.target.closest("[data-edit-team-email]");
  if (editBtn) {
    const account = allTeamAccounts().find((item) => item.id === editBtn.dataset.editTeamEmail);
    if (!account) return;
    const nextEmail = prompt("Nouvelle adresse e-mail pour ce compte équipe :", account.email);
    if (!nextEmail || !nextEmail.trim()) return;
    try {
      await updateUserAccount(account.id, { email: nextEmail.trim() });
      await refreshPharmacyOverview();
    } catch (error) {
      alert(error.message || "Impossible de modifier cette adresse.");
    }
    return;
  }

  const toggleBtn = event.target.closest("[data-toggle-team-active]");
  if (toggleBtn) {
    const account = allTeamAccounts().find((item) => item.id === toggleBtn.dataset.toggleTeamActive);
    if (!account) return;
    const nextActive = account.active === false;
    const confirmed = confirm(nextActive ? "Réactiver ce compte équipe ?" : "Désactiver ce compte équipe ? Cette personne ne pourra plus se connecter.");
    if (!confirmed) return;
    try {
      await updateUserAccount(account.id, { active: nextActive });
      await refreshPharmacyOverview();
    } catch (error) {
      alert(error.message || "Impossible de modifier ce compte.");
    }
  }
});

teamOverviewExportBtn?.addEventListener("click", () => {
  const rows = sortedFilteredTeamAccounts();
  if (!rows.length) return;
  const headings = ["Pharmacie", "Responsable", "E-mail (identifiant)", "Dernière connexion"];
  const body = rows.map((account) => `
    <tr>
      <td>${escapeHtml(account.pharmacyName || "")}</td>
      <td>${escapeHtml(formatUserFullName(account))}</td>
      <td>${escapeHtml(account.email || "")}</td>
      <td>${escapeHtml(formatLastLogin(account.lastLoginAt))}</td>
    </tr>
  `).join("");
  const workbook = `
    <html>
      <head><meta charset="utf-8"></head>
      <body>
        <table border="1">
          <thead><tr>${headings.map((heading) => `<th>${heading}</th>`).join("")}</tr></thead>
          <tbody>${body}</tbody>
        </table>
      </body>
    </html>
  `;
  const blob = new Blob([workbook], { type: "application/vnd.ms-excel;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "preco-utilisateurs-equipe.xls";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
});

// --- Rubrique "Paramètres" : cartes "Créer un nouvel accès" ----------------

settingsCreateChoice?.addEventListener("click", (event) => {
  const pharmacyCard = event.target.closest("[data-open-create-pharmacy]");
  if (pharmacyCard) {
    createPharmacyAccessForm.hidden = !createPharmacyAccessForm.hidden;
    if (createAdminAccountForm) createAdminAccountForm.hidden = true;
    if (createTeamAccessForm) createTeamAccessForm.hidden = true;
    return;
  }
  const adminCard = event.target.closest("[data-open-create-admin]");
  if (adminCard && createAdminAccountForm) {
    createAdminAccountForm.hidden = !createAdminAccountForm.hidden;
    createPharmacyAccessForm.hidden = true;
    if (createTeamAccessForm) createTeamAccessForm.hidden = true;
    return;
  }
  const teamCard = event.target.closest("[data-open-create-team]");
  if (teamCard && createTeamAccessForm) {
    createTeamAccessForm.hidden = !createTeamAccessForm.hidden;
    createPharmacyAccessForm.hidden = true;
    if (createAdminAccountForm) createAdminAccountForm.hidden = true;
  }
});

createTeamAccessForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const pharmacyId = teamAccessPharmacySelect ? teamAccessPharmacySelect.value : "";
  const firstName = teamAccessFirstName ? teamAccessFirstName.value.trim() : "";
  const lastName = teamAccessLastName ? teamAccessLastName.value.trim() : "";
  const email = teamAccessEmail ? teamAccessEmail.value.trim() : "";
  if (!pharmacyId || !firstName || !lastName || !email) {
    createTeamAccessMessage.textContent = "Choisissez la pharmacie et indiquez le prénom, le nom et l'e-mail.";
    return;
  }
  try {
    const result = await createPharmacyTeamAccess({ pharmacyId, firstName, lastName, email });
    createTeamAccessMessage.textContent = `Compte équipe créé pour ${result.pharmacy.name} : un e-mail a été envoyé à ${email} pour créer le mot de passe.`;
    createTeamAccessForm.reset();
    await refreshPharmacyOverview();
  } catch (error) {
    createTeamAccessMessage.textContent = error.message || "Impossible de créer ce compte équipe.";
  }
});

pharmacyAccessPharmacySelect?.addEventListener("change", () => {
  if (!pharmacyAccessNewName) return;
  pharmacyAccessNewName.hidden = Boolean(pharmacyAccessPharmacySelect.value);
  if (pharmacyAccessPharmacySelect.value) pharmacyAccessNewName.value = "";
});

createPharmacyAccessForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const pharmacyId = pharmacyAccessPharmacySelect ? pharmacyAccessPharmacySelect.value : "";
  const newPharmacyName = pharmacyAccessNewName ? pharmacyAccessNewName.value.trim() : "";
  const email = pharmacyAccessEmail ? pharmacyAccessEmail.value.trim() : "";
  if (!email || (!pharmacyId && !newPharmacyName)) {
    createPharmacyAccessMessage.textContent = "Choisissez une pharmacie (ou indiquez-en le nom) et renseignez l'e-mail.";
    return;
  }
  try {
    const result = await createPharmacyAccess({ pharmacyId, newPharmacyName, email });
    createPharmacyAccessMessage.textContent = `Accès créé pour ${result.pharmacy.name} : un e-mail a été envoyé à ${email} pour créer le mot de passe.`;
    createPharmacyAccessForm.reset();
    if (pharmacyAccessNewName) pharmacyAccessNewName.hidden = true;
    await refreshPharmacyOverview();
  } catch (error) {
    createPharmacyAccessMessage.textContent = error.message || "Impossible de créer cet accès.";
  }
});

function rawFileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Fichier impossible à lire."));
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(file);
  });
}

// Signature/tampon de l'attestation : accepte une photo (redimensionnée comme
// les autres images de l'appli) OU un PDF (envoyé tel quel, converti en image
// côté serveur via le service commun sogua-connectors avant d'être inséré
// dans l'attestation finale — voir /api/attestation/sign dans server.js).
function attestationSignatureFileToDataUrl(file) {
  if (file && file.type === "application/pdf") {
    return rawFileToDataUrl(file);
  }
  return imageFileToDataUrl(file);
}

function imageFileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith("image/")) {
      reject(new Error("Choisissez un fichier image."));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Image impossible à lire."));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error("Image impossible à préparer."));
      image.onload = () => {
        const maxWidth = 1100;
        const maxHeight = 760;
        const ratio = Math.min(1, maxWidth / image.width, maxHeight / image.height);
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.width * ratio));
        canvas.height = Math.max(1, Math.round(image.height * ratio));
        const context = canvas.getContext("2d");
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

// ---- Pièces jointes des sondages et précommandes ----------------------------

// Lit un fichier (PDF ou autre) tel quel en data URL base64, sans transformation.
function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Fichier impossible à lire."));
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(file);
  });
}

function makeAttachmentId() {
  return `att-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

// Transforme un fichier choisi en pièce jointe prête à envoyer : PDF conservé
// tel quel, photo compressée en JPEG (comme les images de carte) pour rester
// légère. Rejette tout autre format.
async function attachmentFromFile(file) {
  const name = file.name || "document";
  const type = file.type || "";
  if (type === "application/pdf" || /\.pdf$/i.test(name)) {
    const content = await fileToDataUrl(file);
    return { id: makeAttachmentId(), name, mime: "application/pdf", ext: "pdf", content };
  }
  if (type.startsWith("image/") || /\.(png|jpe?g)$/i.test(name)) {
    const content = await imageFileToDataUrl(file);
    const cleanName = name.replace(/\.(png|jpe?g|webp|gif|bmp)$/i, "") + ".jpg";
    return { id: makeAttachmentId(), name: cleanName, mime: "image/jpeg", ext: "jpg", content };
  }
  throw new Error(`"${name}" ignoré : seuls les PDF et les photos JPG/PNG sont acceptés.`);
}

// URL de téléchargement/consultation d'une pièce jointe. admin:true ajoute le
// code pour voir aussi les pièces d'un brouillon non publié.
function attachmentUrl(kind, entityId, att, options = {}) {
  let url = kind === "poll"
    ? `/api/polls/${encodeURIComponent(entityId)}/attachment/${encodeURIComponent(att.id)}`
    : `/api/orders/${encodeURIComponent(entityId)}/attachment/${encodeURIComponent(att.id)}`;
  const params = [];
  if (options.admin) params.push(`code=${encodeURIComponent(ADMIN_CODE)}`);
  if (options.download) params.push("download=1");
  if (params.length) url += `?${params.join("&")}`;
  return url;
}

// Texte explicatif en plusieurs paragraphes : les lignes vides séparent des
// paragraphes, les retours à la ligne simples deviennent des <br>.
function explanatoryTextMarkup(text, className) {
  const raw = String(text || "").trim();
  if (!raw) return "";
  const paragraphs = raw
    .split(/\n{2,}/)
    .map((block) => `<p>${escapeHtml(block).replace(/\n/g, "<br>")}</p>`)
    .join("");
  return `<div class="${className}">${paragraphs}</div>`;
}

// Galerie de pièces jointes côté pharmacie : PDF ouvrable dans le site +
// téléchargeable, photos agrandissables.
function attachmentsGalleryMarkup(kind, entity) {
  const atts = Array.isArray(entity?.attachments) ? entity.attachments : [];
  if (!atts.length) return "";
  const items = atts.map((att) => {
    const view = attachmentUrl(kind, entity.id, att);
    const download = attachmentUrl(kind, entity.id, att, { download: true });
    if (att.ext === "pdf") {
      return `
        <div class="attachment-chip">
          <button type="button" class="attachment-open" data-attachment-pdf="${escapeHtml(view)}" data-attachment-title="${escapeHtml(att.name)}">
            <span class="attachment-icon" aria-hidden="true">📄</span>
            <span class="attachment-name">${escapeHtml(att.name)}</span>
          </button>
          <a class="attachment-download" href="${escapeHtml(download)}" title="Télécharger ${escapeHtml(att.name)}" aria-label="Télécharger ${escapeHtml(att.name)}">⬇</a>
        </div>`;
    }
    return `
      <a class="attachment-thumb" href="${escapeHtml(view)}" data-preview-image title="Agrandir ${escapeHtml(att.name)}">
        <img src="${escapeHtml(view)}" alt="${escapeHtml(att.name)}" loading="lazy">
      </a>`;
  }).join("");
  return `<div class="attachments-gallery">${items}</div>`;
}

// Liste des pièces jointes côté admin, avec actions voir/remplacer/supprimer.
function renderAdminAttachments(entity, kind, listEl) {
  if (!listEl) return;
  const atts = Array.isArray(entity?.attachments) ? entity.attachments : [];
  if (!atts.length) {
    listEl.innerHTML = `<li class="attachments-empty">Aucun document joint pour le moment.</li>`;
    return;
  }
  listEl.innerHTML = atts.map((att) => {
    const view = attachmentUrl(kind, entity.id, att, { admin: true });
    const download = attachmentUrl(kind, entity.id, att, { admin: true, download: true });
    const isPdf = att.ext === "pdf";
    return `
      <li class="attachment-item" data-att-id="${escapeHtml(att.id)}">
        <span class="attachment-icon" aria-hidden="true">${isPdf ? "📄" : "🖼️"}</span>
        <span class="attachment-name">${escapeHtml(att.name)}</span>
        <span class="attachment-item-actions">
          <button type="button" class="ghost-btn" data-att-view="${escapeHtml(att.id)}" data-att-url="${escapeHtml(view)}" data-att-pdf="${isPdf ? "1" : "0"}" data-att-title="${escapeHtml(att.name)}">Voir</button>
          <a class="ghost-btn" href="${escapeHtml(download)}">Télécharger</a>
          <button type="button" class="ghost-btn" data-att-replace="${escapeHtml(att.id)}">Remplacer</button>
          <button type="button" class="ghost-btn danger" data-att-delete="${escapeHtml(att.id)}">Supprimer</button>
        </span>
      </li>`;
  }).join("");
}

function normalizeHeader(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");
}

// Le bon de commande n'a plus de colonnes imposées (désignation/CIP/tarif/colisage...).
// Ces alias ne servent plus qu'à deviner quelle colonne du fichier est le colisage
// minimum de commande (suggestion pré-cochée, modifiable par l'admin) et à repérer
// si la première ligne d'un fichier est une ligne d'en-tête. Toutes les colonnes du
// fichier importé sont conservées telles quelles, quel que soit leur nom.
const TEMPLATE_HEADER_ALIASES = {
  designation: [
    "designation", "desig", "libelle", "article", "articles", "produit", "produits",
    "description", "nom", "intitule", "reference", "ref"
  ],
  cip: ["cip", "codecip", "cip7", "cip13", "code", "codeean", "ean", "ean13", "gencode"],
  tarif: [
    "tarif", "tarifunitaire", "prix", "prixunitaire", "prixht", "tarifht", "pvc",
    "pu", "punitaire", "montant", "prixpublic"
  ],
  colisage: [
    "colisage", "conditionnement", "colis", "parcolis", "uvc", "pcb", "colisageminimum",
    "colisageminimumdecommande", "colisagemini"
  ],
  dlc: ["dlc", "peremption", "dateperemption", "datelimiteconsommation", "datelimiteutilisation", "dluo"]
};

// Excel stocke les dates comme un simple numéro de jours depuis le 30/12/1899. Quand un
// fichier importé a une colonne DLC (ou "date de péremption"...), ce numéro apparaissait
// tel quel (ex. "46485.5") au lieu d'une vraie date. On le reconvertit en date lisible.
function excelSerialToFrDate(value) {
  const num = Number(String(value ?? "").trim().replace(",", "."));
  if (!Number.isFinite(num) || num < 20000 || num > 60000) return null;
  const date = new Date(Math.round((num - 25569) * 86400 * 1000));
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric" });
}

function findTemplateColumn(headers, kind) {
  const aliases = TEMPLATE_HEADER_ALIASES[kind] || [];
  // 1) correspondance exacte du titre nettoyé
  let index = headers.findIndex((header) => aliases.includes(header));
  if (index !== -1) return index;
  // 2) sinon, titre contenant un des mots-clés (ex: "Colisage minimum de commande")
  index = headers.findIndex((header) => aliases.some((alias) => header.includes(alias)));
  return index;
}

// Règle stricte et définitive : un nombre importé (prix, tarif...) ne doit
// JAMAIS afficher plus de 2 décimales. Excel renvoie parfois des nombres
// "cassés" par l'arithmétique flottante (ex: 22.965300000000003 au lieu de
// 22.97, ou un prix saisi à 3 décimales comme 15.326) : on arrondit toujours
// à 2 décimales ici, au moment de l'import, avant toute sauvegarde. Les
// entiers (CIP, EAN, colisage) ne sont pas affectés (Number.isInteger reste
// vrai après l'arrondi). Ne jamais retirer cet arrondi (incident du
// 15/10/2026 : opération ORAL-B importée avec des prix à 4+ décimales).
function cleanTemplateCell(value) {
  if (value === null || value === undefined) return "";
  if (typeof value === "number" && Number.isFinite(value)) {
    const rounded = Math.round(value * 100) / 100;
    return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2);
  }
  return String(value).replace(/\s+/g, " ").trim();
}

function formatTemplateTarif(value) {
  if (value === null || value === undefined || value === "") return "";
  if (typeof value === "number" && Number.isFinite(value)) {
    return `${value.toLocaleString("fr-FR", {
      minimumFractionDigits: value % 1 ? 2 : 0,
      maximumFractionDigits: 2
    })} \u20ac`;
  }
  const clean = cleanTemplateCell(value);
  if (!clean) return "";
  return clean.replace(".", ",").replace(/\s*\u20ac?$/, " \u20ac").trim();
}

function isIgnoredTemplateLine(text) {
  const header = normalizeHeader(text);
  return !header
    || [
      "designation", "desig", "libelle", "article", "produit", "produits", "tarif",
      "tarifunitaire", "cip", "colisage", "colisagepresentoir", "presentoir", "commandes", "quantite", "quantites"
    ].includes(header)
    || /^(total|soustotal|bondecommande|commande|precommande)$/.test(header);
}

function looksLikeHeaderRow(headers) {
  const score = ["designation", "cip", "tarif", "colisage"]
    .reduce((total, kind) => total + (findTemplateColumn(headers, kind) !== -1 ? 1 : 0), 0);
  return score >= 2 || (findTemplateColumn(headers, "designation") !== -1 && score >= 1);
}

// Construit un template \u00e0 colonnes 100% libres \u00e0 partir d'une ligne d'en-t\u00eate (les
// noms de colonnes du fichier, conserv\u00e9s tels quels et dans l'ordre) et des lignes
// de donn\u00e9es qui suivent. Toutes les colonnes du fichier sont gard\u00e9es, quel que
// soit leur nom \u2014 on ne se limite plus \u00e0 une liste connue.
function buildFreeColumnsTemplate(headerRow, dataRows) {
  const seenNames = new Map();
  const columns = headerRow.map((cell, index) => {
    const label = cleanTemplateCell(cell) || `Colonne ${index + 1}`;
    const count = seenNames.get(label) || 0;
    seenNames.set(label, count + 1);
    return count === 0 ? label : `${label} (${count + 1})`;
  });

  const normalizedColumnsForDlc = columns.map(normalizeHeader);
  const isDlcColumn = normalizedColumnsForDlc.map((header) =>
    TEMPLATE_HEADER_ALIASES.dlc.some((alias) => header.includes(alias))
  );

  const rows = dataRows
    .map((row, index) => {
      const values = {};
      columns.forEach((column, columnIndex) => {
        const cell = cleanTemplateCell(row[columnIndex]);
        values[column] = isDlcColumn[columnIndex] ? (excelSerialToFrDate(cell) || cell) : cell;
      });
      return { id: `line-${Date.now()}-${index}`, values };
    })
    .filter((row) => {
      const joined = Object.values(row.values).filter(Boolean).join(" ");
      return joined && !isIgnoredTemplateLine(joined);
    });

  const normalizedColumns = columns.map(normalizeHeader);
  const colisageIndex = findTemplateColumn(normalizedColumns, "colisage");
  const colisageColumn = colisageIndex !== -1 ? columns[colisageIndex] : null;

  return { columns, colisageColumn, rows };
}

// Filet de s\u00e9curit\u00e9 quand aucune ligne d'en-t\u00eate n'a pu \u00eatre rep\u00e9r\u00e9e (ex. texte PDF
// mal structur\u00e9) : on essaie de deviner d\u00e9signation / CIP / tarif ligne par ligne.
// Produit quand m\u00eame la forme g\u00e9n\u00e9rique {columns, colisageColumn, rows}.
function inferTemplateRows(rows) {
  const priceRegex = /(?:\d+[,.]\d{1,2}\s*\u20ac?|\d+\s*\u20ac)/;
  const cipRegex = /\b(?:\d[\s.-]*){7,14}\b/;
  const columns = ["D\u00e9signation", "CIP", "Tarif", "Colisage minimum de commande"];

  const dataRows = rows
    .map((row, index) => {
      const cells = row.map(cleanTemplateCell);
      const joined = cells.filter(Boolean).join(" ");
      if (isIgnoredTemplateLine(joined)) return null;

      const cipMatch = joined.match(cipRegex);
      const priceIndex = cells.findIndex((cell) => priceRegex.test(cell));
      const designationCell = cells.find((cell, cellIndex) => {
        if (!cell || cellIndex === priceIndex) return false;
        if (cipMatch && cell.replace(/\D/g, "") === cipMatch[0].replace(/\D/g, "")) return false;
        if (priceRegex.test(cell)) return false;
        return /[a-zA-Z]/.test(cell.normalize("NFD").replace(/[\u0300-\u036f]/g, "")) && !isIgnoredTemplateLine(cell);
      });
      const designation = cleanTemplateCell(designationCell || cells.find(Boolean));

      if (!designation || isIgnoredTemplateLine(designation)) return null;

      return {
        id: `line-${Date.now()}-${index}`,
        values: {
          "D\u00e9signation": designation,
          "CIP": cipMatch ? cipMatch[0].replace(/\D/g, "") : "",
          "Tarif": priceIndex !== -1 ? formatTemplateTarif(cells[priceIndex]) : "",
          "Colisage minimum de commande": ""
        }
      };
    })
    .filter(Boolean);

  return { columns, colisageColumn: "Colisage minimum de commande", rows: dataRows };
}

// Point d'entrée du parsing : garde TOUTES les colonnes du fichier importé (Excel,
// CSV/TSV ou texte extrait d'un PDF), quel que soit leur nom ou leur ordre. Renvoie
// { columns, colisageColumn, rows } — colisageColumn n'est qu'une SUGGESTION, à
// confirmer par l'admin dans l'étape d'aperçu avant enregistrement.
function normalizeTemplateRows(rows) {
  const cleanRows = rows
    .map((row) => Array.isArray(row) ? row : [])
    .filter((row) => row.some((cell) => cleanTemplateCell(cell)));
  if (!cleanRows.length) return emptyOrderTemplate();

  const headerIndex = cleanRows.findIndex((row) => looksLikeHeaderRow(row.map(normalizeHeader)));
  if (headerIndex === -1) {
    const inferred = inferTemplateRows(cleanRows);
    if (inferred.rows.length) return inferred;
    throw new Error("Aucune ligne produit exploitable n'a été trouvée.");
  }

  const dataRows = cleanRows.slice(headerIndex + 1);
  const result = buildFreeColumnsTemplate(cleanRows[headerIndex], dataRows);
  if (result.rows.length) return result;

  const inferred = inferTemplateRows(dataRows);
  if (inferred.rows.length) return inferred;
  throw new Error("Aucune ligne produit exploitable n'a été trouvée.");
}

function parseDelimited(text) {
  const delimiter = text.includes(";") ? ";" : text.includes("\t") ? "\t" : ",";
  return text
    .split(/\r?\n/)
    .filter((line) => line.trim())
    .map((line) => line.split(delimiter).map((cell) => cell.trim().replace(/^"|"$/g, "")));
}

function parsePdfOrderText(text) {
  const rows = [["Désignation", "CIP", "Tarif", "Colisage minimum de commande", "Colisage pour présentoir"]];
  const seen = new Set();

  function cleanDesignation(value) {
    return String(value || "")
      .replace(/\b(BON DE COMMANDE|Pharmacie|Cachet|Signature|Bon pour accord)\b/gi, " ")
      .replace(/\b(Produits?|Produit|Désignation|Designation|Libellé|Libelle|Référence|Reference)\b/gi, " ")
      .replace(/\b(Code|CIP|EAN|EAN 13|Prix|Tarif|PU|P\.U\.|Montant|Colisage|Commande|Quantité|Quantite|Qté|Qte)\b/gi, " ")
      .replace(/\s+/g, " ")
      .replace(/^[\s:;,\-/]+|[\s:;,\-/]+$/g, "")
      .trim();
  }

  function addRow(designation, cip = "", tarif = "", colisage = "", colisagePresentoir = "") {
    const cleanName = cleanDesignation(designation);
    const cleanCip = String(cip || "").replace(/\D/g, "");
    const cleanTarif = String(tarif || "").replace(".", ",").replace(/\s*\u20ac?$/, " \u20ac").trim();
    const cleanColisage = String(colisage || "").trim();
    const cleanColisagePresentoir = String(colisagePresentoir || "").trim();
    const key = `${cleanName.toLowerCase()}|${cleanCip}|${cleanTarif}`;

    if (!cleanName || !cleanTarif || seen.has(key)) return;
    seen.add(key);
    rows.push([cleanName, cleanCip, cleanTarif, cleanColisage, cleanColisagePresentoir]);
  }

  function parseProductLine(line) {
    let working = String(line || "").replace(/\s+/g, " ").trim();
    if (!working || !/\d+[,.]\d{2}/.test(working)) return;
    if (/^(produits?|prix|tarif|colisage|commande|quantité|quantite|code|cip|ean)\b/i.test(working)) return;

    const priceMatch = working.match(/(\d+[,.]\d{2})\s*(?:\u20ac|eur)?/i);
    if (!priceMatch) return;
    const tarif = `${priceMatch[1].replace(".", ",")} \u20ac`;
    working = `${working.slice(0, priceMatch.index)} ${working.slice(priceMatch.index + priceMatch[0].length)}`.trim();

    let cip = "";
    const barcodeMatch = working.match(/(?:\d[\s-]*){13}/);
    if (barcodeMatch) {
      cip = barcodeMatch[0].replace(/\D/g, "");
      working = `${working.slice(0, barcodeMatch.index)} ${working.slice(barcodeMatch.index + barcodeMatch[0].length)}`.trim();
    }

    let colisage = "";
    const trailingColisage = working.match(/\s(\d{1,4})$/);
    if (trailingColisage && !/[A-Za-z]\d+$/.test(working.replace(/\s(\d{1,4})$/, "").normalize("NFD").replace(/[\u0300-\u036f]/g, ""))) {
      colisage = trailingColisage[1];
      working = working.replace(/\s\d{1,4}$/, "").trim();
    }

    addRow(working, cip, tarif, colisage);
  }

  String(text || "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .forEach(parseProductLine);

  if (rows.length === 1) {
    const compact = String(text || "")
      .replace(/\s+/g, " ")
      .replace(/TARIF HORS LIVRAISON.*?Quantités commandées/i, " ")
      .trim();
    const genericMatches = compact.matchAll(/([\p{L}0-9'().,/\-+& ]{2,}?)\s+((?:\d[\s-]*){13})?\s*(\d+[,.]\d{2})\s*(?:€|eur)?\s*(\d{1,4})?(?=\s+[\p{L}0-9'().,/\-+& ]{2,}?\s+(?:(?:\d[\s-]*){13}\s*)?\d+[,.]\d{2}|\s*$)/giu);

    for (const match of genericMatches) {
      addRow(match[1], match[2] || "", `${match[3]} \u20ac`, match[4] || "");
    }
  }

  if (rows.length === 1) {
    throw new Error("PDF lu, mais aucune ligne produit exploitable n'a été trouvée.");
  }

  return normalizeTemplateRows(rows);
}

async function parsePdfFile(file) {
  if (!globalThis.pdfjsLib) {
    throw new Error("Le module PDF n'est pas encore chargé. Réessayez dans quelques secondes.");
  }

  const buffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: buffer, disableWorker: true }).promise;
  let text = "";

  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
    const page = await pdf.getPage(pageNumber);
    const content = await page.getTextContent();
    const lines = new Map();

    content.items.forEach((item) => {
      const value = String(item.str || "").trim();
      if (!value) return;
      const x = Math.round(item.transform[4]);
      const y = Math.round(item.transform[5] / 3) * 3;
      const line = lines.get(y) || [];
      line.push({ x, value });
      lines.set(y, line);
    });

    text += "\n" + [...lines.entries()]
      .sort((a, b) => b[0] - a[0])
      .map(([, line]) => line.sort((a, b) => a.x - b.x).map((item) => item.value).join(" "))
      .join("\n");
  }

  return parsePdfOrderText(text);
}

async function parseOrderFile(file) {
  if (/\.pdf$/i.test(file.name)) {
    return parsePdfFile(file);
  }

  if (globalThis.XLSX && /\.(xlsx|xls)$/i.test(file.name)) {
    const buffer = await file.arrayBuffer();
    const workbook = XLSX.read(buffer, { type: "array" });
    const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
    return normalizeTemplateRows(XLSX.utils.sheet_to_json(firstSheet, { header: 1, defval: "" }));
  }

  const text = await file.text();
  return normalizeTemplateRows(parseDelimited(text));
}

function completedResponseOperationDateLabel(campaign, response) {
  const period = Array.isArray(campaign?.periods)
    ? campaign.periods.find((item) => item.id === response?.periodId)
    : null;
  if (period?.startDate) return formatDateFr(period.startDate);
  const rawDate = String(response?.createdAt || "").split(" ")[0];
  return rawDate || "une date antérieure";
}

function campaignCard(campaign, target) {
  const count = (campaign.template?.rows || []).length;
  const isAdmin = target === "admin";
  const completedResponse = !isAdmin ? pharmacyCampaignResponses[campaign.id] : null;
  const isCompleted = Boolean(completedResponse);
  const imageMarkup = [campaign.imageData, campaign.imageData2]
    .filter(Boolean)
    .map((imageData, index) => `<a class="campaign-card-image" href="${resolveBatDocumentUrl(imageData)}" data-preview-image title="Voir la photo ${index + 1}"><img src="${resolveBatDocumentUrl(imageData)}" alt="Image ${index + 1} ${escapeHtml(campaign.title)}"></a>`)
    .join("");
  const isOpenNow = isAdmin || campaignIsOpenForPharmacy(campaign);
  const isEffectivelyClosed = campaignIsEffectivelyClosed(campaign);
  const statusLabel = isEffectivelyClosed
    ? "Clôturée"
    : (campaign.draft ? "Brouillon" : (isOpenNow ? (campaign.type || "Commande") : "Précommande à venir"));
  // Une réponse "complétée" n'est en réalité rattachable à MAINTENANT que s'il y a une
  // période active. Si la campagne a des périodes mais qu'aucune n'est en cours (ex :
  // opération relancée, nouvelle période pas encore commencée), la réponse affichée est
  // celle d'un tour précédent : on le dit clairement au lieu de faire croire qu'elle
  // répond déjà à la nouvelle opération.
  const isStaleCompletedResponse = isCompleted
    && Array.isArray(campaign.periods) && campaign.periods.length > 0
    && !currentPeriod(campaign);
  const displayStatusLabel = (isCompleted && !isStaleCompletedResponse) ? "Réalisée" : statusLabel;
  const summary = campaignResponseSummary(completedResponse);
  const completedDate = completedResponse?.updatedAt
    ? `Modifiée le ${escapeHtml(completedResponse.updatedAt)}`
    : `Réalisée le ${escapeHtml(completedResponse?.createdAt || "")}`;
  const doneSummaryTitle = isStaleCompletedResponse
    ? `Réponse pour l'opération du ${completedResponseOperationDateLabel(campaign, completedResponse)}`
    : "Réponse déjà envoyée";
  const cardAction = !isAdmin && !isCompleted && isOpenNow
    ? `data-form-campaign="${escapeHtml(campaign.id)}" role="button" tabindex="0"`
    : "";
  const activePeriod = currentPeriod(campaign);
  const upcomingPeriods = futurePeriods(campaign);
  const periodInfoMarkup = !isAdmin && Array.isArray(campaign.periods) && campaign.periods.length
    ? `
      ${activePeriod?.endDate ? `<p class="period-closing-info">Clôture précommande le <strong>${escapeHtml(formatDateFr(activePeriod.endDate))}</strong></p>` : ""}
      ${upcomingPeriods.length ? `
        <div class="next-periods-block">
          <strong>Prochaine${upcomingPeriods.length > 1 ? "s" : ""} précommande${upcomingPeriods.length > 1 ? "s" : ""} programmée${upcomingPeriods.length > 1 ? "s" : ""} :</strong>
          <ul>${upcomingPeriods.map((period) => `<li>Du ${escapeHtml(formatDateFr(period.startDate))} au ${escapeHtml(formatDateFr(period.endDate) || "date de clôture à définir")}</li>`).join("")}</ul>
        </div>
      ` : ""}
    `
    : "";
  const deliveryDateMarkup = campaign.deliveryDate
    ? `<p class="delivery-date-info">Livraison prévisionnelle le <strong>${escapeHtml(formatDateFr(campaign.deliveryDate))}</strong></p>`
    : "";
  return `
    <article class="campaign-card ${isCompleted ? "completed" : ""} ${cardAction ? "clickable" : ""}" ${cardAction}>
      ${imageMarkup}
      <div>
        <div class="campaign-card-top">
          <span class="campaign-type ${isEffectivelyClosed ? "closed" : ""} ${campaign.draft ? "draft" : ""}">${escapeHtml(displayStatusLabel)}</span>
          ${isAdmin ? `<button class="delete-campaign-btn" type="button" title="Supprimer la campagne" aria-label="Supprimer ${escapeHtml(campaign.title)}" data-delete-campaign="${escapeHtml(campaign.id)}">&#128465;</button>` : ""}
        </div>
        <h3>${escapeHtml(campaign.title)}</h3>
        ${isAdmin ? `<p class="campaign-direct-link"><a href="${escapeHtml(`${window.location.origin}${window.location.pathname}?operation=${slugify(campaign.title)}`)}" target="_blank" rel="noopener">${escapeHtml(`${window.location.origin}${window.location.pathname}?operation=${slugify(campaign.title)}`)}</a></p>` : ""}
        <p>${escapeHtml(campaign.description || campaign.pharmacyMessage || "")}</p>
        ${deliveryDateMarkup}
        ${periodInfoMarkup}
        ${isCompleted ? `<div class="campaign-done-summary"><strong>${escapeHtml(doneSummaryTitle)}</strong><span>${escapeHtml(summary)}</span></div>` : ""}
      </div>
      <div class="campaign-foot">
        <span>${isCompleted ? completedDate : `${count} ligne${count > 1 ? "s" : ""}`}</span>
        <div class="campaign-actions">
          ${isAdmin && (campaign.opcoRef || campaign.laboRef) ? `<button class="ghost-btn" type="button" data-opco-tools="${escapeHtml(campaign.id)}">Prix / transmission</button>` : ""}
          ${isAdmin && campaign.draft ? `<button class="primary-btn" type="button" data-publish-campaign="${escapeHtml(campaign.id)}">Publier</button>` : ""}
          ${isAdmin && !campaign.draft && !isEffectivelyClosed ? `<button class="ghost-btn" type="button" data-remind-campaign="${escapeHtml(campaign.id)}">Relancer les non-répondants</button>` : ""}
          ${isAdmin && !campaign.draft
            ? (isEffectivelyClosed
              ? `<button class="primary-btn" type="button" data-relaunch-campaign="${escapeHtml(campaign.id)}">Relancer</button>`
              : `<button class="ghost-btn" type="button" data-toggle-closed-campaign="${escapeHtml(campaign.id)}">Clôturer</button>`)
            : ""}
          ${isCompleted
            ? `<button class="primary-btn" type="button" data-form-campaign="${escapeHtml(campaign.id)}">Modifier ma commande</button>`
            : (isOpenNow
              ? `<button class="primary-btn" type="button" data-${target}-campaign="${escapeHtml(campaign.id)}">
                  ${target === "admin" ? "Voir le suivi" : "Remplir"}
                </button>`
              : "")}
        </div>
      </div>
    </article>
  `;
}

function pollQuestionList(poll) {
  if (Array.isArray(poll.questions) && poll.questions.length) {
    return poll.questions.map((item, index) => ({
      id: item.id || `question-${index + 1}`,
      label: item.label || poll.question,
      type: ["choix_unique", "choix_multiple", "texte_libre"].includes(item.type) ? item.type : "choix_unique",
      options: Array.isArray(item.options) ? item.options : [],
      required: Boolean(item.required),
      inputType: item.inputType,
      showIf: (item.showIf && item.showIf.questionId && Array.isArray(item.showIf.values)) ? item.showIf : null,
      hideIf: (item.hideIf && item.hideIf.questionId && Array.isArray(item.hideIf.values)) ? item.hideIf : null
    }));
  }
  return [{ id: "main", label: poll.question, type: "choix_unique", options: poll.options || [] }];
}

function formatPollAnswerValue(value) {
  if (Array.isArray(value)) return value.length ? value.join(", ") : "—";
  return value || "—";
}

function pollAnswersToText(poll, answers) {
  const list = pollQuestionList(poll);
  if (!answers) return "";
  if (list.length <= 1) return formatPollAnswerValue(answers[list[0]?.id]);
  return list.map((question) => `${question.label} : ${formatPollAnswerValue(answers[question.id])}`).join(" | ");
}

function getPollLocalAnswers(poll) {
  const raw = currentPharmacy ? pharmacyPollAnswers[poll.id] : localAnsweredPolls()[poll.id];
  if (raw === undefined || raw === null || raw === "") return null;
  if (typeof raw === "object") return raw;
  const list = pollQuestionList(poll);
  return { [list[0]?.id || "main"]: raw };
}

function buildPollAnswersPreviewMarkup(questionList, showQuestionLabels, localAnswers) {
  return questionList.map((question) => {
    const answerValue = localAnswers?.[question.id];
    if (question.type === "texte_libre") {
      return `
        <div class="inline-poll-question">
          ${showQuestionLabels ? `<div class="inline-poll-question-label">${escapeHtml(question.label)}</div>` : ""}
          <div class="whatsapp-poll-freetext-answer">${escapeHtml(answerValue || "Pas de r\u00e9ponse.")}</div>
        </div>
      `;
    }
    const selectedValues = Array.isArray(answerValue) ? answerValue : (answerValue ? [answerValue] : []);
    return `
      <div class="inline-poll-question">
        ${showQuestionLabels ? `<div class="inline-poll-question-label">${escapeHtml(question.label)}</div>` : ""}
        ${question.options.map((option) => `
          <div class="whatsapp-poll-option ${selectedValues.includes(option) ? "is-answered" : ""}">
            <span class="whatsapp-poll-circle" aria-hidden="true">${selectedValues.includes(option) ? "\u2713" : ""}</span>
            <span class="whatsapp-poll-label">${escapeHtml(option)}</span>
            <span class="whatsapp-poll-count">${selectedValues.includes(option) ? "\u2713" : "0"}</span>
            <span class="whatsapp-poll-bar" aria-hidden="true"></span>
          </div>
        `).join("")}
      </div>
    `;
  }).join("");
}

function isPresenceQuestionEl(questionEl) {
  const id = (questionEl.dataset.questionId || "").toLowerCase();
  const label = (questionEl.querySelector(".inline-poll-question-label")?.textContent || "").toLowerCase();
  return id.includes("presence") || label.includes("presence") || label.includes("présence") || id.includes("présence");
}

function isMealQuestionEl(questionEl) {
  const id = (questionEl.dataset.questionId || "").toLowerCase();
  const label = (questionEl.querySelector(".inline-poll-question-label")?.textContent || "").toLowerCase();
  return id.includes("plat") || id.includes("repas") || id.includes("menu")
    || label.includes("plat") || label.includes("repas") || label.includes("menu");
}

function isAbsenceAnswerValue(value) {
  return /\bnon\b/i.test(value || "");
}

// Si la personne répond qu'elle n'est pas présente, on grise la question du repas :
// elle n'a plus à y répondre (et sa réponse est effacée si elle en avait déjà choisi une).
function applyPollConditionalLogic(inlineForm) {
  const questionEls = Array.from(inlineForm.querySelectorAll(".inline-poll-question[data-question-id]"));
  const presenceEl = questionEls.find(isPresenceQuestionEl);
  const mealEls = questionEls.filter(isMealQuestionEl);
  if (presenceEl && mealEls.length) {
    const checkedInput = presenceEl.querySelector("input:checked");
    const isAbsent = Boolean(checkedInput) && isAbsenceAnswerValue(checkedInput.value);
    mealEls.forEach((mealEl) => {
      mealEl.classList.toggle("inline-poll-question-disabled", isAbsent);
      mealEl.querySelectorAll("input, textarea").forEach((input) => {
        input.disabled = isAbsent;
        if (isAbsent) {
          if (input.type === "radio" || input.type === "checkbox") input.checked = false;
          else input.value = "";
          input.removeAttribute("required");
        }
      });
    });
  }

  // Questions à condition générique (data-show-if) : n'affichées que si la question
  // référencée a reçu une réponse parmi les valeurs attendues.
  questionEls.forEach((questionEl) => {
    const raw = questionEl.dataset.showIf;
    if (!raw) return;
    let showIf;
    try {
      showIf = JSON.parse(raw);
    } catch {
      return;
    }
    const values = Array.isArray(showIf?.values) ? showIf.values : [];
    const refCheckedRadio = inlineForm.querySelector(`input[type="radio"][data-question-id="${CSS.escape(showIf.questionId)}"]:checked`);
    let shouldShow = false;
    if (refCheckedRadio) {
      shouldShow = values.includes(refCheckedRadio.value);
    } else {
      const refCheckedBoxes = Array.from(inlineForm.querySelectorAll(`input[type="checkbox"][data-question-id="${CSS.escape(showIf.questionId)}"]:checked`)).map((input) => input.value);
      shouldShow = refCheckedBoxes.some((value) => values.includes(value));
    }
    questionEl.classList.toggle("inline-poll-question-disabled", !shouldShow);
    questionEl.classList.toggle("inline-poll-question-hidden", !shouldShow);
    questionEl.querySelectorAll("input, textarea").forEach((input) => {
      input.disabled = !shouldShow;
      if (!shouldShow) {
        if (input.type === "radio" || input.type === "checkbox") input.checked = false;
        else input.value = "";
        input.removeAttribute("required");
      }
    });
  });

  // Questions à condition inverse (data-hide-if) : affichées par défaut, et
  // masquées seulement si la question référencée a reçu une des valeurs indiquées.
  questionEls.forEach((questionEl) => {
    const raw = questionEl.dataset.hideIf;
    if (!raw) return;
    let hideIf;
    try {
      hideIf = JSON.parse(raw);
    } catch {
      return;
    }
    const values = Array.isArray(hideIf?.values) ? hideIf.values : [];
    const refCheckedRadio = inlineForm.querySelector(`input[type="radio"][data-question-id="${CSS.escape(hideIf.questionId)}"]:checked`);
    let shouldHide = false;
    if (refCheckedRadio) {
      shouldHide = values.includes(refCheckedRadio.value);
    } else {
      const refCheckedBoxes = Array.from(inlineForm.querySelectorAll(`input[type="checkbox"][data-question-id="${CSS.escape(hideIf.questionId)}"]:checked`)).map((input) => input.value);
      shouldHide = refCheckedBoxes.some((value) => values.includes(value));
    }
    questionEl.classList.toggle("inline-poll-question-disabled", shouldHide);
    questionEl.classList.toggle("inline-poll-question-hidden", shouldHide);
    questionEl.querySelectorAll("input, textarea").forEach((input) => {
      input.disabled = shouldHide;
      if (shouldHide) {
        if (input.type === "radio" || input.type === "checkbox") input.checked = false;
        else input.value = "";
        input.removeAttribute("required");
      }
    });
  });
}

function buildPollQuestionsFormMarkup(questionList, showQuestionLabels, prefill = null) {
  return questionList.map((question) => {
    const prefillValue = prefill ? prefill[question.id] : undefined;
    let controlsMarkup;
    if (question.inputType === "email" || question.inputType === "text") {
      const prefillText = typeof prefillValue === "string" ? prefillValue : "";
      controlsMarkup = `<input class="inline-poll-textanswer" type="${question.inputType}" data-question-id="${escapeHtml(question.id)}" aria-label="${escapeHtml(question.label)}" value="${escapeHtml(prefillText)}" required>`;
    } else if (question.type === "texte_libre") {
      const prefillText = typeof prefillValue === "string" ? prefillValue : "";
      controlsMarkup = `
        <textarea class="inline-poll-textanswer" data-question-id="${escapeHtml(question.id)}" rows="3" placeholder="Votre r\u00e9ponse"${question.required ? " required" : ""}>${escapeHtml(prefillText)}</textarea>
      `;
    } else {
      const inputType = question.type === "choix_multiple" ? "checkbox" : "radio";
      const prefillSelected = Array.isArray(prefillValue) ? prefillValue : (prefillValue != null ? [prefillValue] : []);
      controlsMarkup = `
        <div class="whatsapp-poll-options inline-poll-options">
          ${question.options.map((option, index) => `
            <label class="whatsapp-poll-option inline-whatsapp-option">
              <input type="${inputType}" name="inlinePollAnswer-${escapeHtml(question.id)}" data-question-id="${escapeHtml(question.id)}" value="${escapeHtml(option)}" ${prefillSelected.includes(option) ? "checked" : ""} ${inputType === "radio" && index === 0 ? "required" : ""}>
              <span class="whatsapp-poll-circle" aria-hidden="true"></span>
              <span class="whatsapp-poll-label">${escapeHtml(option)}</span>
              <span class="whatsapp-poll-count">0</span>
              <span class="whatsapp-poll-bar" aria-hidden="true"></span>
            </label>
          `).join("")}
        </div>
      `;
    }
    const hiddenByDefault = Boolean(question.showIf);
    return `
      <div class="inline-poll-question${hiddenByDefault ? " inline-poll-question-disabled inline-poll-question-hidden" : ""}" data-question-id="${escapeHtml(question.id)}"${question.showIf ? ` data-show-if="${escapeHtml(JSON.stringify(question.showIf))}"` : ""}${question.hideIf ? ` data-hide-if="${escapeHtml(JSON.stringify(question.hideIf))}"` : ""}>
        ${showQuestionLabels ? `<div class="inline-poll-question-label">${escapeHtml(question.label)}${question.required ? " *" : ""}${question.type === "choix_multiple" ? ' <span class="poll-chart-type-tag">plusieurs r\u00e9ponses possibles</span>' : ""}</div>` : ""}
        ${controlsMarkup}
      </div>
    `;
  }).join("");
}

function pollCard(poll, target) {
  const isAdmin = target === "admin";
  const questionList = pollQuestionList(poll);
  const optionCount = questionList.reduce((sum, item) => sum + item.options.length, 0);
  const responseCount = isAdmin ? (pollResponseCounts[poll.id] || 0) : optionCount;
  const localAnswers = !isAdmin ? getPollLocalAnswers(poll) : null;
  const showQuestionLabels = questionList.length > 1
    || questionList.some((question) => String(question.label || "").trim() !== String(poll.question || "").trim());

  // Mode "modification" : la pharmacie a déjà répondu et a cliqué sur
  // « Modifier ma réponse » — on réaffiche le formulaire pré-rempli.
  const previousBluefilesAnswer = poll.id === "licences-bluefiles-comptes"
    ? localAnswers?.["licences-souhaitees-nom-prenom-et-adresse-e-mail"]
    : null;
  const isEditing = !isAdmin && pollsBeingEdited.has(poll.id);
  const prefill = isEditing ? localAnswers : null;
  const optionsPreview = buildPollAnswersPreviewMarkup(questionList, showQuestionLabels, localAnswers);
  const inlineQuestions = buildPollQuestionsFormMarkup(questionList, showQuestionLabels, prefill);
  const prefillFreeText = isEditing && currentPharmacy ? (pharmacyPollFreeText[poll.id] || "") : "";
  const inlineFreeText = poll.freeTextLabel ? `
    <label class="inline-poll-free-label" for="inlineFreeText-${escapeHtml(poll.id)}">${escapeHtml(poll.freeTextLabel)}</label>
    <textarea id="inlineFreeText-${escapeHtml(poll.id)}" name="inlinePollFreeText" rows="3" ${poll.freeTextRequired ? "required" : ""}>${escapeHtml(prefillFreeText)}</textarea>
  ` : "";
  const pollImage = poll.imageData
    ? `<a class="whatsapp-poll-image-link" href="${poll.imageData}" data-preview-image title="Voir la photo du sondage"><img class="whatsapp-poll-image" src="${poll.imageData}" alt="Image ${escapeHtml(poll.question)}"></a>`
    : "";
  const adminPollImage = poll.imageData
    ? `<a class="campaign-card-image" href="${poll.imageData}" data-preview-image title="Voir la photo du sondage"><img src="${poll.imageData}" alt="Image ${escapeHtml(poll.question)}"></a>`
    : "";

  if (!isAdmin) {
    const introMarkup = explanatoryTextMarkup(poll.intro, "whatsapp-poll-intro");
    const attachmentMarkup = attachmentsGalleryMarkup("poll", poll);
    // Date de clôture visible par la pharmacie, même principe que
    // ".period-closing-info" pour les précommandes (26/10/2026) — seulement
    // si le sondage en a une (la plupart n'en ont pas et restent ouverts).
    const pollClosingInfoMarkup = poll.endDate
      ? `<p class="period-closing-info">Clôture du sondage le <strong>${escapeHtml(formatDateFr(poll.endDate))}</strong></p>`
      : "";
    return `
      <article class="whatsapp-poll-card ${localAnswers && !isEditing ? "answered" : "is-open"}">
        <div class="whatsapp-poll-head">
          ${pollImage}
          <div class="whatsapp-poll-title">${escapeHtml(poll.question)}</div>
        </div>
        ${pollClosingInfoMarkup}
        ${introMarkup}
        ${attachmentMarkup}
        ${previousBluefilesAnswer ? `<p class="whatsapp-poll-answered">Ancienne réponse : ${escapeHtml(previousBluefilesAnswer)}. Merci de compléter les trois licences.</p>` : ""}
        ${localAnswers && !isEditing ? `
          <div class="whatsapp-poll-options">
            ${optionsPreview}
          </div>
          <div class="whatsapp-poll-answered">Réponse enregistrée : ${escapeHtml(pollAnswersToText(poll, localAnswers))}</div>
          <div class="inline-poll-actions">
            <button class="ghost-btn" type="button" data-edit-poll="${escapeHtml(poll.id)}">${previousBluefilesAnswer ? "Compléter les 3 licences" : "Modifier ma réponse"}</button>
          </div>
        ` : `
          <form class="inline-poll-form" data-inline-poll-form="${escapeHtml(poll.id)}">
            <input type="hidden" name="inlinePollPharmacy" value="${escapeHtml(currentPharmacy?.name || "")}">
            ${inlineQuestions}
            ${inlineFreeText}
            <div class="inline-poll-actions">
              <button class="primary-btn" type="submit">${isEditing ? "Enregistrer la modification" : "Valider ma réponse"}</button>
              ${isEditing ? `<button class="ghost-btn" type="button" data-cancel-edit-poll="${escapeHtml(poll.id)}">Annuler</button>` : ""}
            </div>
            <p class="status-message inline-poll-message" role="status"></p>
          </form>
        `}
      </article>
    `;
  }

  const pollStatusLabel = poll.draft
    ? "Brouillon"
    : (poll.category === "satisfaction" ? (poll.closed ? "Questionnaire de satisfaction clôturé" : "Questionnaire de satisfaction") : (poll.closed ? "Sondage clôturé" : "Sondage"));
  // Même affichage que les précommandes côté admin : la date de clôture doit
  // se voir directement dans la liste, pas seulement en ouvrant la fiche
  // d'édition (26/10/2026).
  const adminPollClosingInfoMarkup = poll.endDate
    ? `<p class="period-closing-info">Clôture le <strong>${escapeHtml(formatDateFr(poll.endDate))}</strong></p>`
    : "";
  return `
    <article class="campaign-card poll-card">
      ${adminPollImage}
      <div>
        <div class="campaign-card-top">
          <span class="campaign-type ${poll.closed ? "closed" : ""} ${poll.draft ? "draft" : ""}">${pollStatusLabel}</span>
          <button class="delete-campaign-btn" type="button" title="Supprimer le sondage" aria-label="Supprimer le sondage ${escapeHtml(poll.question)}" data-delete-poll="${escapeHtml(poll.id)}">&#128465;</button>
        </div>
        <h3>${escapeHtml(poll.question)}</h3>
        ${adminPollClosingInfoMarkup}
        <p>${escapeHtml(poll.freeTextLabel || "Réponse rapide en un clic.")}</p>
      </div>
      <div class="campaign-foot">
        <span>${responseCount} réponse${responseCount > 1 ? "s" : ""}</span>
        <div class="campaign-actions">
          ${isAdmin && poll.draft ? `<button class="primary-btn" type="button" data-publish-poll="${escapeHtml(poll.id)}">Publier</button>` : ""}
          ${isAdmin && !poll.draft && !poll.closed ? `<button class="ghost-btn" type="button" data-remind-poll="${escapeHtml(poll.id)}">Relancer les non-répondants</button>` : ""}
          ${isAdmin && !poll.draft ? `<button class="ghost-btn" type="button" data-toggle-closed-poll="${escapeHtml(poll.id)}">${poll.closed ? "Rouvrir" : "Clôturer"}</button>` : ""}
          ${!isAdmin || !poll.draft ? `<button class="primary-btn" type="button" data-${target}-poll="${escapeHtml(poll.id)}">
            ${isAdmin ? "Voir les résultats" : "Répondre"}
          </button>` : ""}
        </div>
      </div>
    </article>
  `;
}

function infoFormCard(infoForm, target) {
  const isAdmin = target === "admin";
  const responses = infoResponses.filter((response) => responseMatchesInfoForm(response, infoForm));
  const responseCount = pharmacyNamesForResponses(responses).length;
  const currentResponse = !isAdmin && currentPharmacy
    ? responses.find((response) => responseMatchesPharmacy(response, currentPharmacy))
    : null;
  const statusLabel = infoForm.draft ? "Brouillon" : (infoForm.closed ? "Clôturée" : "Fiche pharmacie");
  const actionAttr = isAdmin ? `data-admin-info="${escapeHtml(infoForm.id)}"` : `data-info-form="${escapeHtml(infoForm.id)}"`;

  return `
    <article class="campaign-card info-form-card ${currentResponse ? "completed" : ""} clickable" ${actionAttr} role="button" tabindex="0">
      <div>
        <div class="campaign-card-top">
          <span class="campaign-type ${infoForm.closed ? "closed" : ""} ${infoForm.draft ? "draft" : ""}">${statusLabel}</span>
          ${isAdmin ? `<button class="delete-campaign-btn" type="button" title="Supprimer la demande" aria-label="Supprimer ${escapeHtml(infoForm.title)}" data-delete-info="${escapeHtml(infoForm.id)}">&#128465;</button>` : ""}
        </div>
        <h3>${escapeHtml(infoForm.title)}</h3>
        <p>${escapeHtml(infoForm.intro || "Mettez à jour les informations de votre pharmacie.")}</p>
        ${currentResponse ? `<div class="campaign-done-summary"><strong>Fiche déjà transmise</strong><span>Vous pouvez la modifier si nécessaire.</span></div>` : ""}
      </div>
      <div class="campaign-foot">
        <strong>${isAdmin ? `${responseCount} réponse${responseCount > 1 ? "s" : ""}` : "Coordonnées, horaires, services"}</strong>
        <div class="campaign-actions">
          ${isAdmin && infoForm.draft ? `<button class="primary-btn" type="button" data-publish-info="${escapeHtml(infoForm.id)}">Publier</button>` : ""}
          ${isAdmin && !infoForm.draft ? `<button class="ghost-btn" type="button" data-toggle-closed-info="${escapeHtml(infoForm.id)}">${infoForm.closed ? "Rouvrir" : "Clôturer"}</button>` : ""}
          <button class="primary-btn" type="button" ${actionAttr}>${isAdmin ? "Voir le suivi" : (currentResponse ? "Modifier ma fiche" : "Remplir")}</button>
        </div>
      </div>
    </article>
  `;
}

function batValidationCard(document, target) {
  const isAdmin = target === "admin";
  const response = batResponseForDocument(document);
  const validationConfig = currentValidationConfig();
  const displayStatus = normalizeValidationStatus(response?.status);
  const actionAttr = isAdmin
    ? `data-admin-bat-document="${escapeHtml(document.id)}"`
    : `data-form-bat="${escapeHtml(document.id)}"`;
  return `
    <article class="campaign-card bat-card ${response ? "completed" : ""} clickable" ${actionAttr} role="button" tabindex="0">
      <div>
        <div class="campaign-card-top">
          <span class="campaign-type bat-type">Validation de précommande</span>
        </div>
        <h3>${escapeHtml(validationConfig.title)}</h3>
        <p>${escapeHtml(validationConfig.description)}</p>
        ${response ? `
          <div class="campaign-done-summary">
            <strong>${escapeHtml(displayStatus)}</strong>
            <span>${escapeHtml(response.comment || "Réponse enregistrée.")}</span>
          </div>
        ` : ""}
      </div>
      <div class="campaign-foot">
        <strong>${escapeHtml(document.pharmacyName)}</strong>
        <div class="campaign-actions">
          <button class="primary-btn" type="button" ${actionAttr}>${isAdmin ? "Voir le suivi" : (response ? "Modifier" : "Voir")}</button>
        </div>
      </div>
    </article>
  `;
}

// Carte "Attestation d'engagement" affichée dans la tuile fusionnée "Document
// en attente" (plus de tuile de menu séparée depuis le 13/10/2026).
function attestationCard() {
  const doc = currentAttestation?.document;
  if (!doc) return "";
  const response = currentAttestationResponse;
  return `
    <article class="campaign-card bat-card ${response ? "completed" : ""} clickable" data-open-attestation role="button" tabindex="0">
      <div>
        <div class="campaign-card-top">
          <span class="campaign-type bat-type">Attestation d'engagement</span>
        </div>
        <h3>${escapeHtml(currentAttestation.title || "Attestation d'engagement SOGUASPHAR 2027")}</h3>
        <p>${escapeHtml(String(currentAttestation.description || "").split(/\n{2,}/)[0] || "")}</p>
        ${response ? `
          <div class="campaign-done-summary">
            <strong>Signée le ${escapeHtml(response.signedAt || "")}</strong>
          </div>
        ` : ""}
      </div>
      <div class="campaign-foot">
        <strong>${escapeHtml(doc.pharmacyName || "")}</strong>
        <div class="campaign-actions">
          <button class="primary-btn" type="button" data-open-attestation>${response ? "Voir / modifier" : "Compléter et signer"}</button>
        </div>
      </div>
    </article>
  `;
}

function adminBatOverviewCard() {
  const documents = batDocumentsForActivePharmacies();
  const unmatched = unmatchedValidationDocuments();
  const answered = documents.filter((document) => batResponseForDocument(document));
  const corrections = documents.filter((document) => normalizeValidationStatus(batResponseForDocument(document)?.status) === "Correction demandée");
  const validationConfig = currentValidationConfig();

  const statusLabel = validationConfig.draft ? "Brouillon" : (validationConfig.archived ? "Validation archivée" : "Validation");
  return `
    <article class="campaign-card bat-card clickable" data-admin-bat-overview role="button" tabindex="0">
      <div>
        <div class="campaign-card-top">
          <span class="campaign-type ${validationConfig.archived ? "closed" : ""} ${validationConfig.draft ? "draft" : ""}">${statusLabel}</span>
          <button class="delete-campaign-btn" type="button" title="Supprimer la validation" aria-label="Supprimer la validation" data-delete-validation>&#128465;</button>
        </div>
        <h3>${escapeHtml(validationConfig.title)}</h3>
        <p>${escapeHtml(validationConfig.description)}</p>
      </div>
      <div class="campaign-foot">
        <strong>${batDocuments.length} document${batDocuments.length > 1 ? "s" : ""} importé${batDocuments.length > 1 ? "s" : ""}</strong>
        <div class="campaign-actions">
          ${corrections.length ? `<span class="request-badge">${corrections.length} correction${corrections.length > 1 ? "s" : ""}</span>` : ""}
          ${unmatched.length ? `<span class="request-badge">${unmatched.length} non reconnu${unmatched.length > 1 ? "s" : ""}</span>` : ""}
          ${validationConfig.draft ? `<button class="primary-btn" type="button" data-publish-validation>Publier</button>` : `<button class="ghost-btn" type="button" data-toggle-validation-archive>${validationConfig.archived ? "Rouvrir" : "Archiver"}</button>`}
          <button class="primary-btn" type="button" data-admin-bat-overview>Documents en attente validation</button>
        </div>
      </div>
    </article>
  `;
}

function attestationSummaryCard(campaign, responses) {
  const statusLabel = campaign.draft ? "Brouillon" : (campaign.archived ? "Archivée" : "Publiée");
  const totalCount = campaign.documents.length;
  const signedCount = (responses || []).length;
  return `
    <article class="campaign-card bat-card clickable" data-admin-attestation-overview role="button" tabindex="0">
      <div>
        <div class="campaign-card-top">
          <span class="campaign-type bat-type ${campaign.archived ? "closed" : ""} ${campaign.draft ? "draft" : ""}">${statusLabel}</span>
        </div>
        <h3>${escapeHtml(campaign.title || "Attestation d'engagement")}</h3>
        <p>${escapeHtml(campaign.description || "")}</p>
      </div>
      <div class="campaign-foot">
        <strong>${signedCount} / ${totalCount} pharmacie${totalCount > 1 ? "s" : ""} ont signé</strong>
        <div class="campaign-actions">
          <button class="primary-btn" type="button" data-admin-attestation-overview>Voir le détail</button>
        </div>
      </div>
    </article>
  `;
}

function showAdminSection(section) {
  stopAdminValidationAutoRefresh();
  activeAdminSection = section || "campaign-new";
  if (createPollMessage) createPollMessage.textContent = "";
  const sectionCopy = ADMIN_SECTIONS[activeAdminSection] || ADMIN_SECTIONS["campaign-new"];
  const validationConfig = currentValidationConfig();
  const activeGroup = adminGroupForSection(activeAdminSection);
  const activeState = adminStateForSection(activeAdminSection);
  const closedActions = showClosedCampaignsBtn?.closest(".closed-campaign-actions");
  const showCampaignList = activeGroup === "campaign" && activeState !== "new";
  const showPollList = activeGroup === "poll" && activeState !== "new";
  const isAttestationDetail = activeAdminSection === "attestation-main";
  const showInfoList = activeGroup === "document" && activeState !== "new" && !isAttestationDetail;
  const showPharmacies = activeAdminSection === "parametre";
  const showAttestation = isAttestationDetail;
  const showBatList = activeGroup === "document" && activeState !== "new" && !isAttestationDetail
    && validationConfig.exists
    && (activeState === "draft" ? validationConfig.draft
      : activeState === "archived" ? (!validationConfig.draft && validationConfig.archived)
      : (!validationConfig.draft && !validationConfig.archived));
  const showAttestationCardList = activeGroup === "document" && activeState !== "new" && !isAttestationDetail
    && Boolean(adminAttestationCampaign)
    && (activeState === "draft" ? adminAttestationCampaign.draft
      : activeState === "archived" ? (!adminAttestationCampaign.draft && adminAttestationCampaign.archived)
      : (!adminAttestationCampaign.draft && !adminAttestationCampaign.archived));

  adminCampaignTitle.textContent = sectionCopy.title;
  adminSectionIntro.textContent = sectionCopy.intro;
  createCampaignForm.hidden = activeAdminSection !== "campaign-new";
  createPollForm.hidden = activeAdminSection !== "poll-new";
  createInfoForm.hidden = activeAdminSection !== "document-new";
  if (createValidationForm) createValidationForm.hidden = activeAdminSection !== "document-new";
  // Ancien système (mot de passe pharmacie direct, sans e-mail) : conservé en
  // coulisses pour les pharmacies pas encore migrées, mais plus affiché dans
  // "Paramètres" depuis la refonte du 13/10/2026 (remplacé par le tableau
  // "Utilisateurs - Pharmacies" ci-dessous, qui liste aussi ces pharmacies).
  createPharmacyForm.hidden = true;
  pharmacyAccountsList.hidden = true;
  if (settingsCreateSection) settingsCreateSection.hidden = !showPharmacies;
  if (settingsCreateChoice) settingsCreateChoice.hidden = !showPharmacies;
  if (createPharmacyAccessForm) createPharmacyAccessForm.hidden = true;
  if (createAdminAccountForm) createAdminAccountForm.hidden = true;
  if (createTeamAccessForm) createTeamAccessForm.hidden = true;
  if (pharmacyOverviewSection) pharmacyOverviewSection.hidden = !showPharmacies;
  if (teamOverviewSection) teamOverviewSection.hidden = !showPharmacies;
  if (adminAccountsSection) adminAccountsSection.hidden = !showPharmacies;
  closePharmacyOverviewDetail();
  if (showPharmacies) {
    refreshAdminAccounts();
    refreshPharmacyOverview();
  }
  adminCampaignCards.hidden = !showCampaignList;
  if (adminBatBlock) adminBatBlock.hidden = !showBatList;
  adminPollBlock.hidden = !showPollList;
  adminInfoBlock.hidden = !showInfoList;
  if (adminAttestationBlock) adminAttestationBlock.hidden = !showAttestation;
  if (adminAttestationCardBlock) adminAttestationCardBlock.hidden = !showAttestationCardList;
  if (closedActions) closedActions.hidden = true;

  adminDashboardNav?.querySelectorAll("[data-admin-group]").forEach((button) => {
    button.classList.toggle("active", button.dataset.adminGroup === activeGroup);
  });
  adminDashboardNav?.querySelectorAll("[data-admin-subnav]").forEach((subNav) => {
    subNav.hidden = subNav.dataset.adminSubnav !== activeGroup;
  });
  adminDashboardNav?.querySelectorAll("[data-admin-section]").forEach((button) => {
    button.classList.toggle("active", button.dataset.adminSection === activeAdminSection);
  });

  renderCampaignPickers();
}

async function showAdminSectionFresh(section) {
  const nextSection = section || "campaign-new";
  const nextGroup = adminGroupForSection(nextSection);
  const nextState = adminStateForSection(nextSection);
  if (adminUnlocked) {
    if (nextGroup === "poll" && nextState !== "new") {
      await refreshPollResponseCounts();
    }
    if (nextGroup === "document" && nextState !== "new") {
      infoResponses = await getInfoResponses();
    }
    if (nextGroup === "document" && nextState !== "new") {
      await refreshAdminValidationResponses();
    }
    if (nextGroup === "document") {
      await refreshAdminAttestation();
    }
  }
  showAdminSection(nextSection);
}

function renderCampaignPickers() {
  const validationConfig = currentValidationConfig();
  const activeState = adminStateForSection(activeAdminSection);
  const campaignStateFilter = {
    draft: (campaign) => Boolean(campaign.draft),
    current: (campaign) => campaignIsOpenForPharmacy(campaign),
    upcoming: (campaign) => campaignIsVisibleForPharmacy(campaign) && !campaignIsOpenForPharmacy(campaign),
    archived: (campaign) => !campaign.draft && campaignIsEffectivelyClosed(campaign)
  };
  const pollStateFilter = {
    draft: (poll) => Boolean(poll.draft),
    current: (poll) => !poll.draft && !poll.closed,
    archived: (poll) => !poll.draft && poll.closed
  };
  const infoFormStateFilter = {
    draft: (infoForm) => Boolean(infoForm.draft),
    current: (infoForm) => !infoForm.draft && !infoForm.closed,
    archived: (infoForm) => !infoForm.draft && infoForm.closed
  };

  const openCampaigns = campaigns.filter((campaign) => campaignIsVisibleOnHome(campaign));
  const adminCampaigns = campaigns.filter((campaign) => (campaignStateFilter[activeState] || campaignStateFilter.current)(campaign));
  const openPolls = polls.filter((poll) => !poll.draft && !poll.closed && poll.category !== "satisfaction");
  const adminPolls = polls.filter((poll) => (pollStateFilter[activeState] || pollStateFilter.current)(poll));
  const satisfactionPoll = polls.find((poll) => poll.category === "satisfaction");
  const openInfoForms = infoForms.filter((infoForm) => !infoForm.draft && !infoForm.closed);
  const adminInfoForms = infoForms.filter((infoForm) => (infoFormStateFilter[activeState] || infoFormStateFilter.current)(infoForm));
  const currentBatDocument = currentPharmacy ? batDocumentForPharmacy(currentPharmacy) : null;
  const adminBatDocuments = batDocumentsForActivePharmacies();

  const openCampaignsRecentFirst = [...openCampaigns].reverse();
  const showBatToPharmacy = Boolean(currentBatDocument) && validationConfig.exists && !validationConfig.draft && !validationConfig.archived;

  let cardsToDisplay = [];
  if (showBatToPharmacy) {
    cardsToDisplay.push(batValidationCard(currentBatDocument, "form"));
  }
  cardsToDisplay.push(...openCampaignsRecentFirst.map((campaign) => campaignCard(campaign, "form")));

  campaignCards.innerHTML = cardsToDisplay.length
    ? cardsToDisplay.join("")
    : '<p class="empty-campaigns">Aucune précommande disponible pour le moment.</p>';

  renderArchivedOrdersHistory();
  renderPrecommandesListPage();
  renderSondagesListPage();

  const openPollsRecentFirst = [...openPolls].reverse();
  pollCards.innerHTML = openPollsRecentFirst.length
    ? openPollsRecentFirst.map((poll) => pollCard(poll, "form")).join("")
    : '<p class="empty-campaigns">Aucun sondage en attente pour le moment.</p>';

  const infoCardsToDisplay = [];
  if (isAttestationVisibleForPharmacy()) {
    infoCardsToDisplay.push(attestationCard());
  }
  infoCardsToDisplay.push(...openInfoForms.map((infoForm) => infoFormCard(infoForm, "form")));

  infoCards.innerHTML = infoCardsToDisplay.length
    ? infoCardsToDisplay.join("")
    : '<p class="empty-campaigns">Aucun document en attente pour le moment.</p>';

  if (batPickerBlock) batPickerBlock.hidden = true;

  const adminCampaignsRecentFirst = [...adminCampaigns].reverse();
  adminCampaignCards.innerHTML = adminCampaignsRecentFirst.length
    ? adminCampaignsRecentFirst.map((campaign) => campaignCard(campaign, "admin")).join("")
    : `<p class="empty-campaigns">Aucune campagne ${activeState === "upcoming" ? "à venir" : activeState === "draft" ? "en brouillon" : activeState === "archived" ? "archivée" : "en cours"}.</p>`;

  const adminPollsRecentFirst = [...adminPolls].reverse();
  adminPollCards.innerHTML = adminPollsRecentFirst.length
    ? adminPollsRecentFirst.map((poll) => pollCard(poll, "admin")).join("")
    : '<p class="empty-campaigns">Aucun sondage créé pour le moment.</p>';

  adminInfoCards.innerHTML = adminInfoForms.length
    ? adminInfoForms.map((infoForm) => infoFormCard(infoForm, "admin")).join("")
    : '<p class="empty-campaigns">Aucune mise à jour fiche pharmacie créée pour le moment.</p>';

  if (adminBatCards) {
    const showDraftValidation = activeState === "draft" && validationConfig.exists && validationConfig.draft;
    const showActiveValidation = activeState === "current" && validationConfig.exists && !validationConfig.draft && !validationConfig.archived;
    const showArchivedValidation = activeState === "archived" && validationConfig.exists && !validationConfig.draft && validationConfig.archived;
    const emptyLabel = activeState === "archived"
      ? "Aucune validation archivée."
      : activeState === "draft"
        ? "Aucune validation en brouillon."
        : "Aucune validation en cours. Créez une nouvelle validation pour importer des documents.";
    adminBatCards.innerHTML = (showDraftValidation || showActiveValidation || showArchivedValidation)
      ? adminBatOverviewCard()
      : `<p class="empty-campaigns">${emptyLabel}</p>`;
  }

  if (adminAttestationCards) {
    const attestationCampaign = adminAttestationCampaign;
    const matchesState = Boolean(attestationCampaign)
      && (activeState === "draft" ? attestationCampaign.draft
        : activeState === "archived" ? (!attestationCampaign.draft && attestationCampaign.archived)
        : (!attestationCampaign.draft && !attestationCampaign.archived));
    adminAttestationCards.innerHTML = matchesState
      ? attestationSummaryCard(attestationCampaign, adminAttestationResponses)
      : "";
  }

  showClosedCampaignsBtn.textContent = adminShowingClosedCampaigns ? "Campagnes actives" : "Campagnes clôturées";

  renderSatisfactionEntry(satisfactionPoll);
  if (satisfactionPage && !satisfactionPage.hidden && selectedPoll?.id === satisfactionPoll?.id) {
    renderSatisfactionQuestions(satisfactionPoll);
  }

  renderAdminSummary();
}

function renderAdminSummary() {
  // Les 3 boutons du sommaire (Précommandes en cours / Sondages en cours / Archivés)
  // sont statiques : ils mènent directement à leur rubrique, sans compteur à jour.
}

function renderSatisfactionEntry(poll) {
  if (!satisfactionEntryBtn) return;
  if (!poll || poll.draft || poll.closed || (pharmacyAccessRequired && pharmacyAccessRequired())) {
    satisfactionEntryBtn.hidden = true;
    return;
  }
  satisfactionEntryBtn.hidden = false;
  const answered = Boolean(getPollLocalAnswers(poll));
  if (satisfactionEntryStatus) satisfactionEntryStatus.textContent = answered ? "déjà répondu — merci !" : "à remplir";
  satisfactionEntryBtn.classList.toggle("is-answered", answered);
}

function renderSatisfactionQuestions(poll) {
  if (!poll || !satisfactionQuestions) return;
  const questionList = pollQuestionList(poll);
  const localAnswers = getPollLocalAnswers(poll);
  satisfactionPageTitle.textContent = poll.question;
  if (satisfactionFormMessage) satisfactionFormMessage.textContent = "";

  if (localAnswers) {
    satisfactionPageIntro.textContent = "Merci d'avoir répondu au questionnaire de satisfaction.";
    satisfactionQuestions.innerHTML = buildPollAnswersPreviewMarkup(questionList, true, localAnswers);
    if (satisfactionFreeTextBlock) satisfactionFreeTextBlock.hidden = true;
    if (satisfactionSubmitRow) satisfactionSubmitRow.hidden = true;
    return;
  }

  satisfactionPageIntro.textContent = "Merci de répondre à chaque question ci-dessous.";
  satisfactionQuestions.innerHTML = buildPollQuestionsFormMarkup(questionList, true);
  if (satisfactionFreeTextBlock) {
    satisfactionFreeTextBlock.hidden = !poll.freeTextLabel;
    if (poll.freeTextLabel) {
      satisfactionFreeTextLabel.textContent = poll.freeTextLabel;
      satisfactionFreeText.required = Boolean(poll.freeTextRequired);
    }
  }
  if (satisfactionSubmitRow) satisfactionSubmitRow.hidden = false;
}

function openSatisfactionPage(pollId) {
  if (pharmacyAccessRequired()) {
    renderPharmacyAccess();
    return;
  }
  const poll = polls.find((item) => item.id === pollId && item.category === "satisfaction");
  if (!poll || !satisfactionPage) return;

  selectedCampaign = null;
  selectedPoll = poll;
  selectedInfoForm = null;
  selectedBatDocument = null;
  archivedOrdersVisible = false;

  campaignPicker.hidden = true;
  setHeroVisible(false);
  form.hidden = true;
  pollForm.hidden = true;
  if (satisfactionPage) satisfactionPage.hidden = true;
  profileUpdateForm.hidden = true;
  batValidationForm.hidden = true;
  responseSuccess.hidden = true;
  if (precommandandesListPage) precommandandesListPage.hidden = true;
  if (sondagesListPage) sondagesListPage.hidden = true;
  if (pendingDocumentsListPage) pendingDocumentsListPage.hidden = true;
  if (upcomingListPage) upcomingListPage.hidden = true;
  if (attestationPage) attestationPage.hidden = true;
  if (archivedOrdersPanel) archivedOrdersPanel.hidden = true;

  satisfactionForm.dataset.inlinePollForm = poll.id;
  const pharmacyHidden = satisfactionForm.querySelector('input[name="inlinePollPharmacy"]');
  if (pharmacyHidden) pharmacyHidden.value = currentPharmacy?.name || "";

  renderSatisfactionQuestions(poll);
  const pollOperationSlug = slugify(poll.question);
  const pollDirectUrl = `${window.location.pathname}?operation=${pollOperationSlug}`;
  window.history.pushState({ operation: pollOperationSlug }, "", pollDirectUrl);
  if (satisfactionDirectLink) {
    satisfactionDirectLink.hidden = true;
    satisfactionDirectLink.innerHTML = "";
  }
  satisfactionPage.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function selectCampaign(campaignId) {
  if (pharmacyAccessRequired()) {
    renderPharmacyAccess();
    return;
  }
  selectedCampaign = campaigns.find((campaign) => campaign.id === campaignId) || campaigns[0];
  selectedPoll = null;
  selectedInfoForm = null;
  currentOrderTemplate = selectedCampaign?.template || emptyOrderTemplate();
  campaignPicker.hidden = true;
  setHeroVisible(false);
  form.hidden = false;
  pollForm.hidden = true;
  if (satisfactionPage) satisfactionPage.hidden = true;
  profileUpdateForm.hidden = true;
  batValidationForm.hidden = true;
  responseSuccess.hidden = true;
  if (precommandandesListPage) precommandandesListPage.hidden = true;
  if (sondagesListPage) sondagesListPage.hidden = true;
  if (pendingDocumentsListPage) pendingDocumentsListPage.hidden = true;
  if (upcomingListPage) upcomingListPage.hidden = true;
  if (attestationPage) attestationPage.hidden = true;
  document.querySelector("#formTitle").textContent = "Commande, précommande, confirmation";
  const campaignText = selectedCampaign.pharmacyMessage || selectedCampaign.description || "";
  const campaignTextMarkup = explanatoryTextMarkup(campaignText, "campaign-notice-text");
  if (campaignTextMarkup) {
    campaignNotice.hidden = false;
    campaignNotice.innerHTML = campaignTextMarkup;
  } else {
    campaignNotice.hidden = true;
    campaignNotice.innerHTML = "";
  }
  if (campaignAttachmentsDisplay) {
    const galleryMarkup = attachmentsGalleryMarkup("order", selectedCampaign);
    campaignAttachmentsDisplay.innerHTML = galleryMarkup;
    campaignAttachmentsDisplay.hidden = !galleryMarkup;
  }
  // Mêmes informations (et même format) que sur la carte de la précommande dans
  // le menu principal — affichées ici aussi, entre le descriptif et la/les
  // photo(s), pour qu'elles restent visibles une fois sur la fiche (demande du
  // 15/10/2026, elles n'apparaissaient qu'au menu).
  if (campaignDatesInfo) {
    const activePeriod = currentPeriod(selectedCampaign);
    const datesMarkup = [
      selectedCampaign.deliveryDate
        ? `<p class="delivery-date-info">Livraison prévisionnelle le <strong>${escapeHtml(formatDateFr(selectedCampaign.deliveryDate))}</strong></p>`
        : "",
      activePeriod?.endDate
        ? `<p class="period-closing-info">Clôture précommande le <strong>${escapeHtml(formatDateFr(activePeriod.endDate))}</strong></p>`
        : ""
    ].join("");
    campaignDatesInfo.innerHTML = datesMarkup;
    campaignDatesInfo.hidden = !datesMarkup;
  }
  refreshCampaignImagePreview(selectedCampaign);
  const operationSlug = slugify(selectedCampaign.title);
  const directUrl = `${window.location.pathname}?operation=${operationSlug}`;
  window.history.pushState({ operation: operationSlug }, "", directUrl);
  if (campaignDirectLink) {
    campaignDirectLink.hidden = true;
    campaignDirectLink.innerHTML = "";
  }
  formMessage.textContent = "";
  form.reset();
  applyCurrentPharmacyToForms();
  renderOrderTemplate();
  // Piège évité (23/10/2026) : form.reset() ci-dessus déclenche l'écouteur
  // "reset" du formulaire, qui vide les quantités via resetQuantities() —
  // mais DANS un setTimeout(0) (voir plus bas), donc APRÈS la fin de cette
  // fonction. Sans ce même délai ici, prefillCampaignResponse() remplirait
  // les champs puis resetQuantities() les effacerait aussitôt derrière
  // (invisible à l'œil nu, quelques millisecondes, mais le formulaire
  // retombait vide juste après — repéré sur le pré-cadencier Roche où une
  // pharmacie ayant déjà répondu rouvrait un formulaire qui semblait vierge).
  setTimeout(() => {
    prefillCampaignResponse(pharmacyCampaignResponses[selectedCampaign.id]);
  }, 0);
  updateQuantityVisibility();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function selectPoll(pollId) {
  if (pharmacyAccessRequired()) {
    renderPharmacyAccess();
    return;
  }
  selectedPoll = polls.find((poll) => poll.id === pollId) || null;
  selectedInfoForm = null;
  if (!selectedPoll) return;

  selectedCampaign = null;
  campaignPicker.hidden = false;
  setHeroVisible(true);
  form.hidden = true;
  pollForm.hidden = true;
  if (satisfactionPage) satisfactionPage.hidden = true;
  profileUpdateForm.hidden = true;
  batValidationForm.hidden = true;
  responseSuccess.hidden = true;
  if (precommandandesListPage) precommandandesListPage.hidden = true;
  if (sondagesListPage) sondagesListPage.hidden = true;
  if (pendingDocumentsListPage) pendingDocumentsListPage.hidden = true;
  if (upcomingListPage) upcomingListPage.hidden = true;
  if (attestationPage) attestationPage.hidden = true;
  renderCampaignPickers();
  const openedCard = Array.from(pollCards.querySelectorAll("[data-inline-poll-form]"))
    .find((item) => item.dataset.inlinePollForm === selectedPoll.id);
  openedCard?.closest(".whatsapp-poll-card")?.scrollIntoView({ behavior: "smooth", block: "center" });
}

function selectInfoForm(infoFormId) {
  if (pharmacyAccessRequired()) {
    renderPharmacyAccess();
    return;
  }

  selectedInfoForm = infoForms.find((infoForm) => infoForm.id === infoFormId) || null;
  if (!selectedInfoForm) return;

  const previousResponse = infoResponses.find((response) => responseMatchesInfoForm(response, selectedInfoForm) && currentPharmacy && responseMatchesPharmacy(response, currentPharmacy));

  selectedCampaign = null;
  selectedPoll = null;
  campaignPicker.hidden = true;
  setHeroVisible(false);
  form.hidden = true;
  pollForm.hidden = true;
  if (satisfactionPage) satisfactionPage.hidden = true;
  profileUpdateForm.hidden = false;
  batValidationForm.hidden = true;
  responseSuccess.hidden = true;
  if (precommandandesListPage) precommandandesListPage.hidden = true;
  if (sondagesListPage) sondagesListPage.hidden = true;
  if (pendingDocumentsListPage) pendingDocumentsListPage.hidden = true;
  if (upcomingListPage) upcomingListPage.hidden = true;
  if (attestationPage) attestationPage.hidden = true;

  profileUpdateForm.reset();
  profileFormTitle.textContent = selectedInfoForm.title;
  profileFormIntro.textContent = selectedInfoForm.intro || "Merci de noter vos coordonnées, réseaux sociaux, horaires et services proposés.";
  profilePharmacyName.value = previousResponse?.pharmacyName || currentPharmacy?.name || "";
  profilePharmacyName.readOnly = Boolean(currentPharmacy?.name);
  profileAddress.value = previousResponse?.address || "";
  profilePostalCode.value = previousResponse?.postalCode || "";
  profileCity.value = previousResponse?.city || "";
  profilePhone.value = previousResponse?.phone || "";
  profileOwnerEmail.value = previousResponse?.ownerEmail || previousResponse?.email || "";
  profileTeamEmail.value = previousResponse?.teamEmail || "";
  profileFacebook.value = previousResponse?.facebook || "";
  profileInstagram.value = previousResponse?.instagram || "";
  profileLinkedin.value = previousResponse?.linkedin || "";
  profileTiktok.value = previousResponse?.tiktok || "";
  profileWebsite.value = previousResponse?.website || "";
  renderProfileHoursFields(previousResponse?.hours || []);
  renderProfileServiceFields(previousResponse?.services || []);
  profileOtherServices.value = previousResponse?.otherServices || "";
  profileNotes.value = previousResponse?.notes || "";
  profileMessage.textContent = "";
  profileUpdateForm.scrollIntoView({ behavior: "smooth", block: "start" });
}

function selectBat(documentId) {
  if (pharmacyAccessRequired()) {
    renderPharmacyAccess();
    return;
  }

  selectedBatDocument = batDocuments.find((document) => document.id === documentId) || batDocumentForPharmacy(currentPharmacy);
  if (!selectedBatDocument) return;

  const previousResponse = batResponseForDocument(selectedBatDocument);

  selectedCampaign = null;
  selectedPoll = null;
  selectedInfoForm = null;
  campaignPicker.hidden = true;
  setHeroVisible(false);
  form.hidden = true;
  pollForm.hidden = true;
  if (satisfactionPage) satisfactionPage.hidden = true;
  profileUpdateForm.hidden = true;
  batValidationForm.hidden = false;
  responseSuccess.hidden = true;
  if (precommandandesListPage) precommandandesListPage.hidden = true;
  if (sondagesListPage) sondagesListPage.hidden = true;
  if (pendingDocumentsListPage) pendingDocumentsListPage.hidden = true;
  if (upcomingListPage) upcomingListPage.hidden = true;
  if (attestationPage) attestationPage.hidden = true;

  batFormTitle.textContent = currentValidationConfig().title;
  batPdfTitle.textContent = `Document - ${selectedBatDocument.pharmacyName}`;
  const isImageDocument = selectedBatDocument.fileType?.startsWith("image/");
  if (batDocumentPreview) {
    batDocumentPreview.hidden = !isImageDocument;
    batDocumentPreview.src = isImageDocument ? resolveBatDocumentUrl(selectedBatDocument.url) : "";
    batDocumentPreview.alt = `Aperçu du document ${selectedBatDocument.pharmacyName}`;
  }
  if (batDocumentPdfPreview) {
    batDocumentPdfPreview.hidden = isImageDocument;
    batDocumentPdfPreview.data = isImageDocument ? "" : resolveBatDocumentUrl(selectedBatDocument.url);
  }
  batPdfOpenLink.href = resolveBatDocumentUrl(selectedBatDocument.url);
  batPdfOpenLink.download = validationDocumentDownloadName(selectedBatDocument);
  batPdfOpenLink.textContent = "Télécharger le document";
  batPdfOpenLink.removeAttribute("target");
  batPharmacyName.value = previousResponse?.pharmacyName || currentPharmacy?.name || selectedBatDocument.pharmacyName;
  batPharmacyName.readOnly = Boolean(currentPharmacy?.name);
  renderBatOrderSummary(batPharmacyName.value || selectedBatDocument.pharmacyName);
  batComment.value = previousResponse?.comment || "";
  batValidationForm.querySelectorAll('input[name="batStatus"]').forEach((input) => {
    input.checked = input.value === previousResponse?.status;
  });
  batMessage.textContent = "";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderBatResults() {
  const validationConfig = currentValidationConfig();
  const serverSummary = validationServerSummary;
  const documents = batDocumentsForActivePharmacies();
  const unmatchedDocuments = unmatchedValidationDocuments();
  const allDisplayedDocuments = documents.concat(unmatchedDocuments);
  adminBatDetail?.querySelectorAll("[data-toggle-validation-archive]").forEach((button) => {
    button.textContent = validationConfig.archived ? "Rouvrir" : "Archiver";
  });
  const validated = documents
    .filter((document) => normalizeValidationStatus(batResponseForDocument(document)?.status) === "Validé")
    .map((document) => document.pharmacyName)
    .sort((a, b) => a.localeCompare(b, "fr"));
  const corrections = documents
    .filter((document) => normalizeValidationStatus(batResponseForDocument(document)?.status) === "Correction demandée")
    .map((document) => document.pharmacyName)
    .sort((a, b) => a.localeCompare(b, "fr"));
  const correctionDetails = documents
    .map((document) => ({ document, response: batResponseForDocument(document) }))
    .filter(({ response }) => normalizeValidationStatus(response?.status) === "Correction demandée")
    .sort((a, b) => a.document.pharmacyName.localeCompare(b.document.pharmacyName, "fr"));
  const unanswered = documents
    .filter((document) => !batResponseForDocument(document))
    .map((document) => document.pharmacyName)
    .sort((a, b) => a.localeCompare(b, "fr"));
  const missingDocuments = pharmaciesWithoutValidationDocument();
  const answered = documents.length - unanswered.length;
  const refreshedAt = new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const summaryCounts = serverSummary || {
    documentCount: batDocuments.length,
    matchedCount: documents.length,
    unmatchedCount: unmatchedDocuments.length,
    responseCount: answered,
    validatedCount: validated.length,
    correctionCount: corrections.length,
    unansweredCount: unanswered.length,
    missingDocumentCount: missingDocuments.length
  };

  batResultsSummary.innerHTML = `
    <div><span>${summaryCounts.documentCount}</span><p>document${summaryCounts.documentCount > 1 ? "s" : ""} importé${summaryCounts.documentCount > 1 ? "s" : ""}</p></div>
    <div><span>${summaryCounts.matchedCount}</span><p>rattaché${summaryCounts.matchedCount > 1 ? "s" : ""}</p></div>
    <div><span>${summaryCounts.unmatchedCount}</span><p>non reconnu${summaryCounts.unmatchedCount > 1 ? "s" : ""}</p></div>
    <div><span>${summaryCounts.responseCount}</span><p>réponse${summaryCounts.responseCount > 1 ? "s" : ""}</p></div>
    <div><span>${summaryCounts.validatedCount}</span><p>validée${summaryCounts.validatedCount > 1 ? "s" : ""}</p></div>
    <div><span>${summaryCounts.correctionCount}</span><p>correction${summaryCounts.correctionCount > 1 ? "s" : ""}</p></div>
    <div><span>${summaryCounts.unansweredCount}</span><p>sans réponse</p></div>
    <div><span>${summaryCounts.missingDocumentCount}</span><p>sans document</p></div>
  `;
  const summaryToolbar = batResultsSummary?.previousElementSibling;
  if (summaryToolbar && !summaryToolbar.querySelector("[data-refresh-validation-responses]")) {
    summaryToolbar.insertAdjacentHTML("beforeend", '<button class="ghost-btn" type="button" data-refresh-validation-responses>Actualiser les réponses</button>');
  }
  const refreshButton = summaryToolbar?.querySelector("[data-refresh-validation-responses]");
  if (refreshButton) {
    const sourceLabel = lastValidationResponseSource ? ` - ${lastValidationResponseSource}` : "";
    refreshButton.textContent = `Actualiser les réponses (${refreshedAt}${sourceLabel})`;
  }
  const summaryStatusId = "validationRefreshStatus";
  if (summaryToolbar && !summaryToolbar.querySelector(`#${summaryStatusId}`)) {
    summaryToolbar.insertAdjacentHTML("beforeend", `<span id="${summaryStatusId}" class="status-message compact-status"></span>`);
  }
  const summaryStatus = summaryToolbar?.querySelector(`#${summaryStatusId}`);
  if (summaryStatus) {
    const serverResponseCount = serverSummary?.responseCount ?? batResponses.length;
    summaryStatus.textContent = lastValidationResponseError
      ? `Lecture serveur impossible : ${lastValidationResponseError}`
      : `Données serveur : ${serverResponseCount} réponse${serverResponseCount > 1 ? "s" : ""} reçue${serverResponseCount > 1 ? "s" : ""}.`;
  }
  const displayedValidated = serverSummary?.validated || validated;
  const displayedCorrectionDetails = serverSummary?.correctionDetails || correctionDetails.map(({ document, response }) => ({
    pharmacyName: document.pharmacyName,
    comment: response.comment
  }));
  const displayedUnanswered = serverSummary?.unanswered || unanswered;

  batValidatedPharmacies.innerHTML = pharmacyListMarkup(displayedValidated, "Aucune validation pour le moment.");
  batCorrectionPharmacies.innerHTML = displayedCorrectionDetails.length
    ? displayedCorrectionDetails.map((item) => `
      <li>
        <strong>${escapeHtml(item.pharmacyName)}</strong>
        <span class="correction-note">${escapeHtml(item.comment || "Correction demandée sans détail.")}</span>
      </li>
    `).join("")
    : "<li>Aucune correction pour le moment.</li>";
  batUnansweredPharmacies.innerHTML = pharmacyListMarkup(displayedUnanswered, "Aucune pharmacie à relancer.");

  if (batDocumentsTable) {
    const documentsWrap = batDocumentsTable.closest(".table-wrap");
    const documentsToolbar = documentsWrap?.previousElementSibling;
    const documentsTable = batDocumentsTable.closest("table");
    const documentsHead = documentsTable?.querySelector("thead");
    if (documentsHead) {
      documentsHead.innerHTML = `
        <tr>
          <th>Pharmacie</th>
          <th>Statut</th>
          <th>Correction / commentaire</th>
          <th>Document</th>
        </tr>
      `;
    }
    if (documentsWrap) {
      documentsWrap.classList.toggle("is-collapsed", !batDocumentsExpanded);
    }
    if (documentsToolbar && !documentsToolbar.querySelector("[data-toggle-bat-documents]")) {
      documentsToolbar.classList.add("collapsible-toolbar");
      documentsToolbar.insertAdjacentHTML("beforeend", '<button class="ghost-btn" type="button" data-toggle-bat-documents>Afficher les documents</button>');
    }
    const toggleButton = documentsToolbar?.querySelector("[data-toggle-bat-documents]");
    if (toggleButton) {
      toggleButton.textContent = batDocumentsExpanded ? "Masquer les documents" : "Afficher les documents";
    }

    batDocumentsTable.innerHTML = allDisplayedDocuments.length
      ? allDisplayedDocuments.map((document) => {
        const response = batResponseForDocument(document);
        const status = document.matched ? (normalizeValidationStatus(response?.status) || "En attente") : "Non reconnu";
        return `
          <tr>
            <td><strong>${escapeHtml(document.pharmacyName)}</strong></td>
            <td>${escapeHtml(status)}</td>
            <td>${escapeHtml(response?.comment || "-")}</td>
            <td><a class="ghost-btn small-btn" href="${escapeHtml(resolveBatDocumentUrl(document.url))}" download="${escapeHtml(validationDocumentDownloadName(document))}" data-bat-pdf-link>Télécharger</a></td>
          </tr>
        `;
      }).join("")
      : '<tr><td colspan="4" class="empty-state">Aucun document disponible.</td></tr>';
  }

  const answeredRows = documents
    .map((document) => ({ document, response: batResponseForDocument(document) }))
    .filter((item) => item.response);

  batResponsesTable.innerHTML = answeredRows.length
    ? answeredRows.map(({ document, response }) => `
      <tr>
        <td>${escapeHtml(response.updatedAt || response.createdAt || "")}</td>
        <td><strong>${escapeHtml(response.pharmacyName || document.pharmacyName)}</strong></td>
        <td>${escapeHtml(normalizeValidationStatus(response.status))}</td>
        <td>${escapeHtml(response.comment || "-")}</td>
        <td><a class="ghost-btn small-btn" href="${escapeHtml(resolveBatDocumentUrl(document.url))}" download="${escapeHtml(validationDocumentDownloadName(document))}" data-bat-pdf-link>Télécharger</a></td>
      </tr>
    `).join("")
    : '<tr><td colspan="5" class="empty-state">Aucune validation pour le moment.</td></tr>';

  const responsesToolbar = batResponsesTable?.closest(".table-wrap")?.previousElementSibling;
  if (responsesToolbar && !responsesToolbar.querySelector("[data-export-bat-excel]")) {
    responsesToolbar.insertAdjacentHTML("beforeend", '<button class="primary-btn" type="button" data-export-bat-excel>Exporter Excel</button>');
  }
}

async function selectAdminBat() {
  stopAdminValidationAutoRefresh();
  selectedAdminCampaign = null;
  selectedAdminPoll = null;
  selectedAdminInfoForm = null;
  adminCampaignPicker.hidden = true;
  adminDetail.hidden = true;
  adminPollDetail.hidden = true;
  adminInfoDetail.hidden = true;
  adminBatDetail.hidden = false;
  renderBatResults();
  await refreshAdminValidationResponses();
  renderBatResults();
  startAdminValidationAutoRefresh();
}

function stopAdminValidationAutoRefresh() {
  if (adminValidationRefreshTimer) {
    clearInterval(adminValidationRefreshTimer);
    adminValidationRefreshTimer = null;
  }
}

function startAdminValidationAutoRefresh() {
  stopAdminValidationAutoRefresh();
  adminValidationRefreshTimer = setInterval(async () => {
    if (!adminUnlocked || adminBatDetail.hidden) {
      stopAdminValidationAutoRefresh();
      return;
    }
    try {
      await refreshAdminValidationResponses();
      renderBatResults();
    } catch {
      // Keep the current visible data if a refresh fails temporarily.
    }
  }, 10000);
}

function updatePollChoiceSelection() {
  pollOptions.querySelectorAll(".poll-choice").forEach((choice) => {
    choice.classList.toggle("is-selected", Boolean(choice.querySelector("input")?.checked));
  });
}

async function savePollAnswer(poll, answers, pharmacyName, freeText) {
  const answer = pollAnswersToText(poll, answers);
  const savedResponse = await appendPollResponse({
    id: createId(),
    pollId: poll.id,
    pollQuestion: poll.question,
    createdAt: new Date().toLocaleString("fr-FR"),
    pharmacyId: currentPharmacy?.id || "",
    pharmacyName,
    answer,
    answers,
    freeText
  });

  saveLocalAnsweredPoll(poll.id, answers);
  if (currentPharmacy?.id) {
    pharmacyPollAnswers[poll.id] = answers;
    if (freeText) pharmacyPollFreeText[poll.id] = freeText;
    else delete pharmacyPollFreeText[poll.id];
  }
  return savedResponse;
}

function showCampaignPicker() {
  if (pharmacyAccessRequired()) {
    selectedCampaign = null;
    selectedPoll = null;
    selectedInfoForm = null;
    selectedBatDocument = null;
    renderPharmacyAccess();
    return;
  }
  selectedCampaign = null;
  selectedPoll = null;
  selectedInfoForm = null;
  selectedBatDocument = null;
  currentOrderTemplate = emptyOrderTemplate();
  archivedOrdersVisible = false;
  archivedOrdersFilterId = "";
  renderArchivedOrdersHistory();
  campaignPicker.hidden = false;
  setHeroVisible(true);
  form.hidden = true;
  pollForm.hidden = true;
  if (satisfactionPage) satisfactionPage.hidden = true;
  profileUpdateForm.hidden = true;
  batValidationForm.hidden = true;
  responseSuccess.hidden = true;
  if (precommandandesListPage) precommandandesListPage.hidden = true;
  if (sondagesListPage) sondagesListPage.hidden = true;
  if (pendingDocumentsListPage) pendingDocumentsListPage.hidden = true;
  if (upcomingListPage) upcomingListPage.hidden = true;
  if (attestationPage) attestationPage.hidden = true;
  campaignNotice.hidden = true;
  campaignNotice.textContent = "";
  refreshCampaignImagePreview(null);
  form.reset();
  formMessage.textContent = "";
  if (window.location.search) {
    window.history.pushState({}, "", window.location.pathname);
  }
}

function showSuccessScreen() {
  form.hidden = true;
  pollForm.hidden = true;
  if (satisfactionPage) satisfactionPage.hidden = true;
  profileUpdateForm.hidden = true;
  batValidationForm.hidden = true;
  campaignPicker.hidden = false;
  setHeroVisible(true);
  responseSuccess.hidden = false;
  if (precommandandesListPage) precommandandesListPage.hidden = true;
  if (sondagesListPage) sondagesListPage.hidden = true;
  if (pendingDocumentsListPage) pendingDocumentsListPage.hidden = true;
  if (upcomingListPage) upcomingListPage.hidden = true;
  if (attestationPage) attestationPage.hidden = true;
}

async function selectAdminCampaign(campaignId) {
  selectedAdminCampaign = campaigns.find((campaign) => campaign.id === campaignId) || campaigns[0];
  selectedAdminPoll = null;
  selectedAdminPeriodId = "";
  currentOrderTemplate = selectedAdminCampaign?.template || emptyOrderTemplate();
  hideOrderImportConfirm();
  adminSelectedCampaignName.textContent = selectedAdminCampaign.title;
  campaignPharmacyMessage.value = selectedAdminCampaign.pharmacyMessage || selectedAdminCampaign.description || "";
  if (campaignDeliveryDate) campaignDeliveryDate.value = selectedAdminCampaign.deliveryDate || "";
  campaignImageMessage.textContent = "";
  campaignImageFile.value = "";
  campaignImageFile2.value = "";
  if (campaignAttachmentsMessage) campaignAttachmentsMessage.textContent = "";
  renderAdminAttachments(selectedAdminCampaign, "order", campaignAttachmentsList);
  refreshCampaignImagePreview(selectedAdminCampaign);
  campaignPeriodsMessage.textContent = "";
  renderCampaignPeriodsAdmin(selectedAdminCampaign);
  adminCampaignPicker.hidden = true;
  adminDetail.hidden = false;
  adminPollDetail.hidden = true;
  quantitySummary.hidden = true;
  adminBatDetail.hidden = true;
  quantitySummaryBtn.textContent = "Récap des quantités";
  renderOrderTemplate();
  await renderAdmin();
}

async function selectAdminPoll(pollId) {
  selectedAdminPoll = polls.find((poll) => poll.id === pollId) || null;
  if (!selectedAdminPoll) return;

  selectedAdminCampaign = null;
  selectedAdminInfoForm = null;
  adminPollTitle.textContent = selectedAdminPoll.question;
  pollTitleEdit.value = selectedAdminPoll.question;
  if (pollClosingDateEdit) pollClosingDateEdit.value = selectedAdminPoll.endDate || "";
  if (pollIntroEdit) pollIntroEdit.value = selectedAdminPoll.intro || "";
  if (pollTitleMessage) pollTitleMessage.textContent = "";
  if (pollAttachmentsMessage) pollAttachmentsMessage.textContent = "";
  renderAdminAttachments(selectedAdminPoll, "poll", pollAttachmentsList);
  adminCampaignPicker.hidden = true;
  adminDetail.hidden = true;
  adminPollDetail.hidden = false;
  adminInfoDetail.hidden = true;
  adminBatDetail.hidden = true;
  if (pollImageMessage) pollImageMessage.textContent = "";
  refreshPollImagePreview(selectedAdminPoll);
  await renderPollResults();
}

async function selectAdminInfoForm(infoFormId) {
  selectedAdminInfoForm = infoForms.find((infoForm) => infoForm.id === infoFormId) || null;
  if (!selectedAdminInfoForm) return;

  selectedAdminCampaign = null;
  selectedAdminPoll = null;
  adminInfoTitle.textContent = selectedAdminInfoForm.title;
  adminCampaignPicker.hidden = true;
  adminDetail.hidden = true;
  adminPollDetail.hidden = true;
  adminInfoDetail.hidden = false;
  adminBatDetail.hidden = true;
  infoResponses = await getInfoResponses();
  renderInfoResults();
}

async function showAdminCampaignPicker() {
  selectedAdminCampaign = null;
  selectedAdminPoll = null;
  selectedAdminInfoForm = null;
  adminShowingClosedCampaigns = false;
  hideOrderImportConfirm();
  adminCampaignPicker.hidden = false;
  adminDetail.hidden = true;
  adminPollDetail.hidden = true;
  adminInfoDetail.hidden = true;
  adminBatDetail.hidden = true;
  await refreshPollResponseCounts();
  if (adminUnlocked) {
    infoResponses = await getInfoResponses();
    await refreshAdminValidationResponses();
  }
  renderAdminResetAlert();
  showAdminSection(activeAdminSection);
}

// Une colonne "à remplir" (ex : informations pour un support de communication) doit
// être une vraie zone de texte modifiable par la pharmacie, pas juste un texte affiché.
function isFillableColumn(column) {
  return /à remplir|a remplir/i.test(column || "");
}

// Pré-cadencier (ex: Roche Diabète 2027) : une colonne "LIV 1"/"LIV2"/... est une
// quantité que la pharmacie saisit elle-même pour UNE livraison parmi plusieurs
// dans l'année (contrairement à la colonne "Quantité" unique des précommandes
// classiques). Détectée par convention sur le nom de colonne, sans configuration
// supplémentaire à stocker : aucune autre opération n'est donc affectée.
function isQuantitySubColumn(column) {
  return /\bliv\s*\d+\b/i.test(column || "");
}

// La colonne "Total annuel" (ou "Total ... unités annuelles") d'un pré-cadencier
// remplace la colonne "Quantité" habituelle : elle se calcule toute seule
// (somme des colonnes LIV) et n'est jamais modifiable à la main.
function isComputedTotalColumn(column) {
  return /total.*annuel/i.test(column || "");
}

function quantitySubColumnsOf(columns) {
  return (columns || []).filter(isQuantitySubColumn);
}

function computedTotalColumnOf(columns) {
  return (columns || []).find(isComputedTotalColumn) || null;
}

// Détail par livraison (LIV1-4 + date souhaitée) d'une ligne de produit d'un
// pré-cadencier, pour le tableau admin des réponses (corrigé le 23/10/2026 : avant,
// seul le total annuel s'affichait). Une réponse enregistrée AVANT l'ajout de ce
// détail par livraison n'a AUCUNE valeur dans les colonnes "LIV n" (`item.values`
// n'a jamais eu ces clés remplies, faute d'écran pour les saisir à l'époque) :
// on l'indique explicitement plutôt que d'inventer une répartition ou un 0.
function precadencierProductDetailMarkup(item, response, quantityColumns) {
  const acl = item.values?.["CODE ACL"] ?? item.values?.["Code ACL"] ?? "";
  const label = `<strong>${escapeHtml(productDisplayLabel(item.values))}</strong>${acl ? ` — ACL ${escapeHtml(acl)}` : ""}`;
  const hasAnyDetail = quantityColumns.some((column) => {
    const raw = item.values?.[column];
    return raw !== undefined && String(raw).trim() !== "";
  });
  if (!hasAnyDetail) {
    return `${label}<br><span class="muted">Répartition non renseignée</span><br>Total annuel : ${escapeHtml(item.quantity || "0")}`;
  }
  const livLines = quantityColumns.map((column, index) => {
    const raw = item.values?.[column];
    const qtyText = raw === undefined || String(raw).trim() === "" ? "non renseigné" : escapeHtml(String(raw).trim());
    const date = (response.deliveryDates || [])[index];
    return `${escapeHtml(column.trim())} : ${qtyText}${date ? ` — souhaité le ${escapeHtml(formatDateFr(date))}` : ""}`;
  }).join("<br>");
  return `${label}<br>${livLines}<br>Total annuel : ${escapeHtml(item.quantity || "0")}`;
}

// Promotions CONFIANCE MEN (précommande "promotions-confiance-men", lancée en
// brouillon le 24/11/2026) : remise automatique par paliers selon le total de
// paquets ET le nombre de références distinctes commandées par UNE pharmacie
// (jamais cumulable, le palier le plus avantageux atteint l'emporte). Toujours
// RECALCULÉE à partir des quantités affichées à cet instant (jamais stockée) —
// donc à jour à la hausse comme à la baisse, y compris pour des quantités déjà
// enregistrées. Limitée à cette seule précommande (comparaison sur l'id de
// campagne) : aucun effet sur les autres opérations. Même logique côté serveur
// (server.js, fonctions du même nom) pour les exports et l'e-mail de clôture —
// à maintenir synchronisée si les paliers changent un jour.
const MEN_MIXED_DISCOUNT_CAMPAIGN_ID = "promotions-confiance-men";
const MEN_MIXED_DISCOUNT_PRICE_COLUMN = "Cession";
const MEN_MIXED_DISCOUNT_TIERS = [
  { minPackages: 10, minReferences: 5, rate: 0.172 },
  { minPackages: 5, minReferences: 3, rate: 0.126 }
];

function menMixedDiscountRate(totalPackages, distinctReferences) {
  const tier = MEN_MIXED_DISCOUNT_TIERS.find((item) =>
    totalPackages >= item.minPackages && distinctReferences >= item.minReferences);
  return tier ? tier.rate : 0;
}

// À partir des produits d'UNE réponse pharmacie à MEN : total de paquets
// (toutes références confondues), nombre de références distinctes dont la
// quantité est > 0, et taux de remise applicable.
function menMixedDiscountStateForProducts(products) {
  const quantities = (products || [])
    .map((product) => Number(String(product.quantity || "0").replace(",", ".")) || 0)
    .filter((quantity) => quantity > 0);
  const totalPackages = quantities.reduce((sum, quantity) => sum + quantity, 0);
  const distinctReferences = quantities.length;
  return { totalPackages, distinctReferences, rate: menMixedDiscountRate(totalPackages, distinctReferences) };
}

function menMixedUnitPrice(values) {
  return Number(String(values?.[MEN_MIXED_DISCOUNT_PRICE_COLUMN] || "0").replace(",", ".")) || 0;
}

function formatMenDiscountRate(rate) {
  return rate > 0 ? `${(rate * 100).toFixed(1).replace(".", ",").replace(/,0$/, "")} %` : "0 %";
}

// Détail d'une ligne de produit MEN pour le tableau admin "Détail des
// commandes" : quantité, prix net après remise et montant de la ligne.
function menMixedDiscountProductLineMarkup(item, rate) {
  const label = productDisplayLabel(item.values);
  const quantity = Number(String(item.quantity || "0").replace(",", ".")) || 0;
  const netUnitPrice = menMixedUnitPrice(item.values) * (1 - rate);
  const amount = netUnitPrice * quantity;
  return `${escapeHtml(label)} : ${escapeHtml(item.quantity || "0")} × ${escapeHtml(formatEuros(netUnitPrice))} = ${escapeHtml(formatEuros(amount))}`;
}

// Bloc complet (toutes les lignes MEN + résumé remise/montant net) pour UNE
// réponse pharmacie, affiché dans la colonne "Produits" du tableau admin.
function menMixedDiscountProductsMarkup(products, response) {
  const state = menMixedDiscountStateForProducts(products);
  const lines = products.map((item) => menMixedDiscountProductLineMarkup(item, state.rate)).join("<br>");
  const totalAmount = products.reduce((sum, item) => {
    const quantity = Number(String(item.quantity || "0").replace(",", ".")) || 0;
    return sum + menMixedUnitPrice(item.values) * (1 - state.rate) * quantity;
  }, 0);
  const pluralPackages = state.totalPackages > 1 ? "s" : "";
  const pluralReferences = state.distinctReferences > 1 ? "s" : "";
  return `${lines}<br><strong>Remise ${escapeHtml(formatMenDiscountRate(state.rate))}</strong> (${state.totalPackages} paquet${pluralPackages} sur ${state.distinctReferences} référence${pluralReferences} différente${pluralReferences}) — Total net : <strong>${escapeHtml(formatEuros(totalAmount))}</strong>`;
}

// Colonnes "Remise" et "Prix remisé" affichées EN DIRECT dans le formulaire que
// remplit la pharmacie pour "promotions-confiance-men" (pas enregistrées, pas
// ajoutées à template.columns — sinon duplication avec les colonnes "Remise
// appliquée"/"Montant net" déjà ajoutées dynamiquement à l'export côté
// serveur, voir server.js). Remplace la dernière colonne du template (vide,
// "Colonne 5" aujourd'hui) par "Remise", et ajoute "Prix remisé" juste après,
// recalculés à chaque saisie de quantité à partir des mêmes fonctions que
// côté admin (menMixedDiscountStateForProducts/menMixedUnitPrice). Limité à
// cette seule précommande (comparaison sur l'id de campagne) : n'affecte ni
// les données enregistrées, ni les autres opérations, ni l'écran admin.
function menMixedDiscountDisplayColumns(columns) {
  if (!columns.length) return columns;
  return [...columns.slice(0, -1), "Remise", "Prix remisé"];
}

function menMixedDiscountFormProducts() {
  if (!productRows) return [];
  return [...productRows.querySelectorAll(".product-quantity")]
    .map((input) => {
      const row = (currentOrderTemplate.rows || []).find((item) => item.id === input.dataset.id);
      return row ? { values: row.values, quantity: input.value } : null;
    })
    .filter(Boolean);
}

function renderMenMixedDiscountFormColumns() {
  if (!productRows || selectedCampaign?.id !== MEN_MIXED_DISCOUNT_CAMPAIGN_ID) return;
  const state = menMixedDiscountStateForProducts(menMixedDiscountFormProducts());
  productRows.querySelectorAll(".men-discount-rate-cell").forEach((cell) => {
    cell.textContent = formatMenDiscountRate(state.rate);
  });
  productRows.querySelectorAll(".men-discount-price-cell").forEach((cell) => {
    const row = (currentOrderTemplate.rows || []).find((item) => item.id === cell.dataset.id);
    const netPrice = row ? menMixedUnitPrice(row.values) * (1 - state.rate) : 0;
    cell.textContent = Number.isFinite(netPrice) ? formatEuros(netPrice) : "";
  });
}

// Une colonne "prix" (Prix unitaire, Tarif, PU...) doit afficher le symbole € après
// la valeur, sans toucher à la valeur enregistrée (utile pour l'import/export).
function isPriceColumn(column) {
  return /prix|tarif|\bpu\b/i.test(column || "");
}

// Filet de sécurité à l'AFFICHAGE : même si une valeur à plus de 2 décimales
// arrivait jusqu'ici (ancienne donnée, import futur imparfait...), on ne
// montre jamais plus de 2 décimales sur un prix. Règle stricte, ne pas
// retirer (incident ORAL-B du 15/10/2026 : prix affichés à 4+ décimales).
function roundPriceText(text) {
  const match = text.match(/^(\d+)[.,](\d{3,})$/);
  if (!match) return text;
  const rounded = Math.round(Number(`${match[1]}.${match[2]}`) * 100) / 100;
  return rounded.toFixed(2).replace(".", text.includes(",") ? "," : ".");
}

function displayColumnValue(column, value) {
  const text = value == null ? "" : String(value);
  if (!text || !isPriceColumn(column)) return text;
  const safeText = roundPriceText(text.replace(/\s*€\s*$/, "").trim());
  return /€/.test(safeText) ? safeText : `${safeText} €`;
}

// Construit la ligne d'en-tête (<tr>) d'un tableau à colonnes libres : les colonnes
// du template, puis en dernier une colonne "Quantité" si demandé.
function orderColumnsHeadRowMarkup(columns, withQuantity) {
  return columns.map((column) => `<th>${escapeHtml(column)}</th>`).join("")
    + (withQuantity ? '<th>Quantité</th>' : "");
}

function renderOrderTemplate() {
  const rows = currentOrderTemplate.rows || [];
  const columns = currentOrderTemplate.columns || [];
  lineCount.textContent = `${rows.length} ligne${rows.length > 1 ? "s" : ""}`;

  // Pré-cadencier : si une colonne "Total ... annuel" est présente, elle sert
  // de colonne Quantité (calculée, pas la peine d'en rajouter une à la suite).
  const totalColumn = computedTotalColumnOf(columns);
  const quantityColumns = quantitySubColumnsOf(columns);
  const withQuantity = !totalColumn;
  const isMenMixedDiscountForm = selectedCampaign?.id === MEN_MIXED_DISCOUNT_CAMPAIGN_ID;

  if (orderTableHeadRow) {
    orderTableHeadRow.innerHTML = orderColumnsHeadRowMarkup(
      isMenMixedDiscountForm ? menMixedDiscountDisplayColumns(columns) : columns,
      withQuantity
    );
  }
  if (orderTemplateHeadRow) orderTemplateHeadRow.innerHTML = orderColumnsHeadRowMarkup(columns, withQuantity);

  if (deliveryDatesSection && deliveryDatesFields) {
    if (quantityColumns.length) {
      deliveryDatesSection.hidden = false;
      deliveryDatesFields.innerHTML = quantityColumns.map((column, index) => `
        <label class="delivery-date-field">
          <span>Date souhaitée — ${escapeHtml(column.trim())}</span>
          <input type="date" class="delivery-date-input" data-index="${index}">
        </label>
      `).join("");
    } else {
      deliveryDatesSection.hidden = true;
      deliveryDatesFields.innerHTML = "";
    }
  }

  if (!rows.length) {
    orderMessage.style.display = "block";
    productRows.innerHTML = "";
    orderTemplateTable.innerHTML = `<tr><td colspan="${Math.max(columns.length, 1)}" class="empty-state">Aucun bon de commande chargé.</td></tr>`;
    return;
  }

  orderMessage.style.display = "none";
  productRows.innerHTML = rows.map((item) => {
    const colisageMinimum = currentOrderTemplate.colisageColumn
      ? parseColisageMinimum(item.values?.[currentOrderTemplate.colisageColumn])
      : 0;
    return `
    <tr class="order-row" data-line-id="${escapeHtml(item.id)}">
      ${columns.map((column, columnIndex) => {
        if (isMenMixedDiscountForm && columnIndex === columns.length - 1) {
          return `<td class="men-discount-rate-cell" data-id="${escapeHtml(item.id)}"></td>
            <td class="men-discount-price-cell" data-id="${escapeHtml(item.id)}"></td>`;
        }
        if (column === totalColumn) {
          return `<td>
            <input
              type="number"
              class="product-quantity row-total-input"
              min="0"
              step="1"
              readonly
              tabindex="-1"
              data-id="${escapeHtml(item.id)}"
              data-min-colisage="${escapeHtml(colisageMinimum)}"
              aria-label="${escapeHtml(column)} pour ${escapeHtml(productDisplayLabel(item.values))}"
            >
          </td>`;
        }
        if (isQuantitySubColumn(column)) {
          return `<td>
            <input
              type="number"
              class="product-fillable-info quantity-sub-input"
              min="0"
              step="1"
              inputmode="numeric"
              data-id="${escapeHtml(item.id)}"
              data-column="${escapeHtml(column)}"
              aria-label="${escapeHtml(column)} pour ${escapeHtml(productDisplayLabel(item.values))}"
              value="${escapeHtml(item.values?.[column] || "")}"
            >
          </td>`;
        }
        if (isFillableColumn(column)) {
          return `<td><textarea class="product-fillable-info" rows="2" data-id="${escapeHtml(item.id)}" data-column="${escapeHtml(column)}" aria-label="${escapeHtml(column)}">${escapeHtml(item.values?.[column] || "")}</textarea></td>`;
        }
        return `<td>${escapeHtml(displayColumnValue(column, item.values?.[column]))}</td>`;
      }).join("")}
      ${withQuantity ? `
      <td>
        <input
          type="number"
          class="product-quantity"
          min="0"
          step="1"
          inputmode="numeric"
          data-id="${escapeHtml(item.id)}"
          data-min-colisage="${escapeHtml(colisageMinimum)}"
          aria-label="Quantité pour ${escapeHtml(productDisplayLabel(item.values))}"
        >
      </td>` : ""}
    </tr>
  `;
  }).join("");

  orderTemplateTable.innerHTML = rows.map((item) => `
    <tr>
      ${columns.map((column) => `<td>${escapeHtml(displayColumnValue(column, item.values?.[column]))}</td>`).join("")}
    </tr>
  `).join("");

  if (totalColumn) {
    rows.forEach((item) => recomputeRowTotal(item.id));
  }

  renderMixedDiscountSummary();
  renderMenMixedDiscountFormColumns();
}

// Recalcule, pour une ligne de produit d'un pré-cadencier, le total annuel
// (somme des colonnes "LIV 1"..."LIV 4" saisies par la pharmacie) et le pose
// dans la case "Total annuel" (readonly, jamais modifiée à la main).
function recomputeRowTotal(rowId) {
  const totalInput = productRows?.querySelector(`.row-total-input[data-id="${CSS.escape(rowId)}"]`);
  if (!totalInput) return;
  const sum = [...productRows.querySelectorAll(`.quantity-sub-input[data-id="${CSS.escape(rowId)}"]`)]
    .reduce((total, input) => total + (Number(String(input.value || "").replace(",", ".")) || 0), 0);
  totalInput.value = sum > 0 ? String(sum) : "";
  validateQuantityInput(totalInput);
}

// Récupère, pour une ligne donnée, les colonnes "à remplir" que la pharmacie a
// complétées (ex : ses coordonnées pour un support de communication), pour les
// fusionner avec les valeurs du modèle avant enregistrement.
function collectFillableValues(rowId) {
  const values = {};
  document.querySelectorAll(`.product-fillable-info[data-id="${CSS.escape(rowId)}"]`).forEach((textarea) => {
    values[textarea.dataset.column] = textarea.value.trim();
  });
  return values;
}

function collectProducts() {
  const rows = currentOrderTemplate.rows || [];
  return [...document.querySelectorAll(".product-quantity")]
    .map((input) => ({
      row: rows.find((item) => item.id === input.dataset.id),
      quantity: input.value.trim()
    }))
    .filter((item) => item.row && Number(item.quantity) > 0)
    .map((item) => ({
      rowId: item.row.id,
      values: { ...item.row.values, ...collectFillableValues(item.row.id) },
      quantity: item.quantity
    }));
}

function prefillCampaignResponse(response) {
  if (!response) return;

  const interestInput = [...form.querySelectorAll('input[name="interest"]')]
    .find((input) => input.value === (response.interest || ""));
  if (interestInput) interestInput.checked = true;
  document.querySelector("#notes").value = response.notes || "";

  const quantitiesByRowId = new Map();
  const fillableValuesByRowId = new Map();
  (response.products || []).forEach((product) => {
    quantitiesByRowId.set(String(product.rowId || ""), product.quantity || "");
    fillableValuesByRowId.set(String(product.rowId || ""), product.values || {});
  });

  (currentOrderTemplate.rows || []).forEach((templateRow) => {
    const input = [...productRows.querySelectorAll(".product-quantity")]
      .find((item) => item.dataset.id === templateRow.id);
    if (!input) return;
    input.value = quantitiesByRowId.get(String(templateRow.id)) || "";
    validateQuantityInput(input);
  });

  productRows.querySelectorAll(".product-fillable-info").forEach((textarea) => {
    const savedValues = fillableValuesByRowId.get(String(textarea.dataset.id));
    if (savedValues && savedValues[textarea.dataset.column] !== undefined) {
      textarea.value = savedValues[textarea.dataset.column] || "";
    }
  });

  // Pré-cadencier : recalcule les totaux annuels après avoir restauré les
  // quantités LIV1-4 saisies précédemment, et restaure les dates de livraison.
  // Piège évité (23/10/2026) : une réponse enregistrée AVANT ce correctif n'a
  // qu'une quantité globale (pas de détail par livraison) — si on recalculait
  // systématiquement le total à partir des colonnes LIV (vides pour elle), ce
  // total affiché aurait été effacé à l'écran (et perdu pour de vrai au
  // prochain enregistrement). On ne recalcule donc QUE les lignes où au moins
  // une colonne LIV a déjà une valeur saisie ; sinon on garde tel quel le
  // total déjà restauré ci-dessus (l'ancienne quantité globale).
  (currentOrderTemplate.rows || []).forEach((templateRow) => {
    const hasSubValue = [...productRows.querySelectorAll(`.quantity-sub-input[data-id="${CSS.escape(templateRow.id)}"]`)]
      .some((input) => input.value.trim() !== "");
    if (hasSubValue) recomputeRowTotal(templateRow.id);
  });
  (response.deliveryDates || []).forEach((date, index) => {
    const input = document.querySelector(`.delivery-date-input[data-index="${index}"]`);
    if (input) input.value = date || "";
  });

  renderMixedDiscountSummary();
}

function validateQuantityInput(input) {
  const quantity = Number(String(input.value || "").replace(",", "."));
  const minimum = Number(input.dataset.minColisage || "0");
  const invalid = input.value.trim() && minimum > 0 && quantity > 0 && quantity < minimum;
  const message = invalid ? colisageErrorMessage(minimum) : "";
  input.setCustomValidity(message);
  input.classList.toggle("is-invalid", Boolean(invalid));
  return message;
}

function validateColisageQuantities() {
  const invalidInput = [...document.querySelectorAll(".product-quantity")]
    .find((input) => validateQuantityInput(input));
  if (!invalidInput) return "";
  invalidInput.reportValidity();
  return invalidInput.validationMessage || "Inscrire le colisage minimum.";
}

// Certaines opérations offrent une remise si on commande un minimum de paquets
// MÉLANGÉS sur plusieurs références obligatoires (ex : 5 paquets sur au moins
// 3 références différentes = -12,6 %, 10 paquets = -17,2 %). Se configure par
// campagne avec campaign.mixedDiscountRule = { minReferences, tiers: [{ quantity,
// label }, ...] } (facultatif, absent pour toutes les campagnes classiques).
function mixedDiscountState(rule) {
  if (!rule || !Array.isArray(rule.tiers) || !rule.tiers.length) return null;
  const sortedTiers = [...rule.tiers].sort((a, b) => a.quantity - b.quantity);
  const quantities = [...document.querySelectorAll(".product-quantity")]
    .map((input) => Number(String(input.value || "").replace(",", ".")) || 0)
    .filter((quantity) => quantity > 0);
  const total = quantities.reduce((sum, quantity) => sum + quantity, 0);
  const distinctReferences = quantities.length;
  const minReferences = rule.minReferences || 1;
  const firstTier = sortedTiers[0];
  const reachedTier = [...sortedTiers].reverse().find((tier) => total >= tier.quantity) || null;
  const isValid = total === 0 || (distinctReferences >= minReferences && Boolean(reachedTier));
  return { total, distinctReferences, minReferences, firstTier, sortedTiers, reachedTier, isValid };
}

function renderMixedDiscountSummary() {
  if (!mixedDiscountSummary) return;
  const state = mixedDiscountState(selectedCampaign?.mixedDiscountRule);
  if (!state) {
    mixedDiscountSummary.hidden = true;
    mixedDiscountSummary.className = "mixed-discount-summary";
    mixedDiscountSummary.innerHTML = "";
    return;
  }

  mixedDiscountSummary.hidden = false;
  const { total, distinctReferences, minReferences, firstTier, reachedTier, isValid, sortedTiers } = state;
  const tiersLabel = sortedTiers.map((tier) => `${tier.quantity} paquets = ${tier.label}`).join(", ");

  if (total === 0) {
    mixedDiscountSummary.className = "mixed-discount-summary";
    mixedDiscountSummary.innerHTML = `<strong>Offre mélangée disponible</strong>Commandez au moins ${firstTier.quantity} paquets mélangés sur ${minReferences} références différentes minimum pour bénéficier d'une remise (${escapeHtml(tiersLabel)}).`;
    return;
  }

  if (isValid) {
    mixedDiscountSummary.className = "mixed-discount-summary ok";
    const nextTier = sortedTiers.find((tier) => tier.quantity > total) || null;
    const nextHint = nextTier
      ? ` Encore ${nextTier.quantity - total} paquet${nextTier.quantity - total > 1 ? "s" : ""} pour passer à la remise ${escapeHtml(nextTier.label)}.`
      : "";
    mixedDiscountSummary.innerHTML = `<strong>Remise ${escapeHtml(reachedTier.label)} obtenue</strong>${total} paquet${total > 1 ? "s" : ""} sur ${distinctReferences} référence${distinctReferences > 1 ? "s" : ""} différente${distinctReferences > 1 ? "s" : ""}.${nextHint}`;
    return;
  }

  mixedDiscountSummary.className = "mixed-discount-summary pending";
  mixedDiscountSummary.innerHTML = `<strong>Offre pas encore atteinte</strong>${escapeHtml(mixedDiscountMissingMessage(state))}`;
}

function mixedDiscountMissingMessage(state) {
  const { total, distinctReferences, minReferences, firstTier } = state;
  const missingQuantity = Math.max(0, firstTier.quantity - total);
  const missingReferences = Math.max(0, minReferences - distinctReferences);
  const parts = [];
  if (missingQuantity > 0) parts.push(`${missingQuantity} paquet${missingQuantity > 1 ? "s" : ""} de plus`);
  if (missingReferences > 0) parts.push(`${missingReferences} référence${missingReferences > 1 ? "s" : ""} différente${missingReferences > 1 ? "s" : ""} de plus`);
  return `Il manque ${parts.join(" et ")} pour bénéficier de la remise ${firstTier.label} (minimum ${firstTier.quantity} paquets sur ${minReferences} références différentes).`;
}

function validateMixedDiscountRule() {
  const state = mixedDiscountState(selectedCampaign?.mixedDiscountRule);
  if (!state || state.isValid) return "";
  return mixedDiscountMissingMessage(state);
}

function resetQuantities() {
  document.querySelectorAll(".product-quantity").forEach((input) => {
    input.value = "";
    input.setCustomValidity("");
    input.classList.remove("is-invalid");
  });
  document.querySelectorAll(".quantity-sub-input").forEach((input) => {
    input.value = "";
  });
  document.querySelectorAll(".delivery-date-input").forEach((input) => {
    input.value = "";
  });
  renderMixedDiscountSummary();
}

function updateQuantityVisibility() {
  const selected = document.querySelector('input[name="interest"]:checked')?.value;
  quantitySection.style.display = selected === "Pas intéressé" ? "none" : "block";
}

async function renderAdmin() {
  if (!adminUnlocked || !selectedAdminCampaign) return;

  const responses = (await getResponses())
    .filter((item) => responseMatchesCampaign(item, selectedAdminCampaign))
    .filter(responseMatchesAdminPeriod);
  const answeredNames = pharmacyNamesForResponses(responses);
  const notInterestedNames = pharmacyNamesForResponses(responses.filter(campaignIsNotInterested));
  const interested = responses.filter(campaignIsInterested).length;
  const unansweredNames = unansweredNamesForResponses(responses);

  document.querySelector("#totalResponses").textContent = responses.length;
  document.querySelector("#interestedResponses").textContent = interested;
  document.querySelector("#notInterestedResponses").textContent = notInterestedNames.length;
  document.querySelector("#unansweredResponses").textContent = unansweredNames.length;

  answeredPharmacies.innerHTML = pharmacyListMarkup(answeredNames, "Aucune réponse pour le moment.");
  notInterestedPharmacies.innerHTML = pharmacyListMarkup(notInterestedNames, "Aucune pharmacie pour le moment.");
  unansweredPharmacies.innerHTML = pharmacyListMarkup(unansweredNames, "Toutes les pharmacies actives ont répondu.");
  if (!responses.length) {
    responsesTable.innerHTML = '<tr><td colspan="6" class="empty-state">Aucune réponse enregistrée pour le moment.</td></tr>';
    return;
  }

  const quantityColumns = quantitySubColumnsOf(currentOrderTemplate.columns);
  const isMenMixedDiscount = selectedAdminCampaign?.id === MEN_MIXED_DISCOUNT_CAMPAIGN_ID;
  responsesTable.innerHTML = responses
    .slice()
    .reverse()
    .map((response) => {
      const products = response.products.length
        ? (isMenMixedDiscount
            ? menMixedDiscountProductsMarkup(response.products, response)
            : response.products.map((item) => quantityColumns.length
                ? precadencierProductDetailMarkup(item, response, quantityColumns)
                : `${escapeHtml(productDisplayLabel(item.values))} : ${escapeHtml(item.quantity || "0")}`).join("<br><br>"))
        : "-";

      const modifiedLabel = response.updatedAt
        ? `<br><span class="updated-at">Modifié le : ${escapeHtml(response.updatedAt)}</span>`
        : "";

      return `
        <tr>
          <td>
            <button class="delete-response-btn" type="button" title="Supprimer cette réponse" aria-label="Supprimer la réponse de ${escapeHtml(response.pharmacyName)}" data-delete-response="${escapeHtml(response.id)}">&#128465;</button>
          </td>
          <td>${escapeHtml(response.createdAt)}${modifiedLabel}</td>
          <td><strong>${escapeHtml(response.pharmacyName)}</strong></td>
          <td>${escapeHtml(response.interest)}</td>
          <td>${products}</td>
          <td>${escapeHtml(response.notes || "-")}</td>
        </tr>
      `;
    })
    .join("");

  renderQuantitySummary(responses);
}

let lastQuantitySummary = { columns: [], rows: [] };

function renderQuantitySummary(responses = []) {
  const columns = currentOrderTemplate.columns || [];
  // Pré-cadencier : une colonne "LIV n" doit sommer, pour chaque produit, les
  // quantités de TOUTES les pharmacies sur CETTE livraison (corrigé le 23/10/2026 ;
  // avant, la colonne affichait juste la valeur brute d'une seule réponse, sans
  // rapport avec le total réellement commandé sur cette livraison). N'a aucun
  // effet sur une opération classique (aucune colonne ne correspond à "LIV n").
  const quantityColumns = quantitySubColumnsOf(columns);
  if (quantitySummaryHeadRow) quantitySummaryHeadRow.innerHTML = orderColumnsHeadRowMarkup(columns, false) + '<th>Quantité totale</th>';

  const totals = new Map();

  responses.forEach((response) => {
    (response.products || []).forEach((product) => {
      const key = String(product.rowId || productDisplayLabel(product.values));
      const existing = totals.get(key) || {
        values: product.values || {},
        label: productDisplayLabel(product.values),
        quantity: 0,
        subTotals: {}
      };

      existing.quantity += Number(String(product.quantity || "0").replace(",", ".")) || 0;
      quantityColumns.forEach((column) => {
        const raw = product.values?.[column];
        if (raw !== undefined && String(raw).trim() !== "") {
          existing.subTotals[column] = (existing.subTotals[column] || 0) + (Number(String(raw).replace(",", ".")) || 0);
        }
      });
      totals.set(key, existing);
    });
  });

  const rows = [...totals.values()].filter((row) => row.quantity > 0).sort((a, b) => a.label.localeCompare(b.label, "fr"));

  // Promotions CONFIANCE MEN uniquement : montant net total (toutes pharmacies,
  // remise de chacune déjà appliquée) — ne peut pas se déduire des totaux par
  // produit ci-dessus, le taux dépendant de chaque pharmacie, pas du produit.
  const isMenMixedDiscount = selectedAdminCampaign?.id === MEN_MIXED_DISCOUNT_CAMPAIGN_ID;
  const menNetTotal = isMenMixedDiscount
    ? responses.reduce((sum, response) => {
        const state = menMixedDiscountStateForProducts(response.products || []);
        const lineTotal = (response.products || []).reduce((lineSum, item) => {
          const quantity = Number(String(item.quantity || "0").replace(",", ".")) || 0;
          return lineSum + menMixedUnitPrice(item.values) * (1 - state.rate) * quantity;
        }, 0);
        return sum + lineTotal;
      }, 0)
    : null;
  lastQuantitySummary = { columns, rows, quantityColumns, menNetTotal };
  const colspan = Math.max(columns.length + 1, 1);
  if (!rows.length) {
    quantitySummaryTable.innerHTML = `<tr><td colspan="${colspan}" class="empty-state">Aucune quantité commandée pour le moment.</td></tr>`;
    return;
  }

  const menNetTotalRow = menNetTotal !== null
    ? `<tr><td colspan="${colspan - 1}"><strong>Montant net total, remises MEN appliquées</strong></td><td><strong>${escapeHtml(formatEuros(menNetTotal))}</strong></td></tr>`
    : "";

  quantitySummaryTable.innerHTML = rows
    .map((row) => `
      <tr>
        ${columns.map((column) => isQuantitySubColumn(column)
          ? `<td>${row.subTotals[column] !== undefined ? escapeHtml(String(row.subTotals[column])) : ""}</td>`
          : `<td>${escapeHtml(displayColumnValue(column, row.values[column]))}</td>`).join("")}
        <td><strong>${escapeHtml(row.quantity)}</strong></td>
      </tr>
    `)
    .join("") + menNetTotalRow;
}

// Valeur à afficher/exporter pour une colonne du "Récap des quantités" : une
// colonne "LIV n" (pré-cadencier) montre la somme déjà calculée dans
// renderQuantitySummary() (row.subTotals), jamais la valeur brute d'une seule
// réponse — sinon export et écran se contrediraient.
function quantitySummaryCellValue(row, column) {
  if (isQuantitySubColumn(column)) {
    return row.subTotals && row.subTotals[column] !== undefined ? String(row.subTotals[column]) : "";
  }
  return String(row.values[column] || "");
}

function exportQuantitySummaryToPdf() {
  const { columns, rows, menNetTotal } = lastQuantitySummary;

  if (!rows.length) {
    alert("Aucune quantité commandée à exporter pour cette période.");
    return;
  }

  const JsPdfCtor = window.jspdf && window.jspdf.jsPDF;
  if (!JsPdfCtor) {
    alert("L'export PDF n'a pas pu se charger. Vérifiez votre connexion puis réessayez.");
    return;
  }

  const doc = new JsPdfCtor({ orientation: "portrait", unit: "pt", format: "a4" });

  const campaignLabel = selectedAdminCampaign ? (selectedAdminCampaign.title || selectedAdminCampaign.name || "") : "";
  const periodLabel = (campaignPeriodFilter && campaignPeriodFilter.options.length && campaignPeriodFilter.selectedIndex >= 0)
    ? campaignPeriodFilter.options[campaignPeriodFilter.selectedIndex].textContent
    : "";

  doc.setFontSize(14);
  doc.text("Récap des quantités commandées", 40, 40);
  doc.setFontSize(10);
  doc.setTextColor(90);
  const subtitleParts = [campaignLabel, periodLabel].filter(Boolean);
  if (subtitleParts.length) doc.text(subtitleParts.join(" — "), 40, 58);
  doc.setTextColor(0);

  const head = [[...columns, "Quantité totale"]];
  const body = rows.map((row) => [
    ...columns.map((column) => quantitySummaryCellValue(row, column)),
    String(row.quantity)
  ]);
  if (menNetTotal !== null && menNetTotal !== undefined) {
    body.push([...columns.map(() => ""), ""]);
    body[body.length - 1][0] = "Montant net total, remises MEN appliquées";
    body[body.length - 1][columns.length] = formatEuros(menNetTotal);
  }

  doc.autoTable({
    head,
    body,
    startY: subtitleParts.length ? 72 : 56,
    styles: { fontSize: 9, cellPadding: 6 },
    headStyles: { fillColor: [0, 105, 62], textColor: 255 },
    columnStyles: { [columns.length]: { fontStyle: "bold", halign: "right" } }
  });

  const datePart = new Date().toISOString().slice(0, 10);
  doc.save(`recap-quantites-${datePart}.pdf`);
}

function exportQuantitySummaryToExcel() {
  const { columns, rows, menNetTotal } = lastQuantitySummary;

  if (!rows.length) {
    alert("Aucune quantité commandée à exporter pour cette période.");
    return;
  }

  if (!globalThis.XLSX) {
    alert("L'export Excel n'a pas pu se charger. Vérifiez votre connexion puis réessayez.");
    return;
  }

  const header = [...columns, "Quantité totale"];
  const data = rows.map((row) => [
    ...columns.map((column) => quantitySummaryCellValue(row, column)),
    row.quantity
  ]);
  if (menNetTotal !== null && menNetTotal !== undefined) {
    const totalRow = columns.map(() => "");
    totalRow[0] = "Montant net total, remises MEN appliquées";
    totalRow.push(formatEuros(menNetTotal));
    data.push(totalRow);
  }

  const sheet = globalThis.XLSX.utils.aoa_to_sheet([header, ...data]);
  const workbook = globalThis.XLSX.utils.book_new();
  globalThis.XLSX.utils.book_append_sheet(workbook, sheet, "Récap quantités");

  const datePart = new Date().toISOString().slice(0, 10);
  globalThis.XLSX.writeFile(workbook, `recap-quantites-${datePart}.xlsx`);
}

const POLL_CHART_COLORS = [
  "#2a78d6", // bleu
  "#008300", // vert
  "#e87ba4", // magenta
  "#eda100", // jaune
  "#1baf7a", // aqua
  "#eb6834", // orange
  "#4a3aa7", // violet
  "#e34948"  // rouge
];

function pollChartColor(index) {
  return POLL_CHART_COLORS[index % POLL_CHART_COLORS.length];
}

function renderPollQuestionChart(question, responses, questionList) {
  if (question.type === "texte_libre") {
    const answers = responses
      .map((response) => ({
        pharmacyName: response.pharmacyName,
        text: response.answers ? response.answers[question.id] : (questionList.length === 1 ? response.answer : "")
      }))
      .filter((item) => item.text && !Array.isArray(item.text));

    return `
      <div class="poll-chart-card">
        <h3>${escapeHtml(question.label)}</h3>
        <p class="poll-chart-meta">${answers.length} réponse${answers.length > 1 ? "s" : ""} sur cette question</p>
        <ul class="poll-freetext-list">
          ${answers.length
            ? answers.map((item) => `<li><strong>${escapeHtml(item.pharmacyName)}</strong> — ${escapeHtml(item.text)}</li>`).join("")
            : '<li class="empty-state">Aucune réponse pour le moment.</li>'}
        </ul>
      </div>
    `;
  }

  const counts = new Map(question.options.map((option) => [option, 0]));
  let answeredCount = 0;
  responses.forEach((response) => {
    const raw = response.answers ? response.answers[question.id] : (questionList.length === 1 ? response.answer : undefined);
    const values = Array.isArray(raw) ? raw : (raw ? [raw] : []);
    if (!values.length) return;
    answeredCount += 1;
    values.forEach((value) => {
      if (counts.has(value)) counts.set(value, counts.get(value) + 1);
    });
  });

  const bars = question.options.map((option, index) => {
    const count = counts.get(option) || 0;
    const pct = answeredCount ? Math.round((count / answeredCount) * 100) : 0;
    const color = pollChartColor(index);
    return `
      <div class="poll-bar-row">
        <div class="poll-bar-label">${escapeHtml(option)}</div>
        <div class="poll-bar-track">
          <div class="poll-bar-fill" style="width:${pct}%; background:${color};"></div>
        </div>
        <div class="poll-bar-value">${count} <span>(${pct}%)</span></div>
      </div>
    `;
  }).join("");

  return `
    <div class="poll-chart-card">
      <h3>${escapeHtml(question.label)}${question.type === "choix_multiple" ? ' <span class="poll-chart-type-tag">choix multiple</span>' : ""}</h3>
      <p class="poll-chart-meta">${answeredCount} réponse${answeredCount > 1 ? "s" : ""} sur cette question${question.type === "choix_multiple" ? " — plusieurs choix possibles, le total peut dépasser 100 %" : ""}</p>
      <div class="poll-bar-chart">${bars}</div>
    </div>
  `;
}

function renderPollCharts(questionList, responses) {
  if (!pollChartsContainer) return;
  if (!responses.length || !questionList.length) {
    pollChartsContainer.innerHTML = "";
    return;
  }
  pollChartsContainer.innerHTML = questionList
    .map((question) => renderPollQuestionChart(question, responses, questionList))
    .join("");
}

let publicPollResultsTimer = null;
let publicPollResultsPollId = "";

function renderPublicPollQuestionChart(question, countData) {
  const total = countData ? countData.answered : 0;
  const options = countData ? countData.options : [];
  const bars = options.map((entry, index) => {
    const pct = total ? Math.round((entry.count / total) * 100) : 0;
    const color = pollChartColor(index);
    return `
      <div class="poll-bar-row">
        <div class="poll-bar-label">${escapeHtml(entry.option)}</div>
        <div class="poll-bar-track">
          <div class="poll-bar-fill" style="width:${pct}%; background:${color};"></div>
        </div>
        <div class="poll-bar-value">${entry.count} <span>(${pct}%)</span></div>
      </div>
    `;
  }).join("");

  return `
    <div class="poll-chart-card">
      <h3>${escapeHtml(question.label)}${question.type === "choix_multiple" ? ' <span class="poll-chart-type-tag">choix multiple</span>' : ""}</h3>
      <p class="poll-chart-meta">${total} réponse${total > 1 ? "s" : ""} sur cette question${question.type === "choix_multiple" ? " — plusieurs choix possibles, le total peut dépasser 100 %" : ""}</p>
      <div class="poll-bar-chart">${bars}</div>
    </div>
  `;
}

async function refreshPublicPollResults(pollId) {
  if (!publicPollResultsCharts) return;
  let data = null;
  try {
    data = await requestJson(`/api/poll-results/${encodeURIComponent(pollId)}`);
  } catch (error) {
    data = null;
  }

  if (!data) {
    if (publicPollResultsTitle) publicPollResultsTitle.textContent = "Sondage introuvable";
    if (publicPollResultsMeta) publicPollResultsMeta.textContent = "";
    publicPollResultsCharts.innerHTML = "";
    if (publicPollResultsEmpty) {
      publicPollResultsEmpty.hidden = false;
      publicPollResultsEmpty.textContent = "Ce sondage n'existe pas ou n'est plus disponible.";
    }
    return;
  }

  if (publicPollResultsTitle) publicPollResultsTitle.textContent = data.question || "Résultats du sondage";
  if (publicPollResultsMeta) {
    publicPollResultsMeta.textContent = `${data.totalResponses} réponse${data.totalResponses > 1 ? "s" : ""} au total${data.closed ? " — sondage clos" : " — sondage en cours"}`;
  }

  if (!data.totalResponses || !data.questions.length) {
    publicPollResultsCharts.innerHTML = "";
    if (publicPollResultsEmpty) {
      publicPollResultsEmpty.hidden = false;
      publicPollResultsEmpty.textContent = "Aucune réponse pour le moment.";
    }
    return;
  }

  if (publicPollResultsEmpty) publicPollResultsEmpty.hidden = true;
  publicPollResultsCharts.innerHTML = data.questions
    .map((question) => renderPublicPollQuestionChart(question, data.counts[question.id]))
    .join("");
}

function showPublicPollResults(pollId) {
  publicPollResultsPollId = pollId;
  campaignPicker.hidden = true;
  setHeroVisible(false);
  form.hidden = true;
  pollForm.hidden = true;
  if (satisfactionPage) satisfactionPage.hidden = true;
  profileUpdateForm.hidden = true;
  batValidationForm.hidden = true;
  if (precommandandesListPage) precommandandesListPage.hidden = true;
  if (sondagesListPage) sondagesListPage.hidden = true;
  if (pendingDocumentsListPage) pendingDocumentsListPage.hidden = true;
  if (upcomingListPage) upcomingListPage.hidden = true;
  if (attestationPage) attestationPage.hidden = true;
  if (pharmacyGate) pharmacyGate.hidden = true;

  refreshPublicPollResults(pollId);
  if (publicPollResultsTimer) clearInterval(publicPollResultsTimer);
  publicPollResultsTimer = setInterval(() => refreshPublicPollResults(pollId), 15000);
  publicPollResultsPage.hidden = false;
  publicPollResultsPage.scrollIntoView({ behavior: "smooth", block: "start" });
}

async function renderPollResults() {
  if (!adminUnlocked || !selectedAdminPoll) return;

  const responses = (await getPollResponses()).filter((item) => responseMatchesPoll(item, selectedAdminPoll));
  const questionList = pollQuestionList(selectedAdminPoll);
  const showQuestionLabels = questionList.length > 1;

  const pollAnsweredNames = pharmacyNamesForResponses(responses);
  const pollUnansweredNames = unansweredNamesForResponses(responses);

  if (pollAnsweredPharmacies) {
    pollAnsweredPharmacies.innerHTML = pharmacyListMarkup(pollAnsweredNames, "Aucune réponse pour le moment.");
  }

  if (pollUnansweredPharmacies) {
    pollUnansweredPharmacies.innerHTML = pharmacyListMarkup(pollUnansweredNames, "Toutes les pharmacies actives ont répondu.");
  }
  const metricCards = [
    `<div><span>${responses.length}</span><p>Réponse${responses.length > 1 ? "s" : ""}</p></div>`,
    `<div><span>${pollUnansweredNames.length}</span><p>sans réponse</p></div>`,
    ...questionList.flatMap((question) => {
      if (question.type === "texte_libre") return [];
      const counts = new Map(question.options.map((option) => [option, 0]));
      responses.forEach((response) => {
        const raw = response.answers ? response.answers[question.id] : (questionList.length === 1 ? response.answer : undefined);
        const values = Array.isArray(raw) ? raw : (raw ? [raw] : []);
        values.forEach((value) => {
          if (counts.has(value)) counts.set(value, counts.get(value) + 1);
        });
      });
      return question.options.map((option) => `
        <div>
          <span>${counts.get(option) || 0}</span>
          <p>${showQuestionLabels ? `${escapeHtml(question.label)} — ` : ""}${escapeHtml(option)}</p>
        </div>
      `);
    })
  ];
  pollResultsSummary.innerHTML = metricCards.join("");
  renderPollCharts(questionList, responses);

  if (!responses.length) {
    pollResponsesTable.innerHTML = '<tr><td colspan="4" class="empty-state">Aucune réponse enregistrée pour le moment.</td></tr>';
    return;
  }

  pollResponsesTable.innerHTML = responses
    .slice()
    .reverse()
    .map((response) => `
      <tr>
        <td>${escapeHtml(response.createdAt)}</td>
        <td><strong>${escapeHtml(response.pharmacyName)}</strong></td>
        <td>${escapeHtml(response.answer)}</td>
        <td>${escapeHtml(response.freeText || "-")}</td>
      </tr>
    `)
    .join("");
}

function renderInfoResults() {
  if (!adminUnlocked || !selectedAdminInfoForm) return;

  const responses = infoResponses.filter((item) => responseMatchesInfoForm(item, selectedAdminInfoForm));
  const answeredNames = pharmacyNamesForResponses(responses);
  const unansweredNames = unansweredNamesForResponses(responses);

  infoAnsweredPharmacies.innerHTML = pharmacyListMarkup(answeredNames, "Aucune réponse pour le moment.");
  infoUnansweredPharmacies.innerHTML = pharmacyListMarkup(unansweredNames, "Toutes les pharmacies actives ont répondu.");
  infoResultsSummary.innerHTML = [
    `<div><span>${responses.length}</span><p>fiche${responses.length > 1 ? "s" : ""} reçue${responses.length > 1 ? "s" : ""}</p></div>`,
    `<div><span>${answeredNames.length}</span><p>pharmacie${answeredNames.length > 1 ? "s" : ""} à jour</p></div>`,
    `<div><span>${unansweredNames.length}</span><p>sans réponse</p></div>`
  ].join("");

  if (!responses.length) {
    infoResponsesTable.innerHTML = '<tr><td colspan="6" class="empty-state">Aucune fiche reçue pour le moment.</td></tr>';
    return;
  }

  infoResponsesTable.innerHTML = responses
    .slice()
    .reverse()
    .map((response) => `
      <tr>
        <td>${escapeHtml(response.createdAt || "")}</td>
        <td><strong>${escapeHtml(response.pharmacyName || "")}</strong></td>
        <td>
          ${escapeHtml(response.address || "-")}<br>
          ${escapeHtml(response.postalCode || "")} ${escapeHtml(response.city || "")}<br>
          Téléphone : <strong>${escapeHtml(response.phone || "-")}</strong><br>
          Titulaire : <strong>${escapeHtml(response.ownerEmail || response.email || "-")}</strong><br>
          Équipe : <strong>${escapeHtml(response.teamEmail || "-")}</strong>
        </td>
        <td>
          Facebook : ${escapeHtml(response.facebook || "-")}<br>
          Instagram : ${escapeHtml(response.instagram || "-")}<br>
          LinkedIn : ${escapeHtml(response.linkedin || "-")}<br>
          TikTok : ${escapeHtml(response.tiktok || "-")}<br>
          Site : ${escapeHtml(response.website || "-")}
        </td>
        <td>${escapeHtml(formatProfileHours(response.hours || []) || "-").replaceAll("\n", "<br>")}</td>
        <td>
          ${(response.services || []).map((service) => `\u2022 ${escapeHtml(service)}`).join("<br>") || "-"}
          ${response.otherServices ? `<br><strong>Autres :</strong> ${escapeHtml(response.otherServices)}` : ""}
        </td>
      </tr>
    `)
    .join("");
}

async function exportPollToExcel() {
  if (!selectedAdminPoll) return;

  if (API_AVAILABLE && adminUnlocked) {
    window.location.href = `/api/poll-export.xls?code=${encodeURIComponent(ADMIN_CODE)}&poll=${encodeURIComponent(selectedAdminPoll.id)}`;
    adminMessage.textContent = "Export Excel du sondage généré.";
    return;
  }

  const responses = (await getPollResponses()).filter((item) => responseMatchesPoll(item, selectedAdminPoll));
  if (!responses.length) {
    adminMessage.textContent = "Aucune donnée de sondage à exporter.";
    return;
  }

  // Une colonne par question du sondage (ex : "Présence" et "Repas" séparées) au lieu
  // de tout mélanger dans une seule colonne "Réponse".
  const questionList = pollQuestionList(selectedAdminPoll);
  const multiQuestion = questionList.length > 1;
  const answerCellValue = (row, question) => {
    if (row.answers && row.answers[question.id] !== undefined) {
      const value = row.answers[question.id];
      return Array.isArray(value) ? value.join(", ") : String(value || "");
    }
    return questionList.length <= 1 ? (row.answer || "") : "";
  };
  const headings = [
    "Date",
    "Pharmacie",
    ...(multiQuestion ? [] : ["Question"]),
    ...questionList.map((question) => question.label || "Réponse"),
    "Commentaire / précision"
  ];
  const body = responses.map((row) => `
    <tr>
      <td>${escapeHtml(row.createdAt)}</td>
      <td>${escapeHtml(row.pharmacyName)}</td>
      ${multiQuestion ? "" : `<td>${escapeHtml(row.pollQuestion)}</td>`}
      ${questionList.map((question) => `<td>${escapeHtml(answerCellValue(row, question))}</td>`).join("")}
      <td>${escapeHtml(row.freeText || "")}</td>
    </tr>
  `).join("");

  const workbook = `
    <html>
      <head><meta charset="utf-8"></head>
      <body>
        <table border="1">
          <thead><tr>${headings.map((heading) => `<th>${heading}</th>`).join("")}</tr></thead>
          <tbody>${body}</tbody>
        </table>
      </body>
    </html>
  `;

  const blob = new Blob([workbook], { type: "application/vnd.ms-excel;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `sondage-soguasphar-${new Date().toISOString().slice(0, 10)}.xls`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  adminMessage.textContent = "Export Excel du sondage généré.";
}

function exportInfoToExcel() {
  if (!selectedAdminInfoForm) return;
  if (API_AVAILABLE && adminUnlocked) {
    window.location.href = `/api/info-export.xls?code=${encodeURIComponent(ADMIN_CODE)}&form=${encodeURIComponent(selectedAdminInfoForm.id)}`;
    adminMessage.textContent = "Export Excel des fiches pharmacies généré.";
    return;
  }

  const responses = infoResponses.filter((item) => responseMatchesInfoForm(item, selectedAdminInfoForm));
  if (!responses.length) {
    adminMessage.textContent = "Aucune fiche pharmacie à exporter.";
    return;
  }

  const headings = ["Date", "Pharmacie", "Adresse", "Code postal", "Ville", "Téléphone", "Mail titulaire", "Mail équipe", "Facebook", "Instagram", "LinkedIn", "TikTok", "Site internet", "Horaires", "Services", "Autres services", "Commentaire"];
  const body = responses.map((row) => `
    <tr>
      <td>${escapeHtml(row.createdAt)}</td>
      <td>${escapeHtml(row.pharmacyName)}</td>
      <td>${escapeHtml(row.address)}</td>
      <td>${escapeHtml(row.postalCode)}</td>
      <td>${escapeHtml(row.city)}</td>
      <td>${escapeHtml(row.phone)}</td>
      <td>${escapeHtml(row.ownerEmail || row.email || "")}</td>
      <td>${escapeHtml(row.teamEmail)}</td>
      <td>${escapeHtml(row.facebook)}</td>
      <td>${escapeHtml(row.instagram)}</td>
      <td>${escapeHtml(row.linkedin)}</td>
      <td>${escapeHtml(row.tiktok)}</td>
      <td>${escapeHtml(row.website)}</td>
      <td>${escapeHtml(formatProfileHours(row.hours || []))}</td>
      <td>${escapeHtml((row.services || []).join(", "))}</td>
      <td>${escapeHtml(row.otherServices)}</td>
      <td>${escapeHtml(row.notes)}</td>
    </tr>
  `).join("");

  const workbook = `
    <html>
      <head><meta charset="utf-8"></head>
      <body>
        <table border="1">
          <thead><tr>${headings.map((heading) => `<th>${heading}</th>`).join("")}</tr></thead>
          <tbody>${body}</tbody>
        </table>
      </body>
    </html>
  `;

  const blob = new Blob([workbook], { type: "application/vnd.ms-excel;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `fiches-pharmacies-${new Date().toISOString().slice(0, 10)}.xls`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  adminMessage.textContent = "Export Excel des fiches pharmacies généré.";
}

function exportPharmacyPasswordsToExcel() {
  if (!adminUnlocked) return;
  if (!pharmacies.length) {
    adminMessage.textContent = "Aucun accès pharmacie à exporter.";
    return;
  }

  const sortedPharmacies = pharmacies
    .slice()
    .sort((a, b) => String(a.name || "").localeCompare(String(b.name || ""), "fr"));
  const headings = ["Pharmacie", "Accès actif", "Mot de passe à changer", "Demande de réinitialisation", "Date de demande"];
  const body = sortedPharmacies.map((pharmacy) => `
    <tr>
      <td>${escapeHtml(pharmacy.name || "")}</td>
      <td>${pharmacy.active === false ? "Non" : "Oui"}</td>
      <td>${pharmacy.mustChangePassword === false ? "Non" : "Oui"}</td>
      <td>${pharmacy.passwordResetRequested ? "Oui" : "Non"}</td>
      <td>${escapeHtml(pharmacy.passwordResetRequestedAt || "")}</td>
    </tr>
  `).join("");

  const workbook = `
    <html>
      <head><meta charset="utf-8"></head>
      <body>
        <table border="1">
          <thead><tr>${headings.map((heading) => `<th>${heading}</th>`).join("")}</tr></thead>
          <tbody>${body}</tbody>
        </table>
      </body>
    </html>
  `;

  const blob = new Blob([workbook], { type: "application/vnd.ms-excel;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `mots-de-passe-pharmacies-${new Date().toISOString().slice(0, 10)}.xls`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  adminMessage.textContent = "Export Excel des mots de passe pharmacies généré.";
}

function exportBatToExcel() {
  const documents = batDocumentsForActivePharmacies();
  if (!documents.length) {
    adminMessage.textContent = "Aucun document à exporter.";
    return;
  }

  const headings = ["Pharmacie", "Statut", "Date", "Format(s) commandé(s)", "Quantité commandée", "Prix unitaire", "Montant total", "Correction / commentaire", "Document"];
  const body = documents.map((document) => {
    const response = batResponseForDocument(document);
    const status = normalizeValidationStatus(response?.status) || "En attente";
    const pharmacyName = response?.pharmacyName || document.pharmacyName;
    const orderItems = batOrderDetailsForPharmacyName(pharmacyName) || [];
    const formats = orderItems.map((item) => item.format).join(" + ");
    const quantities = orderItems.map((item) => item.quantity.toLocaleString("fr-FR")).join(" + ");
    const unitPrices = orderItems.map((item) => formatEuros(item.unitPrice)).join(" + ");
    const total = orderItems.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
    return `
      <tr>
        <td>${escapeHtml(pharmacyName)}</td>
        <td>${escapeHtml(status)}</td>
        <td>${escapeHtml(response?.updatedAt || response?.createdAt || "")}</td>
        <td>${escapeHtml(formats)}</td>
        <td>${escapeHtml(quantities)}</td>
        <td>${escapeHtml(unitPrices)}</td>
        <td>${orderItems.length ? escapeHtml(formatEuros(total)) : ""}</td>
        <td>${escapeHtml(response?.comment || "")}</td>
        <td>${escapeHtml(document.url)}</td>
      </tr>
    `;
  }).join("");

  const workbook = `
    <html>
      <head><meta charset="utf-8"></head>
      <body>
        <table border="1">
          <thead><tr>${headings.map((heading) => `<th>${heading}</th>`).join("")}</tr></thead>
          <tbody>${body}</tbody>
        </table>
      </body>
    </html>
  `;

  const blob = new Blob([workbook], { type: "application/vnd.ms-excel;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `validations-documents-${new Date().toISOString().slice(0, 10)}.xls`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  adminMessage.textContent = "Export Excel des validations généré.";
}

// Pré-cadencier (ex: Roche Diabète 2027) — corrigé le 23/10/2026. L'ancien export
// de ce bouton (redirection vers /api/export.xls, qui génère un tableau HTML
// déguisé en .xls) ne distinguait jamais les 4 livraisons ni leurs dates, et son
// format "faux .xls" fait parfois croire à un export cassé une fois ouvert dans
// Excel. Pour une opération de ce type UNIQUEMENT (détectée par la présence de
// colonnes "LIV n"), on génère ici un vrai classeur .xlsx (2 feuilles) directement
// dans le navigateur avec la bibliothèque déjà chargée pour "Récap des quantités"
// (globalThis.XLSX, CDN) — aucune autre opération n'est concernée.
async function exportPrecadencierToExcel(quantityColumns) {
  if (!globalThis.XLSX) {
    alert("L'export Excel n'a pas pu se charger. Vérifiez votre connexion puis réessayez.");
    return;
  }

  const responses = (await getResponses())
    .filter((item) => responseMatchesCampaign(item, selectedAdminCampaign))
    .filter(responseMatchesAdminPeriod);

  if (!responses.length) {
    alert("Aucune donnée à exporter pour cette période.");
    return;
  }

  const isoToExcelDate = (iso) => {
    if (!iso) return "";
    const date = new Date(`${iso}T00:00:00`);
    return Number.isNaN(date.getTime()) ? "" : date;
  };
  // Nombre si une quantité a réellement été saisie, chaîne vide sinon — une
  // livraison jamais remplie ne doit jamais devenir un 0 confirmé.
  const numOrBlank = (raw) => (raw === undefined || String(raw).trim() === "" ? "" : (Number(String(raw).replace(",", ".")) || 0));

  const detailHeader = ["Pharmacie", "Statut", "Produit", "Code ACL",
    ...quantityColumns.flatMap((column) => [column.trim(), `Date souhaitée — ${column.trim()}`]),
    "Total annuel", "Commentaire"];
  const detailRows = [detailHeader];

  responses.forEach((response) => {
    const dates = response.deliveryDates || [];
    const items = response.products && response.products.length ? response.products : [null];
    items.forEach((item) => {
      if (!item) {
        detailRows.push([response.pharmacyName, response.interest, "", "", ...quantityColumns.flatMap(() => ["", ""]), "", response.notes || ""]);
        return;
      }
      const acl = String(item.values?.["CODE ACL"] ?? item.values?.["Code ACL"] ?? "");
      const row = [response.pharmacyName, response.interest, productDisplayLabel(item.values), acl];
      quantityColumns.forEach((column, index) => {
        row.push(numOrBlank(item.values?.[column]));
        row.push(isoToExcelDate(dates[index]));
      });
      row.push(numOrBlank(item.quantity));
      row.push(response.notes || "");
      detailRows.push(row);
    });
  });

  // Récapitulatif : sommes par produit et par livraison, puis total annuel —
  // même agrégation que renderQuantitySummary() (écran "Récap des quantités").
  const totals = new Map();
  responses.forEach((response) => {
    (response.products || []).forEach((item) => {
      const key = String(item.rowId || productDisplayLabel(item.values));
      const existing = totals.get(key) || {
        label: productDisplayLabel(item.values),
        acl: String(item.values?.["CODE ACL"] ?? item.values?.["Code ACL"] ?? ""),
        subTotals: quantityColumns.map(() => 0),
        hasSub: quantityColumns.map(() => false),
        total: 0
      };
      quantityColumns.forEach((column, index) => {
        const raw = item.values?.[column];
        if (raw !== undefined && String(raw).trim() !== "") {
          existing.subTotals[index] += Number(String(raw).replace(",", ".")) || 0;
          existing.hasSub[index] = true;
        }
      });
      existing.total += Number(String(item.quantity || "0").replace(",", ".")) || 0;
      totals.set(key, existing);
    });
  });

  const summaryHeader = ["Produit", "Code ACL", ...quantityColumns.map((column) => column.trim()), "Total annuel"];
  const summaryRows = [summaryHeader];
  [...totals.values()]
    .filter((row) => row.total > 0)
    .sort((a, b) => a.label.localeCompare(b.label, "fr"))
    .forEach((row) => {
      summaryRows.push([
        row.label,
        row.acl,
        ...row.subTotals.map((value, index) => (row.hasSub[index] ? value : "")),
        row.total
      ]);
    });

  const workbook = globalThis.XLSX.utils.book_new();
  globalThis.XLSX.utils.book_append_sheet(workbook, globalThis.XLSX.utils.aoa_to_sheet(detailRows), "Détail");
  globalThis.XLSX.utils.book_append_sheet(workbook, globalThis.XLSX.utils.aoa_to_sheet(summaryRows), "Récapitulatif");

  const campaignSlug = (selectedAdminCampaign?.id || "precadencier").toString();
  const datePart = new Date().toISOString().slice(0, 10);
  globalThis.XLSX.writeFile(workbook, `${campaignSlug}-${datePart}.xlsx`);
  adminMessage.textContent = "Export Excel généré.";
}

async function exportToExcel() {
  const quantityColumns = quantitySubColumnsOf(currentOrderTemplate.columns);
  if (quantityColumns.length) {
    await exportPrecadencierToExcel(quantityColumns);
    return;
  }

  if (API_AVAILABLE && adminUnlocked && selectedAdminCampaign) {
    const periodParam = selectedAdminPeriodId ? `&period=${encodeURIComponent(selectedAdminPeriodId)}` : "";
    window.location.href = `/api/export.xls?code=${encodeURIComponent(ADMIN_CODE)}&campaign=${encodeURIComponent(selectedAdminCampaign.id)}${periodParam}`;
    adminMessage.textContent = "Export Excel généré.";
    return;
  }

  const responses = (await getResponses())
    .filter((item) => responseMatchesCampaign(item, selectedAdminCampaign))
    .filter(responseMatchesAdminPeriod);
  if (!responses.length) {
    adminMessage.textContent = "Aucune donnée à exporter.";
    return;
  }

  // Les colonnes produit ne sont plus fixes : on prend l'union des colonnes
  // rencontrées dans les réponses à exporter, dans l'ordre de première apparition
  // (même logique que l'export généré côté serveur dans sendExcel()).
  const rows = responses.flatMap((response) => {
    if (!response.products.length) {
      return [{
        date: response.createdAt,
        updatedAt: response.updatedAt || "",
        pharmacie: response.pharmacyName,
        statut: response.interest,
        values: {},
        quantite: "",
        commentaire: response.notes || ""
      }];
    }

    return response.products.map((item) => ({
      date: response.createdAt,
      updatedAt: response.updatedAt || "",
      pharmacie: response.pharmacyName,
      statut: response.interest,
      values: item.values || {},
      quantite: item.quantity,
      commentaire: response.notes || ""
    }));
  });

  const productColumns = [];
  rows.forEach((row) => {
    Object.keys(row.values || {}).forEach((column) => {
      if (!productColumns.includes(column)) productColumns.push(column);
    });
  });

  const headings = ["Date", "Modifié le", "Pharmacie", "Statut", ...productColumns, "Quantité", "Commentaire"];
  const body = rows.map((row) => `
    <tr>
      <td>${escapeHtml(row.date)}</td>
      <td>${escapeHtml(row.updatedAt)}</td>
      <td>${escapeHtml(row.pharmacie)}</td>
      <td>${escapeHtml(row.statut)}</td>
      ${productColumns.map((column) => `<td>${escapeHtml(displayColumnValue(column, row.values[column]))}</td>`).join("")}
      <td>${escapeHtml(row.quantite)}</td>
      <td>${escapeHtml(row.commentaire)}</td>
    </tr>
  `).join("");

  const workbook = `
    <html>
      <head><meta charset="utf-8"></head>
      <body>
        <table border="1">
          <thead><tr>${headings.map((heading) => `<th>${heading}</th>`).join("")}</tr></thead>
          <tbody>${body}</tbody>
        </table>
      </body>
    </html>
  `;

  const blob = new Blob([workbook], { type: "application/vnd.ms-excel;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `recap-soguasphar-${new Date().toISOString().slice(0, 10)}.xls`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  adminMessage.textContent = "Export Excel généré.";
}

// Bascule l'affichage sur l'onglet "Administration", comme si on avait
// cliqué dessus. Utilisé pour qu'une administratrice SOGUASPHAR arrive
// directement sur le tableau de bord, que ce soit juste après une connexion
// par e-mail/mot de passe ou au rechargement d'une session déjà ouverte.
async function activateAdminView() {
  const adminViewBtn = document.querySelector('.switch-btn[data-view="adminView"]');
  const adminViewSection = document.querySelector("#adminView");
  if (!adminViewBtn || !adminViewSection) return;
  document.querySelectorAll(".switch-btn").forEach((item) => item.classList.remove("active"));
  document.querySelectorAll(".view").forEach((item) => item.classList.remove("active"));
  adminViewBtn.classList.add("active");
  adminViewSection.classList.add("active");
  await renderAdmin();
}

document.querySelectorAll(".switch-btn").forEach((button) => {
  button.addEventListener("click", async () => {
    document.querySelectorAll(".switch-btn").forEach((item) => item.classList.remove("active"));
    document.querySelectorAll(".view").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    document.querySelector(`#${button.dataset.view}`).classList.add("active");
    if (button.dataset.view === "formView") {
      // Une administratrice SOGUASPHAR revenant sur "Formulaire" voit
      // directement le contenu (pas d'écran de connexion pharmacie).
      renderPharmacyAccess();
      // Après une connexion par e-mail/mot de passe, l'administratrice est
      // envoyée directement sur "Administration" (activateAdminView) : rien
      // n'a encore affiché le menu "Formulaire". Si elle clique ensuite sur
      // "Formulaire" sans avoir de pharmacie choisie, renderPharmacyAccess()
      // ne montre rien (ni écran de connexion, ni menu) → écran vide, sans
      // bouton retour. On affiche alors le menu principal (corrigé le
      // 13/10/2026). Si une page précise était déjà ouverte, on la laisse
      // telle quelle.
      if (!isFormViewContentVisible()) {
        showCampaignPicker();
      }
    } else {
      await renderAdmin();
    }
  });
});

document.addEventListener("click", (event) => {
  const pdfTrigger = event.target.closest("[data-attachment-pdf]");
  if (pdfTrigger) {
    event.preventDefault();
    openPdfPreview(pdfTrigger.getAttribute("data-attachment-pdf"), pdfTrigger.getAttribute("data-attachment-title") || "Document");
    return;
  }

  const previewLink = event.target.closest("[data-preview-image]");
  if (previewLink) {
    event.preventDefault();
    const image = previewLink.querySelector("img");
    openImagePreview(previewLink.getAttribute("href"), image?.alt || "Image");
    return;
  }

  if (event.target.closest("[data-close-image-preview]")) {
    closeImagePreview();
  }
});

imagePreviewClose?.addEventListener("click", closeImagePreview);
imagePreviewCloseBtn?.addEventListener("click", closeImagePreview);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeImagePreview();
    closePdfPreview();
    closeReminderModal();
    closeRelaunchModal();
  }
});

document.querySelectorAll('input[name="interest"]').forEach((input) => {
  input.addEventListener("change", updateQuantityVisibility);
});

productRows?.addEventListener("input", (event) => {
  const subInput = event.target.closest(".quantity-sub-input");
  if (subInput) {
    recomputeRowTotal(subInput.dataset.id);
    renderMixedDiscountSummary();
  }
  const input = event.target.closest(".product-quantity");
  if (input) validateQuantityInput(input);
  if (event.target.closest(".product-quantity")) {
    renderMixedDiscountSummary();
    renderMenMixedDiscountFormColumns();
  }
});

productRows?.addEventListener("change", (event) => {
  const subInput = event.target.closest(".quantity-sub-input");
  if (subInput) {
    recomputeRowTotal(subInput.dataset.id);
    renderMixedDiscountSummary();
  }
  const input = event.target.closest(".product-quantity");
  if (input) validateQuantityInput(input);
  if (event.target.closest(".product-quantity")) {
    renderMixedDiscountSummary();
    renderMenMixedDiscountFormColumns();
  }
});

adminDashboardNav?.addEventListener("click", async (event) => {
  const groupButton = event.target.closest("[data-admin-group]");
  if (groupButton) {
    const nextSection = ADMIN_GROUP_DEFAULT_SECTION[groupButton.dataset.adminGroup] || "campaign-new";
    await showAdminSectionFresh(nextSection);
    return;
  }

  const button = event.target.closest("[data-admin-section]");
  if (!button) return;
  await showAdminSectionFresh(button.dataset.adminSection);
});

adminResetAlert?.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-open-reset-requests]");
  if (!button) return;
  await showAdminSectionFresh("parametre");
  pharmacyOverviewTable?.scrollIntoView({ behavior: "smooth", block: "start" });
});

togglePharmacyPassword?.addEventListener("click", () => {
  const isPassword = pharmacyPassword.type === "password";
  pharmacyPassword.type = isPassword ? "text" : "password";
  togglePharmacyPassword.textContent = isPassword ? "Masquer" : "Voir";
  togglePharmacyPassword.setAttribute("aria-label", isPassword ? "Masquer le mot de passe" : "Afficher le mot de passe");
});

forgotPharmacyPasswordBtn?.addEventListener("click", () => {
  forgotPharmacyPasswordForm.hidden = !forgotPharmacyPasswordForm.hidden;
  if (!forgotPharmacyPasswordForm.hidden) {
    forgotPharmacyName.focus();
  }
});

forgotPharmacyPasswordForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const pharmacyName = forgotPharmacyName.value.trim();
  if (!pharmacyName) {
    pharmacyLoginMessage.textContent = "Indiquez le nom de votre pharmacie.";
    return;
  }

  try {
    await requestPharmacyPasswordReset(pharmacyName);
    forgotPharmacyPasswordForm.reset();
    forgotPharmacyPasswordForm.hidden = true;
    pharmacyLoginMessage.textContent = "Demande transmise. L'administrateur pourra réinitialiser votre mot de passe.";
  } catch (error) {
    pharmacyLoginMessage.textContent = error.message || "Impossible de transmettre la demande. Réessayez.";
  }
});

pharmacyLoginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const password = pharmacyPassword.value.trim();
  if (!password) {
    pharmacyLoginMessage.textContent = "Indiquez le mot de passe pharmacie.";
    return;
  }

  try {
    const pharmacy = await loginPharmacy(password);
    if (pharmacy.mustChangePassword) {
      pendingPasswordPharmacy = pharmacy;
      pendingInitialPassword = password;
      pharmacyPassword.value = "";
      pharmacyLoginMessage.textContent = "";
      renderPharmacyAccess();
      newPharmacyPassword.focus();
      return;
    }

    currentPharmacy = pharmacy;
    archivedOrdersVisible = false;
    localStorage.setItem(PHARMACY_SESSION_KEY, JSON.stringify(currentPharmacy));
    pharmacyPassword.value = "";
    pharmacyLoginMessage.textContent = "";
    renderCampaignPickers();
    showCampaignPicker();
    renderPharmacyAccess();
    await Promise.all([
      refreshPharmacyPollAnswers(),
      refreshPharmacyCampaignResponses(),
      refreshPharmacyInfoResponses(),
      refreshPharmacyValidationResponses()
    ]);
    renderCampaignPickers();
    showRequestedOperationOrMenu();
    renderPharmacyAccess();
  } catch {
    pharmacyLoginMessage.textContent = "Mot de passe pharmacie incorrect.";
  }
});

pharmacyPasswordChangeForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!pendingPasswordPharmacy || !pendingInitialPassword) {
    pharmacyLoginMessage.textContent = "Reconnectez-vous avec le mot de passe transmis.";
    pendingPasswordPharmacy = null;
    pendingInitialPassword = "";
    renderPharmacyAccess();
    return;
  }

  const newPassword = newPharmacyPassword.value.trim();
  const confirmation = confirmPharmacyPassword.value.trim();

  const ruleError = passwordRuleError(newPassword);
  if (ruleError) {
    pharmacyLoginMessage.textContent = ruleError;
    return;
  }

  if (newPassword !== confirmation) {
    pharmacyLoginMessage.textContent = "Les deux mots de passe ne sont pas identiques.";
    return;
  }

  try {
    currentPharmacy = await changePharmacyPassword(pendingPasswordPharmacy.id, pendingInitialPassword, newPassword);
    archivedOrdersVisible = false;
    localStorage.setItem(PHARMACY_SESSION_KEY, JSON.stringify(currentPharmacy));
    pendingPasswordPharmacy = null;
    pendingInitialPassword = "";
    newPharmacyPassword.value = "";
    confirmPharmacyPassword.value = "";
    pharmacyLoginMessage.textContent = "";
    renderCampaignPickers();
    showCampaignPicker();
    renderPharmacyAccess();
    await Promise.all([
      refreshPharmacyPollAnswers(),
      refreshPharmacyCampaignResponses(),
      refreshPharmacyInfoResponses(),
      refreshPharmacyValidationResponses()
    ]);
    renderCampaignPickers();
    showRequestedOperationOrMenu();
    renderPharmacyAccess();
  } catch {
    pharmacyLoginMessage.textContent = "Impossible d'enregistrer ce mot de passe. Réessayez.";
  }
});

logoutPharmacyBtn.addEventListener("click", async () => {
  // Une administratrice SOGUASPHAR qui quitte son aperçu "voir comme
  // pharmacie" ne doit SURTOUT PAS appeler /api/auth/logout : ça la
  // déconnecterait elle-même (sa session admin), pas une session pharmacie
  // qui n'a jamais existé ici.
  if (!isAdminPreviewMode()) {
    try {
      await requestJson("/api/auth/logout", { method: "POST" });
    } catch {
      // Non bloquant : on efface quand même la session côté navigateur.
    }
  }
  currentPharmacy = null;
  pendingPasswordPharmacy = null;
  pendingInitialPassword = "";
  pharmacyPollAnswers = {};
  pharmacyCampaignResponses = {};
  currentAttestation = null;
  currentAttestationResponse = null;
  archivedOrdersVisible = false;
  localStorage.removeItem(PHARMACY_SESSION_KEY);
  if (adminPreviewSelect) adminPreviewSelect.value = "";
  renderCampaignPickers();
  renderPharmacyAccess();
  showCampaignPicker();
});

// Administratrice SOGUASPHAR : choisir une pharmacie dans la liste pour voir
// exactement ce qu'elle voit (lecture seule, voir isAdminPreviewMode /
// blockIfAdminPreview) — sans jamais créer de vrai compte/session pharmacie.
adminPreviewSelect?.addEventListener("change", async () => {
  const pharmacyId = adminPreviewSelect.value;
  if (!pharmacyId) return;
  const pharmacy = pharmacies.find((item) => item && item.id === pharmacyId);
  if (!pharmacy) return;
  currentPharmacy = { id: pharmacy.id, name: pharmacy.name, isAdminPreview: true };
  pendingPasswordPharmacy = null;
  pharmacyPollAnswers = {};
  pharmacyCampaignResponses = {};
  currentAttestation = null;
  currentAttestationResponse = null;
  renderCampaignPickers();
  renderPharmacyAccess();
  showCampaignPicker();
  await Promise.all([
    refreshPharmacyPollAnswers(),
    refreshPharmacyCampaignResponses(),
    refreshPharmacyInfoResponses(),
    refreshPharmacyValidationResponses()
  ]);
  renderCampaignPickers();
  showRequestedOperationOrMenu();
});

// --- Nouveau système de connexion (email + mot de passe), en test ----------

switchToNewAuthBtn?.addEventListener("click", () => {
  showNewAuthScreen();
});

switchToOldAuthBtn?.addEventListener("click", () => {
  showOldAuthScreen();
});

toggleNewAuthPassword?.addEventListener("click", () => {
  const isPassword = newAuthPassword.type === "password";
  newAuthPassword.type = isPassword ? "text" : "password";
  toggleNewAuthPassword.textContent = isPassword ? "Masquer" : "Voir";
  toggleNewAuthPassword.setAttribute("aria-label", isPassword ? "Masquer le mot de passe" : "Afficher le mot de passe");
});

// Bouton "œil" générique pour tout champ mot de passe marqué
// data-toggle-password="<id du champ>" (création de mot de passe après
// invitation par e-mail, changement de mot de passe provisoire...). Ajouté
// le 15/10/2026 : une personne de l'équipe ne pouvait pas vérifier ce
// qu'elle tapait en créant son compte. Si un nouveau champ mot de passe est
// ajouté un jour, réutiliser ce même attribut plutôt que recréer un bouton.
document.querySelectorAll("[data-toggle-password]").forEach((button) => {
  const field = document.querySelector(`#${button.dataset.togglePassword}`);
  if (!field) return;
  button.addEventListener("click", () => {
    const isPassword = field.type === "password";
    field.type = isPassword ? "text" : "password";
    button.textContent = isPassword ? "Masquer" : "Voir";
    button.setAttribute("aria-label", isPassword ? "Masquer le mot de passe" : "Afficher le mot de passe");
  });
});

forgotNewAuthPasswordBtn?.addEventListener("click", () => {
  forgotNewAuthPasswordForm.hidden = !forgotNewAuthPasswordForm.hidden;
  if (!forgotNewAuthPasswordForm.hidden) {
    forgotNewAuthEmail.value = newAuthEmail.value.trim();
    forgotNewAuthEmail.focus();
  }
});

forgotNewAuthPasswordForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const email = forgotNewAuthEmail.value.trim();
  if (!email) {
    newAuthLoginMessage.textContent = "Indiquez votre adresse e-mail.";
    return;
  }

  try {
    await requestPasswordResetLink(email);
    forgotNewAuthPasswordForm.reset();
    forgotNewAuthPasswordForm.hidden = true;
    newAuthLoginMessage.textContent = "Si cette adresse correspond à un compte, un e-mail avec un lien de réinitialisation vient d'être envoyé.";
  } catch (error) {
    newAuthLoginMessage.textContent = error.message || "Impossible de transmettre la demande. Réessayez.";
  }
});

// Écran "choisir un nouveau mot de passe", ouvert via le lien reçu par e-mail
// (adresse avec ?reset=<jeton>). Vérifié au chargement de la page, voir plus bas.
resetPasswordForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const token = new URLSearchParams(window.location.search).get("reset") || "";
  const newPassword = resetPasswordNew.value.trim();
  const confirmation = resetPasswordConfirm.value.trim();

  const ruleError = passwordRuleError(newPassword);
  if (ruleError) {
    resetPasswordMessage.textContent = ruleError;
    return;
  }
  if (newPassword !== confirmation) {
    resetPasswordMessage.textContent = "Les deux mots de passe ne sont pas identiques.";
    return;
  }

  try {
    currentUser = await resetPasswordWithToken(token, newPassword);
    resetPasswordGate.hidden = true;
    window.history.replaceState({}, "", window.location.pathname);
    renderUserMenu();

    if (currentUser.role === "pharmacy_admin" || currentUser.role === "pharmacy_collaborator") {
      currentPharmacy = { id: currentUser.pharmacyId, name: currentUser.pharmacyName, mustChangePassword: false };
      localStorage.setItem(PHARMACY_SESSION_KEY, JSON.stringify(currentPharmacy));
      renderCampaignPickers();
      showCampaignPicker();
      renderPharmacyAccess();
      await Promise.all([
        refreshPharmacyPollAnswers(),
        refreshPharmacyCampaignResponses(),
        refreshPharmacyInfoResponses(),
        refreshPharmacyValidationResponses()
      ]);
      renderCampaignPickers();
      showRequestedOperationOrMenu();
      renderPharmacyAccess();
    } else {
      if (newAuthAdminStatus) newAuthAdminStatus.hidden = false;
      renderPharmacyAccess();
      if (!adminUnlocked) await unlockAdminPanel();
      renderAdminPreviewPharmacyOptions();
      await activateAdminView();
    }
  } catch (error) {
    resetPasswordMessage.textContent = error.message || "Ce lien n'est plus valable. Refaites une demande de réinitialisation.";
  }
});

newAuthLoginForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const email = newAuthEmail.value.trim();
  const password = newAuthPassword.value;
  if (!email || !password) {
    newAuthLoginMessage.textContent = "Indiquez votre e-mail et votre mot de passe.";
    return;
  }

  try {
    currentUser = await loginWithEmail(email, password);

    if (currentUser.mustChangePassword) {
      pendingInitialUserPassword = password;
      newAuthPassword.value = "";
      newAuthLoginMessage.textContent = "";
      newAuthLoginForm.hidden = true;
      forgotNewAuthPasswordBtn.hidden = true;
      newAuthPasswordChangeForm.hidden = false;
      newAuthNewPassword.focus();
      return;
    }

    newAuthPassword.value = "";
    newAuthLoginMessage.textContent = "";
    resetNewAuthLoginScreen();
    renderUserMenu();
    showingNewAuthScreen = false;
    newAuthGate.hidden = true;

    if (currentUser.role === "pharmacy_admin" || currentUser.role === "pharmacy_collaborator") {
      currentPharmacy = { id: currentUser.pharmacyId, name: currentUser.pharmacyName, mustChangePassword: false };
      archivedOrdersVisible = false;
      localStorage.setItem(PHARMACY_SESSION_KEY, JSON.stringify(currentPharmacy));
      renderCampaignPickers();
      showCampaignPicker();
      renderPharmacyAccess();
      await Promise.all([
        refreshPharmacyPollAnswers(),
        refreshPharmacyCampaignResponses(),
        refreshPharmacyInfoResponses(),
        refreshPharmacyValidationResponses()
      ]);
      renderCampaignPickers();
      showRequestedOperationOrMenu();
      renderPharmacyAccess();
    } else {
      // Admin SOGUASPHAR (nouveau système) : ouvre directement le tableau de
      // bord d'administration habituel (précommandes, sondages, validations
      // en cours), sans redemander le code administrateur ni cliquer sur
      // l'onglet "Administration" soi-même.
      if (newAuthAdminStatus) newAuthAdminStatus.hidden = false;
      renderPharmacyAccess();
      if (!adminUnlocked) await unlockAdminPanel();
      renderAdminPreviewPharmacyOptions();
      await activateAdminView();
    }
  } catch (error) {
    newAuthLoginMessage.textContent = error.message || "E-mail ou mot de passe incorrect.";
  }
});

newAuthPasswordChangeForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!pendingInitialUserPassword) {
    newAuthLoginMessage.textContent = "Reconnectez-vous avec le mot de passe transmis.";
    resetNewAuthLoginScreen();
    return;
  }

  const newPassword = newAuthNewPassword.value.trim();
  const confirmation = newAuthConfirmPassword.value.trim();

  const ruleError = passwordRuleError(newPassword);
  if (ruleError) {
    newAuthLoginMessage.textContent = ruleError;
    return;
  }

  if (newPassword !== confirmation) {
    newAuthLoginMessage.textContent = "Les deux mots de passe ne sont pas identiques.";
    return;
  }

  try {
    currentUser = await changeOwnPassword(pendingInitialUserPassword, newPassword);
    newAuthNewPassword.value = "";
    newAuthConfirmPassword.value = "";
    newAuthLoginMessage.textContent = "";
    resetNewAuthLoginScreen();
    renderUserMenu();
    showingNewAuthScreen = false;
    newAuthGate.hidden = true;

    if (currentUser.role === "pharmacy_admin" || currentUser.role === "pharmacy_collaborator") {
      currentPharmacy = { id: currentUser.pharmacyId, name: currentUser.pharmacyName, mustChangePassword: false };
      archivedOrdersVisible = false;
      localStorage.setItem(PHARMACY_SESSION_KEY, JSON.stringify(currentPharmacy));
      renderCampaignPickers();
      showCampaignPicker();
      renderPharmacyAccess();
      await Promise.all([
        refreshPharmacyPollAnswers(),
        refreshPharmacyCampaignResponses(),
        refreshPharmacyInfoResponses(),
        refreshPharmacyValidationResponses()
      ]);
      renderCampaignPickers();
      showRequestedOperationOrMenu();
      renderPharmacyAccess();
    } else {
      if (newAuthAdminStatus) newAuthAdminStatus.hidden = false;
      renderPharmacyAccess();
      if (!adminUnlocked) await unlockAdminPanel();
      renderAdminPreviewPharmacyOptions();
    }
  } catch (error) {
    newAuthLoginMessage.textContent = error.message || "Impossible d'enregistrer ce mot de passe. Réessayez.";
  }
});

userMenuBtn?.addEventListener("click", (event) => {
  event.stopPropagation();
  const isHidden = userMenuPanel.hidden;
  userMenuPanel.hidden = !isHidden;
  userMenuBtn.setAttribute("aria-expanded", String(isHidden));
});

document.addEventListener("click", (event) => {
  if (!userMenu || !userMenuPanel || userMenuPanel.hidden) return;
  if (!userMenu.contains(event.target)) {
    userMenuPanel.hidden = true;
    userMenuBtn?.setAttribute("aria-expanded", "false");
  }
});

userMenuTeamBtn?.addEventListener("click", async () => {
  userMenuPanel.hidden = true;
  await openTeamModal();
});

teamModalClose?.addEventListener("click", closeTeamModal);
document.addEventListener("click", (event) => {
  if (teamModal && !teamModal.hidden && event.target.closest("[data-close-team-modal]")) {
    closeTeamModal();
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && teamModal && !teamModal.hidden) {
    closeTeamModal();
  }
});

teamAddForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const firstName = teamNewFirstName.value.trim();
  const lastName = teamNewLastName.value.trim();
  const email = teamNewEmail.value.trim();
  const jobTitle = teamNewJobTitle.value.trim();

  if (!firstName || !lastName || !email) {
    teamModalMessage.textContent = "Indiquez le prénom, le nom et l'e-mail de la personne.";
    return;
  }

  try {
    await createTeamMember({ firstName, lastName, email, jobTitle });
    teamAddForm.reset();
    teamModalMessage.textContent = `Accès créé pour ${firstName} ${lastName}. Un e-mail vient de lui être envoyé avec un lien pour créer son mot de passe (valable 7 jours) — elle n'a rien à transmettre.`;
    await refreshTeamModal();
  } catch (error) {
    teamModalMessage.textContent = error.message || "Impossible de créer cet accès. Réessayez.";
  }
});

userMenuLogoutBtn?.addEventListener("click", async () => {
  const wasPharmacyRole = currentUser && (currentUser.role === "pharmacy_admin" || currentUser.role === "pharmacy_collaborator");
  await logoutNewAuth();
  if ("clearAppBadge" in navigator) {
    try { navigator.clearAppBadge().catch(() => {}); } catch (e) {}
  }
  currentUser = null;
  renderUserMenu();
  closeTeamModal();
  if (newAuthAdminStatus) newAuthAdminStatus.hidden = true;
  if (wasPharmacyRole) {
    currentPharmacy = null;
    pendingPasswordPharmacy = null;
    pendingInitialPassword = "";
    pharmacyPollAnswers = {};
    pharmacyCampaignResponses = {};
    archivedOrdersVisible = false;
    localStorage.removeItem(PHARMACY_SESSION_KEY);
    renderCampaignPickers();
    showCampaignPicker();
  }
  showNewAuthScreen();
});

campaignCards.addEventListener("click", (event) => {
  if (event.target.closest("[data-preview-image], [data-bat-pdf-link]")) return;
  const batButton = event.target.closest("[data-form-bat]");
  if (batButton) {
    selectBat(batButton.dataset.formBat);
    return;
  }
  const button = event.target.closest("[data-form-campaign]");
  if (!button) return;
  selectCampaign(button.dataset.formCampaign);
});

campaignCards.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  if (event.target.closest("[data-preview-image], [data-bat-pdf-link], button, input, textarea")) return;
  const batCard = event.target.closest("[data-form-bat]");
  if (batCard) {
    event.preventDefault();
    selectBat(batCard.dataset.formBat);
    return;
  }
  const card = event.target.closest("[data-form-campaign]");
  if (!card) return;
  event.preventDefault();
  selectCampaign(card.dataset.formCampaign);
});

toggleArchivedOrdersBtn?.addEventListener("click", () => {
  showArchivedOrdersPage();
});

viewPrecommandesBtn?.addEventListener("click", () => {
  showPrecommandesListPage();
});

viewSondagesBtn?.addEventListener("click", () => {
  showSondagesListPage();
});

viewPendingDocumentsBtn?.addEventListener("click", () => {
  showPendingDocumentsListPage();
});

// Clic sur une carte de la tuile fusionnée "Document en attente" (BAT calendriers
// ou attestation d'engagement).
pendingDocumentsListRows?.addEventListener("click", (event) => {
  if (event.target.closest("[data-preview-image], [data-bat-pdf-link]")) return;
  const batButton = event.target.closest("[data-form-bat]");
  if (batButton) {
    selectBat(batButton.dataset.formBat);
    return;
  }
  const attestationButton = event.target.closest("[data-open-attestation]");
  if (attestationButton) {
    showAttestationPage();
    return;
  }
});

pendingDocumentsListRows?.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  if (event.target.closest("[data-preview-image], [data-bat-pdf-link], button, input, textarea")) return;
  const batCard = event.target.closest("[data-form-bat]");
  if (batCard) {
    event.preventDefault();
    selectBat(batCard.dataset.formBat);
    return;
  }
  const attestationCardEl = event.target.closest("[data-open-attestation]");
  if (attestationCardEl) {
    event.preventDefault();
    showAttestationPage();
    return;
  }
});

viewUpcomingBtn?.addEventListener("click", () => {
  showUpcomingListPage();
});

viewArchivesBtn?.addEventListener("click", () => {
  showArchivedOrdersPage();
});

backToArchivedOrdersMenuBtn?.addEventListener("click", showCampaignPicker);
backToPrecomandesMenuBtn?.addEventListener("click", showCampaignPicker);
backToSondagesMenuBtn?.addEventListener("click", showCampaignPicker);
backToPendingDocumentsMenuBtn?.addEventListener("click", showCampaignPicker);
backToUpcomingMenuBtn?.addEventListener("click", showCampaignPicker);

archivedOrdersSearch?.addEventListener("input", (event) => {
  archivedOrdersSearchTerm = event.target.value;
  renderArchivedOrdersHistory();
});

archivedOrdersRows?.addEventListener("click", (event) => {
  if (event.target.closest("[data-preview-image]")) return;
  const deleteButton = event.target.closest("[data-hide-archived-response]");
  if (!deleteButton) return;
  const confirmed = confirm("Supprimer cette opération de votre liste archivée ? Faites-le une fois la commande reçue et vérifiée.");
  if (!confirmed) return;
  hideArchivedResponse(deleteButton.dataset.hideArchivedResponse);
});

precommandandesListRows?.addEventListener("click", (event) => {
  if (event.target.closest("[data-preview-image], [data-bat-pdf-link]")) return;
  const batButton = event.target.closest("[data-form-bat]");
  if (batButton) {
    selectBat(batButton.dataset.formBat);
    return;
  }
  const button = event.target.closest("[data-form-campaign]");
  if (!button) return;
  selectCampaign(button.dataset.formCampaign);
});

precommandandesListRows?.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  if (event.target.closest("[data-preview-image], [data-bat-pdf-link], button, input, textarea")) return;
  const batCard = event.target.closest("[data-form-bat]");
  if (batCard) {
    event.preventDefault();
    selectBat(batCard.dataset.formBat);
    return;
  }
  const card = event.target.closest("[data-form-campaign]");
  if (!card) return;
  event.preventDefault();
  selectCampaign(card.dataset.formCampaign);
});

sondagesListRows?.addEventListener("click", (event) => {
  const card = event.target.closest("[data-open-satisfaction]");
  if (!card) return;
  openSatisfactionPage(card.dataset.openSatisfaction);
});

sondagesListRows?.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const card = event.target.closest("[data-open-satisfaction]");
  if (!card) return;
  event.preventDefault();
  openSatisfactionPage(card.dataset.openSatisfaction);
});

sondagesListRows?.addEventListener("change", (event) => {
  const inlineForm = event.target.closest("[data-inline-poll-form]");
  if (!inlineForm) return;
  inlineForm.querySelectorAll(".poll-choice").forEach((choice) => {
    choice.classList.toggle("is-selected", Boolean(choice.querySelector("input")?.checked));
  });
  applyPollConditionalLogic(inlineForm);
});

sondagesListRows?.addEventListener("submit", async (event) => {
  const inlineForm = event.target.closest("[data-inline-poll-form]");
  if (!inlineForm) return;
  event.preventDefault();

  const poll = polls.find((item) => item.id === inlineForm.dataset.inlinePollForm);
  const message = inlineForm.querySelector(".inline-poll-message");
  if (!poll) return;

  const { answers, missingRequired, pharmacyName, freeText } = collectInlinePollAnswers(poll, inlineForm);

  if (!pharmacyName || missingRequired) {
    if (message) message.textContent = "Le nom de la pharmacie et toutes les réponses obligatoires sont nécessaires.";
    return;
  }

  if (poll.freeTextRequired && !freeText) {
    if (message) message.textContent = "Merci de remplir le champ demandé.";
    return;
  }

  try {
    await savePollAnswer(poll, answers, pharmacyName, freeText);
  } catch (error) {
    // Cas rare : le sondage a été clôturé entre l'affichage et l'envoi
    // (26/10/2026, même contrôle que côté serveur) — message clair plutôt
    // qu'une erreur silencieuse.
    if (message) message.textContent = error.message || "Ce sondage est clôturé, la réponse n'a pas pu être enregistrée.";
    renderCampaignPickers();
    return;
  }
  selectedPoll = null;
  pollsBeingEdited.delete(poll.id);
  renderCampaignPickers();
  await renderPollResults();
});

downloadArchivedOrdersPdfBtn?.addEventListener("click", exportArchivedOrdersPdf);

batCards?.addEventListener("click", (event) => {
  if (event.target.closest("[data-bat-pdf-link]")) return;
  const button = event.target.closest("[data-form-bat]");
  if (!button) return;
  selectBat(button.dataset.formBat);
});

batCards?.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  if (event.target.closest("[data-bat-pdf-link], button, input, textarea")) return;
  const card = event.target.closest("[data-form-bat]");
  if (!card) return;
  event.preventDefault();
  selectBat(card.dataset.formBat);
});

pollCards.addEventListener("click", (event) => {
  if (event.target.closest("form")) return;
  const button = event.target.closest("[data-form-poll]");
  if (!button) return;
  selectPoll(button.dataset.formPoll);
});

pollCards.addEventListener("change", (event) => {
  const form = event.target.closest("[data-inline-poll-form]");
  if (!form) return;
  form.querySelectorAll(".poll-choice").forEach((choice) => {
    choice.classList.toggle("is-selected", Boolean(choice.querySelector("input")?.checked));
  });
  applyPollConditionalLogic(form);
});

// Révèle les questions conditionnelles déjà renseignées quand on rouvre un
// formulaire pré-rempli (modification d'une réponse). Sans effet sur un
// formulaire vide.
function initPrefilledPollForms() {
  document.querySelectorAll("[data-inline-poll-form]").forEach((form) => applyPollConditionalLogic(form));
}

function enterPollEdit(pollId) {
  if (!pollId) return;
  pollsBeingEdited.add(pollId);
  renderCampaignPickers();
  initPrefilledPollForms();
}

function cancelPollEdit(pollId) {
  pollsBeingEdited.delete(pollId);
  renderCampaignPickers();
}

[pollCards, sondagesListRows].forEach((container) => {
  container?.addEventListener("click", (event) => {
    const editBtn = event.target.closest("[data-edit-poll]");
    if (editBtn) { enterPollEdit(editBtn.getAttribute("data-edit-poll")); return; }
    const cancelBtn = event.target.closest("[data-cancel-edit-poll]");
    if (cancelBtn) { cancelPollEdit(cancelBtn.getAttribute("data-cancel-edit-poll")); return; }
  });
});

function collectInlinePollAnswers(poll, inlineForm) {
  const questionList = pollQuestionList(poll);
  const answers = {};
  let missingRequired = false;
  questionList.forEach((question) => {
    const questionEl = inlineForm.querySelector(`.inline-poll-question[data-question-id="${CSS.escape(question.id)}"]`);
    if (questionEl?.classList.contains("inline-poll-question-disabled")) return;
    if (question.type === "texte_libre") {
      const value = inlineForm.querySelector(`.inline-poll-textanswer[data-question-id="${CSS.escape(question.id)}"]`)?.value.trim() || "";
      if (value) answers[question.id] = value;
      else if (question.required) missingRequired = true;
      return;
    }
    if (question.type === "choix_multiple") {
      const values = Array.from(inlineForm.querySelectorAll(`input[type="checkbox"][data-question-id="${CSS.escape(question.id)}"]:checked`)).map((input) => input.value);
      if (values.length) answers[question.id] = values;
      else missingRequired = true;
      return;
    }
    const checked = inlineForm.querySelector(`input[type="radio"][data-question-id="${CSS.escape(question.id)}"]:checked`)?.value;
    if (checked) answers[question.id] = checked;
    else missingRequired = true;
  });
  const pharmacyName = currentPharmacy?.name || inlineForm.querySelector('[name="inlinePollPharmacy"]')?.value.trim() || "";
  const freeText = inlineForm.querySelector('[name="inlinePollFreeText"]')?.value.trim() || "";
  return { answers, missingRequired, pharmacyName, freeText };
}

pollCards.addEventListener("submit", async (event) => {
  const inlineForm = event.target.closest("[data-inline-poll-form]");
  if (!inlineForm) return;
  event.preventDefault();

  const poll = polls.find((item) => item.id === inlineForm.dataset.inlinePollForm);
  const message = inlineForm.querySelector(".inline-poll-message");
  if (!poll) return;

  const { answers, missingRequired, pharmacyName, freeText } = collectInlinePollAnswers(poll, inlineForm);

  if (!pharmacyName || missingRequired) {
    if (message) message.textContent = "Le nom de la pharmacie et toutes les réponses obligatoires sont nécessaires.";
    return;
  }

  if (poll.freeTextRequired && !freeText) {
    if (message) message.textContent = "Merci de remplir le champ demandé.";
    return;
  }

  try {
    await savePollAnswer(poll, answers, pharmacyName, freeText);
  } catch (error) {
    // Cas rare : le sondage a été clôturé entre l'affichage et l'envoi
    // (26/10/2026, même contrôle que côté serveur) — message clair plutôt
    // qu'une erreur silencieuse.
    if (message) message.textContent = error.message || "Ce sondage est clôturé, la réponse n'a pas pu être enregistrée.";
    renderCampaignPickers();
    return;
  }
  selectedPoll = null;
  pollsBeingEdited.delete(poll.id);
  renderCampaignPickers();
  await renderPollResults();
});

satisfactionEntryBtn?.addEventListener("click", () => {
  const poll = polls.find((item) => item.category === "satisfaction" && !item.closed);
  if (poll) openSatisfactionPage(poll.id);
});

backToSatisfactionMenuBtn?.addEventListener("click", showCampaignPicker);

satisfactionForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const poll = polls.find((item) => item.id === satisfactionForm.dataset.inlinePollForm);
  if (!poll) return;

  const { answers, missingRequired, pharmacyName, freeText } = collectInlinePollAnswers(poll, satisfactionForm);

  if (!pharmacyName || missingRequired) {
    if (satisfactionFormMessage) satisfactionFormMessage.textContent = "Le nom de la pharmacie et toutes les réponses obligatoires sont nécessaires.";
    return;
  }

  if (poll.freeTextRequired && !freeText) {
    if (satisfactionFormMessage) satisfactionFormMessage.textContent = "Merci de remplir le champ demandé.";
    return;
  }

  await savePollAnswer(poll, answers, pharmacyName, freeText);
  renderCampaignPickers();
  renderSatisfactionQuestions(poll);
  if (satisfactionFormMessage) satisfactionFormMessage.textContent = "Merci, votre réponse a bien été enregistrée.";
});

infoCards?.addEventListener("click", (event) => {
  const attestationEl = event.target.closest("[data-open-attestation]");
  if (attestationEl) {
    showAttestationPage();
    return;
  }
  const button = event.target.closest("[data-info-form]");
  if (!button) return;
  selectInfoForm(button.dataset.infoForm);
});

infoCards?.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const attestationEl = event.target.closest("[data-open-attestation]");
  if (attestationEl) {
    event.preventDefault();
    showAttestationPage();
    return;
  }
  const card = event.target.closest("[data-info-form]");
  if (!card) return;
  event.preventDefault();
  selectInfoForm(card.dataset.infoForm);
});

pollOptions.addEventListener("change", updatePollChoiceSelection);

adminCampaignCards.addEventListener("click", async (event) => {
  const deleteButton = event.target.closest("[data-delete-campaign]");
  if (deleteButton) {
    const campaign = campaigns.find((item) => item.id === deleteButton.dataset.deleteCampaign);
    if (!campaign) return;
    const confirmed = confirm(`Supprimer définitivement la campagne "${campaign.title}" ?\n\nCette action supprimera aussi son bon de commande de la liste des campagnes.`);
    if (!confirmed) return;
    campaigns = campaigns.filter((item) => item.id !== campaign.id);
    if (selectedAdminCampaign?.id === campaign.id) selectedAdminCampaign = null;
    await saveCampaigns(campaigns);
    renderCampaignPickers();
    adminMessage.textContent = `Campagne "${campaign.title}" supprimée.`;
    return;
  }

  const publishButton = event.target.closest("[data-publish-campaign]");
  if (publishButton) {
    const campaign = campaigns.find((item) => item.id === publishButton.dataset.publishCampaign);
    if (!campaign) return;
    const confirmed = confirm(`Publier la précommande "${campaign.title}" ?\n\nElle deviendra visible par les adhérents.`);
    if (!confirmed) return;
    campaign.draft = false;
    campaigns = campaigns.map((item) => item.id === campaign.id ? campaign : item);
    await saveCampaigns(campaigns);
    renderCampaignPickers();
    adminMessage.textContent = `Précommande "${campaign.title}" publiée.`;
    return;
  }

  const toggleButton = event.target.closest("[data-toggle-closed-campaign]");
  if (toggleButton) {
    const campaign = campaigns.find((item) => item.id === toggleButton.dataset.toggleClosedCampaign);
    if (!campaign) return;
    const confirmed = confirm(`Clôturer la campagne "${campaign.title}" ?\n\nElle ne sera plus visible par les adhérents, mais restera consultable côté admin.`);
    if (!confirmed) return;
    campaign.closed = true;
    campaigns = campaigns.map((item) => item.id === campaign.id ? campaign : item);
    await saveCampaigns(campaigns);
    renderCampaignPickers();
    adminMessage.textContent = `Campagne "${campaign.title}" clôturée.`;
    return;
  }

  const relaunchButton = event.target.closest("[data-relaunch-campaign]");
  if (relaunchButton) {
    const campaign = campaigns.find((item) => item.id === relaunchButton.dataset.relaunchCampaign);
    if (!campaign) return;
    // Deux façons de relancer, clairement distinguées dans une fenêtre de choix :
    // « Reprendre avec les commandes existantes » ou « Créer une nouvelle
    // campagne à zéro » (voir openRelaunchModal).
    openRelaunchModal(campaign);
    return;
  }

  const button = event.target.closest("[data-admin-campaign]");
  if (!button) return;
  await selectAdminCampaign(button.dataset.adminCampaign);
});

adminPollCards.addEventListener("click", async (event) => {
  const deleteButton = event.target.closest("[data-delete-poll]");
  if (deleteButton) {
    const poll = polls.find((item) => item.id === deleteButton.dataset.deletePoll);
    if (!poll) return;
    const confirmed = confirm(`Supprimer définitivement le sondage "${poll.question}" ?`);
    if (!confirmed) return;
    const previousPolls = polls;
    polls = polls.filter((item) => item.id !== poll.id);
    if (selectedAdminPoll?.id === poll.id) selectedAdminPoll = null;
    try {
      await savePolls(polls);
    } catch (error) {
      polls = previousPolls;
      adminMessage.textContent = `Le sondage n'a pas pu être supprimé sur le serveur : ${error.message || "erreur inconnue"}. Réessayez.`;
      return;
    }
    showAdminCampaignPicker();
    adminMessage.textContent = `Sondage "${poll.question}" supprimé.`;
    return;
  }

  const publishButton = event.target.closest("[data-publish-poll]");
  if (publishButton) {
    const poll = polls.find((item) => item.id === publishButton.dataset.publishPoll);
    if (!poll) return;
    const previousDraft = poll.draft;
    poll.draft = false;
    polls = polls.map((item) => item.id === poll.id ? poll : item);
    try {
      await savePolls(polls);
    } catch (error) {
      poll.draft = previousDraft;
      polls = polls.map((item) => item.id === poll.id ? poll : item);
      adminMessage.textContent = `Le sondage n'a pas pu être publié sur le serveur : ${error.message || "erreur inconnue"}. Réessayez.`;
      return;
    }
    renderCampaignPickers();
    adminMessage.textContent = `Sondage "${poll.question}" publié : il est visible par les pharmacies.`;
    return;
  }

  const toggleButton = event.target.closest("[data-toggle-closed-poll]");
  if (toggleButton) {
    const poll = polls.find((item) => item.id === toggleButton.dataset.toggleClosedPoll);
    if (!poll) return;
    const nextClosed = !poll.closed;
    const confirmed = confirm(nextClosed
      ? `Clôturer le sondage "${poll.question}" ?\n\nIl ne sera plus visible par les adhérents, mais restera consultable côté admin.`
      : `Rouvrir le sondage "${poll.question}" ?\n\nIl redeviendra visible par les adhérents.`);
    if (!confirmed) return;
    const previousClosed = poll.closed;
    poll.closed = nextClosed;
    polls = polls.map((item) => item.id === poll.id ? poll : item);
    try {
      await savePolls(polls);
    } catch (error) {
      poll.closed = previousClosed;
      polls = polls.map((item) => item.id === poll.id ? poll : item);
      adminMessage.textContent = `Le changement n'a pas pu être enregistré sur le serveur : ${error.message || "erreur inconnue"}. Réessayez.`;
      return;
    }
    renderCampaignPickers();
    adminMessage.textContent = nextClosed ? `Sondage "${poll.question}" clôturé.` : `Sondage "${poll.question}" rouvert.`;
    return;
  }

  const button = event.target.closest("[data-admin-poll]");
  if (!button) return;
  await selectAdminPoll(button.dataset.adminPoll);
});

adminInfoCards?.addEventListener("click", async (event) => {
  const deleteButton = event.target.closest("[data-delete-info]");
  if (deleteButton) {
    const infoForm = infoForms.find((item) => item.id === deleteButton.dataset.deleteInfo);
    if (!infoForm) return;
    const confirmed = confirm(`Supprimer définitivement la demande "${infoForm.title}" ?`);
    if (!confirmed) return;
    infoForms = infoForms.filter((item) => item.id !== infoForm.id);
    infoResponses = infoResponses.filter((item) => item.formId !== infoForm.id);
    infoForms = await saveInfoForms(infoForms);
    infoResponses = await saveInfoResponses(infoResponses);
    if (selectedAdminInfoForm?.id === infoForm.id) selectedAdminInfoForm = null;
    renderCampaignPickers();
    adminMessage.textContent = `Demande "${infoForm.title}" supprimée.`;
    return;
  }

  const publishButton = event.target.closest("[data-publish-info]");
  if (publishButton) {
    const infoForm = infoForms.find((item) => item.id === publishButton.dataset.publishInfo);
    if (!infoForm) return;
    infoForm.draft = false;
    infoForms = infoForms.map((item) => item.id === infoForm.id ? infoForm : item);
    infoForms = await saveInfoForms(infoForms);
    renderCampaignPickers();
    adminMessage.textContent = `Demande "${infoForm.title}" publiée : elle est visible par les pharmacies.`;
    return;
  }

  const toggleButton = event.target.closest("[data-toggle-closed-info]");
  if (toggleButton) {
    const infoForm = infoForms.find((item) => item.id === toggleButton.dataset.toggleClosedInfo);
    if (!infoForm) return;
    const nextClosed = !infoForm.closed;
    const confirmed = confirm(nextClosed
      ? `Clôturer la demande "${infoForm.title}" ?\n\nElle ne sera plus visible par les pharmacies.`
      : `Rouvrir la demande "${infoForm.title}" ?\n\nElle redeviendra visible par les pharmacies.`);
    if (!confirmed) return;
    infoForm.closed = nextClosed;
    infoForms = infoForms.map((item) => item.id === infoForm.id ? infoForm : item);
    infoForms = await saveInfoForms(infoForms);
    renderCampaignPickers();
    adminMessage.textContent = nextClosed ? `Demande "${infoForm.title}" clôturée.` : `Demande "${infoForm.title}" rouverte.`;
    return;
  }

  const button = event.target.closest("[data-admin-info]");
  if (!button) return;
  await selectAdminInfoForm(button.dataset.adminInfo);
});

adminBatCards?.addEventListener("click", async (event) => {
  const deleteButton = event.target.closest("[data-delete-validation]");
  if (deleteButton) {
    event.stopPropagation();
    const confirmed = confirm("Supprimer définitivement cette validation ?\n\nLe titre, le message, les documents importés et les réponses seront supprimés.");
    if (!confirmed) return;
    resetValidationState();
    await saveValidationState({ title: "", description: "", draft: false, archived: false, documents: [] });
    await saveValidationResponses([]);
    showAdminSection("document-new");
    renderCampaignPickers();
    adminMessage.textContent = "Validation supprimée. Vous pouvez repartir de zéro.";
    return;
  }

  const publishButton = event.target.closest("[data-publish-validation]");
  if (publishButton) {
    event.stopPropagation();
    const validationConfig = currentValidationConfig();
    setValidationDraft(false);
    await saveValidationState({
      title: validationConfig.title,
      description: validationConfig.description,
      draft: false,
      archived: validationConfig.archived,
      documents: batDocuments
    });
    renderCampaignPickers();
    adminMessage.textContent = "Validation publiée : elle est visible par les pharmacies concernées.";
    return;
  }

  const archiveButton = event.target.closest("[data-toggle-validation-archive]");
  if (archiveButton) {
    event.stopPropagation();
    const validationConfig = currentValidationConfig();
    const nextArchived = !validationConfig.archived;
    const confirmed = confirm(nextArchived
      ? "Archiver cette validation ?\n\nElle ne sera plus visible par les pharmacies, mais restera consultable dans Archivés."
      : "Rouvrir cette validation ?\n\nElle redeviendra visible par les pharmacies concernées.");
    if (!confirmed) return;
    setValidationArchived(nextArchived);
    await saveValidationState({
      title: validationConfig.title,
      description: validationConfig.description,
      draft: validationConfig.draft,
      archived: nextArchived,
      documents: batDocuments
    });
    renderCampaignPickers();
    adminMessage.textContent = nextArchived ? "Validation archivée." : "Validation rouverte.";
    return;
  }

  const button = event.target.closest("[data-admin-bat-overview], [data-admin-bat-document]");
  if (!button) return;
  await selectAdminBat();
});

adminAttestationCards?.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-admin-attestation-overview]");
  if (!button) return;
  await showAdminSectionFresh("attestation-main");
});

backToDocumentsFromAttestationBtn?.addEventListener("click", async () => {
  await showAdminSectionFresh("document-current");
});

createValidationForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const title = document.querySelector("#newValidationTitle")?.value.trim() || "";
  const message = batAdminMessage?.value.trim() || "";
  if (!title) {
    adminMessage.textContent = "Indiquez le nom de la validation.";
    return;
  }

  validationConfigState = { title, description: message, draft: true, archived: false };
  localStorage.setItem(VALIDATION_TITLE_KEY, title);
  localStorage.setItem(VALIDATION_MESSAGE_KEY, message);
  setValidationArchived(false);
  batDocuments = [];
  batResponses = [];
  saveLocalValidationDocuments(batDocuments);
  saveLocalBatResponses(batResponses);
  if (validationDocumentInput?.files?.length) {
    await importValidationDocuments(validationDocumentInput.files, validationImportMessage);
    validationDocumentInput.value = "";
  }
  await saveValidationState({ title, description: message, draft: true, archived: false, documents: batDocuments });
  await saveValidationResponses([]);
  renderCampaignPickers();
  showAdminSection("document-draft");
  adminMessage.textContent = `Validation "${title}" créée en brouillon. Publiez-la quand elle est prête pour qu'elle soit visible par les pharmacies.`;
});

validationDocumentInput?.addEventListener("change", async () => {
  if (!validationDocumentInput.files.length) return;
  await importValidationDocuments(validationDocumentInput.files, validationImportMessage);
});

adminValidationDocumentInput?.addEventListener("change", async () => {
  if (!adminValidationDocumentInput.files.length) return;
  await importValidationDocuments(adminValidationDocumentInput.files, adminValidationImportMessage);
  adminValidationDocumentInput.value = "";
});

adminBatDetail?.addEventListener("click", async (event) => {
  if (event.target.closest("[data-refresh-validation-responses]")) {
    try {
      await refreshAdminValidationResponses();
    } catch (error) {
      lastValidationResponseError = error.message || "Lecture serveur impossible.";
    }
    renderBatResults();
    adminMessage.textContent = lastValidationResponseError
      ? `Impossible d'actualiser les rÃ©ponses serveur : ${lastValidationResponseError}`
      : "RÃ©ponses de validation actualisÃ©es depuis le serveur.";
    return;
  }

  const deleteButton = event.target.closest("[data-delete-validation]");
  if (deleteButton) {
    const confirmed = confirm("Supprimer définitivement cette validation ?\n\nLe titre, le message, les documents importés et les réponses seront supprimés.");
    if (!confirmed) return;
    resetValidationState();
    await saveValidationState({ title: "", description: "", draft: false, archived: false, documents: [] });
    await saveValidationResponses([]);
    adminBatDetail.hidden = true;
    showAdminSection("document-new");
    renderCampaignPickers();
    adminMessage.textContent = "Validation supprimée. Vous pouvez repartir de zéro.";
    return;
  }

  const archiveButton = event.target.closest("[data-toggle-validation-archive]");
  if (archiveButton) {
    const validationConfig = currentValidationConfig();
    const nextArchived = !validationConfig.archived;
    const confirmed = confirm(nextArchived
      ? "Archiver cette validation ?\n\nElle ne sera plus visible par les pharmacies, mais restera consultable dans Archivés."
      : "Rouvrir cette validation ?\n\nElle redeviendra visible par les pharmacies concernées.");
    if (!confirmed) return;
    setValidationArchived(nextArchived);
    await saveValidationState({
      title: validationConfig.title,
      description: validationConfig.description,
      draft: validationConfig.draft,
      archived: nextArchived,
      documents: batDocuments
    });
    showAdminCampaignPicker();
    adminMessage.textContent = nextArchived ? "Validation archivée." : "Validation rouverte.";
    return;
  }

  const toggleButton = event.target.closest("[data-toggle-bat-documents]");
  if (toggleButton) {
    batDocumentsExpanded = !batDocumentsExpanded;
    renderBatResults();
    return;
  }

  if (event.target.closest("[data-export-bat-excel]")) {
    exportBatToExcel();
  }
});

backToAdminInfoBtn?.addEventListener("click", showAdminCampaignPicker);
backToAdminBatBtn?.addEventListener("click", showAdminCampaignPicker);

backToCampaignsBtn.addEventListener("click", showCampaignPicker);
backToPollsBtn.addEventListener("click", showCampaignPicker);
backToBatListBtn?.addEventListener("click", showCampaignPicker);
backToAdminCampaignsBtn.addEventListener("click", showAdminCampaignPicker);
backToAdminPollsBtn.addEventListener("click", showAdminCampaignPicker);
returnToMenuBtn.addEventListener("click", showCampaignPicker);

showClosedCampaignsBtn.addEventListener("click", () => {
  adminShowingClosedCampaigns = !adminShowingClosedCampaigns;
  renderCampaignPickers();
});

saveCampaignMessageBtn.addEventListener("click", async () => {
  if (!selectedAdminCampaign) return;
  selectedAdminCampaign.pharmacyMessage = campaignPharmacyMessage.value.trim();
  selectedAdminCampaign.description = selectedAdminCampaign.pharmacyMessage || selectedAdminCampaign.description || "Précommande à compléter.";
  selectedAdminCampaign.deliveryDate = campaignDeliveryDate ? campaignDeliveryDate.value : "";
  campaigns = campaigns.map((campaign) => campaign.id === selectedAdminCampaign.id ? selectedAdminCampaign : campaign);
  await saveCampaigns(campaigns);
  renderCampaignPickers();
  adminMessage.textContent = "Message et date de livraison enregistrés.";
});

addCampaignPeriodForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!selectedAdminCampaign) return;

  const startDate = newPeriodStart.value;
  const endDate = newPeriodEnd.value;
  if (!startDate || !endDate) {
    campaignPeriodsMessage.textContent = "Indiquez une date de début et une date de clôture.";
    return;
  }
  if (endDate < startDate) {
    campaignPeriodsMessage.textContent = "La date de clôture doit être après la date de début.";
    return;
  }

  const period = { id: createId(), startDate, endDate };
  selectedAdminCampaign.periods = [...(selectedAdminCampaign.periods || []), period];
  selectedAdminCampaign.closed = false;
  campaigns = campaigns.map((campaign) => campaign.id === selectedAdminCampaign.id ? selectedAdminCampaign : campaign);

  try {
    campaignPeriodsMessage.textContent = "Enregistrement...";
    await saveCampaigns(campaigns);
    renderCampaignPeriodsAdmin(selectedAdminCampaign);
    renderCampaignPickers();
    newPeriodStart.value = "";
    newPeriodEnd.value = "";
    campaignPeriodsMessage.textContent = "Nouvelle période ajoutée. Les commandes repartent à zéro pour cette période.";
  } catch (error) {
    campaignPeriodsMessage.textContent = error.message;
  }
});

campaignPeriodsList?.addEventListener("click", async (event) => {
  const deleteButton = event.target.closest("[data-delete-period]");
  if (!deleteButton || !selectedAdminCampaign) return;
  const periodId = deleteButton.dataset.deletePeriod;
  const confirmed = confirm("Supprimer définitivement cette période et son archive ?");
  if (!confirmed) return;

  selectedAdminCampaign.periods = (selectedAdminCampaign.periods || []).filter((period) => period.id !== periodId);
  campaigns = campaigns.map((campaign) => campaign.id === selectedAdminCampaign.id ? selectedAdminCampaign : campaign);
  await saveCampaigns(campaigns);
  renderCampaignPeriodsAdmin(selectedAdminCampaign);
  await renderAdmin();
  renderCampaignPickers();
  campaignPeriodsMessage.textContent = "Période supprimée.";
});

campaignPeriodFilter?.addEventListener("change", async () => {
  selectedAdminPeriodId = campaignPeriodFilter.value;
  await renderAdmin();
});

campaignImageFile.addEventListener("change", async () => {
  const file = campaignImageFile.files[0];
  if (!file || !selectedAdminCampaign) return;

  try {
    campaignImageMessage.textContent = "Préparation de l'image...";
    selectedAdminCampaign.imageData = await imageFileToDataUrl(file);
    campaigns = campaigns.map((campaign) => campaign.id === selectedAdminCampaign.id ? selectedAdminCampaign : campaign);
    await saveCampaigns(campaigns);
    refreshCampaignImagePreview(selectedAdminCampaign);
    renderCampaignPickers();
    campaignImageMessage.textContent = "Image enregistrée.";
  } catch (error) {
    campaignImageMessage.textContent = error.message;
  } finally {
    campaignImageFile.value = "";
  }
});

campaignImageFile2.addEventListener("change", async () => {
  const file = campaignImageFile2.files[0];
  if (!file || !selectedAdminCampaign) return;

  try {
    campaignImageMessage.textContent = "Préparation de la deuxième image...";
    selectedAdminCampaign.imageData2 = await imageFileToDataUrl(file);
    campaigns = campaigns.map((campaign) => campaign.id === selectedAdminCampaign.id ? selectedAdminCampaign : campaign);
    await saveCampaigns(campaigns);
    refreshCampaignImagePreview(selectedAdminCampaign);
    renderCampaignPickers();
    campaignImageMessage.textContent = "Deuxième image enregistrée.";
  } catch (error) {
    campaignImageMessage.textContent = error.message;
  } finally {
    campaignImageFile2.value = "";
  }
});

removeCampaignImageBtn.addEventListener("click", async () => {
  if (!selectedAdminCampaign) return;
  const confirmed = selectedAdminCampaign.imageData ? confirm("Retirer l'image de cette commande ?") : true;
  if (!confirmed) return;
  selectedAdminCampaign.imageData = "";
  campaigns = campaigns.map((campaign) => campaign.id === selectedAdminCampaign.id ? selectedAdminCampaign : campaign);
  await saveCampaigns(campaigns);
  refreshCampaignImagePreview(selectedAdminCampaign);
  renderCampaignPickers();
  campaignImageMessage.textContent = "Image retirée.";
});

removeCampaignImageBtn2.addEventListener("click", async () => {
  if (!selectedAdminCampaign) return;
  const confirmed = selectedAdminCampaign.imageData2 ? confirm("Retirer la deuxième image de cette commande ?") : true;
  if (!confirmed) return;
  selectedAdminCampaign.imageData2 = "";
  campaigns = campaigns.map((campaign) => campaign.id === selectedAdminCampaign.id ? selectedAdminCampaign : campaign);
  await saveCampaigns(campaigns);
  refreshCampaignImagePreview(selectedAdminCampaign);
  renderCampaignPickers();
  campaignImageMessage.textContent = "Deuxième image retirée.";
});

pollImageFile?.addEventListener("change", async () => {
  const file = pollImageFile.files[0];
  if (!file || !selectedAdminPoll) return;

  try {
    pollImageMessage.textContent = "Préparation de l'image...";
    selectedAdminPoll.imageData = await imageFileToDataUrl(file);
    polls = polls.map((poll) => poll.id === selectedAdminPoll.id ? selectedAdminPoll : poll);
    await savePolls(polls);
    refreshPollImagePreview(selectedAdminPoll);
    renderCampaignPickers();
    pollImageMessage.textContent = "Image enregistrée.";
  } catch (error) {
    pollImageMessage.textContent = error.message;
  } finally {
    pollImageFile.value = "";
  }
});

removePollImageBtn?.addEventListener("click", async () => {
  if (!selectedAdminPoll) return;
  const confirmed = selectedAdminPoll.imageData ? confirm("Retirer l'image de ce sondage ?") : true;
  if (!confirmed) return;
  selectedAdminPoll.imageData = "";
  polls = polls.map((poll) => poll.id === selectedAdminPoll.id ? selectedAdminPoll : poll);
  await savePolls(polls);
  refreshPollImagePreview(selectedAdminPoll);
  renderCampaignPickers();
  pollImageMessage.textContent = "Image retirée.";
});

// ---- Gestion admin des pièces jointes ---------------------------------------
let attachmentReplaceTarget = null; // { kind, id } pendant un "Remplacer"

function attachmentContext(kind) {
  if (kind === "poll") {
    return {
      kind,
      entity: selectedAdminPoll,
      listEl: pollAttachmentsList,
      msgEl: pollAttachmentsMessage,
      syncGlobal(updated) { polls = polls.map((item) => item.id === updated.id ? updated : item); },
      async persist() { await savePolls(polls); }
    };
  }
  return {
    kind: "order",
    entity: selectedAdminCampaign,
    listEl: campaignAttachmentsList,
    msgEl: campaignAttachmentsMessage,
    syncGlobal(updated) { campaigns = campaigns.map((item) => item.id === updated.id ? updated : item); },
    async persist() { await saveCampaigns(campaigns); }
  };
}

// Après enregistrement, on jette le contenu base64 (le serveur ne garde et ne
// renvoie que les métadonnées) pour ne pas le renvoyer à chaque sauvegarde.
function stripAttachmentContent(ctx) {
  ctx.entity.attachments = (ctx.entity.attachments || []).map(({ content, ...meta }) => meta);
  ctx.syncGlobal(ctx.entity);
}

async function addAttachments(kind, fileList) {
  const ctx = attachmentContext(kind);
  const files = [...(fileList || [])];
  if (!ctx.entity || !files.length) return;
  ctx.msgEl.textContent = "Préparation des documents...";
  const prepared = [];
  const errors = [];
  for (const file of files) {
    try { prepared.push(await attachmentFromFile(file)); }
    catch (error) { errors.push(error.message); }
  }
  if (prepared.length) {
    ctx.entity.attachments = [...(ctx.entity.attachments || []), ...prepared];
    ctx.syncGlobal(ctx.entity);
    try {
      await ctx.persist();
      stripAttachmentContent(ctx);
    } catch (error) { errors.push(error.message || "Enregistrement impossible."); }
  }
  renderAdminAttachments(ctx.entity, kind, ctx.listEl);
  renderCampaignPickers();
  const okMsg = prepared.length ? `${prepared.length} document${prepared.length > 1 ? "s" : ""} ajouté${prepared.length > 1 ? "s" : ""}.` : "";
  ctx.msgEl.textContent = errors.length ? `${okMsg} ${errors.join(" ")}`.trim() : okMsg;
}

async function replaceAttachment(kind, attId, file) {
  const ctx = attachmentContext(kind);
  if (!ctx.entity || !file) return;
  const list = ctx.entity.attachments || [];
  const index = list.findIndex((item) => item.id === attId);
  if (index === -1) return;
  ctx.msgEl.textContent = "Préparation du document...";
  try {
    // Nouvel identifiant : l'ancien fichier (extension éventuellement différente)
    // est alors nettoyé côté serveur, pas d'orphelin sur le disque.
    list[index] = await attachmentFromFile(file);
    ctx.entity.attachments = list;
    ctx.syncGlobal(ctx.entity);
    await ctx.persist();
    stripAttachmentContent(ctx);
    ctx.msgEl.textContent = "Document remplacé.";
  } catch (error) { ctx.msgEl.textContent = error.message || "Remplacement impossible."; }
  renderAdminAttachments(ctx.entity, kind, ctx.listEl);
  renderCampaignPickers();
}

async function deleteAttachment(kind, attId) {
  const ctx = attachmentContext(kind);
  if (!ctx.entity) return;
  const att = (ctx.entity.attachments || []).find((item) => item.id === attId);
  if (!att) return;
  if (!confirm(`Supprimer le document « ${att.name} » ?`)) return;
  ctx.entity.attachments = (ctx.entity.attachments || []).filter((item) => item.id !== attId);
  ctx.syncGlobal(ctx.entity);
  ctx.msgEl.textContent = "Suppression...";
  try {
    await ctx.persist();
    stripAttachmentContent(ctx);
    ctx.msgEl.textContent = "Document supprimé.";
  } catch (error) { ctx.msgEl.textContent = error.message || "Suppression impossible."; }
  renderAdminAttachments(ctx.entity, kind, ctx.listEl);
  renderCampaignPickers();
}

function handleAdminAttachmentListClick(event, kind) {
  const viewBtn = event.target.closest("[data-att-view]");
  if (viewBtn) {
    const url = viewBtn.getAttribute("data-att-url");
    if (viewBtn.getAttribute("data-att-pdf") === "1") openPdfPreview(url, viewBtn.getAttribute("data-att-title") || "Document");
    else openImagePreview(url, viewBtn.getAttribute("data-att-title") || "Image");
    return;
  }
  const replaceBtn = event.target.closest("[data-att-replace]");
  if (replaceBtn) {
    attachmentReplaceTarget = { kind, id: replaceBtn.getAttribute("data-att-replace") };
    (kind === "poll" ? pollAttachmentReplaceFile : campaignAttachmentReplaceFile)?.click();
    return;
  }
  const deleteBtn = event.target.closest("[data-att-delete]");
  if (deleteBtn) deleteAttachment(kind, deleteBtn.getAttribute("data-att-delete"));
}

pollAttachmentFile?.addEventListener("change", async () => {
  const files = [...pollAttachmentFile.files];
  pollAttachmentFile.value = "";
  await addAttachments("poll", files);
});

campaignAttachmentFile?.addEventListener("change", async () => {
  const files = [...campaignAttachmentFile.files];
  campaignAttachmentFile.value = "";
  await addAttachments("order", files);
});

pollAttachmentsList?.addEventListener("click", (event) => handleAdminAttachmentListClick(event, "poll"));
campaignAttachmentsList?.addEventListener("click", (event) => handleAdminAttachmentListClick(event, "order"));

pollAttachmentReplaceFile?.addEventListener("change", async () => {
  const file = pollAttachmentReplaceFile.files[0];
  pollAttachmentReplaceFile.value = "";
  if (file && attachmentReplaceTarget?.kind === "poll") await replaceAttachment("poll", attachmentReplaceTarget.id, file);
  attachmentReplaceTarget = null;
});

campaignAttachmentReplaceFile?.addEventListener("change", async () => {
  const file = campaignAttachmentReplaceFile.files[0];
  campaignAttachmentReplaceFile.value = "";
  if (file && attachmentReplaceTarget?.kind === "order") await replaceAttachment("order", attachmentReplaceTarget.id, file);
  attachmentReplaceTarget = null;
});

// ---- Relancer les non-répondants (admin) ------------------------------------
const reminderModal = document.querySelector("#reminderModal");
const reminderLoading = document.querySelector("#reminderLoading");
const reminderContent = document.querySelector("#reminderContent");
const reminderTrackingNote = document.querySelector("#reminderTrackingNote");
const reminderCount = document.querySelector("#reminderCount");
const reminderRecipients = document.querySelector("#reminderRecipients");
const reminderRecipientsWrap = document.querySelector("#reminderRecipientsWrap");
const reminderExcluded = document.querySelector("#reminderExcluded");
const reminderSubject = document.querySelector("#reminderSubject");
const reminderMessage = document.querySelector("#reminderMessage");
const reminderSendBtn = document.querySelector("#reminderSendBtn");
const reminderResult = document.querySelector("#reminderResult");
let currentReminder = null;

function closeReminderModal() {
  if (reminderModal) reminderModal.hidden = true;
  currentReminder = null;
}

async function apiReminder(body) {
  return requestJson("/api/reminders", {
    method: "POST",
    headers: { "X-Admin-Code": ADMIN_CODE },
    body: JSON.stringify(body)
  });
}

function summarizeExcludedReminder(excluded = {}) {
  const parts = [];
  if (excluded.responded?.length) parts.push(`${excluded.responded.length} ont déjà répondu`);
  if (excluded.remindedToday?.length) parts.push(`${excluded.remindedToday.length} déjà relancée(s) aujourd'hui`);
  if (excluded.noEmail?.length) parts.push(`${excluded.noEmail.length} sans adresse e-mail connue`);
  if (excluded.noDocument?.length) parts.push(`${excluded.noDocument.length} sans document / non concernée(s)`);
  return parts.length ? `Exclues : ${parts.join(", ")}.` : "";
}

async function openReminder(type, id) {
  if (!reminderModal) return;
  currentReminder = { type, id };
  reminderModal.hidden = false;
  reminderContent.hidden = true;
  reminderLoading.hidden = false;
  reminderLoading.textContent = "Préparation de la liste…";
  reminderResult.textContent = "";
  if (reminderSendBtn) reminderSendBtn.disabled = false;
  try {
    const preview = await apiReminder({ type, id, dryRun: true });
    reminderCount.textContent = preview.recipientCount;
    reminderRecipients.innerHTML = (preview.recipients || []).map((n) => `<li>${escapeHtml(n)}</li>`).join("") || "<li>Aucune</li>";
    reminderRecipientsWrap.hidden = !(preview.recipients || []).length;
    reminderExcluded.textContent = summarizeExcludedReminder(preview.excluded);
    if (preview.trackingNote) { reminderTrackingNote.hidden = false; reminderTrackingNote.textContent = preview.trackingNote; }
    else { reminderTrackingNote.hidden = true; reminderTrackingNote.textContent = ""; }
    reminderSubject.value = preview.defaultSubject || "";
    reminderMessage.value = preview.defaultMessage || "";
    if (reminderSendBtn) reminderSendBtn.disabled = preview.recipientCount === 0;
    reminderLoading.hidden = true;
    reminderContent.hidden = false;
  } catch (error) {
    reminderLoading.textContent = `Impossible de préparer la relance : ${error.message || error}`;
  }
}

reminderSendBtn?.addEventListener("click", async () => {
  if (!currentReminder) return;
  reminderSendBtn.disabled = true; // anti double-clic côté écran
  reminderResult.textContent = "Envoi en cours…";
  try {
    const res = await apiReminder({
      type: currentReminder.type,
      id: currentReminder.id,
      subject: reminderSubject.value,
      message: reminderMessage.value
    });
    const bits = [`${res.sentCount} e-mail(s) envoyé(s)`];
    if (res.skipped?.length) bits.push(`${res.skipped.length} ignorée(s) (déjà relancée(s) aujourd'hui)`);
    if (res.failed?.length) bits.push(`${res.failed.length} échec(s) : ${res.failed.map((f) => f.pharmacy).join(", ")}`);
    reminderResult.textContent = bits.join(" · ");
  } catch (error) {
    reminderResult.textContent = `Échec de l'envoi : ${error.message || error}`;
    reminderSendBtn.disabled = false;
  }
});

document.addEventListener("click", (event) => {
  if (event.target.closest("[data-close-reminder]")) { closeReminderModal(); return; }
  const campaignBtn = event.target.closest("[data-remind-campaign]");
  if (campaignBtn) { openReminder("order", campaignBtn.getAttribute("data-remind-campaign")); return; }
  const pollBtn = event.target.closest("[data-remind-poll]");
  if (pollBtn) { openReminder("poll", pollBtn.getAttribute("data-remind-poll")); return; }
  if (event.target.closest("[data-remind-validation]")) { openReminder("validation", "current"); return; }
  if (event.target.closest("[data-remind-attestation]")) { openReminder("attestation", "current"); return; }
});

// ---- Relancer une précommande : deux modes (admin) --------------------------
const relaunchModal = document.querySelector("#relaunchModal");
const relaunchCampaignName = document.querySelector("#relaunchCampaignName");
const relaunchKeepEndDate = document.querySelector("#relaunchKeepEndDate");
const relaunchKeepBtn = document.querySelector("#relaunchKeepBtn");
const relaunchNewStartDate = document.querySelector("#relaunchNewStartDate");
const relaunchNewEndDate = document.querySelector("#relaunchNewEndDate");
const relaunchNewBtn = document.querySelector("#relaunchNewBtn");
const relaunchMessage = document.querySelector("#relaunchMessage");
let relaunchTargetId = null;

function closeRelaunchModal() {
  if (relaunchModal) relaunchModal.hidden = true;
  relaunchTargetId = null;
}

function openRelaunchModal(campaign) {
  if (!relaunchModal) return;
  relaunchTargetId = campaign.id;
  const defaultEnd = addDaysToIso(todayIso(), 30);
  if (relaunchCampaignName) relaunchCampaignName.textContent = campaign.title;
  if (relaunchKeepEndDate) relaunchKeepEndDate.value = defaultEnd;
  if (relaunchNewStartDate) relaunchNewStartDate.value = todayIso();
  if (relaunchNewEndDate) relaunchNewEndDate.value = defaultEnd;
  if (relaunchMessage) relaunchMessage.textContent = "";
  if (relaunchKeepBtn) relaunchKeepBtn.disabled = false;
  if (relaunchNewBtn) relaunchNewBtn.disabled = false;
  relaunchModal.hidden = false;
}

// Mode 1 : reprendre la campagne existante (prolonge la dernière période, garde
// les commandes). Même logique qu'avant, déplacée ici.
relaunchKeepBtn?.addEventListener("click", async () => {
  const campaign = campaigns.find((item) => item.id === relaunchTargetId);
  if (!campaign) return;
  const endDate = relaunchKeepEndDate ? relaunchKeepEndDate.value : "";
  if (!isValidIsoDate(endDate)) { relaunchMessage.textContent = "Indiquez une date de clôture valide."; return; }
  const periods = sortedPeriods(campaign);
  const lastPeriod = periods.length ? periods[periods.length - 1] : null;
  if (lastPeriod && endDate < lastPeriod.startDate) {
    relaunchMessage.textContent = `La date de clôture doit être après le début de la période en cours (${formatDateFr(lastPeriod.startDate)}).`;
    return;
  }
  if (!lastPeriod && endDate < todayIso()) { relaunchMessage.textContent = "La date de clôture doit être aujourd'hui ou plus tard."; return; }
  relaunchKeepBtn.disabled = true;
  if (lastPeriod) {
    lastPeriod.endDate = endDate;
    campaign.periods = campaign.periods.map((period) => period.id === lastPeriod.id ? lastPeriod : period);
  } else {
    campaign.periods = [...(campaign.periods || []), { id: createId(), startDate: todayIso(), endDate }];
  }
  campaign.closed = false;
  campaigns = campaigns.map((item) => item.id === campaign.id ? campaign : item);
  try {
    await saveCampaigns(campaigns);
  } catch (error) {
    relaunchKeepBtn.disabled = false;
    relaunchMessage.textContent = error.message || "Enregistrement impossible, réessayez.";
    return;
  }
  closeRelaunchModal();
  renderCampaignPickers();
  adminMessage.textContent = `Campagne "${campaign.title}" reprise jusqu'au ${formatDateFr(endDate)}. Les commandes déjà reçues sont conservées.`;
});

// Mode 2 : créer une NOUVELLE campagne à zéro (id distinct côté serveur, aucune
// commande reprise). Le bouton est désactivé pendant l'appel (anti double-clic)
// et le serveur est idempotent (même source + mêmes dates = pas de 2e campagne).
relaunchNewBtn?.addEventListener("click", async () => {
  const campaign = campaigns.find((item) => item.id === relaunchTargetId);
  if (!campaign) return;
  const startDate = relaunchNewStartDate ? relaunchNewStartDate.value : "";
  const endDate = relaunchNewEndDate ? relaunchNewEndDate.value : "";
  if (!isValidIsoDate(startDate) || !isValidIsoDate(endDate)) { relaunchMessage.textContent = "Indiquez des dates de début et de clôture valides."; return; }
  if (endDate < startDate) { relaunchMessage.textContent = "La date de clôture doit être après la date de début."; return; }
  relaunchNewBtn.disabled = true;
  relaunchMessage.textContent = "Création de la nouvelle campagne…";
  try {
    const result = await requestJson("/api/orders/relaunch", {
      method: "POST",
      headers: { "X-Admin-Code": ADMIN_CODE },
      body: JSON.stringify({ sourceCampaignId: campaign.id, startDate, endDate })
    });
    campaigns = await getCampaigns();
    closeRelaunchModal();
    renderCampaignPickers();
    const label = result?.created === false ? "déjà créée" : "créée";
    adminMessage.textContent = `Nouvelle campagne à zéro ${label} à partir de "${campaign.title}" (du ${formatDateFr(startDate)} au ${formatDateFr(endDate)}). Les pharmacies repartent de zéro ; l'ancienne campagne et son historique sont conservés.`;
  } catch (error) {
    relaunchNewBtn.disabled = false;
    relaunchMessage.textContent = error.message || "Création impossible, réessayez.";
  }
});

document.addEventListener("click", (event) => {
  if (event.target.closest("[data-close-relaunch]")) closeRelaunchModal();
});

savePollTitleBtn?.addEventListener("click", async () => {
  if (!selectedAdminPoll) return;
  const title = pollTitleEdit.value.trim();
  if (!title) {
    pollTitleMessage.textContent = "Indiquez un titre pour le sondage.";
    return;
  }
  try {
    pollTitleMessage.textContent = "Enregistrement...";
    selectedAdminPoll.question = title;
    selectedAdminPoll.endDate = pollClosingDateEdit ? pollClosingDateEdit.value : (selectedAdminPoll.endDate || "");
    selectedAdminPoll.intro = pollIntroEdit ? pollIntroEdit.value.trim() : (selectedAdminPoll.intro || "");
    polls = polls.map((poll) => poll.id === selectedAdminPoll.id ? selectedAdminPoll : poll);
    await savePolls(polls);
    adminPollTitle.textContent = title;
    renderCampaignPickers();
    pollTitleMessage.textContent = "Titre, date et texte enregistrés.";
  } catch (error) {
    pollTitleMessage.textContent = error.message;
  }
});

createCampaignForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const title = newCampaignTitle.value.trim();
  if (!title) {
    adminMessage.textContent = "Indiquez un nom de précommande.";
    return;
  }

  const baseId = slugify(title);
  let id = baseId;
  let index = 2;
  while (campaigns.some((campaign) => campaign.id === id)) {
    id = `${baseId}-${index}`;
    index += 1;
  }

  const campaign = {
    id,
    title,
    type: "Précommande",
    description: "Nouvelle précommande à paramétrer.",
    pharmacyMessage: "",
    deliveryDate: "",
    imageData: "",
    imageData2: "",
    closed: false,
    draft: true,
    template: emptyOrderTemplate()
  };

  campaigns = [...campaigns, campaign];
  await saveCampaigns(campaigns);
  newCampaignTitle.value = "";
  showAdminSection("campaign-draft");
  adminMessage.textContent = `Précommande "${title}" ajoutée en brouillon. Ouvrez-la, préparez-la, puis cliquez sur "Publier" quand elle est prête pour les adhérents.`;
});

newPollImageFile?.addEventListener("change", async () => {
  const file = newPollImageFile.files[0];
  if (!file) return;

  try {
    newPollImageMessage.textContent = "Préparation de l'image...";
    newPollImageData = await imageFileToDataUrl(file);
    newPollImagePreviewImg.src = newPollImageData;
    newPollImagePreview.hidden = false;
    removeNewPollImageBtn.hidden = false;
    newPollImageMessage.textContent = "Image prête, elle sera ajoutée à la création du sondage.";
  } catch (error) {
    newPollImageMessage.textContent = error.message;
  } finally {
    newPollImageFile.value = "";
  }
});

removeNewPollImageBtn?.addEventListener("click", () => {
  newPollImageData = "";
  newPollImagePreviewImg.src = "";
  newPollImagePreview.hidden = true;
  removeNewPollImageBtn.hidden = true;
  newPollImageMessage.textContent = "Image retirée.";
});

function createPollQuestionBlockElement() {
  const wrapper = document.createElement("div");
  wrapper.className = "poll-question-block";
  wrapper.dataset.pollQuestionBlock = "true";
  wrapper.innerHTML = `
    <div class="poll-question-block-head">
      <label>Intitulé de la question (à remplir seulement si vous ajoutez plusieurs questions)</label>
      <button type="button" class="ghost-btn poll-remove-question-btn" data-remove-question hidden>Retirer cette question</button>
    </div>
    <input type="text" class="poll-question-label" placeholder="Ex. Présence à l'assemblée générale">
    <label>Type de question</label>
    <select class="poll-question-type">
      <option value="choix_unique">Choix unique (une seule réponse cochable)</option>
      <option value="choix_multiple">Choix multiple (plusieurs réponses cochables)</option>
      <option value="texte_libre">Texte libre (réponse écrite, sans graphique)</option>
    </select>
    <div class="poll-question-options-block">
      <label>Réponses possibles (une par ligne, même longue avec des virgules dedans)</label>
      <textarea class="poll-question-options" rows="3" placeholder="Oui présent(e)&#10;Non pas présent(e)"></textarea>
    </div>
  `;
  return wrapper;
}

function refreshPollQuestionRemoveButtons() {
  const blocks = pollQuestionBlocks.querySelectorAll("[data-poll-question-block]");
  blocks.forEach((block) => {
    const removeBtn = block.querySelector("[data-remove-question]");
    if (removeBtn) removeBtn.hidden = blocks.length <= 1;
  });
}

function resetPollQuestionBlocks() {
  pollQuestionBlocks.innerHTML = "";
  pollQuestionBlocks.appendChild(createPollQuestionBlockElement());
  refreshPollQuestionRemoveButtons();
}

resetPollQuestionBlocks();

addPollQuestionBtn?.addEventListener("click", () => {
  pollQuestionBlocks.appendChild(createPollQuestionBlockElement());
  refreshPollQuestionRemoveButtons();
});

pollQuestionBlocks.addEventListener("click", (event) => {
  const removeBtn = event.target.closest("[data-remove-question]");
  if (!removeBtn) return;
  const block = removeBtn.closest("[data-poll-question-block]");
  if (pollQuestionBlocks.querySelectorAll("[data-poll-question-block]").length <= 1) return;
  block?.remove();
  refreshPollQuestionRemoveButtons();
});

pollQuestionBlocks.addEventListener("change", (event) => {
  const select = event.target.closest(".poll-question-type");
  if (!select) return;
  const optionsBlock = select.closest("[data-poll-question-block]")?.querySelector(".poll-question-options-block");
  if (optionsBlock) optionsBlock.hidden = select.value === "texte_libre";
});

createPollForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const question = newPollQuestion.value.trim();

  if (!question) {
    createPollMessage.textContent = "Indiquez le titre du sondage.";
    return;
  }

  const blocks = Array.from(pollQuestionBlocks.querySelectorAll("[data-poll-question-block]"));
  const usedIds = new Set();
  const questions = blocks.map((block, blockIndex) => {
    const label = block.querySelector(".poll-question-label").value.trim();
    const type = block.querySelector(".poll-question-type")?.value || "choix_unique";
    const options = type === "texte_libre" ? [] : block.querySelector(".poll-question-options").value
      .split(/\r?\n/)
      .map((option) => option.trim())
      .filter(Boolean);
    const baseId = label ? slugify(label) : `question-${blockIndex + 1}`;
    let questionId = baseId;
    let suffix = 2;
    while (usedIds.has(questionId)) {
      questionId = `${baseId}-${suffix}`;
      suffix += 1;
    }
    usedIds.add(questionId);
    return { id: questionId, label: label || question, type, options };
  }).filter((item) => item.type === "texte_libre" || item.options.length >= 2);

  if (!questions.length) {
    createPollMessage.textContent = "Indiquez au moins deux réponses possibles (une par ligne, même longue) pour chaque question à choix, ou choisissez le type texte libre.";
    return;
  }

  const baseId = slugify(question);
  let id = baseId;
  let index = 2;
  while (polls.some((poll) => poll.id === id)) {
    id = `${baseId}-${index}`;
    index += 1;
  }

  const poll = {
    id,
    question,
    type: "Sondage",
    category: newPollIsSatisfaction?.checked ? "satisfaction" : "sondage",
    options: questions.length === 1 ? questions[0].options : [],
    questions,
    freeTextLabel: newPollFreeLabel.value.trim(),
    freeTextRequired: newPollFreeRequired.checked,
    imageData: newPollImageData,
    endDate: newPollClosingDate ? newPollClosingDate.value : "",
    draft: true,
    closed: false
  };

  const previousPolls = polls;
  polls = [...polls, poll];
  try {
    await savePolls(polls);
  } catch (error) {
    polls = previousPolls;
    createPollMessage.textContent = `Le sondage n'a pas pu être enregistré sur le serveur : ${error.message || "erreur inconnue"}. Vérifiez votre connexion et réessayez.`;
    return;
  }

  createPollForm.reset();
  if (newPollClosingDate) newPollClosingDate.value = "";
  createPollMessage.textContent = "";
  resetPollQuestionBlocks();
  newPollImageData = "";
  if (newPollImagePreviewImg) newPollImagePreviewImg.src = "";
  if (newPollImagePreview) newPollImagePreview.hidden = true;
  if (removeNewPollImageBtn) removeNewPollImageBtn.hidden = true;
  if (newPollImageMessage) newPollImageMessage.textContent = "";
  showAdminSection("poll-draft");
  adminMessage.textContent = `Sondage "${question}" créé en brouillon. Cliquez sur "Publier" quand il est prêt pour les pharmacies.`;
  await selectAdminPoll(id);
});

createInfoForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const title = newInfoTitle.value.trim();
  if (!title) {
    adminMessage.textContent = "Indiquez le titre de la mise à jour fiche pharmacie.";
    return;
  }

  const baseId = slugify(title);
  let id = baseId;
  let index = 2;
  while (infoForms.some((infoForm) => infoForm.id === id)) {
    id = `${baseId}-${index}`;
    index += 1;
  }

  const infoForm = {
    id,
    title,
    type: "Fiche pharmacie",
    intro: newInfoIntro.value.trim() || "Merci de noter vos coordonnées, réseaux sociaux, horaires et services proposés.",
    draft: true,
    closed: false
  };

  infoForms = [...infoForms, infoForm];
  infoForms = await saveInfoForms(infoForms);
  createInfoForm.reset();
  showAdminSection("document-draft");
  adminMessage.textContent = `Demande "${title}" ajoutée en brouillon. Cliquez sur "Publier" quand elle est prête pour les pharmacies.`;
});

createPharmacyForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const name = newPharmacyName.value.trim();
  if (!name) {
    adminMessage.textContent = "Indiquez le nom de la pharmacie.";
    return;
  }

  const pharmacy = {
    id: `pharmacy-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    name,
    password: generatePharmacyPassword(name),
    active: true,
    mustChangePassword: true,
    passwordResetRequested: false,
    passwordResetRequestedAt: ""
  };

  pharmacies = await savePharmacies([...pharmacies, pharmacy]);
  newPharmacyName.value = "";
  renderPharmacyAccounts();
  renderAdminResetAlert();
  renderPharmacyAccess();
  showAdminSection("parametre");
  adminMessage.textContent = `Accès créé pour ${name}. Mot de passe : ${pharmacy.password}`;
});

pharmacyAccountsList.addEventListener("click", async (event) => {
  const exportButton = event.target.closest("[data-export-pharmacy-passwords]");
  if (exportButton) {
    exportPharmacyPasswordsToExcel();
    return;
  }

  const resetButton = event.target.closest("[data-reset-pharmacy-password]");
  if (resetButton) {
    const pharmacy = pharmacies.find((item) => item.id === resetButton.dataset.resetPharmacyPassword);
    if (!pharmacy) return;
    const newPassword = generatePharmacyPassword(pharmacy.name);
    const confirmed = confirm(`Réinitialiser le mot de passe de ${pharmacy.name} ?`);
    if (!confirmed) return;
    pharmacies = await savePharmacies(pharmacies.map((item) => item.id === pharmacy.id ? {
      ...item,
      password: newPassword,
      mustChangePassword: true,
      passwordResetRequested: false,
      passwordResetRequestedAt: ""
    } : item));
    renderPharmacyAccounts();
    renderAdminResetAlert();
    adminMessage.textContent = `Mot de passe réinitialisé pour ${pharmacy.name} : ${newPassword}`;
    return;
  }

  const button = event.target.closest("[data-delete-pharmacy]");
  if (!button) return;
  const pharmacy = pharmacies.find((item) => item.id === button.dataset.deletePharmacy);
  if (!pharmacy) return;
  const confirmed = confirm(`Supprimer l'accès de ${pharmacy.name} ?`);
  if (!confirmed) return;
  pharmacies = await savePharmacies(pharmacies.filter((item) => item.id !== pharmacy.id));
  if (currentPharmacy?.id === pharmacy.id) {
    currentPharmacy = null;
    localStorage.removeItem(PHARMACY_SESSION_KEY);
  }
  renderPharmacyAccounts();
  renderAdminResetAlert();
  renderPharmacyAccess();
  adminMessage.textContent = `Accès supprimé pour ${pharmacy.name}.`;
});

// Étape de confirmation après import : le fichier peut avoir n'importe quelles
// colonnes, on demande juste à l'admin de confirmer laquelle sert de colisage
// minimum de commande (pré-sélectionnée sur la détection automatique) avant
// d'enregistrer réellement le bon de commande.
function hideOrderImportConfirm() {
  pendingOrderImport = null;
  if (orderImportConfirm) orderImportConfirm.hidden = true;
}

function showOrderImportConfirm(template) {
  pendingOrderImport = template;
  if (!orderImportConfirm) return;

  if (orderImportColumnsSummary) {
    orderImportColumnsSummary.textContent = template.columns.join(", ") || "(aucune colonne détectée)";
  }

  if (orderImportColisageSelect) {
    const options = ['<option value="">Aucune</option>']
      .concat(template.columns.map((column) => `<option value="${escapeHtml(column)}">${escapeHtml(column)}</option>`));
    orderImportColisageSelect.innerHTML = options.join("");
    orderImportColisageSelect.value = template.colisageColumn && template.columns.includes(template.colisageColumn)
      ? template.colisageColumn
      : "";
  }

  if (orderImportPreviewHead) {
    orderImportPreviewHead.innerHTML = orderColumnsHeadRowMarkup(template.columns, false);
  }
  if (orderImportPreviewBody) {
    orderImportPreviewBody.innerHTML = template.rows.slice(0, 5).map((row) => `
      <tr>${template.columns.map((column) => `<td>${escapeHtml(row.values?.[column] || "")}</td>`).join("")}</tr>
    `).join("") || `<tr><td colspan="${Math.max(template.columns.length, 1)}" class="empty-state">Aucune ligne détectée.</td></tr>`;
  }
  if (orderImportRowCount) orderImportRowCount.textContent = String(template.rows.length);

  orderImportConfirm.hidden = false;
  orderImportConfirm.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

orderFile.addEventListener("change", async () => {
  const file = orderFile.files[0];
  if (!file) return;

  try {
    const template = await parseOrderFile(file);
    orderAdminMessage.textContent = `${template.rows.length} ligne${template.rows.length > 1 ? "s" : ""} détectée${template.rows.length > 1 ? "s" : ""}. Confirmez la colonne du colisage minimum ci-dessous puis validez l'import.`;
    showOrderImportConfirm(template);
  } catch (error) {
    hideOrderImportConfirm();
    orderAdminMessage.textContent = error.message;
  } finally {
    orderFile.value = "";
  }
});

orderImportCancelBtn?.addEventListener("click", () => {
  hideOrderImportConfirm();
  orderAdminMessage.textContent = "Import annulé.";
});

orderImportConfirmBtn?.addEventListener("click", async () => {
  if (!pendingOrderImport) return;
  const chosenColisageColumn = orderImportColisageSelect?.value || null;
  const template = { ...pendingOrderImport, colisageColumn: chosenColisageColumn };

  try {
    if (selectedAdminCampaign) {
      selectedAdminCampaign.template = template;
      campaigns = campaigns.map((campaign) => campaign.id === selectedAdminCampaign.id ? selectedAdminCampaign : campaign);
      await saveCampaigns(campaigns);
    } else {
      await saveOrderTemplate(template);
    }
    currentOrderTemplate = template;
    hideOrderImportConfirm();
    renderOrderTemplate();
    renderCampaignPickers();
    orderAdminMessage.textContent = `${template.rows.length} ligne${template.rows.length > 1 ? "s" : ""} importée${template.rows.length > 1 ? "s" : ""} dans le bon de commande.`;
  } catch (error) {
    orderAdminMessage.textContent = error.message || "Import impossible.";
  }
});

downloadTemplateBtn.addEventListener("click", () => {
  const workbook = `
    <html>
      <head><meta charset="utf-8"></head>
      <body>
        <table border="1">
          <thead>
            <tr><th>Désignation</th><th>CIP</th><th>Tarif</th><th>Colisage minimum de commande</th><th>Colisage présentoir</th></tr>
          </thead>
          <tbody>
            <tr><td>Exemple produit</td><td>3400000000000</td><td>12,50 €</td><td>6</td><td>4</td></tr>
          </tbody>
        </table>
      </body>
    </html>
  `;
  const blob = new Blob([workbook], { type: "application/vnd.ms-excel;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "modele-bon-commande-soguasphar.xls";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
});

batValidationForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (blockIfAdminPreview(batMessage)) return;
  if (!selectedBatDocument) {
    batMessage.textContent = "Veuillez choisir un document avant d'envoyer une réponse.";
    return;
  }

  const status = batValidationForm.querySelector('input[name="batStatus"]:checked')?.value || "";
  const pharmacyName = batPharmacyName.value.trim();
  const comment = batComment.value.trim();

  if (!pharmacyName || !status) {
    batMessage.textContent = "Le nom de la pharmacie et la validation sont obligatoires.";
    return;
  }

  if (status === "Correction demandée" && !comment) {
    batMessage.textContent = "Merci d'indiquer la correction demandée.";
    return;
  }

  const previousResponse = batResponseForDocument(selectedBatDocument);
  const now = new Date().toLocaleString("fr-FR");
  const response = {
    id: previousResponse?.id || createId(),
    validationId: BAT_VALIDATION.id,
    documentId: selectedBatDocument.id,
    createdAt: previousResponse?.createdAt || now,
    updatedAt: previousResponse ? now : "",
    pharmacyId: currentPharmacy?.id || "",
    pharmacyName,
    status,
    comment
  };

  let savedResponse;
  try {
    savedResponse = await submitValidationResponse(response);
  } catch (error) {
    batMessage.textContent = error.message || "Enregistrement impossible. Merci de rÃ©essayer.";
    return;
  }
  batResponses = batResponses
    .filter((item) => item.documentId !== selectedBatDocument.id)
    .concat(savedResponse);
  saveLocalBatResponses(batResponses);
  renderCampaignPickers();
  renderBatResults();
  showSuccessScreen();
});

pollForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (blockIfAdminPreview(pollMessage)) return;
  if (!selectedPoll) {
    pollMessage.textContent = "Veuillez choisir un sondage avant d'envoyer une réponse.";
    return;
  }

  const selectedAnswer = pollForm.querySelector('input[name="pollAnswer"]:checked')?.value || "";
  const pharmacyName = pollPharmacyName.value.trim();
  const freeText = pollFreeText.value.trim();

  if (!pharmacyName || !selectedAnswer) {
    pollMessage.textContent = "Le nom de la pharmacie et la réponse sont obligatoires.";
    return;
  }

  if (selectedPoll.freeTextRequired && !freeText) {
    pollMessage.textContent = "Merci de remplir le champ demandé.";
    return;
  }

  try {
    await savePollAnswer(selectedPoll, selectedAnswer, pharmacyName, freeText);
  } catch (error) {
    pollMessage.textContent = error.message || "Enregistrement impossible. Merci de rÃ©essayer.";
    return;
  }
  renderCampaignPickers();
  pollForm.reset();
  await renderPollResults();
  showSuccessScreen();
});

profileUpdateForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (blockIfAdminPreview(profileMessage)) return;
  if (!selectedInfoForm) {
    profileMessage.textContent = "Veuillez choisir une mise à jour avant d'envoyer votre fiche.";
    return;
  }

  const pharmacyName = profilePharmacyName.value.trim();
  if (!pharmacyName) {
    profileMessage.textContent = "Le nom de la pharmacie est obligatoire.";
    return;
  }

  const response = {
    id: createId(),
    formId: selectedInfoForm.id,
    formTitle: selectedInfoForm.title,
    createdAt: new Date().toLocaleString("fr-FR"),
    pharmacyId: currentPharmacy?.id || "",
    pharmacyName,
    address: profileAddress.value.trim(),
    postalCode: profilePostalCode.value.trim(),
    city: profileCity.value.trim(),
    phone: profilePhone.value.trim(),
    ownerEmail: profileOwnerEmail.value.trim(),
    teamEmail: profileTeamEmail.value.trim(),
    facebook: profileFacebook.value.trim(),
    instagram: profileInstagram.value.trim(),
    linkedin: profileLinkedin.value.trim(),
    tiktok: profileTiktok.value.trim(),
    website: profileWebsite.value.trim(),
    hours: collectProfileHours(),
    services: collectProfileServices(),
    otherServices: profileOtherServices.value.trim(),
    notes: profileNotes.value.trim()
  };

  let savedResponse;
  try {
    savedResponse = await appendInfoResponse(response);
  } catch (error) {
    profileMessage.textContent = error.message || "Enregistrement impossible. Merci de réessayer.";
    return;
  }

  infoResponses = infoResponses
    .filter((item) => !(item.formId === response.formId && currentPharmacy && responseMatchesPharmacy(item, currentPharmacy)))
    .concat(savedResponse || response);
  saveLocalInfoResponses(infoResponses);
  renderCampaignPickers();
  showSuccessScreen();
});

backToInfoFormsBtn?.addEventListener("click", showCampaignPicker);

profileHoursGrid?.addEventListener("change", (event) => {
  const row = event.target.closest("[data-hours-day]");
  if (!row) return;

  if (event.target.matches("[data-hours-split]")) {
    const splitBlock = row.querySelector(".split-hours");
    splitBlock.hidden = !event.target.checked;
  }

  if (event.target.matches("[data-hours-closed]")) {
    const disabled = event.target.checked;
    row.querySelectorAll("input[type='time'], [data-hours-split]").forEach((input) => {
      input.disabled = disabled;
      if (disabled) {
        input.value = "";
        if (input.matches("[data-hours-split]")) input.checked = false;
      }
    });
    const splitBlock = row.querySelector(".split-hours");
    if (splitBlock) splitBlock.hidden = true;
  }
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!selectedCampaign) {
    formMessage.textContent = "Veuillez choisir une commande avant d'envoyer une réponse.";
    return;
  }
  // Mode "voir comme pharmacie" (administrateur) : contrairement aux autres
  // formulaires qui restent en lecture seule, la précommande peut être validée
  // À LA PLACE de la pharmacie choisie — après confirmation explicite, pour
  // éviter tout enregistrement par mégarde (demande d'Hélène, 25/11/2026).
  if (isAdminPreviewMode()) {
    const onBehalf = confirm(`Enregistrer cette commande pour la pharmacie « ${currentPharmacy?.name || ""} » ?`);
    if (!onBehalf) {
      formMessage.textContent = "Enregistrement annulé.";
      return;
    }
  }

  const formData = new FormData(form);
  const pharmacyName = String(formData.get("pharmacyName") || "").trim();
  const interest = String(formData.get("interest") || "").trim();

  if (!pharmacyName || !interest) {
    formMessage.textContent = "Le nom de la pharmacie et la réponse sont obligatoires.";
    return;
  }

  if (interest !== "Pas intéressé") {
    const colisageError = validateColisageQuantities();
    if (colisageError) {
      formMessage.textContent = colisageError;
      return;
    }
    const mixedDiscountError = validateMixedDiscountRule();
    if (mixedDiscountError) {
      formMessage.textContent = mixedDiscountError;
      return;
    }
  }

  // Pré-cadencier : dates de livraison souhaitées (une par colonne LIV, ex: 4),
  // saisies en dehors du tableau de produits. Tableau vide pour une opération
  // classique (section cachée, aucun input .delivery-date-input dans le DOM).
  const deliveryDates = [...document.querySelectorAll(".delivery-date-input")]
    .sort((a, b) => Number(a.dataset.index) - Number(b.dataset.index))
    .map((input) => input.value);

  const existingResponse = pharmacyCampaignResponses[selectedCampaign.id];
  const now = new Date().toLocaleString("fr-FR");
  const response = {
    id: existingResponse?.id || createId(),
    campaignId: selectedCampaign.id,
    campaignTitle: selectedCampaign.title,
    periodId: currentPeriod(selectedCampaign)?.id || "",
    createdAt: existingResponse?.createdAt || now,
    updatedAt: existingResponse ? now : "",
    pharmacyId: currentPharmacy?.id || "",
    pharmacyName,
    interest,
    products: interest === "Pas intéressé" ? [] : collectProducts(),
    deliveryDates: interest === "Pas intéressé" ? [] : deliveryDates,
    notes: String(formData.get("notes") || "").trim()
  };

  let savedResponse;
  // Anti double-clic : on désactive le bouton le temps de l'enregistrement, pour
  // ne jamais envoyer deux fois la même commande (le serveur met de toute façon
  // à jour la commande existante plutôt que d'en créer une seconde).
  const submitBtn = form.querySelector('button[type="submit"]');
  if (submitBtn) submitBtn.disabled = true;
  try {
    savedResponse = await appendResponse(response);
  } catch (error) {
    if (submitBtn) submitBtn.disabled = false;
    // Message honnête selon la cause réelle : une session expirée n'a RIEN à
    // voir avec les quantités (l'ancien message prêtait à confusion).
    if (error.status === 401 || error.status === 403) {
      formMessage.textContent = "Votre session a expiré ou n'est plus valide. Reconnectez-vous, puis renvoyez votre commande.";
    } else {
      formMessage.textContent = error.message || "Enregistrement impossible. Vérifiez votre connexion internet puis réessayez.";
    }
    return;
  }
  if (submitBtn) submitBtn.disabled = false;

  pharmacyCampaignResponses[selectedCampaign.id] = savedResponse || response;
  renderCampaignPickers();
  preserveSubmitMessage = true;
  form.reset();
  resetQuantities();
  updateQuantityVisibility();
  await renderAdmin();
  showSuccessScreen();
});

form.addEventListener("reset", () => {
  setTimeout(() => {
    resetQuantities();
    updateQuantityVisibility();
    if (preserveSubmitMessage) {
      preserveSubmitMessage = false;
    } else {
      formMessage.textContent = "";
    }
  });
});

// Ouvre l'écran Administration (précommandes, sondages, validations en cours).
// Utilisée aussi bien après la saisie du code admin que pour un administrateur
// SOGUASPHAR déjà connecté via le nouveau système (e-mail + mot de passe),
// qui n'a pas à ressaisir le code.
async function unlockAdminPanel() {
  if (!currentUser || currentUser.role !== "soguasphar_admin") return;
  adminUnlocked = true;
  [campaigns, polls, infoForms] = await Promise.all([getCampaigns(), getPolls(), getInfoForms()]);
  adminPanel.hidden = true;
  document.querySelector(".admin-layout").classList.add("unlocked");
  adminContent.hidden = false;
  adminContent.classList.remove("locked");
  pharmacies = await getPharmacies(true);
  infoForms = await getInfoForms();
  infoResponses = await getInfoResponses();
  batResponses = await getValidationResponses();
  renderPharmacyAccounts();
  renderAdminResetAlert();
  await showAdminCampaignPicker();
}

// Le code administrateur partagé n'ouvre plus l'espace admin directement
// (13/10/2026, régression du 19/10/2026 corrigée à nouveau ici) : chaque
// administrateur SOGUASPHAR a un compte personnel (e-mail + mot de passe),
// c'est le seul moyen d'entrer, pour que "Dernière connexion" reflète
// vraiment qui se connecte.
adminLogin.addEventListener("submit", (event) => {
  event.preventDefault();
  adminMessage.textContent = "";
  // L'écran de connexion personnelle (newAuthGate) vit dans l'onglet
  // "Formulaire" : si on est resté sur l'onglet "Administration" (où se
  // trouve ce formulaire de code), il faut d'abord basculer dessus, sinon
  // showNewAuthScreen() rend l'écran invisible (caché par .view:not(.active)).
  const formViewBtn = document.querySelector('.switch-btn[data-view="formView"]');
  const formViewSection = document.querySelector("#formView");
  if (formViewBtn && formViewSection && !formViewSection.classList.contains("active")) {
    document.querySelectorAll(".switch-btn").forEach((item) => item.classList.remove("active"));
    document.querySelectorAll(".view").forEach((item) => item.classList.remove("active"));
    formViewBtn.classList.add("active");
    formViewSection.classList.add("active");
  }
  showNewAuthScreen();
});

exportExcelBtn.addEventListener("click", exportToExcel);
exportPollExcelBtn.addEventListener("click", exportPollToExcel);
exportInfoExcelBtn?.addEventListener("click", exportInfoToExcel);

responsesTable.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-delete-response]");
  if (!button) return;
  const row = button.closest("tr");
  const pharmacy = row?.children[2]?.textContent?.trim() || "cette pharmacie";
  const confirmed = confirm(`Supprimer la réponse de ${pharmacy} ?`);
  if (!confirmed) return;
  try {
    await deleteResponse(button.dataset.deleteResponse);
    await renderAdmin();
    adminMessage.textContent = `Réponse de ${pharmacy} supprimée.`;
  } catch (error) {
    adminMessage.textContent = "Suppression impossible. Redémarrez le site puis réessayez.";
  }
});

quantitySummaryBtn.addEventListener("click", () => {
  quantitySummary.hidden = !quantitySummary.hidden;
  quantitySummaryBtn.textContent = quantitySummary.hidden ? "Récap des quantités" : "Masquer le récap";
});

if (exportQuantitySummaryPdfBtn) {
  exportQuantitySummaryPdfBtn.addEventListener("click", exportQuantitySummaryToPdf);
}

if (exportQuantitySummaryExcelBtn) {
  exportQuantitySummaryExcelBtn.addEventListener("click", exportQuantitySummaryToExcel);
}

async function init() {
  const publicResultsPollId = String(new URLSearchParams(window.location.search).get("resultats") || "").trim();
  if (publicResultsPollId && publicPollResultsPage) {
    showPublicPollResults(publicResultsPollId);
    return;
  }

  // Lien de réinitialisation de mot de passe reçu par e-mail (?reset=<jeton>) :
  // on affiche tout de suite l'écran "choisir un nouveau mot de passe", mais on
  // charge quand même les précommandes/sondages/documents en arrière-plan (sans
  // bloquer l'affichage du formulaire). Sinon, juste après avoir choisi son mot
  // de passe, la pharmacie arrivait sur un écran vide ("Aucune précommande/
  // sondage disponible") car ces listes n'avaient jamais été chargées (bug
  // repéré le 13/10/2026, juste après l'envoi des e-mails d'activation).
  const resetToken = String(new URLSearchParams(window.location.search).get("reset") || "").trim();
  if (resetToken && resetPasswordGate) {
    if (pharmacyGate) pharmacyGate.hidden = true;
    if (newAuthGate) newAuthGate.hidden = true;
    resetPasswordGate.hidden = false;
    infoResponses = localInfoResponses();
    // Les 5 chargements ci-dessous ne dépendent pas les uns des autres : on les
    // lance en même temps (au lieu de les attendre l'un après l'autre) pour que
    // l'ouverture de l'application ne cumule pas leurs temps de réponse réseau
    // (optimisation du 15/10/2026, l'appli était lente à s'ouvrir).
    const [campaignsResult, pollsResult, infoFormsResult, validationState, batResponsesResult] = await Promise.all([
      getCampaigns(),
      getPolls(),
      getInfoForms(),
      getValidationState(),
      getValidationResponses()
    ]);
    campaigns = campaignsResult;
    polls = pollsResult;
    infoForms = infoFormsResult;
    validationConfigState = {
      title: validationState.title || "",
      description: validationState.description || "",
      draft: Boolean(validationState.draft),
      archived: Boolean(validationState.archived)
    };
    batDocuments = Array.isArray(validationState.documents) ? validationState.documents : [];
    batResponses = batResponsesResult;
    return;
  }

  campaignPicker.hidden = true;
  setHeroVisible(false);
  form.hidden = true;
  pollForm.hidden = true;
  if (satisfactionPage) satisfactionPage.hidden = true;
  profileUpdateForm.hidden = true;
  batValidationForm.hidden = true;
  responseSuccess.hidden = true;
  if (precommandandesListPage) precommandandesListPage.hidden = true;
  if (sondagesListPage) sondagesListPage.hidden = true;
  if (pendingDocumentsListPage) pendingDocumentsListPage.hidden = true;
  if (upcomingListPage) upcomingListPage.hidden = true;
  if (attestationPage) attestationPage.hidden = true;
  infoResponses = localInfoResponses();
  // Même optimisation que ci-dessus (voir le commentaire du 15/10/2026) : ces 5
  // chargements sont indépendants, on les lance en même temps.
  {
    const [campaignsResult, pollsResult, infoFormsResult, validationState, batResponsesResult] = await Promise.all([
      getCampaigns(),
      getPolls(),
      getInfoForms(),
      getValidationState(),
      getValidationResponses()
    ]);
    campaigns = campaignsResult;
    polls = pollsResult;
    infoForms = infoFormsResult;
    validationConfigState = {
      title: validationState.title || "",
      description: validationState.description || "",
      draft: Boolean(validationState.draft),
      archived: Boolean(validationState.archived)
    };
    batDocuments = Array.isArray(validationState.documents) ? validationState.documents : [];
    batResponses = batResponsesResult;
  }
  const params = new URLSearchParams(window.location.search);
  requestedOperationId = String(params.get("operation") || "").trim();
  if (params.get("resetValidation") === "1") {
    resetValidationState();
    params.delete("resetValidation");
    const nextQuery = params.toString();
    window.history.replaceState({}, "", `${window.location.pathname}${nextQuery ? `?${nextQuery}` : ""}`);
  }
  const validationTitleInput = document.querySelector("#newValidationTitle");
  if (validationTitleInput) validationTitleInput.value = localStorage.getItem("soguasphar_validation_title_preview") || "";
  if (batAdminMessage) batAdminMessage.value = localStorage.getItem("soguasphar_validation_message_preview") || "";
  const pharmacyInfo = await getPharmacies(false);
  if (pharmacyInfo && typeof pharmacyInfo.count === "number" && pharmacyInfo.count === 0) {
    pharmacies = [];
  } else if (adminUnlocked) {
    pharmacies = await getPharmacies(true);
  } else {
    pharmacies = new Array(pharmacyInfo.count || 0).fill(null);
  }

  // Nouveau système de connexion : si un cookie de session valide existe déjà
  // (rechargement de page après une connexion par e-mail), on restaure l'écran
  // correspondant au lieu de redemander la connexion.
  currentUser = await fetchCurrentUser();
  renderUserMenu();
  if (currentUser && (currentUser.role === "pharmacy_admin" || currentUser.role === "pharmacy_collaborator" || currentUser.role === "pharmacy_legacy")) {
    if (!currentPharmacy || currentPharmacy.id !== currentUser.pharmacyId) {
      currentPharmacy = { id: currentUser.pharmacyId, name: currentUser.pharmacyName, mustChangePassword: Boolean(currentUser.mustChangePassword) };
      localStorage.setItem(PHARMACY_SESSION_KEY, JSON.stringify(currentPharmacy));
    }
  } else if (currentUser && currentUser.role === "soguasphar_admin") {
    if (newAuthAdminStatus) newAuthAdminStatus.hidden = false;
    if (!adminUnlocked) await unlockAdminPanel();
    renderAdminPreviewPharmacyOptions();
    // Une administratrice déjà connectée doit arriver directement sur le
    // tableau de bord "Administration" (précommandes, sondages, validations
    // en cours), sans avoir à cliquer manuellement sur l'onglet. Exception :
    // si un lien direct vers une opération précise est utilisé, on laisse
    // l'écran "Formulaire" répondre à cette demande.
    if (!requestedOperationId) await activateAdminView();
  } else if (currentPharmacy) {
    // Aucune session pharmacie valide côté serveur (jamais connectée ou
    // session expirée au bout d'1h d'inactivité) : on ne fait pas confiance
    // à une mémoire locale seule, on redemande le mot de passe. Si le
    // navigateur l'a mémorisé, il le proposera automatiquement.
    currentPharmacy = null;
    localStorage.removeItem(PHARMACY_SESSION_KEY);
  }

  // Ces 4 rafraîchissements sont indépendants entre eux : lancés en même temps
  // (optimisation du 15/10/2026).
  await Promise.all([
    refreshPharmacyPollAnswers(),
    refreshPharmacyCampaignResponses(),
    refreshPharmacyInfoResponses(),
    refreshPharmacyValidationResponses()
  ]);
  renderCampaignPickers();
  showRequestedOperationOrMenu();
  await showAdminCampaignPicker();

  // L'ancienne connexion "mot de passe pharmacie" n'est plus proposée : une
  // pharmacie qui doit s'identifier arrive directement sur l'écran
  // e-mail + mot de passe personnel (sauf une administratrice SOGUASPHAR,
  // qui n'a jamais besoin de cet écran).
  if (pharmacyAccessRequired() && !(currentUser && currentUser.role === "soguasphar_admin")) {
    showNewAuthScreen();
  } else {
    renderPharmacyAccess();
  }
}

init();
