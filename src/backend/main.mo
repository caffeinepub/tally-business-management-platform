import OrderedMap "mo:base/OrderedMap";
import Nat "mo:base/Nat";
import Text "mo:base/Text";
import Iter "mo:base/Iter";
import Debug "mo:base/Debug";
import Time "mo:base/Time";
import Principal "mo:base/Principal";
import Random "mo:base/Random";
import OutCall "http-outcalls/outcall";
import AccessControl "authorization/access-control";
import InviteLinksModule "invite-links/invite-links-module";
import Registry "blob-storage/registry";
import UserApproval "user-approval/approval";
import Stripe "stripe/stripe";

persistent actor Tally {
  transient let natMap = OrderedMap.Make<Nat>(Nat.compare);
  transient let principalMap = OrderedMap.Make<Principal>(Principal.compare);

  type InventoryItem = {
    id : Nat;
    name : Text;
    description : Text;
    quantity : Nat;
    barcode : ?Text;
    imagePath : ?Text;
    aiAnalysis : ?AIAnalysisResult;
    dimensions : ?Dimensions;
    multiItemDetection : ?MultiItemDetectionResult;
  };

  type Dimensions = {
    length : Nat;
    width : Nat;
    height : Nat;
    unit : Text;
    capturedAt : Time.Time;
  };

  type AIAnalysisResult = {
    extractedText : Text;
    estimatedWeight : ?Nat;
    detectedLanguage : Text;
    success : Bool;
    errorMessage : ?Text;
  };

  type MultiItemDetectionResult = {
    items : [DetectedItem];
    success : Bool;
    errorMessage : ?Text;
    timestamp : Time.Time;
  };

  type DetectedItem = {
    name : Text;
    weight : ?Nat;
    language : Text;
    text : Text;
    boundingBox : ?BoundingBox;
  };

  type BoundingBox = {
    x : Nat;
    y : Nat;
    width : Nat;
    height : Nat;
  };

  type Event = {
    id : Nat;
    name : Text;
    description : Text;
    date : Time.Time;
    location : Text;
    organizer : Principal;
  };

  type RSVP = {
    eventId : Nat;
    user : Principal;
    attending : Bool;
    timestamp : Time.Time;
  };

  type Review = {
    id : Nat;
    businessId : Nat;
    user : Principal;
    rating : Nat;
    text : Text;
    timestamp : Time.Time;
  };

  type Feedback = {
    id : Nat;
    user : Principal;
    category : Text;
    text : Text;
    status : Text;
    timestamp : Time.Time;
  };

  type TutorialProgress = {
    user : Principal;
    step : Nat;
    completed : Bool;
  };

  type UserProfile = {
    principal : Principal;
    name : Text;
    role : Text;
    language : Text;
    accessibility : Text;
  };

  type SearchHistory = {
    user : Principal;
    searchQuery : Text;
    category : Text;
    timestamp : Time.Time;
  };

  type SalesData = {
    id : Nat;
    itemId : Nat;
    quantity : Nat;
    price : Nat;
    timestamp : Time.Time;
  };

  type TeamMessage = {
    id : Nat;
    channel : Text;
    sender : Principal;
    content : Text;
    timestamp : Time.Time;
  };

  type ExportSchedule = {
    id : Nat;
    user : Principal;
    format : Text;
    frequency : Text;
    lastRun : Time.Time;
  };

  type MissingItem = {
    id : Nat;
    name : Text;
    detected : Time.Time;
    status : Text;
  };

  type DemoBusiness = {
    id : Nat;
    name : Text;
    description : Text;
    inventory : [InventoryItem];
    events : [Event];
    reviews : [Review];
  };

  type ButtonConfig = {
    id : Text;
    position : Nat;
    visible : Bool;
    action : Text;
    style : Text;
  };

  type ButtonCustomization = {
    user : Principal;
    configs : [ButtonConfig];
    lastUpdated : Time.Time;
  };

  type Notification = {
    id : Nat;
    user : Principal;
    message : Text;
    type_ : Text;
    timestamp : Time.Time;
    read : Bool;
  };

  type AnalyticsData = {
    id : Nat;
    metric : Text;
    value : Nat;
    timestamp : Time.Time;
  };

  type CalendarIntegration = {
    id : Nat;
    user : Principal;
    service : Text;
    accessToken : Text;
    refreshToken : Text;
    lastSync : Time.Time;
  };

  type POSTransaction = {
    id : Nat;
    items : [POSItem];
    totalAmount : Nat;
    paymentMethod : Text;
    timestamp : Time.Time;
    receipt : Text;
    status : Text;
  };

  type POSItem = {
    itemId : Nat;
    quantity : Nat;
    price : Nat;
  };

  type EmployeeProfile = {
    id : Nat;
    name : Text;
    role : Text;
    contact : Text;
    permissions : Text;
  };

  type ShiftSchedule = {
    id : Nat;
    employeeId : Nat;
    startTime : Time.Time;
    endTime : Time.Time;
    breakDuration : Nat;
    role : Text;
  };

  type TimeTracking = {
    id : Nat;
    employeeId : Nat;
    clockIn : Time.Time;
    clockOut : ?Time.Time;
    totalHours : Nat;
  };

  type LoyaltyProgram = {
    id : Nat;
    name : Text;
    description : Text;
    pointRules : Text;
    rewardTiers : Text;
    active : Bool;
  };

  type CustomerLoyalty = {
    id : Nat;
    customerId : Principal;
    points : Nat;
    tier : Text;
    transactionHistory : Text;
  };

  type PaymentConfig = {
    id : Nat;
    method : Text;
    config : Text;
    active : Bool;
  };

  type TaxRate = {
    id : Nat;
    name : Text;
    rate : Nat;
    description : Text;
  };

  type DiscountRule = {
    id : Nat;
    name : Text;
    description : Text;
    discountType : Text;
    value : Nat;
    validFrom : Time.Time;
    validTo : Time.Time;
    usageLimit : Nat;
  };

  type LanguageDetectionResult = {
    contentId : Nat;
    contentType : Text;
    detectedLanguage : Text;
    confidence : Nat;
    timestamp : Time.Time;
  };

  type TranslationCache = {
    contentId : Nat;
    contentType : Text;
    originalText : Text;
    translatedText : Text;
    sourceLanguage : Text;
    targetLanguage : Text;
    timestamp : Time.Time;
  };

  type DemoModeState = {
    isActive : Bool;
    lastToggled : Time.Time;
  };

  type OnboardingChecklist = {
    user : Principal;
    profileSetup : Bool;
    firstInventory : Bool;
    demoMarket : Bool;
    posSystem : Bool;
    analyticsDashboard : Bool;
    employeeProfile : Bool;
    loyaltyProgram : Bool;
    arMeasurement : Bool;
    feedback : Bool;
    customerPortal : Bool;
    completed : Bool;
    lastUpdated : Time.Time;
  };

  type HelpTooltip = {
    id : Text;
    content : Text;
    context : Text;
    createdAt : Time.Time;
  };

  type AccountingIntegration = {
    id : Nat;
    user : Principal;
    software : Text;
    connectionStatus : Text;
    lastSync : Time.Time;
    config : Text;
  };

  type ReportingTemplate = {
    id : Nat;
    user : Principal;
    name : Text;
    type_ : Text;
    layout : Text;
    fields : Text;
    createdAt : Time.Time;
    updatedAt : Time.Time;
  };

  type CustomerPortal = {
    id : Nat;
    customer : Principal;
    orders : [Order];
    feedback : [Review];
    loyaltyPoints : Nat;
    createdAt : Time.Time;
  };

  type Order = {
    id : Nat;
    items : [POSItem];
    status : Text;
    createdAt : Time.Time;
    updatedAt : Time.Time;
  };

  type FloatingHomeButtonConfig = {
    position : Text;
    mode : Text;
    visible : Bool;
    lastUpdated : Time.Time;
  };

  type ChatMessage = {
    id : Nat;
    workspaceId : Nat;
    sender : Principal;
    content : Text;
    timestamp : Time.Time;
    mentions : [Principal];
    attachments : [Text];
    readBy : [Principal];
  };

  type ChatWorkspace = {
    id : Nat;
    name : Text;
    description : Text;
    createdBy : Principal;
    createdAt : Time.Time;
    members : [Principal];
    messages : [ChatMessage];
  };

  type QRCode = {
    id : Nat;
    data : Text;
    imagePath : Text;
    createdAt : Time.Time;
    orderId : Nat;
  };

  type ThemePreference = {
    user : Principal;
    theme : Text;
    lastUpdated : Time.Time;
  };

  var nextId = 0;
  var inventory : OrderedMap.Map<Nat, InventoryItem> = natMap.empty<InventoryItem>();
  var events : OrderedMap.Map<Nat, Event> = natMap.empty<Event>();
  var rsvps : OrderedMap.Map<Nat, RSVP> = natMap.empty<RSVP>();
  var reviews : OrderedMap.Map<Nat, Review> = natMap.empty<Review>();
  var feedbacks : OrderedMap.Map<Nat, Feedback> = natMap.empty<Feedback>();
  var tutorialProgress : OrderedMap.Map<Principal, TutorialProgress> = principalMap.empty<TutorialProgress>();
  var userProfiles : OrderedMap.Map<Principal, UserProfile> = principalMap.empty<UserProfile>();
  var searchHistory : OrderedMap.Map<Nat, SearchHistory> = natMap.empty<SearchHistory>();
  var salesData : OrderedMap.Map<Nat, SalesData> = natMap.empty<SalesData>();
  var teamMessages : OrderedMap.Map<Nat, TeamMessage> = natMap.empty<TeamMessage>();
  var exportSchedules : OrderedMap.Map<Nat, ExportSchedule> = natMap.empty<ExportSchedule>();
  var missingItems : OrderedMap.Map<Nat, MissingItem> = natMap.empty<MissingItem>();
  var demoBusinesses : OrderedMap.Map<Nat, DemoBusiness> = natMap.empty<DemoBusiness>();
  var buttonCustomizations : OrderedMap.Map<Principal, ButtonCustomization> = principalMap.empty<ButtonCustomization>();
  var notifications : OrderedMap.Map<Nat, Notification> = natMap.empty<Notification>();
  var analyticsData : OrderedMap.Map<Nat, AnalyticsData> = natMap.empty<AnalyticsData>();
  var calendarIntegrations : OrderedMap.Map<Nat, CalendarIntegration> = natMap.empty<CalendarIntegration>();
  var posTransactions : OrderedMap.Map<Nat, POSTransaction> = natMap.empty<POSTransaction>();
  var employeeProfiles : OrderedMap.Map<Nat, EmployeeProfile> = natMap.empty<EmployeeProfile>();
  var shiftSchedules : OrderedMap.Map<Nat, ShiftSchedule> = natMap.empty<ShiftSchedule>();
  var timeTracking : OrderedMap.Map<Nat, TimeTracking> = natMap.empty<TimeTracking>();
  var loyaltyPrograms : OrderedMap.Map<Nat, LoyaltyProgram> = natMap.empty<LoyaltyProgram>();
  var customerLoyalty : OrderedMap.Map<Nat, CustomerLoyalty> = natMap.empty<CustomerLoyalty>();
  var paymentConfigs : OrderedMap.Map<Nat, PaymentConfig> = natMap.empty<PaymentConfig>();
  var taxRates : OrderedMap.Map<Nat, TaxRate> = natMap.empty<TaxRate>();
  var discountRules : OrderedMap.Map<Nat, DiscountRule> = natMap.empty<DiscountRule>();
  var languageDetectionResults : OrderedMap.Map<Nat, LanguageDetectionResult> = natMap.empty<LanguageDetectionResult>();
  var translationCache : OrderedMap.Map<Nat, TranslationCache> = natMap.empty<TranslationCache>();
  var demoModeState : DemoModeState = {
    isActive = false;
    lastToggled = Time.now();
  };
  var onboardingChecklists : OrderedMap.Map<Principal, OnboardingChecklist> = principalMap.empty<OnboardingChecklist>();
  var helpTooltips : OrderedMap.Map<Text, HelpTooltip> = OrderedMap.Make<Text>(Text.compare).empty<HelpTooltip>();
  var accountingIntegrations : OrderedMap.Map<Nat, AccountingIntegration> = natMap.empty<AccountingIntegration>();
  var reportingTemplates : OrderedMap.Map<Nat, ReportingTemplate> = natMap.empty<ReportingTemplate>();
  var customerPortals : OrderedMap.Map<Nat, CustomerPortal> = natMap.empty<CustomerPortal>();
  var floatingHomeButtonConfigs : OrderedMap.Map<Principal, FloatingHomeButtonConfig> = principalMap.empty<FloatingHomeButtonConfig>();
  var chatWorkspaces : OrderedMap.Map<Nat, ChatWorkspace> = natMap.empty<ChatWorkspace>();
  var qrCodes : OrderedMap.Map<Nat, QRCode> = natMap.empty<QRCode>();
  var themePreferences : OrderedMap.Map<Principal, ThemePreference> = principalMap.empty<ThemePreference>();

  // Access Control State
  let accessControlState = AccessControl.initState();

  // Invite Links State
  let inviteState = InviteLinksModule.initState();

  // File Registry
  let registry = Registry.new();

  // User Approval State
  let approvalState = UserApproval.initState(accessControlState);

  // Stripe Configuration
  var stripeConfiguration : ?Stripe.StripeConfiguration = null;

  // Access Control Functions
  public shared ({ caller }) func initializeAccessControl() : async () {
    AccessControl.initialize(accessControlState, caller);
  };

  public query ({ caller }) func getCallerUserRole() : async AccessControl.UserRole {
    AccessControl.getUserRole(accessControlState, caller);
  };

  public shared ({ caller }) func assignCallerUserRole(user : Principal, role : AccessControl.UserRole) : async () {
    AccessControl.assignRole(accessControlState, caller, user, role);
  };

  public query ({ caller }) func isCallerAdmin() : async Bool {
    AccessControl.isAdmin(accessControlState, caller);
  };

  // User Profile Management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Debug.trap("Unauthorized: Only users can view profiles");
    };
    principalMap.get(userProfiles, caller);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Debug.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles := principalMap.put(userProfiles, caller, profile);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Debug.trap("Unauthorized: Can only view your own profile");
    };
    principalMap.get(userProfiles, user);
  };

  // Theme Preference Management
  public shared ({ caller }) func setThemePreference(theme : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Debug.trap("Unauthorized: Only users can set theme preference");
    };
    let preference : ThemePreference = {
      user = caller;
      theme;
      lastUpdated = Time.now();
    };
    themePreferences := principalMap.put(themePreferences, caller, preference);
  };

  public query ({ caller }) func getThemePreference() : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Debug.trap("Unauthorized: Only users can view theme preference");
    };
    switch (principalMap.get(themePreferences, caller)) {
      case (null) { "dark" };
      case (?preference) { preference.theme };
    };
  };

  // User Approval Functions
  public query ({ caller }) func isCallerApproved() : async Bool {
    AccessControl.hasPermission(accessControlState, caller, #admin) or UserApproval.isApproved(approvalState, caller);
  };

  public shared ({ caller }) func requestApproval() : async () {
    UserApproval.requestApproval(approvalState, caller);
  };

  public shared ({ caller }) func setApproval(user : Principal, status : UserApproval.ApprovalStatus) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Debug.trap("Unauthorized: Only admins can perform this action");
    };
    UserApproval.setApproval(approvalState, user, status);
  };

  public query ({ caller }) func listApprovals() : async [UserApproval.UserApprovalInfo] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Debug.trap("Unauthorized: Only admins can perform this action");
    };
    UserApproval.listApprovals(approvalState);
  };

  // Stripe Functions
  public query func isStripeConfigured() : async Bool {
    stripeConfiguration != null;
  };

  public shared ({ caller }) func setStripeConfiguration(config : Stripe.StripeConfiguration) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Debug.trap("Unauthorized: Only admins can perform this action");
    };
    stripeConfiguration := ?config;
  };

  func getStripeConfiguration() : Stripe.StripeConfiguration {
    switch (stripeConfiguration) {
      case null Debug.trap("Stripe needs to be first configured");
      case (?value) value;
    };
  };

  public func getStripeSessionStatus(sessionId : Text) : async Stripe.StripeSessionStatus {
    await Stripe.getSessionStatus(getStripeConfiguration(), sessionId, transform);
  };

  public shared ({ caller }) func createCheckoutSession(items : [Stripe.ShoppingItem], successUrl : Text, cancelUrl : Text) : async Text {
    await Stripe.createCheckoutSession(getStripeConfiguration(), caller, items, successUrl, cancelUrl, transform);
  };

  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  // Invite Links Functions
  public shared ({ caller }) func generateInviteCode() : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Debug.trap("Unauthorized: Only admins can generate invite codes");
    };
    let blob = await Random.blob();
    let code = InviteLinksModule.generateUUID(blob);
    InviteLinksModule.generateInviteCode(inviteState, code);
    code;
  };

  public func submitRSVP(name : Text, attending : Bool, inviteCode : Text) : async () {
    InviteLinksModule.submitRSVP(inviteState, name, attending, inviteCode);
  };

  public query ({ caller }) func getAllRSVPs() : async [InviteLinksModule.RSVP] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Debug.trap("Unauthorized: Only admins can view RSVPs");
    };
    InviteLinksModule.getAllRSVPs(inviteState);
  };

  public query ({ caller }) func getInviteCodes() : async [InviteLinksModule.InviteCode] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Debug.trap("Unauthorized: Only admins can view invite codes");
    };
    InviteLinksModule.getInviteCodes(inviteState);
  };
};

