import type { Principal } from '@dfinity/principal';
import type { ActorMethod } from '@dfinity/agent';
import type { IDL } from '@dfinity/candid';

export interface AIAnalysisResult {
  'estimatedWeight' : [] | [bigint],
  'errorMessage' : [] | [string],
  'extractedText' : string,
  'success' : boolean,
  'detectedLanguage' : string,
}
export interface AccountingIntegration {
  'id' : bigint,
  'user' : Principal,
  'connectionStatus' : string,
  'software' : string,
  'config' : string,
  'lastSync' : Time,
}
export interface AnalyticsData {
  'id' : bigint,
  'metric' : string,
  'value' : bigint,
  'timestamp' : Time,
}
export type ApprovalStatus = { 'pending' : null } |
  { 'approved' : null } |
  { 'rejected' : null };
export interface BoundingBox {
  'x' : bigint,
  'y' : bigint,
  'height' : bigint,
  'width' : bigint,
}
export interface ButtonConfig {
  'id' : string,
  'action' : string,
  'style' : string,
  'visible' : boolean,
  'position' : bigint,
}
export interface ButtonCustomization {
  'configs' : Array<ButtonConfig>,
  'user' : Principal,
  'lastUpdated' : Time,
}
export interface CalendarIntegration {
  'id' : bigint,
  'service' : string,
  'refreshToken' : string,
  'user' : Principal,
  'accessToken' : string,
  'lastSync' : Time,
}
export interface CustomerLoyalty {
  'id' : bigint,
  'tier' : string,
  'customerId' : Principal,
  'transactionHistory' : string,
  'points' : bigint,
}
export interface CustomerPortal {
  'id' : bigint,
  'customer' : Principal,
  'orders' : Array<Order>,
  'createdAt' : Time,
  'feedback' : Array<Review>,
  'loyaltyPoints' : bigint,
}
export interface DemoBusiness {
  'id' : bigint,
  'reviews' : Array<Review>,
  'inventory' : Array<InventoryItem>,
  'name' : string,
  'description' : string,
  'events' : Array<Event>,
}
export interface DetectedItem {
  'weight' : [] | [bigint],
  'name' : string,
  'text' : string,
  'language' : string,
  'boundingBox' : [] | [BoundingBox],
}
export interface Dimensions {
  'height' : bigint,
  'unit' : string,
  'length' : bigint,
  'width' : bigint,
  'capturedAt' : Time,
}
export interface DiscountRule {
  'id' : bigint,
  'validFrom' : Time,
  'value' : bigint,
  'name' : string,
  'discountType' : string,
  'description' : string,
  'validTo' : Time,
  'usageLimit' : bigint,
}
export interface EmployeeProfile {
  'id' : bigint,
  'permissions' : string,
  'contact' : string,
  'name' : string,
  'role' : string,
}
export interface Event {
  'id' : bigint,
  'organizer' : Principal,
  'date' : Time,
  'name' : string,
  'description' : string,
  'location' : string,
}
export interface ExportSchedule {
  'id' : bigint,
  'user' : Principal,
  'frequency' : string,
  'lastRun' : Time,
  'format' : string,
}
export interface Feedback {
  'id' : bigint,
  'status' : string,
  'text' : string,
  'user' : Principal,
  'timestamp' : Time,
  'category' : string,
}
export interface FileReference { 'hash' : string, 'path' : string }
export interface FloatingHomeButtonConfig {
  'mode' : string,
  'lastUpdated' : Time,
  'visible' : boolean,
  'position' : string,
}
export interface HelpTooltip {
  'id' : string,
  'content' : string,
  'context' : string,
  'createdAt' : Time,
}
export interface InventoryItem {
  'id' : bigint,
  'aiAnalysis' : [] | [AIAnalysisResult],
  'imagePath' : [] | [string],
  'name' : string,
  'description' : string,
  'multiItemDetection' : [] | [MultiItemDetectionResult],
  'barcode' : [] | [string],
  'quantity' : bigint,
  'dimensions' : [] | [Dimensions],
}
export interface InviteCode {
  'created' : Time,
  'code' : string,
  'used' : boolean,
}
export interface LanguageDetectionResult {
  'contentId' : bigint,
  'contentType' : string,
  'timestamp' : Time,
  'detectedLanguage' : string,
  'confidence' : bigint,
}
export interface LoyaltyProgram {
  'id' : bigint,
  'active' : boolean,
  'rewardTiers' : string,
  'name' : string,
  'description' : string,
  'pointRules' : string,
}
export interface MissingItem {
  'id' : bigint,
  'status' : string,
  'name' : string,
  'detected' : Time,
}
export interface MultiItemDetectionResult {
  'errorMessage' : [] | [string],
  'timestamp' : Time,
  'success' : boolean,
  'items' : Array<DetectedItem>,
}
export interface Notification {
  'id' : bigint,
  'read' : boolean,
  'type' : string,
  'user' : Principal,
  'message' : string,
  'timestamp' : Time,
}
export interface OnboardingChecklist {
  'profileSetup' : boolean,
  'analyticsDashboard' : boolean,
  'employeeProfile' : boolean,
  'user' : Principal,
  'completed' : boolean,
  'lastUpdated' : Time,
  'firstInventory' : boolean,
  'feedback' : boolean,
  'customerPortal' : boolean,
  'demoMarket' : boolean,
  'loyaltyProgram' : boolean,
  'posSystem' : boolean,
  'arMeasurement' : boolean,
}
export interface Order {
  'id' : bigint,
  'status' : string,
  'createdAt' : Time,
  'updatedAt' : Time,
  'items' : Array<POSItem>,
}
export interface POSItem {
  'itemId' : bigint,
  'quantity' : bigint,
  'price' : bigint,
}
export interface POSTransaction {
  'id' : bigint,
  'status' : string,
  'paymentMethod' : string,
  'receipt' : string,
  'totalAmount' : bigint,
  'timestamp' : Time,
  'items' : Array<POSItem>,
}
export interface PaymentConfig {
  'id' : bigint,
  'method' : string,
  'active' : boolean,
  'config' : string,
}
export interface RSVP {
  'eventId' : bigint,
  'user' : Principal,
  'timestamp' : Time,
  'attending' : boolean,
}
export interface RSVP__1 {
  'name' : string,
  'inviteCode' : string,
  'timestamp' : Time,
  'attending' : boolean,
}
export interface ReportingTemplate {
  'id' : bigint,
  'name' : string,
  'createdAt' : Time,
  'type' : string,
  'user' : Principal,
  'layout' : string,
  'fields' : string,
  'updatedAt' : Time,
}
export interface Review {
  'id' : bigint,
  'businessId' : bigint,
  'text' : string,
  'user' : Principal,
  'timestamp' : Time,
  'rating' : bigint,
}
export interface SalesData {
  'id' : bigint,
  'itemId' : bigint,
  'timestamp' : Time,
  'quantity' : bigint,
  'price' : bigint,
}
export interface SearchHistory {
  'user' : Principal,
  'timestamp' : Time,
  'category' : string,
  'searchQuery' : string,
}
export interface ShiftSchedule {
  'id' : bigint,
  'startTime' : Time,
  'endTime' : Time,
  'role' : string,
  'employeeId' : bigint,
  'breakDuration' : bigint,
}
export interface TaxRate {
  'id' : bigint,
  'name' : string,
  'rate' : bigint,
  'description' : string,
}
export interface TeamMessage {
  'id' : bigint,
  'content' : string,
  'sender' : Principal,
  'timestamp' : Time,
  'channel' : string,
}
export type Time = bigint;
export interface TimeTracking {
  'id' : bigint,
  'totalHours' : bigint,
  'clockOut' : [] | [Time],
  'clockIn' : Time,
  'employeeId' : bigint,
}
export interface TransformationInput {
  'context' : Uint8Array | number[],
  'response' : http_request_result,
}
export interface TransformationOutput {
  'status' : bigint,
  'body' : Uint8Array | number[],
  'headers' : Array<http_header>,
}
export interface TranslationCache {
  'sourceLanguage' : string,
  'contentId' : bigint,
  'originalText' : string,
  'contentType' : string,
  'targetLanguage' : string,
  'translatedText' : string,
  'timestamp' : Time,
}
export interface TutorialProgress {
  'step' : bigint,
  'user' : Principal,
  'completed' : boolean,
}
export interface UserApprovalInfo {
  'status' : ApprovalStatus,
  'principal' : Principal,
}
export interface UserProfile {
  'principal' : Principal,
  'name' : string,
  'role' : string,
  'language' : string,
  'accessibility' : string,
}
export type UserRole = { 'admin' : null } |
  { 'user' : null } |
  { 'guest' : null };
export interface http_header { 'value' : string, 'name' : string }
export interface http_request_result {
  'status' : bigint,
  'body' : Uint8Array | number[],
  'headers' : Array<http_header>,
}
export interface _SERVICE {
  'addAccountingIntegration' : ActorMethod<[string, string], bigint>,
  'addCalendarIntegration' : ActorMethod<[string, string, string], undefined>,
  'addCustomerLoyalty' : ActorMethod<
    [Principal, bigint, string, string],
    bigint
  >,
  'addDemoEvent' : ActorMethod<
    [bigint, string, string, Time, string],
    undefined
  >,
  'addDemoInventory' : ActorMethod<
    [bigint, string, string, bigint, [] | [string], [] | [string]],
    undefined
  >,
  'addDemoReview' : ActorMethod<[bigint, bigint, string], undefined>,
  'addDiscountRule' : ActorMethod<
    [string, string, string, bigint, Time, Time, bigint],
    bigint
  >,
  'addEmployee' : ActorMethod<[string, string, string, string], bigint>,
  'addHelpTooltip' : ActorMethod<[string, string, string], undefined>,
  'addItem' : ActorMethod<
    [string, string, bigint, [] | [string], [] | [string]],
    bigint
  >,
  'addPaymentConfig' : ActorMethod<[string, string], bigint>,
  'addTaxRate' : ActorMethod<[string, bigint, string], bigint>,
  'analyzeProductImage' : ActorMethod<[bigint, string], undefined>,
  'assignCallerUserRole' : ActorMethod<[Principal, UserRole], undefined>,
  'clockIn' : ActorMethod<[bigint], bigint>,
  'clockOut' : ActorMethod<[bigint], undefined>,
  'createCustomerPortal' : ActorMethod<[], bigint>,
  'createDemoBusiness' : ActorMethod<[string, string], bigint>,
  'createEvent' : ActorMethod<[string, string, Time, string], bigint>,
  'createExportSchedule' : ActorMethod<[string, string], undefined>,
  'createLoyaltyProgram' : ActorMethod<
    [string, string, string, string],
    bigint
  >,
  'createReportingTemplate' : ActorMethod<
    [string, string, string, string],
    bigint
  >,
  'deleteItem' : ActorMethod<[bigint], undefined>,
  'detectLanguage' : ActorMethod<[bigint, string, string], undefined>,
  'detectMultipleItems' : ActorMethod<[bigint, string], undefined>,
  'detectOriginLanguage' : ActorMethod<[string], undefined>,
  'dropFileReference' : ActorMethod<[string], undefined>,
  'generateInviteCode' : ActorMethod<[], string>,
  'getAIAnalysisResult' : ActorMethod<[bigint], [] | [AIAnalysisResult]>,
  'getAccountingIntegrations' : ActorMethod<[], Array<AccountingIntegration>>,
  'getAllCustomerLoyalty' : ActorMethod<[], Array<CustomerLoyalty>>,
  'getAllDemoBusinesses' : ActorMethod<[], Array<DemoBusiness>>,
  'getAllDiscountRules' : ActorMethod<[], Array<DiscountRule>>,
  'getAllEmployees' : ActorMethod<[], Array<EmployeeProfile>>,
  'getAllEvents' : ActorMethod<[], Array<Event>>,
  'getAllFeedback' : ActorMethod<[], Array<Feedback>>,
  'getAllHelpTooltips' : ActorMethod<[], Array<HelpTooltip>>,
  'getAllItems' : ActorMethod<[], Array<InventoryItem>>,
  'getAllLanguageDetectionResults' : ActorMethod<
    [],
    Array<LanguageDetectionResult>
  >,
  'getAllLoyaltyPrograms' : ActorMethod<[], Array<LoyaltyProgram>>,
  'getAllPaymentConfigs' : ActorMethod<[], Array<PaymentConfig>>,
  'getAllRSVPs' : ActorMethod<[], Array<RSVP__1>>,
  'getAllShifts' : ActorMethod<[], Array<ShiftSchedule>>,
  'getAllTaxRates' : ActorMethod<[], Array<TaxRate>>,
  'getAllTimeEntries' : ActorMethod<[], Array<TimeTracking>>,
  'getAllTransactions' : ActorMethod<[], Array<POSTransaction>>,
  'getAllTranslationCache' : ActorMethod<[], Array<TranslationCache>>,
  'getAnalyticsData' : ActorMethod<[], Array<AnalyticsData>>,
  'getBusinessReviews' : ActorMethod<[bigint], Array<Review>>,
  'getButtonCustomization' : ActorMethod<[], [] | [ButtonCustomization]>,
  'getCalendarIntegrations' : ActorMethod<[], Array<CalendarIntegration>>,
  'getCallerUserProfile' : ActorMethod<[], [] | [UserProfile]>,
  'getCallerUserRole' : ActorMethod<[], UserRole>,
  'getChannelMessages' : ActorMethod<[string], Array<TeamMessage>>,
  'getCustomerLoyalty' : ActorMethod<[bigint], [] | [CustomerLoyalty]>,
  'getCustomerPortal' : ActorMethod<[], [] | [CustomerPortal]>,
  'getDefaultButtonConfigs' : ActorMethod<[], Array<ButtonConfig>>,
  'getDefaultFloatingHomeButtonConfig' : ActorMethod<
    [],
    FloatingHomeButtonConfig
  >,
  'getDemoBusiness' : ActorMethod<[bigint], [] | [DemoBusiness]>,
  'getDimensions' : ActorMethod<[bigint], [] | [Dimensions]>,
  'getDiscountRule' : ActorMethod<[bigint], [] | [DiscountRule]>,
  'getEmployee' : ActorMethod<[bigint], [] | [EmployeeProfile]>,
  'getEvent' : ActorMethod<[bigint], [] | [Event]>,
  'getEventRSVPs' : ActorMethod<[bigint], Array<RSVP>>,
  'getExportSchedules' : ActorMethod<[], Array<ExportSchedule>>,
  'getFileReference' : ActorMethod<[string], FileReference>,
  'getFloatingHomeButtonConfig' : ActorMethod<
    [],
    [] | [FloatingHomeButtonConfig]
  >,
  'getHelpTooltip' : ActorMethod<[string], [] | [HelpTooltip]>,
  'getInviteCodes' : ActorMethod<[], Array<InviteCode>>,
  'getItem' : ActorMethod<[bigint], [] | [InventoryItem]>,
  'getLanguageDetectionResults' : ActorMethod<
    [bigint, string],
    [] | [LanguageDetectionResult]
  >,
  'getLanguagePreference' : ActorMethod<[], string>,
  'getLoyaltyProgram' : ActorMethod<[bigint], [] | [LoyaltyProgram]>,
  'getMissingItems' : ActorMethod<[], Array<MissingItem>>,
  'getMultiItemDetectionResult' : ActorMethod<
    [bigint],
    [] | [MultiItemDetectionResult]
  >,
  'getNotifications' : ActorMethod<[], Array<Notification>>,
  'getOnboardingChecklist' : ActorMethod<[], [] | [OnboardingChecklist]>,
  'getOriginLanguage' : ActorMethod<[], string>,
  'getPaymentConfig' : ActorMethod<[bigint], [] | [PaymentConfig]>,
  'getReportingTemplates' : ActorMethod<[], Array<ReportingTemplate>>,
  'getSalesData' : ActorMethod<[], Array<SalesData>>,
  'getSearchHistory' : ActorMethod<[], Array<SearchHistory>>,
  'getShift' : ActorMethod<[bigint], [] | [ShiftSchedule]>,
  'getTaxRate' : ActorMethod<[bigint], [] | [TaxRate]>,
  'getTimeEntry' : ActorMethod<[bigint], [] | [TimeTracking]>,
  'getTransaction' : ActorMethod<[bigint], [] | [POSTransaction]>,
  'getTranslationCache' : ActorMethod<
    [bigint, string, string],
    [] | [TranslationCache]
  >,
  'getTutorialProgress' : ActorMethod<[], [] | [TutorialProgress]>,
  'getUserProfile' : ActorMethod<[Principal], [] | [UserProfile]>,
  'initializeAccessControl' : ActorMethod<[], undefined>,
  'isCallerAdmin' : ActorMethod<[], boolean>,
  'isCallerApproved' : ActorMethod<[], boolean>,
  'isDemoModeActive' : ActorMethod<[], boolean>,
  'listApprovals' : ActorMethod<[], Array<UserApprovalInfo>>,
  'listFileReferences' : ActorMethod<[], Array<FileReference>>,
  'markNotificationAsRead' : ActorMethod<[bigint], undefined>,
  'processTransaction' : ActorMethod<[Array<POSItem>, bigint, string], bigint>,
  'recordAnalytics' : ActorMethod<[string, bigint], undefined>,
  'recordSale' : ActorMethod<[bigint, bigint, bigint], undefined>,
  'registerFileReference' : ActorMethod<[string, string], undefined>,
  'reportMissingItem' : ActorMethod<[string], undefined>,
  'requestApproval' : ActorMethod<[], undefined>,
  'resetButtonCustomization' : ActorMethod<[], undefined>,
  'resetFloatingHomeButtonConfig' : ActorMethod<[], undefined>,
  'rsvpToEvent' : ActorMethod<[bigint, boolean], undefined>,
  'saveButtonCustomization' : ActorMethod<[Array<ButtonConfig>], undefined>,
  'saveCallerUserProfile' : ActorMethod<[UserProfile], undefined>,
  'saveDimensions' : ActorMethod<
    [bigint, bigint, bigint, bigint, string],
    undefined
  >,
  'saveFloatingHomeButtonConfig' : ActorMethod<
    [string, string, boolean],
    undefined
  >,
  'saveSearchHistory' : ActorMethod<[string, string], undefined>,
  'scheduleShift' : ActorMethod<[bigint, Time, Time, bigint, string], bigint>,
  'sendMessage' : ActorMethod<[string, string], undefined>,
  'sendNotification' : ActorMethod<[string, string], undefined>,
  'setApproval' : ActorMethod<[Principal, ApprovalStatus], undefined>,
  'setLanguagePreference' : ActorMethod<[string], undefined>,
  'submitFeedback' : ActorMethod<[string, string], undefined>,
  'submitRSVP' : ActorMethod<[string, boolean, string], undefined>,
  'submitReview' : ActorMethod<[bigint, bigint, string], undefined>,
  'toggleDemoMode' : ActorMethod<[], boolean>,
  'transform' : ActorMethod<[TransformationInput], TransformationOutput>,
  'translateContent' : ActorMethod<
    [bigint, string, string, string, string],
    string
  >,
  'updateCalendarIntegration' : ActorMethod<
    [bigint, string, string],
    undefined
  >,
  'updateItem' : ActorMethod<
    [bigint, string, string, bigint, [] | [string], [] | [string]],
    undefined
  >,
  'updateOnboardingChecklist' : ActorMethod<
    [
      boolean,
      boolean,
      boolean,
      boolean,
      boolean,
      boolean,
      boolean,
      boolean,
      boolean,
      boolean,
    ],
    undefined
  >,
  'updateTutorialProgress' : ActorMethod<[bigint, boolean], undefined>,
}
export declare const idlFactory: IDL.InterfaceFactory;
export declare const init: (args: { IDL: typeof IDL }) => IDL.Type[];
