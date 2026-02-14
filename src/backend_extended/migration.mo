import OrderedMap "mo:base/OrderedMap";
import Nat "mo:base/Nat";
import Principal "mo:base/Principal";
import Array "mo:base/Array";

module {
  type OldInventoryItem = {
    id : Nat;
    name : Text;
    description : Text;
    quantity : Nat;
    barcode : ?Text;
  };

  type OldActor = {
    inventory : OrderedMap.Map<Nat, OldInventoryItem>;
    events : OrderedMap.Map<Nat, {
      id : Nat;
      name : Text;
      description : Text;
      date : Int;
      location : Text;
      organizer : Principal;
    }>;
    rsvps : OrderedMap.Map<Nat, {
      eventId : Nat;
      user : Principal;
      attending : Bool;
      timestamp : Int;
    }>;
    reviews : OrderedMap.Map<Nat, {
      id : Nat;
      businessId : Nat;
      user : Principal;
      rating : Nat;
      text : Text;
      timestamp : Int;
    }>;
    feedbacks : OrderedMap.Map<Nat, {
      id : Nat;
      user : Principal;
      category : Text;
      text : Text;
      status : Text;
      timestamp : Int;
    }>;
    tutorialProgress : OrderedMap.Map<Principal, {
      user : Principal;
      step : Nat;
      completed : Bool;
    }>;
    userProfiles : OrderedMap.Map<Principal, {
      principal : Principal;
      name : Text;
      role : Text;
      language : Text;
      accessibility : Text;
    }>;
    searchHistory : OrderedMap.Map<Nat, {
      user : Principal;
      searchQuery : Text;
      category : Text;
      timestamp : Int;
    }>;
    salesData : OrderedMap.Map<Nat, {
      id : Nat;
      itemId : Nat;
      quantity : Nat;
      price : Nat;
      timestamp : Int;
    }>;
    teamMessages : OrderedMap.Map<Nat, {
      id : Nat;
      channel : Text;
      sender : Principal;
      content : Text;
      timestamp : Int;
    }>;
    exportSchedules : OrderedMap.Map<Nat, {
      id : Nat;
      user : Principal;
      format : Text;
      frequency : Text;
      lastRun : Int;
    }>;
    missingItems : OrderedMap.Map<Nat, {
      id : Nat;
      name : Text;
      detected : Int;
      status : Text;
    }>;
    demoBusinesses : OrderedMap.Map<Nat, {
      id : Nat;
      name : Text;
      description : Text;
      inventory : [OldInventoryItem];
      events : [{
        id : Nat;
        name : Text;
        description : Text;
        date : Int;
        location : Text;
        organizer : Principal;
      }];
      reviews : [{
        id : Nat;
        businessId : Nat;
        user : Principal;
        rating : Nat;
        text : Text;
        timestamp : Int;
      }];
    }>;
    nextId : Nat;
  };

  type NewInventoryItem = {
    id : Nat;
    name : Text;
    description : Text;
    quantity : Nat;
    barcode : ?Text;
    imagePath : ?Text;
    aiAnalysis : ?{
      extractedText : Text;
      estimatedWeight : ?Nat;
      detectedLanguage : Text;
      success : Bool;
      errorMessage : ?Text;
    };
  };

  type NewActor = {
    inventory : OrderedMap.Map<Nat, NewInventoryItem>;
    events : OrderedMap.Map<Nat, {
      id : Nat;
      name : Text;
      description : Text;
      date : Int;
      location : Text;
      organizer : Principal;
    }>;
    rsvps : OrderedMap.Map<Nat, {
      eventId : Nat;
      user : Principal;
      attending : Bool;
      timestamp : Int;
    }>;
    reviews : OrderedMap.Map<Nat, {
      id : Nat;
      businessId : Nat;
      user : Principal;
      rating : Nat;
      text : Text;
      timestamp : Int;
    }>;
    feedbacks : OrderedMap.Map<Nat, {
      id : Nat;
      user : Principal;
      category : Text;
      text : Text;
      status : Text;
      timestamp : Int;
    }>;
    tutorialProgress : OrderedMap.Map<Principal, {
      user : Principal;
      step : Nat;
      completed : Bool;
    }>;
    userProfiles : OrderedMap.Map<Principal, {
      principal : Principal;
      name : Text;
      role : Text;
      language : Text;
      accessibility : Text;
    }>;
    searchHistory : OrderedMap.Map<Nat, {
      user : Principal;
      searchQuery : Text;
      category : Text;
      timestamp : Int;
    }>;
    salesData : OrderedMap.Map<Nat, {
      id : Nat;
      itemId : Nat;
      quantity : Nat;
      price : Nat;
      timestamp : Int;
    }>;
    teamMessages : OrderedMap.Map<Nat, {
      id : Nat;
      channel : Text;
      sender : Principal;
      content : Text;
      timestamp : Int;
    }>;
    exportSchedules : OrderedMap.Map<Nat, {
      id : Nat;
      user : Principal;
      format : Text;
      frequency : Text;
      lastRun : Int;
    }>;
    missingItems : OrderedMap.Map<Nat, {
      id : Nat;
      name : Text;
      detected : Int;
      status : Text;
    }>;
    demoBusinesses : OrderedMap.Map<Nat, {
      id : Nat;
      name : Text;
      description : Text;
      inventory : [NewInventoryItem];
      events : [{
        id : Nat;
        name : Text;
        description : Text;
        date : Int;
        location : Text;
        organizer : Principal;
      }];
      reviews : [{
        id : Nat;
        businessId : Nat;
        user : Principal;
        rating : Nat;
        text : Text;
        timestamp : Int;
      }];
    }>;
    nextId : Nat;
  };

  public func run(old : OldActor) : NewActor {
    let natMap = OrderedMap.Make<Nat>(Nat.compare);

    let inventory = natMap.map<OldInventoryItem, NewInventoryItem>(
      old.inventory,
      func(_id, oldItem) {
        {
          oldItem with
          imagePath = null;
          aiAnalysis = null;
        };
      },
    );

    let demoBusinesses = natMap.map<{
      id : Nat;
      name : Text;
      description : Text;
      inventory : [OldInventoryItem];
      events : [{
        id : Nat;
        name : Text;
        description : Text;
        date : Int;
        location : Text;
        organizer : Principal;
      }];
      reviews : [{
        id : Nat;
        businessId : Nat;
        user : Principal;
        rating : Nat;
        text : Text;
        timestamp : Int;
      }];
    }, {
      id : Nat;
      name : Text;
      description : Text;
      inventory : [NewInventoryItem];
      events : [{
        id : Nat;
        name : Text;
        description : Text;
        date : Int;
        location : Text;
        organizer : Principal;
      }];
      reviews : [{
        id : Nat;
        businessId : Nat;
        user : Principal;
        rating : Nat;
        text : Text;
        timestamp : Int;
      }];
    }>(
      old.demoBusinesses,
      func(_id, oldBusiness) {
        {
          oldBusiness with
          inventory = Array.map<OldInventoryItem, NewInventoryItem>(
            oldBusiness.inventory,
            func(oldItem) {
              {
                oldItem with
                imagePath = null;
                aiAnalysis = null;
              };
            },
          );
        };
      },
    );

    {
      inventory;
      events = old.events;
      rsvps = old.rsvps;
      reviews = old.reviews;
      feedbacks = old.feedbacks;
      tutorialProgress = old.tutorialProgress;
      userProfiles = old.userProfiles;
      searchHistory = old.searchHistory;
      salesData = old.salesData;
      teamMessages = old.teamMessages;
      exportSchedules = old.exportSchedules;
      missingItems = old.missingItems;
      demoBusinesses;
      nextId = old.nextId;
    };
  };
};

