export const idlFactory = ({ IDL }) => {
  const Time = IDL.Int;
  const UserRole = IDL.Variant({
    'admin' : IDL.Null,
    'user' : IDL.Null,
    'guest' : IDL.Null,
  });
  const AIAnalysisResult = IDL.Record({
    'estimatedWeight' : IDL.Opt(IDL.Nat),
    'errorMessage' : IDL.Opt(IDL.Text),
    'extractedText' : IDL.Text,
    'success' : IDL.Bool,
    'detectedLanguage' : IDL.Text,
  });
  const AccountingIntegration = IDL.Record({
    'id' : IDL.Nat,
    'user' : IDL.Principal,
    'connectionStatus' : IDL.Text,
    'software' : IDL.Text,
    'config' : IDL.Text,
    'lastSync' : Time,
  });
  const CustomerLoyalty = IDL.Record({
    'id' : IDL.Nat,
    'tier' : IDL.Text,
    'customerId' : IDL.Principal,
    'transactionHistory' : IDL.Text,
    'points' : IDL.Nat,
  });
  const Review = IDL.Record({
    'id' : IDL.Nat,
    'businessId' : IDL.Nat,
    'text' : IDL.Text,
    'user' : IDL.Principal,
    'timestamp' : Time,
    'rating' : IDL.Nat,
  });
  const BoundingBox = IDL.Record({
    'x' : IDL.Nat,
    'y' : IDL.Nat,
    'height' : IDL.Nat,
    'width' : IDL.Nat,
  });
  const DetectedItem = IDL.Record({
    'weight' : IDL.Opt(IDL.Nat),
    'name' : IDL.Text,
    'text' : IDL.Text,
    'language' : IDL.Text,
    'boundingBox' : IDL.Opt(BoundingBox),
  });
  const MultiItemDetectionResult = IDL.Record({
    'errorMessage' : IDL.Opt(IDL.Text),
    'timestamp' : Time,
    'success' : IDL.Bool,
    'items' : IDL.Vec(DetectedItem),
  });
  const Dimensions = IDL.Record({
    'height' : IDL.Nat,
    'unit' : IDL.Text,
    'length' : IDL.Nat,
    'width' : IDL.Nat,
    'capturedAt' : Time,
  });
  const InventoryItem = IDL.Record({
    'id' : IDL.Nat,
    'aiAnalysis' : IDL.Opt(AIAnalysisResult),
    'imagePath' : IDL.Opt(IDL.Text),
    'name' : IDL.Text,
    'description' : IDL.Text,
    'multiItemDetection' : IDL.Opt(MultiItemDetectionResult),
    'barcode' : IDL.Opt(IDL.Text),
    'quantity' : IDL.Nat,
    'dimensions' : IDL.Opt(Dimensions),
  });
  const Event = IDL.Record({
    'id' : IDL.Nat,
    'organizer' : IDL.Principal,
    'date' : Time,
    'name' : IDL.Text,
    'description' : IDL.Text,
    'location' : IDL.Text,
  });
  const DemoBusiness = IDL.Record({
    'id' : IDL.Nat,
    'reviews' : IDL.Vec(Review),
    'inventory' : IDL.Vec(InventoryItem),
    'name' : IDL.Text,
    'description' : IDL.Text,
    'events' : IDL.Vec(Event),
  });
  const DiscountRule = IDL.Record({
    'id' : IDL.Nat,
    'validFrom' : Time,
    'value' : IDL.Nat,
    'name' : IDL.Text,
    'discountType' : IDL.Text,
    'description' : IDL.Text,
    'validTo' : Time,
    'usageLimit' : IDL.Nat,
  });
  const EmployeeProfile = IDL.Record({
    'id' : IDL.Nat,
    'permissions' : IDL.Text,
    'contact' : IDL.Text,
    'name' : IDL.Text,
    'role' : IDL.Text,
  });
  const Feedback = IDL.Record({
    'id' : IDL.Nat,
    'status' : IDL.Text,
    'text' : IDL.Text,
    'user' : IDL.Principal,
    'timestamp' : Time,
    'category' : IDL.Text,
  });
  const HelpTooltip = IDL.Record({
    'id' : IDL.Text,
    'content' : IDL.Text,
    'context' : IDL.Text,
    'createdAt' : Time,
  });
  const LanguageDetectionResult = IDL.Record({
    'contentId' : IDL.Nat,
    'contentType' : IDL.Text,
    'timestamp' : Time,
    'detectedLanguage' : IDL.Text,
    'confidence' : IDL.Nat,
  });
  const LoyaltyProgram = IDL.Record({
    'id' : IDL.Nat,
    'active' : IDL.Bool,
    'rewardTiers' : IDL.Text,
    'name' : IDL.Text,
    'description' : IDL.Text,
    'pointRules' : IDL.Text,
  });
  const PaymentConfig = IDL.Record({
    'id' : IDL.Nat,
    'method' : IDL.Text,
    'active' : IDL.Bool,
    'config' : IDL.Text,
  });
  const RSVP__1 = IDL.Record({
    'name' : IDL.Text,
    'inviteCode' : IDL.Text,
    'timestamp' : Time,
    'attending' : IDL.Bool,
  });
  const ShiftSchedule = IDL.Record({
    'id' : IDL.Nat,
    'startTime' : Time,
    'endTime' : Time,
    'role' : IDL.Text,
    'employeeId' : IDL.Nat,
    'breakDuration' : IDL.Nat,
  });
  const TaxRate = IDL.Record({
    'id' : IDL.Nat,
    'name' : IDL.Text,
    'rate' : IDL.Nat,
    'description' : IDL.Text,
  });
  const TimeTracking = IDL.Record({
    'id' : IDL.Nat,
    'totalHours' : IDL.Nat,
    'clockOut' : IDL.Opt(Time),
    'clockIn' : Time,
    'employeeId' : IDL.Nat,
  });
  const POSItem = IDL.Record({
    'itemId' : IDL.Nat,
    'quantity' : IDL.Nat,
    'price' : IDL.Nat,
  });
  const POSTransaction = IDL.Record({
    'id' : IDL.Nat,
    'status' : IDL.Text,
    'paymentMethod' : IDL.Text,
    'receipt' : IDL.Text,
    'totalAmount' : IDL.Nat,
    'timestamp' : Time,
    'items' : IDL.Vec(POSItem),
  });
  const TranslationCache = IDL.Record({
    'sourceLanguage' : IDL.Text,
    'contentId' : IDL.Nat,
    'originalText' : IDL.Text,
    'contentType' : IDL.Text,
    'targetLanguage' : IDL.Text,
    'translatedText' : IDL.Text,
    'timestamp' : Time,
  });
  const AnalyticsData = IDL.Record({
    'id' : IDL.Nat,
    'metric' : IDL.Text,
    'value' : IDL.Nat,
    'timestamp' : Time,
  });
  const ButtonConfig = IDL.Record({
    'id' : IDL.Text,
    'action' : IDL.Text,
    'style' : IDL.Text,
    'visible' : IDL.Bool,
    'position' : IDL.Nat,
  });
  const ButtonCustomization = IDL.Record({
    'configs' : IDL.Vec(ButtonConfig),
    'user' : IDL.Principal,
    'lastUpdated' : Time,
  });
  const CalendarIntegration = IDL.Record({
    'id' : IDL.Nat,
    'service' : IDL.Text,
    'refreshToken' : IDL.Text,
    'user' : IDL.Principal,
    'accessToken' : IDL.Text,
    'lastSync' : Time,
  });
  const UserProfile = IDL.Record({
    'principal' : IDL.Principal,
    'name' : IDL.Text,
    'role' : IDL.Text,
    'language' : IDL.Text,
    'accessibility' : IDL.Text,
  });
  const TeamMessage = IDL.Record({
    'id' : IDL.Nat,
    'content' : IDL.Text,
    'sender' : IDL.Principal,
    'timestamp' : Time,
    'channel' : IDL.Text,
  });
  const Order = IDL.Record({
    'id' : IDL.Nat,
    'status' : IDL.Text,
    'createdAt' : Time,
    'updatedAt' : Time,
    'items' : IDL.Vec(POSItem),
  });
  const CustomerPortal = IDL.Record({
    'id' : IDL.Nat,
    'customer' : IDL.Principal,
    'orders' : IDL.Vec(Order),
    'createdAt' : Time,
    'feedback' : IDL.Vec(Review),
    'loyaltyPoints' : IDL.Nat,
  });
  const FloatingHomeButtonConfig = IDL.Record({
    'mode' : IDL.Text,
    'lastUpdated' : Time,
    'visible' : IDL.Bool,
    'position' : IDL.Text,
  });
  const RSVP = IDL.Record({
    'eventId' : IDL.Nat,
    'user' : IDL.Principal,
    'timestamp' : Time,
    'attending' : IDL.Bool,
  });
  const ExportSchedule = IDL.Record({
    'id' : IDL.Nat,
    'user' : IDL.Principal,
    'frequency' : IDL.Text,
    'lastRun' : Time,
    'format' : IDL.Text,
  });
  const FileReference = IDL.Record({ 'hash' : IDL.Text, 'path' : IDL.Text });
  const InviteCode = IDL.Record({
    'created' : Time,
    'code' : IDL.Text,
    'used' : IDL.Bool,
  });
  const MissingItem = IDL.Record({
    'id' : IDL.Nat,
    'status' : IDL.Text,
    'name' : IDL.Text,
    'detected' : Time,
  });
  const Notification = IDL.Record({
    'id' : IDL.Nat,
    'read' : IDL.Bool,
    'type' : IDL.Text,
    'user' : IDL.Principal,
    'message' : IDL.Text,
    'timestamp' : Time,
  });
  const OnboardingChecklist = IDL.Record({
    'profileSetup' : IDL.Bool,
    'analyticsDashboard' : IDL.Bool,
    'employeeProfile' : IDL.Bool,
    'user' : IDL.Principal,
    'completed' : IDL.Bool,
    'lastUpdated' : Time,
    'firstInventory' : IDL.Bool,
    'feedback' : IDL.Bool,
    'customerPortal' : IDL.Bool,
    'demoMarket' : IDL.Bool,
    'loyaltyProgram' : IDL.Bool,
    'posSystem' : IDL.Bool,
    'arMeasurement' : IDL.Bool,
  });
  const ReportingTemplate = IDL.Record({
    'id' : IDL.Nat,
    'name' : IDL.Text,
    'createdAt' : Time,
    'type' : IDL.Text,
    'user' : IDL.Principal,
    'layout' : IDL.Text,
    'fields' : IDL.Text,
    'updatedAt' : Time,
  });
  const SalesData = IDL.Record({
    'id' : IDL.Nat,
    'itemId' : IDL.Nat,
    'timestamp' : Time,
    'quantity' : IDL.Nat,
    'price' : IDL.Nat,
  });
  const SearchHistory = IDL.Record({
    'user' : IDL.Principal,
    'timestamp' : Time,
    'category' : IDL.Text,
    'searchQuery' : IDL.Text,
  });
  const TutorialProgress = IDL.Record({
    'step' : IDL.Nat,
    'user' : IDL.Principal,
    'completed' : IDL.Bool,
  });
  const ApprovalStatus = IDL.Variant({
    'pending' : IDL.Null,
    'approved' : IDL.Null,
    'rejected' : IDL.Null,
  });
  const UserApprovalInfo = IDL.Record({
    'status' : ApprovalStatus,
    'principal' : IDL.Principal,
  });
  const http_header = IDL.Record({ 'value' : IDL.Text, 'name' : IDL.Text });
  const http_request_result = IDL.Record({
    'status' : IDL.Nat,
    'body' : IDL.Vec(IDL.Nat8),
    'headers' : IDL.Vec(http_header),
  });
  const TransformationInput = IDL.Record({
    'context' : IDL.Vec(IDL.Nat8),
    'response' : http_request_result,
  });
  const TransformationOutput = IDL.Record({
    'status' : IDL.Nat,
    'body' : IDL.Vec(IDL.Nat8),
    'headers' : IDL.Vec(http_header),
  });
  return IDL.Service({
    'addAccountingIntegration' : IDL.Func([IDL.Text, IDL.Text], [IDL.Nat], []),
    'addCalendarIntegration' : IDL.Func([IDL.Text, IDL.Text, IDL.Text], [], []),
    'addCustomerLoyalty' : IDL.Func(
        [IDL.Principal, IDL.Nat, IDL.Text, IDL.Text],
        [IDL.Nat],
        [],
      ),
    'addDemoEvent' : IDL.Func(
        [IDL.Nat, IDL.Text, IDL.Text, Time, IDL.Text],
        [],
        [],
      ),
    'addDemoInventory' : IDL.Func(
        [
          IDL.Nat,
          IDL.Text,
          IDL.Text,
          IDL.Nat,
          IDL.Opt(IDL.Text),
          IDL.Opt(IDL.Text),
        ],
        [],
        [],
      ),
    'addDemoReview' : IDL.Func([IDL.Nat, IDL.Nat, IDL.Text], [], []),
    'addDiscountRule' : IDL.Func(
        [IDL.Text, IDL.Text, IDL.Text, IDL.Nat, Time, Time, IDL.Nat],
        [IDL.Nat],
        [],
      ),
    'addEmployee' : IDL.Func(
        [IDL.Text, IDL.Text, IDL.Text, IDL.Text],
        [IDL.Nat],
        [],
      ),
    'addHelpTooltip' : IDL.Func([IDL.Text, IDL.Text, IDL.Text], [], []),
    'addItem' : IDL.Func(
        [IDL.Text, IDL.Text, IDL.Nat, IDL.Opt(IDL.Text), IDL.Opt(IDL.Text)],
        [IDL.Nat],
        [],
      ),
    'addPaymentConfig' : IDL.Func([IDL.Text, IDL.Text], [IDL.Nat], []),
    'addTaxRate' : IDL.Func([IDL.Text, IDL.Nat, IDL.Text], [IDL.Nat], []),
    'analyzeProductImage' : IDL.Func([IDL.Nat, IDL.Text], [], []),
    'assignCallerUserRole' : IDL.Func([IDL.Principal, UserRole], [], []),
    'clockIn' : IDL.Func([IDL.Nat], [IDL.Nat], []),
    'clockOut' : IDL.Func([IDL.Nat], [], []),
    'createCustomerPortal' : IDL.Func([], [IDL.Nat], []),
    'createDemoBusiness' : IDL.Func([IDL.Text, IDL.Text], [IDL.Nat], []),
    'createEvent' : IDL.Func(
        [IDL.Text, IDL.Text, Time, IDL.Text],
        [IDL.Nat],
        [],
      ),
    'createExportSchedule' : IDL.Func([IDL.Text, IDL.Text], [], []),
    'createLoyaltyProgram' : IDL.Func(
        [IDL.Text, IDL.Text, IDL.Text, IDL.Text],
        [IDL.Nat],
        [],
      ),
    'createReportingTemplate' : IDL.Func(
        [IDL.Text, IDL.Text, IDL.Text, IDL.Text],
        [IDL.Nat],
        [],
      ),
    'deleteItem' : IDL.Func([IDL.Nat], [], []),
    'detectLanguage' : IDL.Func([IDL.Nat, IDL.Text, IDL.Text], [], []),
    'detectMultipleItems' : IDL.Func([IDL.Nat, IDL.Text], [], []),
    'detectOriginLanguage' : IDL.Func([IDL.Text], [], []),
    'dropFileReference' : IDL.Func([IDL.Text], [], []),
    'generateInviteCode' : IDL.Func([], [IDL.Text], []),
    'getAIAnalysisResult' : IDL.Func(
        [IDL.Nat],
        [IDL.Opt(AIAnalysisResult)],
        ['query'],
      ),
    'getAccountingIntegrations' : IDL.Func(
        [],
        [IDL.Vec(AccountingIntegration)],
        ['query'],
      ),
    'getAllCustomerLoyalty' : IDL.Func(
        [],
        [IDL.Vec(CustomerLoyalty)],
        ['query'],
      ),
    'getAllDemoBusinesses' : IDL.Func([], [IDL.Vec(DemoBusiness)], ['query']),
    'getAllDiscountRules' : IDL.Func([], [IDL.Vec(DiscountRule)], ['query']),
    'getAllEmployees' : IDL.Func([], [IDL.Vec(EmployeeProfile)], ['query']),
    'getAllEvents' : IDL.Func([], [IDL.Vec(Event)], ['query']),
    'getAllFeedback' : IDL.Func([], [IDL.Vec(Feedback)], ['query']),
    'getAllHelpTooltips' : IDL.Func([], [IDL.Vec(HelpTooltip)], ['query']),
    'getAllItems' : IDL.Func([], [IDL.Vec(InventoryItem)], ['query']),
    'getAllLanguageDetectionResults' : IDL.Func(
        [],
        [IDL.Vec(LanguageDetectionResult)],
        ['query'],
      ),
    'getAllLoyaltyPrograms' : IDL.Func(
        [],
        [IDL.Vec(LoyaltyProgram)],
        ['query'],
      ),
    'getAllPaymentConfigs' : IDL.Func([], [IDL.Vec(PaymentConfig)], ['query']),
    'getAllRSVPs' : IDL.Func([], [IDL.Vec(RSVP__1)], ['query']),
    'getAllShifts' : IDL.Func([], [IDL.Vec(ShiftSchedule)], ['query']),
    'getAllTaxRates' : IDL.Func([], [IDL.Vec(TaxRate)], ['query']),
    'getAllTimeEntries' : IDL.Func([], [IDL.Vec(TimeTracking)], ['query']),
    'getAllTransactions' : IDL.Func([], [IDL.Vec(POSTransaction)], ['query']),
    'getAllTranslationCache' : IDL.Func(
        [],
        [IDL.Vec(TranslationCache)],
        ['query'],
      ),
    'getAnalyticsData' : IDL.Func([], [IDL.Vec(AnalyticsData)], ['query']),
    'getBusinessReviews' : IDL.Func([IDL.Nat], [IDL.Vec(Review)], ['query']),
    'getButtonCustomization' : IDL.Func(
        [],
        [IDL.Opt(ButtonCustomization)],
        ['query'],
      ),
    'getCalendarIntegrations' : IDL.Func(
        [],
        [IDL.Vec(CalendarIntegration)],
        ['query'],
      ),
    'getCallerUserProfile' : IDL.Func([], [IDL.Opt(UserProfile)], ['query']),
    'getCallerUserRole' : IDL.Func([], [UserRole], ['query']),
    'getChannelMessages' : IDL.Func(
        [IDL.Text],
        [IDL.Vec(TeamMessage)],
        ['query'],
      ),
    'getCustomerLoyalty' : IDL.Func(
        [IDL.Nat],
        [IDL.Opt(CustomerLoyalty)],
        ['query'],
      ),
    'getCustomerPortal' : IDL.Func([], [IDL.Opt(CustomerPortal)], ['query']),
    'getDefaultButtonConfigs' : IDL.Func(
        [],
        [IDL.Vec(ButtonConfig)],
        ['query'],
      ),
    'getDefaultFloatingHomeButtonConfig' : IDL.Func(
        [],
        [FloatingHomeButtonConfig],
        ['query'],
      ),
    'getDemoBusiness' : IDL.Func([IDL.Nat], [IDL.Opt(DemoBusiness)], ['query']),
    'getDimensions' : IDL.Func([IDL.Nat], [IDL.Opt(Dimensions)], ['query']),
    'getDiscountRule' : IDL.Func([IDL.Nat], [IDL.Opt(DiscountRule)], ['query']),
    'getEmployee' : IDL.Func([IDL.Nat], [IDL.Opt(EmployeeProfile)], ['query']),
    'getEvent' : IDL.Func([IDL.Nat], [IDL.Opt(Event)], ['query']),
    'getEventRSVPs' : IDL.Func([IDL.Nat], [IDL.Vec(RSVP)], ['query']),
    'getExportSchedules' : IDL.Func([], [IDL.Vec(ExportSchedule)], ['query']),
    'getFileReference' : IDL.Func([IDL.Text], [FileReference], ['query']),
    'getFloatingHomeButtonConfig' : IDL.Func(
        [],
        [IDL.Opt(FloatingHomeButtonConfig)],
        ['query'],
      ),
    'getHelpTooltip' : IDL.Func([IDL.Text], [IDL.Opt(HelpTooltip)], ['query']),
    'getInviteCodes' : IDL.Func([], [IDL.Vec(InviteCode)], ['query']),
    'getItem' : IDL.Func([IDL.Nat], [IDL.Opt(InventoryItem)], ['query']),
    'getLanguageDetectionResults' : IDL.Func(
        [IDL.Nat, IDL.Text],
        [IDL.Opt(LanguageDetectionResult)],
        ['query'],
      ),
    'getLanguagePreference' : IDL.Func([], [IDL.Text], ['query']),
    'getLoyaltyProgram' : IDL.Func(
        [IDL.Nat],
        [IDL.Opt(LoyaltyProgram)],
        ['query'],
      ),
    'getMissingItems' : IDL.Func([], [IDL.Vec(MissingItem)], ['query']),
    'getMultiItemDetectionResult' : IDL.Func(
        [IDL.Nat],
        [IDL.Opt(MultiItemDetectionResult)],
        ['query'],
      ),
    'getNotifications' : IDL.Func([], [IDL.Vec(Notification)], ['query']),
    'getOnboardingChecklist' : IDL.Func(
        [],
        [IDL.Opt(OnboardingChecklist)],
        ['query'],
      ),
    'getOriginLanguage' : IDL.Func([], [IDL.Text], ['query']),
    'getPaymentConfig' : IDL.Func(
        [IDL.Nat],
        [IDL.Opt(PaymentConfig)],
        ['query'],
      ),
    'getReportingTemplates' : IDL.Func(
        [],
        [IDL.Vec(ReportingTemplate)],
        ['query'],
      ),
    'getSalesData' : IDL.Func([], [IDL.Vec(SalesData)], ['query']),
    'getSearchHistory' : IDL.Func([], [IDL.Vec(SearchHistory)], ['query']),
    'getShift' : IDL.Func([IDL.Nat], [IDL.Opt(ShiftSchedule)], ['query']),
    'getTaxRate' : IDL.Func([IDL.Nat], [IDL.Opt(TaxRate)], ['query']),
    'getTimeEntry' : IDL.Func([IDL.Nat], [IDL.Opt(TimeTracking)], ['query']),
    'getTransaction' : IDL.Func(
        [IDL.Nat],
        [IDL.Opt(POSTransaction)],
        ['query'],
      ),
    'getTranslationCache' : IDL.Func(
        [IDL.Nat, IDL.Text, IDL.Text],
        [IDL.Opt(TranslationCache)],
        ['query'],
      ),
    'getTutorialProgress' : IDL.Func(
        [],
        [IDL.Opt(TutorialProgress)],
        ['query'],
      ),
    'getUserProfile' : IDL.Func(
        [IDL.Principal],
        [IDL.Opt(UserProfile)],
        ['query'],
      ),
    'initializeAccessControl' : IDL.Func([], [], []),
    'isCallerAdmin' : IDL.Func([], [IDL.Bool], ['query']),
    'isCallerApproved' : IDL.Func([], [IDL.Bool], ['query']),
    'isDemoModeActive' : IDL.Func([], [IDL.Bool], ['query']),
    'listApprovals' : IDL.Func([], [IDL.Vec(UserApprovalInfo)], ['query']),
    'listFileReferences' : IDL.Func([], [IDL.Vec(FileReference)], ['query']),
    'markNotificationAsRead' : IDL.Func([IDL.Nat], [], []),
    'processTransaction' : IDL.Func(
        [IDL.Vec(POSItem), IDL.Nat, IDL.Text],
        [IDL.Nat],
        [],
      ),
    'recordAnalytics' : IDL.Func([IDL.Text, IDL.Nat], [], []),
    'recordSale' : IDL.Func([IDL.Nat, IDL.Nat, IDL.Nat], [], []),
    'registerFileReference' : IDL.Func([IDL.Text, IDL.Text], [], []),
    'reportMissingItem' : IDL.Func([IDL.Text], [], []),
    'requestApproval' : IDL.Func([], [], []),
    'resetButtonCustomization' : IDL.Func([], [], []),
    'resetFloatingHomeButtonConfig' : IDL.Func([], [], []),
    'rsvpToEvent' : IDL.Func([IDL.Nat, IDL.Bool], [], []),
    'saveButtonCustomization' : IDL.Func([IDL.Vec(ButtonConfig)], [], []),
    'saveCallerUserProfile' : IDL.Func([UserProfile], [], []),
    'saveDimensions' : IDL.Func(
        [IDL.Nat, IDL.Nat, IDL.Nat, IDL.Nat, IDL.Text],
        [],
        [],
      ),
    'saveFloatingHomeButtonConfig' : IDL.Func(
        [IDL.Text, IDL.Text, IDL.Bool],
        [],
        [],
      ),
    'saveSearchHistory' : IDL.Func([IDL.Text, IDL.Text], [], []),
    'scheduleShift' : IDL.Func(
        [IDL.Nat, Time, Time, IDL.Nat, IDL.Text],
        [IDL.Nat],
        [],
      ),
    'sendMessage' : IDL.Func([IDL.Text, IDL.Text], [], []),
    'sendNotification' : IDL.Func([IDL.Text, IDL.Text], [], []),
    'setApproval' : IDL.Func([IDL.Principal, ApprovalStatus], [], []),
    'setLanguagePreference' : IDL.Func([IDL.Text], [], []),
    'submitFeedback' : IDL.Func([IDL.Text, IDL.Text], [], []),
    'submitRSVP' : IDL.Func([IDL.Text, IDL.Bool, IDL.Text], [], []),
    'submitReview' : IDL.Func([IDL.Nat, IDL.Nat, IDL.Text], [], []),
    'toggleDemoMode' : IDL.Func([], [IDL.Bool], []),
    'transform' : IDL.Func(
        [TransformationInput],
        [TransformationOutput],
        ['query'],
      ),
    'translateContent' : IDL.Func(
        [IDL.Nat, IDL.Text, IDL.Text, IDL.Text, IDL.Text],
        [IDL.Text],
        [],
      ),
    'updateCalendarIntegration' : IDL.Func(
        [IDL.Nat, IDL.Text, IDL.Text],
        [],
        [],
      ),
    'updateItem' : IDL.Func(
        [
          IDL.Nat,
          IDL.Text,
          IDL.Text,
          IDL.Nat,
          IDL.Opt(IDL.Text),
          IDL.Opt(IDL.Text),
        ],
        [],
        [],
      ),
    'updateOnboardingChecklist' : IDL.Func(
        [
          IDL.Bool,
          IDL.Bool,
          IDL.Bool,
          IDL.Bool,
          IDL.Bool,
          IDL.Bool,
          IDL.Bool,
          IDL.Bool,
          IDL.Bool,
          IDL.Bool,
        ],
        [],
        [],
      ),
    'updateTutorialProgress' : IDL.Func([IDL.Nat, IDL.Bool], [], []),
  });
};
export const init = ({ IDL }) => { return []; };
