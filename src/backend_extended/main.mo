import Cycles "mo:base/ExperimentalCycles";
import OrderedMap "mo:base/OrderedMap";
import Nat "mo:base/Nat";
import Text "mo:base/Text";
import Iter "mo:base/Iter";
import Debug "mo:base/Debug";
import Time "mo:base/Time";
import Principal "mo:base/Principal";
import AccessControl "authorization/access-control";
import InviteLinksModule "invite-links/invite-links-module";
import Random "mo:base/Random";
import Registry "blob-storage/registry";
import UserApproval "user-approval/approval";
import Array "mo:base/Array";
import OutCall "http-outcalls/outcall";
import Migration "migration";

(with migration = Migration.run)
actor TallyUp {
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
  };

  type AIAnalysisResult = {
    extractedText : Text;
    estimatedWeight : ?Nat;
    detectedLanguage : Text;
    success : Bool;
    errorMessage : ?Text;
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

  
  let accessControlState = AccessControl.initState();

  
  let inviteState = InviteLinksModule.initState();

  
  let registry = Registry.new();

  
  let approvalState = UserApproval.initState(accessControlState);

  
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

  
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    principalMap.get(userProfiles, caller);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    userProfiles := principalMap.put(userProfiles, caller, profile);
  };

  public query func getUserProfile(user : Principal) : async ?UserProfile {
    principalMap.get(userProfiles, user);
  };

  
  public shared ({ caller }) func addItem(name : Text, description : Text, quantity : Nat, barcode : ?Text, imagePath : ?Text) : async Nat {
    let id = nextId;
    let item : InventoryItem = {
      id;
      name;
      description;
      quantity;
      barcode;
      imagePath;
      aiAnalysis = null;
    };
    inventory := natMap.put(inventory, id, item);
    nextId += 1;
    id;
  };

  public query func getItem(id : Nat) : async ?InventoryItem {
    natMap.get(inventory, id);
  };

  public query func getAllItems() : async [InventoryItem] {
    Iter.toArray(natMap.vals(inventory));
  };

  public shared ({ caller }) func updateItem(id : Nat, name : Text, description : Text, quantity : Nat, barcode : ?Text, imagePath : ?Text) : async () {
    switch (natMap.get(inventory, id)) {
      case (null) { Debug.trap("Item not found") };
      case (?item) {
        let updatedItem : InventoryItem = {
          id;
          name;
          description;
          quantity;
          barcode;
          imagePath;
          aiAnalysis = item.aiAnalysis;
        };
        inventory := natMap.put(inventory, id, updatedItem);
      };
    };
  };

  public shared ({ caller }) func deleteItem(id : Nat) : async () {
    switch (natMap.get(inventory, id)) {
      case (null) { Debug.trap("Item not found") };
      case (?_) {
        inventory := natMap.delete(inventory, id);
      };
    };
  };

  
  public shared ({ caller }) func analyzeProductImage(itemId : Nat, imagePath : Text) : async () {
    switch (natMap.get(inventory, itemId)) {
      case (null) { Debug.trap("Item not found") };
      case (?item) {
        let aiResult : AIAnalysisResult = {
          extractedText = "Sample Text";
          estimatedWeight = ?500;
          detectedLanguage = "en";
          success = true;
          errorMessage = null;
        };

        let updatedItem : InventoryItem = {
          item with
          imagePath = ?imagePath;
          aiAnalysis = ?aiResult;
        };
        inventory := natMap.put(inventory, itemId, updatedItem);
      };
    };
  };

  public query func getAIAnalysisResult(itemId : Nat) : async ?AIAnalysisResult {
    switch (natMap.get(inventory, itemId)) {
      case (null) { null };
      case (?item) { item.aiAnalysis };
    };
  };

  
  public shared ({ caller }) func createEvent(name : Text, description : Text, date : Time.Time, location : Text) : async Nat {
    let id = nextId;
    let event : Event = {
      id;
      name;
      description;
      date;
      location;
      organizer = caller;
    };
    events := natMap.put(events, id, event);
    nextId += 1;
    id;
  };

  public query func getEvent(id : Nat) : async ?Event {
    natMap.get(events, id);
  };

  public query func getAllEvents() : async [Event] {
    Iter.toArray(natMap.vals(events));
  };

  
  public shared ({ caller }) func rsvpToEvent(eventId : Nat, attending : Bool) : async () {
    switch (natMap.get(events, eventId)) {
      case (null) { Debug.trap("Event not found") };
      case (?_) {
        let rsvp : RSVP = {
          eventId;
          user = caller;
          attending;
          timestamp = Time.now();
        };
        rsvps := natMap.put(rsvps, nextId, rsvp);
        nextId += 1;
      };
    };
  };

  public query func getEventRSVPs(eventId : Nat) : async [RSVP] {
    Iter.toArray(
      Iter.filter(
        natMap.vals(rsvps),
        func(rsvp : RSVP) : Bool {
          rsvp.eventId == eventId;
        },
      )
    );
  };

  
  public shared ({ caller }) func submitReview(businessId : Nat, rating : Nat, text : Text) : async () {
    let review : Review = {
      id = nextId;
      businessId;
      user = caller;
      rating;
      text;
      timestamp = Time.now();
    };
    reviews := natMap.put(reviews, nextId, review);
    nextId += 1;
  };

  public query func getBusinessReviews(businessId : Nat) : async [Review] {
    Iter.toArray(
      Iter.filter(
        natMap.vals(reviews),
        func(review : Review) : Bool {
          review.businessId == businessId;
        },
      )
    );
  };

  
  public shared ({ caller }) func submitFeedback(category : Text, text : Text) : async () {
    let feedback : Feedback = {
      id = nextId;
      user = caller;
      category;
      text;
      status = "new";
      timestamp = Time.now();
    };
    feedbacks := natMap.put(feedbacks, nextId, feedback);
    nextId += 1;
  };

  public query func getAllFeedback() : async [Feedback] {
    Iter.toArray(natMap.vals(feedbacks));
  };

  
  public shared ({ caller }) func updateTutorialProgress(step : Nat, completed : Bool) : async () {
    let progress : TutorialProgress = {
      user = caller;
      step;
      completed;
    };
    tutorialProgress := principalMap.put(tutorialProgress, caller, progress);
  };

  public query ({ caller }) func getTutorialProgress() : async ?TutorialProgress {
    principalMap.get(tutorialProgress, caller);
  };

  
  public shared ({ caller }) func saveSearchHistory(searchQuery : Text, category : Text) : async () {
    let history : SearchHistory = {
      user = caller;
      searchQuery;
      category;
      timestamp = Time.now();
    };
    searchHistory := natMap.put(searchHistory, nextId, history);
    nextId += 1;
  };

  public query ({ caller }) func getSearchHistory() : async [SearchHistory] {
    Iter.toArray(
      Iter.filter(
        natMap.vals(searchHistory),
        func(history : SearchHistory) : Bool {
          history.user == caller;
        },
      )
    );
  };

  
  public shared ({ caller }) func recordSale(itemId : Nat, quantity : Nat, price : Nat) : async () {
    let sale : SalesData = {
      id = nextId;
      itemId;
      quantity;
      price;
      timestamp = Time.now();
    };
    salesData := natMap.put(salesData, nextId, sale);
    nextId += 1;
  };

  public query func getSalesData() : async [SalesData] {
    Iter.toArray(natMap.vals(salesData));
  };

  
  public shared ({ caller }) func sendMessage(channel : Text, content : Text) : async () {
    let message : TeamMessage = {
      id = nextId;
      channel;
      sender = caller;
      content;
      timestamp = Time.now();
    };
    teamMessages := natMap.put(teamMessages, nextId, message);
    nextId += 1;
  };

  public query func getChannelMessages(channel : Text) : async [TeamMessage] {
    Iter.toArray(
      Iter.filter(
        natMap.vals(teamMessages),
        func(message : TeamMessage) : Bool {
          message.channel == channel;
        },
      )
    );
  };

  
  public shared ({ caller }) func createExportSchedule(format : Text, frequency : Text) : async () {
    let schedule : ExportSchedule = {
      id = nextId;
      user = caller;
      format;
      frequency;
      lastRun = Time.now();
    };
    exportSchedules := natMap.put(exportSchedules, nextId, schedule);
    nextId += 1;
  };

  public query ({ caller }) func getExportSchedules() : async [ExportSchedule] {
    Iter.toArray(
      Iter.filter(
        natMap.vals(exportSchedules),
        func(schedule : ExportSchedule) : Bool {
          schedule.user == caller;
        },
      )
    );
  };

  
  public shared ({ caller }) func reportMissingItem(name : Text) : async () {
    let item : MissingItem = {
      id = nextId;
      name;
      detected = Time.now();
      status = "reported";
    };
    missingItems := natMap.put(missingItems, nextId, item);
    nextId += 1;
  };

  public query func getMissingItems() : async [MissingItem] {
    Iter.toArray(natMap.vals(missingItems));
  };

  
  public shared ({ caller }) func generateInviteCode() : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Debug.trap("Unauthorized: Only admins can generate invite codes");
    };
    let blob = await Random.blob();
    let code = InviteLinksModule.generateUUID(blob);
    InviteLinksModule.generateInviteCode(inviteState, code);
    code;
  };

  public shared func submitRSVP(name : Text, attending : Bool, inviteCode : Text) : async () {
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

  
  public shared func registerFileReference(path : Text, hash : Text) : async () {
    Registry.add(registry, path, hash);
  };

  public query func getFileReference(path : Text) : async Registry.FileReference {
    Registry.get(registry, path);
  };

  public query func listFileReferences() : async [Registry.FileReference] {
    Registry.list(registry);
  };

  public shared func dropFileReference(path : Text) : async () {
    Registry.remove(registry, path);
  };

  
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

  
  public shared ({ caller }) func createDemoBusiness(name : Text, description : Text) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Debug.trap("Unauthorized: Only admins can create demo businesses");
    };
    let id = nextId;
    let demoBusiness : DemoBusiness = {
      id;
      name;
      description;
      inventory = [];
      events = [];
      reviews = [];
    };
    demoBusinesses := natMap.put(demoBusinesses, id, demoBusiness);
    nextId += 1;
    id;
  };

  public query func getDemoBusiness(id : Nat) : async ?DemoBusiness {
    natMap.get(demoBusinesses, id);
  };

  public query func getAllDemoBusinesses() : async [DemoBusiness] {
    Iter.toArray(natMap.vals(demoBusinesses));
  };

  public shared ({ caller }) func addDemoInventory(businessId : Nat, name : Text, description : Text, quantity : Nat, barcode : ?Text, imagePath : ?Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Debug.trap("Unauthorized: Only admins can add demo inventory");
    };
    switch (natMap.get(demoBusinesses, businessId)) {
      case (null) { Debug.trap("Demo business not found") };
      case (?demoBusiness) {
        let item : InventoryItem = {
          id = nextId;
          name;
          description;
          quantity;
          barcode;
          imagePath;
          aiAnalysis = null;
        };
        let updatedBusiness : DemoBusiness = {
          demoBusiness with
          inventory = Array.append(demoBusiness.inventory, [item])
        };
        demoBusinesses := natMap.put(demoBusinesses, businessId, updatedBusiness);
        nextId += 1;
      };
    };
  };

  public shared ({ caller }) func addDemoEvent(businessId : Nat, name : Text, description : Text, date : Time.Time, location : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Debug.trap("Unauthorized: Only admins can add demo events");
    };
    switch (natMap.get(demoBusinesses, businessId)) {
      case (null) { Debug.trap("Demo business not found") };
      case (?demoBusiness) {
        let event : Event = {
          id = nextId;
          name;
          description;
          date;
          location;
          organizer = caller;
        };
        let updatedBusiness : DemoBusiness = {
          demoBusiness with
          events = Array.append(demoBusiness.events, [event])
        };
        demoBusinesses := natMap.put(demoBusinesses, businessId, updatedBusiness);
        nextId += 1;
      };
    };
  };

  public shared ({ caller }) func addDemoReview(businessId : Nat, rating : Nat, text : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Debug.trap("Unauthorized: Only admins can add demo reviews");
    };
    switch (natMap.get(demoBusinesses, businessId)) {
      case (null) { Debug.trap("Demo business not found") };
      case (?demoBusiness) {
        let review : Review = {
          id = nextId;
          businessId;
          user = caller;
          rating;
          text;
          timestamp = Time.now();
        };
        let updatedBusiness : DemoBusiness = {
          demoBusiness with
          reviews = Array.append(demoBusiness.reviews, [review])
        };
        demoBusinesses := natMap.put(demoBusinesses, businessId, updatedBusiness);
        nextId += 1;
      };
    };
  };

  
  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

type __CAFFEINE_STORAGE_RefillInformation = {
    proposed_top_up_amount: ?Nat;
};

type __CAFFEINE_STORAGE_RefillResult = {
    success: ?Bool;
    topped_up_amount: ?Nat;
};

    public shared (msg) func __CAFFEINE_STORAGE_refillCashier(refill_information: ?__CAFFEINE_STORAGE_RefillInformation) : async __CAFFEINE_STORAGE_RefillResult {
    let cashier = Principal.fromText("72ch2-fiaaa-aaaar-qbsvq-cai");
    
    assert (cashier == msg.caller);
    
    let current_balance = Cycles.balance();
    let reserved_cycles : Nat = 400_000_000_000;
    
    let current_free_cycles_count : Nat = Nat.sub(current_balance, reserved_cycles);
    
    let cycles_to_send : Nat = switch (refill_information) {
        case null { current_free_cycles_count };
        case (?info) {
            switch (info.proposed_top_up_amount) {
                case null { current_free_cycles_count };
                case (?proposed) { Nat.min(proposed, current_free_cycles_count) };
            }
        };
    };

    let target_canister = actor(Principal.toText(cashier)) : actor {
        account_top_up_v1 : ({ account : Principal }) -> async ();
    };
    
    let current_principal = Principal.fromActor(TallyUp);
    
    await (with cycles = cycles_to_send) target_canister.account_top_up_v1({ account = current_principal });
    
    return {
        success = ?true;
        topped_up_amount = ?cycles_to_send;
    };
};
    public shared (msg) func __CAFFEINE_STORAGE_blobsToRemove() : async [Text] {
    await Registry.requireAuthorized(registry, msg.caller, "72ch2-fiaaa-aaaar-qbsvq-cai");
    
    Registry.getBlobsToRemove(registry);
};
    public shared (msg) func __CAFFEINE_STORAGE_blobsRemoved(hashes : [Text]) : async Nat {
    await Registry.requireAuthorized(registry, msg.caller, "72ch2-fiaaa-aaaar-qbsvq-cai");
    
    Registry.clearBlobsRemoved(registry, hashes);
};
    public shared (msg) func __CAFFEINE_STORAGE_updateGatewayPrincipals() : async () {
    await Registry.requireAuthorized(registry, msg.caller, "72ch2-fiaaa-aaaar-qbsvq-cai");
    await Registry.updateGatewayPrincipals(registry, "72ch2-fiaaa-aaaar-qbsvq-cai");
};
};

