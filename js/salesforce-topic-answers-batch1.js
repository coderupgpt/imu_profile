const salesforceTopicAnswersBatch1 = {
  "what-is-salesforce": {
    topic: "What is Salesforce?",
    english: "Salesforce is a cloud-based CRM platform for managing sales, service, marketing, analytics, integrations, and custom business applications. Organizations use it to store customer records and automate processes.",
    hinglish: "Salesforce ek cloud-based CRM platform hai jis se sales, service, marketing, analytics, integrations aur custom business applications manage kiye jaate hain. Organizations customer records store aur processes automate karti hain.",
    sources: ["https://www.salesforce.com/products/what-is-salesforce/", "https://help.salesforce.com/s/", "https://developer.salesforce.com/docs"]
  },
  "what-is-crm": {
    topic: "What is CRM?",
    english: "CRM (Customer Relationship Management) is a strategy and system for organizing customer and prospect interactions across the sales and service lifecycle.",
    hinglish: "CRM (Customer Relationship Management) customer aur prospect interactions ko sales aur service lifecycle mein organize karne ki strategy aur system hai.",
    sources: ["https://www.salesforce.com/crm/what-is-crm/", "https://help.salesforce.com/s/"]
  },
  "salesforce-cloud-overview": {
    topic: "Salesforce Cloud Overview",
    english: "Salesforce clouds are product areas built around business needs, such as Sales Cloud, Service Cloud, Experience Cloud, Marketing Cloud, and Platform.",
    hinglish: "Salesforce clouds business needs ke around products hain, jaise Sales Cloud, Service Cloud, Experience Cloud, Marketing Cloud aur Platform.",
    sources: ["https://www.salesforce.com/products/", "https://help.salesforce.com/s/"]
  },
  "sales-cloud": {
    topic: "Sales Cloud",
    english: "Sales Cloud supports lead, account, contact, opportunity, forecasting, and sales process management.",
    hinglish: "Sales Cloud lead, account, contact, opportunity, forecasting aur sales process management support karta hai.",
    sources: ["https://www.salesforce.com/sales/", "https://help.salesforce.com/s/"]
  },
  "service-cloud": {
    topic: "Service Cloud",
    english: "Service Cloud supports customer case management, service automation, agents, knowledge, and service channels.",
    hinglish: "Service Cloud customer case management, service automation, agents, knowledge aur service channels support karta hai.",
    sources: ["https://www.salesforce.com/service/", "https://help.salesforce.com/s/"]
  },
  "experience-cloud": {
    topic: "Experience Cloud",
    english: "Experience Cloud is used to create connected digital experiences such as customer portals, partner portals, and community sites.",
    hinglish: "Experience Cloud se customer portal, partner portal aur community sites jaise connected digital experiences banaye jaate hain.",
    sources: ["https://www.salesforce.com/products/experience-cloud/overview/", "https://help.salesforce.com/s/"]
  },
  "salesforce-org": {
    topic: "Salesforce Org",
    english: "A Salesforce org is a dedicated environment containing that organization's data, metadata, users, configuration, and installed packages.",
    hinglish: "Salesforce org ek dedicated environment hai jisme organization ka data, metadata, users, configuration aur installed packages hote hain.",
    sources: ["https://help.salesforce.com/s/", "https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_intro.htm"]
  },
  "standard-objects": {
    topic: "Standard Objects",
    english: "Standard objects are Salesforce-provided objects such as Account, Contact, Lead, Opportunity, and Case.",
    hinglish: "Standard objects Salesforce ke provided objects hain, jaise Account, Contact, Lead, Opportunity aur Case.",
    sources: ["https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_list.htm"]
  },
  "custom-objects": {
    topic: "Custom Objects",
    english: "Custom objects store application-specific records that standard Salesforce objects do not model.",
    hinglish: "Custom objects application-specific records store karte hain jo standard Salesforce objects model nahi kar paate.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.dev_objectcreate_task_parent.htm", "https://developer.salesforce.com/docs"]
  },
  "records-and-fields": {
    topic: "Records and Fields",
    english: "An object is a record type/structure, a record is one object instance, and fields are the attributes stored on that record.",
    hinglish: "Object record type/structure hai, record us object ka ek instance hai, aur fields us record par stored attributes hain.",
    sources: ["https://help.salesforce.com/s/", "https://developer.salesforce.com/docs"]
  },
  "field-types": {
    topic: "Field Types",
    english: "Salesforce field types define how values are stored and entered, including text, number, date, checkbox, picklist, formula, lookup, and others.",
    hinglish: "Salesforce field types batate hain values kaise store aur enter hongi, jaise text, number, date, checkbox, picklist, formula aur lookup.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm", "https://help.salesforce.com/s/"]
  },
  "tabs-and-apps": {
    topic: "Tabs and Apps",
    english: "Tabs provide access to objects or pages; apps group tabs and branding for a role or business function.",
    hinglish: "Tabs objects/pages tak access dete hain; apps role ya business function ke tabs aur branding ko group karti hain.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.customize_menus.htm", "https://help.salesforce.com/s/"]
  },
  "page-layout": {
    topic: "Page Layout",
    english: "A page layout controls the fields, sections, buttons, related lists, and record presentation exposed to users.",
    hinglish: "Page layout users ko dikhne wale fields, sections, buttons, related lists aur record presentation ko control karta hai.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.customize_layout.htm", "https://help.salesforce.com/s/"]
  },
  "record-types": {
    topic: "Record Types",
    english: "Record types let one object offer different business processes, picklist values, and page layouts to different users.",
    hinglish: "Record types ek object ke liye different business processes, picklist values aur page layouts different users ko provide karte hain.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.customize_recordtype.htm", "https://help.salesforce.com/s/"]
  },
  "compact-layout": {
    topic: "Compact Layout",
    english: "Compact layouts define a small set of important fields shown in highlights and mobile or console views.",
    hinglish: "Compact layouts highlights aur mobile/console views mein dikhne wale important fields ka chhota set define karti hain.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.compact_layouts_overview.htm", "https://help.salesforce.com/s/"]
  },
  "schema-builder": {
    topic: "Schema Builder",
    english: "Schema Builder is a visual tool for viewing objects and relationships and creating or modifying schema elements.",
    hinglish: "Schema Builder objects aur relationships visually dekhne aur schema elements create/change karne ka tool hai.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.schema_builder.htm", "https://help.salesforce.com/s/"]
  },
  "object-relationships": {
    topic: "Object Relationships",
    english: "Object relationships connect records and model access, navigation, and data dependencies between objects.",
    hinglish: "Object relationships records ko connect karte hain aur objects ke beech access, navigation aur data dependencies model karte hain.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.relationships_overview.htm", "https://help.salesforce.com/s/"]
  },
  "lookup-relationship": {
    topic: "Lookup Relationship",
    english: "A lookup relationship loosely associates records. The child can exist independently and delete behavior can vary.",
    hinglish: "Lookup relationship records ko loosely associate karta hai. Child independently exist kar sakta hai aur delete behavior configure ho sakta hai.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.relationships_overview.htm", "https://help.salesforce.com/s/"]
  },
  "master-detail-relationship": {
    topic: "Master-Detail Relationship",
    english: "A master-detail relationship tightly couples child records to a parent and supports inherited sharing and roll-up summaries.",
    hinglish: "Master-detail relationship child records ko parent se tightly couple karta hai aur inherited sharing/roll-up summaries support karta hai.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.relationships_master_detail.htm", "https://help.salesforce.com/s/"]
  },
  "many-to-many-relationship": {
    topic: "Many-to-Many Relationship",
    english: "Many-to-many relationships use a junction object with two master-detail or lookup relationships.",
    hinglish: "Many-to-many relationships mein ek junction object use hota hai jiske do master-detail/lookup relationships hote hain.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.relationships_manytomany.htm", "https://help.salesforce.com/s/"]
  },
  "junction-object": {
    topic: "Junction Object",
    english: "A junction object connects two other objects and is commonly used to implement a many-to-many relationship.",
    hinglish: "Junction object do other objects ko connect karta hai aur generally many-to-many relationship implement karta hai.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.relationships_manytomany.htm", "https://help.salesforce.com/s/"]
  },
  "roll-up-summary-field": {
    topic: "Roll-Up Summary Field",
    english: "A roll-up summary field calculates values from detail records on a master-detail parent, such as count, sum, min, or max.",
    hinglish: "Roll-up summary field master-detail parent par detail records ka count, sum, min ya max calculate karta hai.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.fields_about_roll_up_summary_fields.htm", "https://help.salesforce.com/s/"]
  },
  "user-creation": {
    topic: "User Creation",
    english: "User creation defines a named Salesforce user with identity, license, profile, role, and access settings.",
    hinglish: "User creation mein identity, license, profile, role aur access settings ke saath Salesforce user define hota hai.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.adding_new_users.htm", "https://help.salesforce.com/s/"]
  },
  "user-licenses": {
    topic: "User Licenses",
    english: "User licenses determine the Salesforce functionality and feature set available to a user.",
    hinglish: "User licenses determine karti hain ki user ko Salesforce ki kaun-si functionality aur features milenge.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.users_license_types_available.htm", "https://help.salesforce.com/s/"]
  },
  "user-profiles": {
    topic: "User Profiles",
    english: "Profiles control baseline object and field permissions, system permissions, tabs, apps, record types, and login settings.",
    hinglish: "Profiles baseline object/field permissions, system permissions, tabs, apps, record types aur login settings control karte hain.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.profiles_overview.htm", "https://help.salesforce.com/s/"]
  },
  "permission-sets": {
    topic: "Permission Sets",
    english: "Permission sets grant additional permissions to selected users without changing their profiles.",
    hinglish: "Permission sets selected users ko profile change kiye bina additional permissions dete hain.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm", "https://help.salesforce.com/s/"]
  },
  "permission-set-groups": {
    topic: "Permission Set Groups",
    english: "Permission set groups bundle multiple permission sets for easier assignment and permission management.",
    hinglish: "Permission set groups multiple permission sets ko ek saath bundle karke assignment/manage karna easy banaate hain.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_overview.htm", "https://help.salesforce.com/s/"]
  },
  "roles": {
    topic: "Roles",
    english: "Roles represent reporting/record-access hierarchy and can affect record visibility through role hierarchy sharing.",
    hinglish: "Roles reporting/record-access hierarchy represent karte hain aur role hierarchy sharing se record visibility affect kar sakte hain.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.roles_overview.htm", "https://help.salesforce.com/s/"]
  },
  "role-hierarchy": {
    topic: "Role Hierarchy",
    english: "Role hierarchy grants higher roles access to records owned by lower roles when organization sharing allows.",
    hinglish: "Role hierarchy higher roles ko lower roles ke owned records ka access de sakti hai jab org sharing allow kare.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.role_hierarchy_overview.htm", "https://help.salesforce.com/s/"]
  },
  "public-groups": {
    topic: "Public Groups",
    english: "Public groups collect users, roles, and territories for assignment in sharing rules, queues, and notifications.",
    hinglish: "Public groups users, roles aur territories ko sharing rules, queues aur notifications ke liye collect karti hain.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.creating_and_editing_groups.htm", "https://help.salesforce.com/s/"]
  },
  "queues": {
    topic: "Queues",
    english: "Queues hold records awaiting assignment and let queue members work from shared record pools.",
    hinglish: "Queues records ko assignment se pehle hold karti hain aur queue members ko shared pool se kaam karne deti hain.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.setting_up_queues.htm", "https://help.salesforce.com/s/"]
  },
  "login-hours": {
    topic: "Login Hours",
    english: "Login hours on a profile limit when users can log in; already connected sessions may have different behavior.",
    hinglish: "Profile ke login hours users ke login ka time limit karte hain; existing sessions ka behavior alag ho sakta hai.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.login_hours.htm", "https://help.salesforce.com/s/"]
  },
  "ip-restrictions": {
    topic: "IP Restrictions",
    english: "IP restrictions allow or block logins based on trusted IP ranges and profile-level login IP ranges.",
    hinglish: "IP restrictions trusted IP ranges aur profile login IP ranges ke basis par login allow/block karti hain.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.security_networkaccess.htm", "https://help.salesforce.com/s/"]
  },
  "freeze-and-deactivate-users": {
    topic: "Freeze and Deactivate Users",
    english: "Freeze immediately prevents login but retains setup details; deactivation disables the user and is used for lifecycle management.",
    hinglish: "Freeze login immediately rokta hai but setup retain karta hai; deactivation user ko disable karta hai aur lifecycle management ke liye use hota hai.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.users_freeze.htm", "https://help.salesforce.com/s/articleView?id=platform.deactivating_users.htm"]
  },
  "organization-wide-defaults-owd": {
    topic: "Organization-Wide Defaults (OWD)",
    english: "OWD sets the baseline record access for an object before role hierarchy and sharing exceptions are applied.",
    hinglish: "OWD object ke liye baseline record access set karta hai, uske baad role hierarchy aur sharing exceptions apply hote hain.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.admin_sharing.htm", "https://help.salesforce.com/s/"]
  },
  "role-hierarchy-security": {
    topic: "Role Hierarchy",
    english: "Role hierarchy extends record access upward for many sharing models, subject to object settings and sharing configuration.",
    hinglish: "Role hierarchy role hierarchy ke sharing models mein record access upar extend karti hai, object aur sharing settings ke according.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.role_hierarchy_overview.htm", "https://help.salesforce.com/s/"]
  },
  "sharing-rules": {
    topic: "Sharing Rules",
    english: "Sharing rules automatically extend record access beyond OWD using owner or criteria-based conditions.",
    hinglish: "Sharing rules OWD ke baad owner ya criteria-based conditions se record access automatically extend karti hain.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.security_sharing_rules.htm", "https://help.salesforce.com/s/"]
  },
  "manual-sharing": {
    topic: "Manual Sharing",
    english: "Manual sharing lets authorized users share individual records with users, roles, roles and subordinates, or public groups.",
    hinglish: "Manual sharing authorized users ko individual records users, roles, subordinates ya public groups ke saath share karne deti hai.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.security_manual_sharing.htm", "https://help.salesforce.com/s/"]
  },
  "criteria-based-sharing": {
    topic: "Criteria-Based Sharing",
    english: "Criteria-based sharing grants access when record field values meet configured criteria.",
    hinglish: "Criteria-based sharing record ke field values configured criteria match karne par access grant karti hai.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.sharing_rules_criteria_based.htm", "https://help.salesforce.com/s/"]
  },
  "owner-based-sharing": {
    topic: "Owner-Based Sharing",
    english: "Owner-based sharing extends access based on which user or role owns the record.",
    hinglish: "Owner-based sharing record ka owner user/role based access extend karti hai.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.sharing_rules_owner_based.htm", "https://help.salesforce.com/s/"]
  },
  "field-level-security-fls": {
    topic: "Field-Level Security (FLS)",
    english: "FLS controls whether profiles or permission sets can view or edit each field.",
    hinglish: "FLS profiles/permission sets ko har field view ya edit karne ki permission control karti hai.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.admin_fls.htm", "https://help.salesforce.com/s/"]
  },
  "object-level-security": {
    topic: "Object-Level Security",
    english: "Object-level security controls create, read, edit, and delete access for an object.",
    hinglish: "Object-level security object ke create, read, edit aur delete access ko control karti hai.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.admin_userpermissions.htm", "https://help.salesforce.com/s/"]
  },
  "record-level-security": {
    topic: "Record-Level Security",
    english: "Record-level security determines which individual records a user can access using OWD, role hierarchy, sharing rules, and manual sharing.",
    hinglish: "Record-level security OWD, role hierarchy, sharing rules aur manual sharing se batati hai ki user kaunse individual records access kar sakta hai.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.security_data_access.htm", "https://help.salesforce.com/s/"]
  },
  "view-all-modify-all": {
    topic: "View All / Modify All",
    english: "View All extends read access to all records; Modify All extends view/edit/delete access subject to the object's permissions.",
    hinglish: "View All all records ka read access deta hai; Modify All object permissions ke context mein view/edit/delete access extend karta hai.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.admin_userpermissions.htm", "https://help.salesforce.com/s/"]
  },
  "restriction-rules": {
    topic: "Restriction Rules",
    english: "Restriction rules can limit which records users can access even beyond baseline sharing settings.",
    hinglish: "Restriction rules baseline sharing settings ke beyond users ke accessible records ko further limit kar sakti hain.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.security_restriction_rules.htm", "https://help.salesforce.com/s/"]
  },
  "scoping-rules": {
    topic: "Scoping Rules",
    english: "Scoping rules control which records appear in selected experiences or list views based on user context.",
    hinglish: "Scoping rules selected experiences/list views mein user context ke according dikhne wale records control karti hain.",
    sources: ["https://help.salesforce.com/s/", "https://help.salesforce.com/s/articleView?id=release-notes.rn_security_scoping_rules.htm"]
  },
  "data-import-wizard": {
    topic: "Data Import Wizard",
    english: "The Data Import Wizard is a browser-based tool for importing standard and custom object records.",
    hinglish: "Data Import Wizard browser-based tool hai standard aur custom object records import karne ke liye.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.import_wizard.htm", "https://help.salesforce.com/s/"]
  },
  "data-loader": {
    topic: "Data Loader",
    english: "Data Loader is a client application for bulk insert, update, upsert, delete, export, and hard-delete operations.",
    hinglish: "Data Loader client application hai bulk insert, update, upsert, delete, export aur hard-delete operations ke liye.",
    sources: ["https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/", "https://help.salesforce.com/s/"]
  },
  "insert": {
    topic: "Insert",
    english: "Insert creates new records. In Salesforce DML, failures can affect transaction behavior depending on all-or-none settings.",
    hinglish: "Insert new records create karta hai. Salesforce DML mein failures all-or-none settings ke according transaction ko affect kar sakti hain.",
    sources: ["https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_dml_database.htm", "https://help.salesforce.com/s/"]
  },
  "update": {
    topic: "Update",
    english: "Update changes existing record fields and requires a record ID; it can be done in UI or through bulk/API/DML methods.",
    hinglish: "Update existing record fields change karta hai aur record ID require karta hai; UI ya bulk/API/DML se kiya ja sakta hai.",
    sources: ["https://help.salesforce.com/s/articleView?id=platform.data_loader_update_records.htm", "https://developer.salesforce.com/docs"]
  },
  "upsert": {
    topic: "Upsert",
    english: "Upsert inserts records that do not exist and updates records that match a specified external ID or ID.",
    hinglish: "Upsert woh records insert karta hai jo exist nahi karte aur specified external ID/ID match hone par records update karta hai.",
    sources: ["https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/data_loader_upsert.htm", "https://developer.salesforce.com/docs"]
  }
};

window.salesforceTopicAnswersBatch1 = salesforceTopicAnswersBatch1;
