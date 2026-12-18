const salesforceTopicDetailsBatch1 = {
  "what-is-salesforce": {
    definition: "Salesforce is a cloud CRM and application platform for sales, service, marketing, analytics, automation, and integrations.",
    realtime: "A sales team records leads and opportunities; a service team records and resolves cases; Salesforce keeps customer activity in a shared system.",
    english: ["A company manages all customer conversations in Salesforce.", "A support agent creates a case from a customer call.", "A manager reviews pipeline and case dashboards."],
    hinglish: ["Company Salesforce mein saari customer conversations manage karti hai.", "Support agent customer call ke baad case create karta hai.", "Manager Salesforce dashboards se pipeline aur cases review karta hai."]
  },
  "what-is-crm": {
    definition: "CRM is the practice and software system used to organize customer, prospect, sales, and service relationships.",
    realtime: "A salesperson needs the latest calls, opportunities, and support history before contacting a customer.",
    english: ["Sales team tracks lead to opportunity.", "Service team tracks customer cases.", "Marketing team segments customers."],
    hinglish: ["Sales team lead se opportunity track karti hai.", "Service team customer cases track karti hai.", "Marketing team customers ko segment karti hai."]
  },
  "salesforce-cloud-overview": {
    definition: "Salesforce clouds are product suites designed for business domains such as sales, service, experience, marketing, commerce, and platform development.",
    realtime: "An organization chooses clouds based on whether it needs pipeline management, support operations, portals, or custom applications.",
    english: ["Sales Cloud for sales pipeline.", "Service Cloud for case resolution.", "Experience Cloud for portals."],
    hinglish: ["Sales pipeline ke liye Sales Cloud.", "Case resolution ke liye Service Cloud.", "Portals ke liye Experience Cloud."]
  },
  "sales-cloud": {
    definition: "Sales Cloud supports sales processes including leads, accounts, contacts, opportunities, forecasts, and products.",
    realtime: "A representative qualifies a lead, converts it, and updates opportunity stage and amount until close.",
    english: ["Convert a lead into account, contact, and opportunity.", "Update opportunity stage and close date.", "Use forecast reports for weekly review."],
    hinglish: ["Lead ko account, contact aur opportunity mein convert karein.", "Opportunity stage aur close date update karein.", "Weekly review ke liye forecast report use karein."]
  },
  "service-cloud": {
    definition: "Service Cloud provides tools for customer support cases, agents, service processes, knowledge, and channels.",
    realtime: "A customer issue becomes a case, is routed to an agent, resolved, and recorded for reporting.",
    english: ["Create a case from email.", "Assign case using queue routing.", "Resolve and close a case."],
    hinglish: ["Email se case create karein.", "Queue routing se case assign karein.", "Case resolve aur close karein."]
  },
  "experience-cloud": {
    definition: "Experience Cloud creates branded external portals and communities for customers, partners, or other external users.",
    realtime: "A customer signs in to view open cases and create a new support request.",
    english: ["Create a customer portal.", "Create a partner deal portal.", "Publish knowledge articles."],
    hinglish: ["Customer portal banayein.", "Partner deal portal banayein.", "Knowledge articles publish karein."]
  },
  "salesforce-org": {
    definition: "A Salesforce org is one organization's isolated Salesforce environment with its users, data, metadata, configuration, and packages.",
    realtime: "A company develops in sandbox and deploys approved changes to production.",
    english: ["Production org for live users.", "Developer sandbox for configuration.", "Scratch org for short development work."],
    hinglish: ["Live users ke liye production org.", "Configuration ke liye developer sandbox.", "Short development ke liye scratch org."]
  },
  "standard-objects": {
    definition: "Standard objects are Salesforce-provided objects such as Account, Contact, Lead, Opportunity, and Case.",
    realtime: "Salesforce provides these objects and standard relationships for common CRM processes.",
    english: ["Store companies in Account.", "Store people in Contact.", "Store cases in Case."],
    hinglish: ["Companies Account mein store karein.", "People Contact mein store karein.", "Cases Case object mein store karein."]
  },
  "custom-objects": {
    definition: "Custom objects store records for business data that standard objects do not adequately represent.",
    realtime: "A hospital creates Patient__c and Doctor__c objects for application-specific records.",
    english: ["Create Project__c.", "Create Invoice__c.", "Create Patient__c."],
    hinglish: ["Project__c banayein.", "Invoice__c banayein.", "Patient__c banayein."]
  },
  "records-and-fields": {
    definition: "An object defines a type of record; fields define attributes; a record is one instance of that object.",
    realtime: "Account is an object, Acme Ltd. is a record, and Industry is one of its fields.",
    english: ["Account + Acme Ltd. + Industry.", "Contact + Riya Sharma + Email.", "Case + CAS-1001 + Status."],
    hinglish: ["Account + Acme Ltd. + Industry.", "Contact + Riya Sharma + Email.", "Case + CAS-1001 + Status."]
  },
  "field-types": {
    definition: "Field types determine data format and behavior, including text, number, date, checkbox, picklist, formula, lookup, and currency.",
    realtime: "An opportunity needs Currency for Amount, Date for CloseDate, and Picklist for Stage.",
    english: ["Phone field stores phone format.", "Checkbox stores true/false.", "Formula calculates discount."],
    hinglish: ["Phone field phone format store karta hai.", "Checkbox true/false store karta hai.", "Formula discount calculate karta hai."]
  },
  "tabs-and-apps": {
    definition: "Tabs provide access to objects or pages; apps group tabs and branding for a business role or function.",
    realtime: "A sales app exposes Leads, Accounts, Contacts, and Opportunities.",
    english: ["Sales app for sales users.", "Service app for agents.", "Custom app for project users."],
    hinglish: ["Sales users ke liye Sales app.", "Agents ke liye Service app.", "Project users ke liye custom app."]
  },
  "page-layout": {
    definition: "Page layout controls which fields, sections, buttons, and related lists appear on a record page.",
    realtime: "A sales layout shows Opportunity fields and related Contacts; an internal layout can show audit fields.",
    english: ["Show Amount and Stage on opportunity layout.", "Place related cases on account layout.", "Hide internal fields from sales profile."],
    hinglish: ["Opportunity layout par Amount aur Stage dikhayein.", "Account layout par related cases dikhayein.", "Sales profile se internal fields hide karein."]
  },
  "record-types": {
    definition: "Record types offer different picklist values and page layouts/processes for records of the same object.",
    realtime: "An Opportunity object has New Business and Renewal record types with different stages.",
    english: ["New Business opportunity process.", "Renewal opportunity process.", "Support case record types."],
    hinglish: ["New Business opportunity process.", "Renewal opportunity process.", "Support case record types."]
  },
  "compact-layout": {
    definition: "Compact layout controls the compact set of key fields shown in highlights and small views.",
    realtime: "In a mobile or console view, a user quickly sees Name, Stage, and Amount.",
    english: ["Opportunity compact fields.", "Account compact fields.", "Case compact fields."],
    hinglish: ["Opportunity compact fields.", "Account compact fields.", "Case compact fields."]
  },
  "schema-builder": {
    definition: "Schema Builder is a visual tool for viewing and designing objects and relationships.",
    realtime: "A developer opens Schema Builder to understand which objects relate to Account.",
    english: ["View Account-Contact relation.", "Create a lookup visually.", "Review custom object relationships."],
    hinglish: ["Account-Contact relation dekhein.", "Lookup visually create karein.", "Custom object relationships review karein."]
  },
  "object-relationships": {
    definition: "Object relationships connect records and define how they are related and navigated.",
    realtime: "Each Contact can be associated with an Account.",
    english: ["Account to Contacts.", "Invoice to Invoice Lines.", "Student to Courses via junction."],
    hinglish: ["Account se Contacts.", "Invoice se Invoice Lines.", "Student aur Courses junction se."]
  },
  "lookup-relationship": {
    definition: "A lookup relationship loosely associates one record with another.",
    realtime: "A Case can reference an Account, but a case can potentially exist independently depending on requiredness.",
    english: ["Contact lookup to Account.", "Employee lookup to Manager.", "Case lookup to Asset."],
    hinglish: ["Contact ka Account lookup.", "Employee ka Manager lookup.", "Case ka Asset lookup."]
  },
  "master-detail-relationship": {
    definition: "A master-detail relationship is a tight parent-child relationship with inherited sharing and possible roll-up summaries.",
    realtime: "Invoice Line records are controlled by their Invoice parent.",
    english: ["Invoice and Invoice Line.", "Account and related detail records.", "Project and Tasks."],
    hinglish: ["Invoice aur Invoice Line.", "Account aur detail records.", "Project aur Tasks."]
  },
  "many-to-many-relationship": {
    definition: "Many-to-many is implemented with a junction object that links two objects.",
    realtime: "A student can enroll in many courses and a course can contain many students.",
    english: ["Students and Courses.", "Jobs and Candidates.", "Projects and Employees."],
    hinglish: ["Students aur Courses.", "Jobs aur Candidates.", "Projects aur Employees."]
  },
  "junction-object": {
    definition: "A junction object connects two objects in a many-to-many relationship.",
    realtime: "Enrollment links a Student to a Course and stores enrollment date/status.",
    english: ["Enrollment.", "Application linking job and candidate.", "ProjectMember."],
    hinglish: ["Enrollment.", "Job aur candidate ko link karne wala Application.", "ProjectMember."]
  },
  "roll-up-summary-field": {
    definition: "A roll-up summary field aggregates child values on a master-detail parent.",
    realtime: "An Invoice parent shows total of all Invoice Line amounts.",
    english: ["Count related cases.", "Sum opportunity amounts.", "Find minimum due date."],
    hinglish: ["Related cases count karein.", "Opportunity amounts sum karein.", "Minimum due date nikalein."]
  },
  "user-creation": {
    definition: "User creation configures a Salesforce identity with license, profile, role, and access settings.",
    realtime: "When a salesperson joins, admin creates the user and assigns the Sales profile.",
    english: ["Add a support agent.", "Add a sales manager.", "Deactivate former employee."],
    hinglish: ["Support agent add karein.", "Sales manager add karein.", "Former employee deactivate karein."]
  },
  "user-licenses": {
    definition: "A user license determines the base Salesforce feature set available to a user.",
    realtime: "A portal license is not the same as an internal full Salesforce license.",
    english: ["Salesforce license.", "Platform license.", "Experience Cloud license."],
    hinglish: ["Salesforce license.", "Platform license.", "Experience Cloud license."]
  },
  "user-profiles": {
    definition: "Profiles provide baseline object, field, app, tab, system, and login permissions.",
    realtime: "Sales profile allows opportunity edit; Support profile allows case edit.",
    english: ["Sales profile.", "Support profile.", "Read-only audit profile."],
    hinglish: ["Sales profile.", "Support profile.", "Read-only audit profile."]
  },
  "permission-sets": {
    definition: "Permission sets grant additional permissions to users without changing their profile.",
    realtime: "Two users receive temporary report export access through a permission set.",
    english: ["API access.", "Report export.", "Temporary object edit."],
    hinglish: ["API access.", "Report export.", "Temporary object edit."]
  },
  "permission-set-groups": {
    topic: "Permission Set Groups",
    definition: "Permission set groups package multiple permission sets for easier assignment.",
    realtime: "A Support Specialist group contains case edit, knowledge, and report permissions.",
    english: ["Support specialist bundle.", "Sales operations bundle.", "Auditor bundle."],
    hinglish: ["Support specialist bundle.", "Sales operations bundle.", "Auditor bundle."]
  },
  "roles": {
    definition: "Roles represent reporting or record-access hierarchy within Salesforce sharing.",
    realtime: "A regional manager role sits above territory reps.",
    english: ["CEO role.", "Regional manager role.", "Sales representative role."],
    hinglish: ["CEO role.", "Regional manager role.", "Sales representative role."]
  },
  "role-hierarchy": {
    definition: "Role hierarchy lets higher roles access records owned by lower roles under applicable sharing behavior.",
    realtime: "A sales manager reviews opportunities owned by team reps.",
    english: ["Manager sees reps' records.", "VP sees regional records.", "CEO sees org records."],
    hinglish: ["Manager reps ke records dekhta hai.", "VP regional records dekhta hai.", "CEO org records dekhta hai."]
  },
  "public-groups": {
    definition: "Public groups collect users, roles, and territories for sharing and assignment.",
    realtime: "West team members are grouped for a sharing rule.",
    english: ["West sales group.", "Support queue members.", "Executive review group."],
    hinglish: ["West sales group.", "Support queue members.", "Executive review group."]
  },
  "queues": {
    definition: "Queues hold assignable records and allow members to claim or process shared work.",
    realtime: "Cases from website are routed to the Support Queue.",
    english: ["Case support queue.", "Lead distribution queue.", "Approval review queue."],
    hinglish: ["Case support queue.", "Lead distribution queue.", "Approval review queue."]
  },
  "login-hours": {
    definition: "Login hours are profile settings that limit when users may log in.",
    realtime: "Contractors can log in only during company operating hours.",
    english: ["Office-hours login.", "24-hour profile.", "Weekend restriction."],
    hinglish: ["Office-hours login.", "24-hour profile.", "Weekend restriction."]
  },
  "ip-restrictions": {
    definition: "IP restrictions allow or block login based on configured IP ranges.",
    realtime: "Users may access Salesforce only from office or VPN IP ranges.",
    english: ["Office IP allowlist.", "VPN range.", "Blocked unknown network."],
    hinglish: ["Office IP allowlist.", "VPN range.", "Unknown network block."]
  },
  "freeze-and-deactivate-users": {
    definition: "Freeze prevents login quickly while deactivation disables the user account for lifecycle management.",
    realtime: "Freeze an employee immediately after a security incident; deactivate after handover.",
    english: ["Freeze suspected account.", "Deactivate former employee.", "Reactivate approved contractor."],
    hinglish: ["Suspected account freeze.", "Former employee deactivate.", "Approved contractor reactivate."]
  },
  "organization-wide-defaults-owd": {
    definition: "OWD defines the baseline record access for an object before sharing extensions.",
    realtime: "Accounts are Private, so only owners and authorized users see records.",
    english: ["Private Account baseline.", "Public Read Only Case.", "Controlled by Parent detail."],
    hinglish: ["Private Account baseline.", "Public Read Only Case.", "Controlled by Parent detail."]
  },
  "sharing-rules": {
    definition: "Sharing rules extend record access beyond OWD using owner or criteria conditions.",
    realtime: "East-region accounts are shared with East sales managers.",
    english: ["Owner-based rule.", "Criteria-based rule.", "Guest sharing exception."],
    hinglish: ["Owner-based rule.", "Criteria-based rule.", "Guest sharing exception."]
  },
  "manual-sharing": {
    definition: "Manual sharing gives individual record access to selected users or groups.",
    realtime: "An opportunity owner shares one sensitive deal with finance.",
    english: ["Share one opportunity.", "Share one account.", "Share a case."],
    hinglish: ["Ek opportunity share karein.", "Ek account share karein.", "Ek case share karein."]
  },
  "criteria-based-sharing": {
    definition: "Criteria-based sharing gives access when record fields satisfy configured conditions.",
    realtime: "Accounts with Region=East are shared with East leadership.",
    english: ["Region equals East.", "Industry equals Banking.", "Status equals VIP."],
    hinglish: ["Region East ho.", "Industry Banking ho.", "Status VIP ho."]
  },
  "owner-based-sharing": {
    topic: "Owner-Based Sharing",
    definition: "Owner-based sharing grants access based on record owner or owner role.",
    realtime: "Records owned by West reps are shared with West managers.",
    english: ["West reps to West managers.", "Support agents to support lead.", "Territory owner sharing."],
    hinglish: ["West reps se West managers.", "Support agents se support lead.", "Territory owner sharing."]
  },
  "field-level-security-fls": {
    definition: "FLS controls whether a profile or permission set can view or edit a field.",
    realtime: "Salary is hidden from standard employees but visible to HR.",
    english: ["Hide Salary.", "Make Discount read-only.", "Expose HR fields."],
    hinglish: ["Salary hide karein.", "Discount read-only karein.", "HR fields expose karein."]
  },
  "object-level-security": {
    definition: "Object-level security controls create, read, edit, and delete permissions for an object.",
    realtime: "Temporary staff can create and view Tasks but cannot delete them.",
    english: ["Read only Account.", "Create Case permission.", "Disable Invoice delete."],
    hinglish: ["Account read-only.", "Case create permission.", "Invoice delete disable."]
  },
  "record-level-security": {
    definition: "Record-level security combines OWD, role hierarchy, sharing rules, and manual sharing to determine record access.",
    realtime: "A rep sees owned records plus records shared through regional rules.",
    english: ["Own account access.", "Role hierarchy access.", "Sharing-rule access."],
    hinglish: ["Own account access.", "Role hierarchy access.", "Sharing-rule access."]
  },
  "view-all-modify-all": {
    topic: "View All / Modify All",
    definition: "View All gives broad read access and Modify All gives broad view/edit/delete access, subject to object configuration.",
    realtime: "An audit role receives View All for review; a data admin receives Modify All for controlled maintenance.",
    english: ["Auditor View All.", "Data admin Modify All.", "System admin review."],
    hinglish: ["Auditor View All.", "Data admin Modify All.", "System admin review."]
  },
  "restriction-rules": {
    topic: "Restriction Rules",
    definition: "Restriction rules further limit which records a user can access in supported experiences.",
    realtime: "Partner users are restricted to records belonging to their own account.",
    english: ["Partner own-account records.", "Department restriction.", "External user filter."],
    hinglish: ["Partner own-account records.", "Department restriction.", "External user filter."]
  },
  "scoping-rules": {
    definition: "Scoping rules determine the record scope shown or made available in supported contexts.",
    realtime: "A support manager scope includes active cases assigned to their team.",
    english: ["Team case scope.", "Territory account scope.", "Active record scope."],
    hinglish: ["Team case scope.", "Territory account scope.", "Active record scope."]
  },
  "data-import-wizard": {
    definition: "The Data Import Wizard imports standard and custom object records through a browser-based guided interface.",
    realtime: "Admin imports 500 leads from a CSV and maps columns.",
    english: ["Import leads.", "Import accounts and contacts.", "Map CSV fields."],
    hinglish: ["Leads import karein.", "Accounts aur contacts import karein.", "CSV fields map karein."]
  },
  "data-loader": {
    definition: "Data Loader is a client tool for bulk insert, update, upsert, delete, and export operations.",
    realtime: "An admin updates 20,000 contact phone numbers using a CSV.",
    english: ["Bulk update.", "Upsert external IDs.", "Export records."],
    hinglish: ["Bulk update.", "External IDs se upsert.", "Records export."]
  },
  "insert": {
    definition: "Insert creates new records using UI, API, or Salesforce DML.",
    realtime: "A batch process inserts 200 Account records.",
    english: ["Create one account.", "Bulk insert leads.", "Insert from integration."],
    hinglish: ["Ek account create.", "Leads bulk insert.", "Integration se insert."]
  },
  "update": {
    definition: "Update changes fields on existing records identified by record ID.",
    realtime: "A flow updates Opportunity Stage and Amount.",
    english: ["Update account phone.", "Update opportunity stage.", "Bulk update contacts."],
    hinglish: ["Account phone update.", "Opportunity stage update.", "Contacts bulk update."]
  },
  "upsert": {
    definition: "Upsert inserts missing records or updates matching records using ID or an external ID.",
    realtime: "An integration sends customers; existing External_ID matches update while new IDs insert.",
    english: ["External-ID customer sync.", "Order upsert.", "Product catalog sync."],
    hinglish: ["External-ID customer sync.", "Order upsert.", "Product catalog sync."]
  }
};

window.salesforceTopicDetailsBatch1 = salesforceTopicDetailsBatch1;
