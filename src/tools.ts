/**
 * The Drop Spot MCP tools: names, descriptions and input schemas. Single source for
 *  - the hosted server (`apps/admin/app/api/mcp/route.ts`) and its public server card, and
 *  - the npm server (`packages/mcp-server`), which ships on its own and cannot depend on this private
 *    package, so it carries an exact copy in `packages/mcp-server/src/tools.ts`.
 *
 * Edit ONLY `packages/api-client/src/mcp-tools.ts`, then run `pnpm sync:mcp` to refresh the copy
 * (`tests/mcp-tools-parity.test.ts` fails when the two differ). Keep this file free of imports.
 */

export interface McpTool {
  name: string;
  description: string;
  inputSchema: {
    type: 'object';
    properties: Record<string, object>;
    required?: string[];
  };
}

const ENTITY_TYPES = [
  'individual', 's_corp', 'c_corp', 'partnership', 'trust', 'schedule_c', 'other', 'llc', 'non_profit', 'trust_estate',
  'ec_persona_natural', 'ec_persona_natural_obligada', 'ec_rimpe', 'ec_sa', 'ec_cia_ltda', 'ec_sas', 'ec_sin_fines_lucro',
];

const ACCEPTED_FILES = {
  type: 'string',
  enum: ['pdf', 'pdf_images', 'office'],
  description:
    'Optional limit on what the client can upload for this item: "pdf" (PDF only), "pdf_images" (PDF or photos), "office" (Word, Excel or CSV). Leave out to accept any file.',
};

const QUESTION = {
  type: 'object',
  description:
    'Makes this item a question the client answers in the portal instead of a file upload. Leave out for a file item. Clients cannot type an SSN or EIN into an answer: ask for those on an uploaded document.',
  properties: {
    type: {
      type: 'string',
      enum: ['text', 'yes_no', 'dropdown', 'checkboxes'],
      description: '"text" (typed answer), "yes_no", "dropdown" (pick one option) or "checkboxes" (pick one or more options)',
    },
    multiline: { type: 'boolean', description: 'text only: a larger box for long answers (default: false)' },
    allowExplanation: { type: 'boolean', description: 'yes_no only: adds an optional explanation box (default: false)' },
    options: {
      type: 'array',
      items: { type: 'string' },
      description: 'dropdown and checkboxes only, required for both: 1 to 50 options of up to 200 characters each',
    },
  },
  required: ['type'],
};

/** Checklist item shared by create_template and update_template. */
const TEMPLATE_ITEM = {
  type: 'object',
  properties: {
    title: { type: 'string', description: 'Name of the required document, or the question to ask' },
    description: { type: 'string', description: 'Instructions for the client' },
    isRequired: { type: 'boolean', description: 'Whether this item is mandatory (default: true)' },
    allowMultiple: { type: 'boolean', description: 'Allow uploading multiple files for this item (default: false)' },
    category: { type: 'string', description: 'Grouping category (e.g. "Tax", "Identification")' },
    acceptedFiles: ACCEPTED_FILES,
    question: QUESTION,
  },
  required: ['title'],
};

export const MCP_TOOLS: McpTool[] = [
  {
    name: 'create_intake_request',
    description:
      'Create a new Drop Spot client document intake request (dossier). Generates a zero-password magic upload link and optionally emails the client.',
    inputSchema: {
      type: 'object',
      properties: {
        clientName: { type: 'string', description: 'Full name of the client (e.g. "Jane Doe")' },
        clientEmail: { type: 'string', description: 'Email address of the client where the magic link will be sent' },
        clientPhone: { type: 'string', description: 'Optional client phone number' },
        title: { type: 'string', description: 'Title of the intake request (e.g. "2026 Tax Return Documentation")' },
        dueAt: { type: 'string', description: 'ISO 8601 deadline date (optional, defaults to 14 days from now)' },
        portalLocale: {
          type: 'string',
          enum: ['en', 'es'],
          description: 'Client upload portal & email language ("en" for English, "es" for Spanish / Español). If omitted, uses the saved portal language on the matching Client Directory profile, else "en".',
        },
        portalTheme: {
          type: 'string',
          enum: ['editorial', 'studio', 'atelier'],
          description: 'Visual theme of the client portal for this request. Leave out to use the default.',
        },
        remindersEnabled: { type: 'boolean', description: 'Whether to send the client automatic reminder emails until everything is uploaded (defaults to true)' },
        sendInvitationEmail: { type: 'boolean', description: 'Whether to automatically email the client the invitation link (defaults to true)' },
        requireEmailVerification: {
          type: 'boolean',
          description: 'When true, the client must enter a 6-digit code emailed to their address on file before the checklist, files or deliverables are shown or uploads are accepted (defaults to false).',
        },
        assignedTo: {
          type: 'string',
          description: 'Optional team member id or email who owns the request (see list_team_members). Needs a plan with shared team assignments; the API says which.',
        },
        reviewer: {
          type: 'string',
          description: 'Optional team member id or email who signs the request off (a Senior Staff, Admin, or Owner, different from assignee).',
        },
        items: {
          type: 'array',
          description: 'Checklist of items and documents required from the client',
          items: {
            type: 'object',
            properties: {
              title: { type: 'string', description: 'Name of the required document, or the question to ask' },
              description: { type: 'string', description: 'Helpful instructions for the client' },
              isRequired: { type: 'boolean', description: 'Whether this item is mandatory (default: true)' },
              allowMultiple: { type: 'boolean', description: 'Allow uploading multiple files for this item' },
              category: { type: 'string', description: 'Grouping category (e.g. "Tax", "Identification")' },
              acceptedFiles: ACCEPTED_FILES,
              question: QUESTION,
              scanFormat: {
                type: 'string',
                enum: ['document', 'landscape', 'id_card'],
                description: 'Camera scanning guide aspect ratio: "document" (Document), "landscape" (Landscape / Wide), "id_card" (ID / Card)',
              },
            },
            required: ['title'],
          },
        },
      },
      required: ['clientName', 'clientEmail', 'title', 'items'],
    },
  },
  {
    name: 'list_intake_requests',
    description: 'List client intake requests in the Drop Spot workspace. Filter by status or client email.',
    inputSchema: {
      type: 'object',
      properties: {
        status: { type: 'string', enum: ['in_process', 'completed', 'canceled'], description: 'Filter by dossier status' },
        clientEmail: { type: 'string', description: 'Filter by specific client email' },
        assignedTo: { type: 'string', description: 'Filter by assignee: a team member id or email, or "unassigned"' },
        limit: { type: 'number', description: 'Number of requests to return (default: 20, max: 100)' },
      },
    },
  },
  {
    name: 'list_team_members',
    description: 'List the firm\'s team members (id, email, role, out-of-office status) so requests can be assigned to the right person.',
    inputSchema: { type: 'object', properties: {} },
  },
  {
    name: 'assign_request',
    description:
      'Set who owns an intake request (assignee) and/or who signs it off (reviewer). Pass a team member id or email, or null to clear. The new owner gets an email. Needs a plan with shared team assignments; the API says which.',
    inputSchema: {
      type: 'object',
      properties: {
        requestId: { type: 'string', description: 'The UUID of the intake request' },
        assignedTo: { type: ['string', 'null'], description: 'Team member id or email, or null to unassign' },
        reviewer: { type: ['string', 'null'], description: 'Senior Staff, Admin, or Owner id or email (different from assignee), or null to clear' },
      },
      required: ['requestId'],
    },
  },
  {
    name: 'get_intake_request',
    description: 'Retrieve full details for an intake request by ID, including checklist items, upload progress, file metadata, and the answers the client sent to question items.',
    inputSchema: {
      type: 'object',
      properties: {
        requestId: { type: 'string', description: 'The UUID of the intake request' },
      },
      required: ['requestId'],
    },
  },
  {
    name: 'review_item',
    description: 'Approve or reject a document uploaded or question answered by a client. If rejected, sends automated feedback asking the client to re-upload or update their answer. Approving an item never completes the request: call complete_intake_request when the firm is done with it.',
    inputSchema: {
      type: 'object',
      properties: {
        itemId: { type: 'string', description: 'The UUID of the checklist item to review' },
        decision: { type: 'string', enum: ['approve', 'reject'], description: 'Approval decision' },
        rejectionNote: { type: 'string', description: 'Reason for rejection to help client correct the issue (e.g. "Photo is blurry, please retake")' },
      },
      required: ['itemId', 'decision'],
    },
  },
  {
    name: 'complete_intake_request',
    description:
      'Mark an intake request as completed once the firm is done with it. This is separate from approving items: it moves the request to Completed, restarts the file retention period, and sends the request.completed webhook. Items still waiting for review stay as they are. Calling it again on a completed request changes nothing.',
    inputSchema: {
      type: 'object',
      properties: {
        requestId: { type: 'string', description: 'The UUID of the intake request' },
      },
      required: ['requestId'],
    },
  },
  {
    name: 'get_file_download_link',
    description: 'Generate a secure, temporary presigned download URL for an uploaded file so an AI or operator can inspect the document contents.',
    inputSchema: {
      type: 'object',
      properties: {
        fileId: { type: 'string', description: 'The UUID of the uploaded file record' },
        expiresInSeconds: { type: 'number', description: 'Expiration in seconds (default: 300 = 5 minutes for privacy)' },
      },
      required: ['fileId'],
    },
  },
  {
    name: 'list_clients',
    description: 'List and search clients in the Drop Spot directory. Filter by name, email, company, entity type, status, or tag.',
    inputSchema: {
      type: 'object',
      properties: {
        search: { type: 'string', description: 'Search string to filter clients by name, email, or company name' },
        entityType: {
          type: 'string',
          enum: ENTITY_TYPES,
          description: 'Filter by tax entity classification'
        },
        status: {
          type: 'string',
          enum: ['active', 'extension', 'lead', 'inactive', 'archived'],
          description: 'Filter by client status. "archived" is an older name for "inactive".'
        },
        tag: {
          type: 'string',
          description: 'Filter by specific tag (e.g. "QBO", "Extension Needed")'
        },
        limit: { type: 'number', description: 'Max number of clients to return (default: 50, max: 100)' },
      },
    },
  },
  {
    name: 'get_client',
    description: 'Retrieve detailed profile and CRM information for a specific client, including tax entity metadata, spouses/linked contacts, tags, pinned accountant note, and active/completed intake requests. Pass clientId or email.',
    inputSchema: {
      type: 'object',
      properties: {
        clientId: { type: 'string', description: 'The UUID of the client (used when both are sent)' },
        email: { type: 'string', description: 'The exact email address of the client, when you do not have the UUID' },
      },
    },
  },
  {
    name: 'create_or_update_client',
    description: 'Add a new client to the directory or update an existing client with accounting CRM metadata (entity type, filing cadence, FYE, state, tags, masked tax ID, pinned accountant notes, and linked contacts). Clients are matched by email; fields you leave out keep their saved value.',
    inputSchema: {
      type: 'object',
      properties: {
        name: { type: 'string', description: 'Full name of the client (e.g. "Jane Doe")' },
        email: { type: 'string', description: 'Email address of the client' },
        phone: { type: 'string', description: 'Optional phone number' },
        company: { type: 'string', description: 'Company or business entity name' },
        notes: { type: 'string', description: 'General internal notes about this client' },
        entityType: {
          type: 'string',
          enum: ENTITY_TYPES,
          description: 'Tax entity classification (e.g. "individual" for 1040, "s_corp" for 1120-S, "c_corp" for 1120, "partnership" for 1065)'
        },
        status: {
          type: 'string',
          enum: ['active', 'extension', 'lead', 'inactive', 'archived'],
          description: 'Client status (defaults to "active" for a new client). "archived" is an older name for "inactive" and is saved as that.'
        },
        fiscalYearEnd: {
          type: 'string',
          description: 'Fiscal Year End month/day (e.g. "12/31", "06/30")'
        },
        filingCadence: {
          type: 'string',
          enum: ['annual', 'quarterly', 'monthly'],
          description: 'Tax filing frequency'
        },
        stateOfFiling: {
          type: 'string',
          description: 'US State abbreviation for tax filing (e.g. "FL", "CA", "NY")'
        },
        taxYear: {
          type: 'string',
          description: 'Current filing tax year (e.g. "2026")'
        },
        tags: {
          type: 'array',
          items: { type: 'string' },
          description: 'Accounting tags (e.g. ["QBO", "Extension Needed", "VIP", "Monthly Books"])'
        },
        pinnedNote: {
          type: 'string',
          description: 'Sticky internal accountant note (communication quirks, deadline habits)'
        },
        qboId: {
          type: 'string',
          description: 'QuickBooks Online or Xero accounting customer ID'
        },
        taxSoftwareId: {
          type: 'string',
          description: 'Tax software client ID (e.g. Drake, UltraTax, CCH Axcess; in Ecuador, DIMM / SRI en Línea)'
        },
        portalLocale: {
          type: 'string',
          enum: ['en', 'es'],
          description: 'Preferred client upload portal & reminder language ("en" for English, "es" for Spanish / Español)'
        },
        maskedId: {
          type: 'string',
          description: 'Tax ID, stored masked to the last 4 digits: U.S. SSN / EIN ("1234", "***-**-1234") or Ecuador RUC / cédula (10 to 13 digits, stored as "*********0001"). Full numbers are never stored.'
        },
        linkedContacts: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              name: { type: 'string', description: 'Full name of contact' },
              role: { type: 'string', description: 'Role (e.g. "Spouse", "Bookkeeper", "Owner")' },
              email: { type: 'string', description: 'Contact email' },
              phone: { type: 'string', description: 'Contact phone' }
            },
            required: ['name', 'role']
          },
          description: 'Associated contacts, spouses, bookkeepers, or family members'
        }
      },
      required: ['name', 'email'],
    },
  },
  {
    name: 'get_clients_csv_template',
    description:
      'Retrieve the official Drop Spot CSV template, column specifications, and sample rows for client rosters. AI models can inspect this template to mold, structure, or normalize arbitrary user spreadsheets into the exact Drop Spot format before importing.',
    inputSchema: {
      type: 'object',
      properties: {
        includeSampleRows: {
          type: 'boolean',
          description: 'Whether to include sample client rows in the template (default: true)',
        },
      },
    },
  },
  {
    name: 'import_clients_csv',
    description:
      'Batch import a client roster into the workspace directory. Accepts raw CSV text (with intelligent auto-mapping across 50+ synonym headers and export presets for TaxDome, Drake, Lacerte, UltraTax CS, ProConnect, Canopy, Financial Cents, Karbon and QuickBooks) or an array of client objects. Existing clients are matched by the source tool\'s ID, then by email, and updated with only the values provided; blank values never clear saved data, saved notes are kept and tags are added to. Call it with dryRun: true first to show the user how many clients would be created and updated, then again without dryRun to save. Every saved import appears in Clients → Import → Recent imports, where the user can undo it.',
    inputSchema: {
      type: 'object',
      properties: {
        csvText: {
          type: 'string',
          description: 'Raw CSV text containing client rows to import',
        },
        clients: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              name: { type: 'string', description: 'Full name of client' },
              email: { type: 'string', description: 'Client email address' },
              phone: { type: 'string', description: 'Client phone number' },
              company: { type: 'string', description: 'Company or business entity name' },
              entityType: { type: 'string', description: 'Tax entity type (e.g. "individual", "s_corp", "c_corp", "partnership", "llc"; Ecuador: "ec_persona_natural", "ec_sa", "ec_cia_ltda", "ec_sas")' },
              status: { type: 'string', description: 'Lifecycle status ("active", "extension", "lead", "inactive")' },
              maskedId: { type: 'string', description: 'Masked tax ID: SSN/EIN ("***-**-1234") or Ecuador RUC / cédula ("*********0001")' },
              stateOfFiling: { type: 'string', description: 'Filing state (e.g. "FL", "NY")' },
              taxYear: { type: 'string', description: 'Tax year (e.g. "2026")' },
              tags: { type: 'array', items: { type: 'string' }, description: 'Tags' },
              pinnedNote: { type: 'string', description: 'Internal pinned notes' },
              notes: { type: 'string', description: 'General client notes' },
              portalLocale: { type: 'string', enum: ['en', 'es'], description: 'Portal and email language for the client ("en" or "es"). New clients default to "en"' },
              externalId: { type: 'string', description: "The client's ID in the source tool (for example a TaxDome account ID), so importing the same list again updates this client instead of adding a new one" },
            },
            required: ['name', 'email'],
          },
          description: 'Alternative structured array of client objects if already transformed by AI',
        },
        columnOverrides: {
          type: 'object',
          description: 'Optional mapping of standard fields to custom header names in the CSV',
        },
        source: {
          type: 'string',
          enum: ['auto', 'csv', 'taxdome', 'drake', 'lacerte', 'ultratax', 'proconnect', 'canopy', 'financial_cents', 'karbon', 'quickbooks'],
          description: 'Which tool the list was exported from. "auto" (default) picks it from the CSV headers; "csv" is a plain spreadsheet',
        },
        dryRun: {
          type: 'boolean',
          description: 'true: report how many clients would be created, updated or left unchanged, and save nothing',
        },
        fileName: {
          type: 'string',
          description: 'Optional name for this import in the Recent imports list (for example the file name)',
        },
      },
    },
  },
  {
    name: 'export_clients_csv',
    description:
      'Export all client profiles from the workspace directory as an RFC 4180 compliant CSV string, complete with tax entities, filing cadences, and tags.',
    inputSchema: {
      type: 'object',
      properties: {
        tag: {
          type: 'string',
          description: 'Optional filter by client tag (e.g. "VIP", "1040")',
        },
        status: {
          type: 'string',
          description: 'Optional filter by status (e.g. "active", "extension", "lead", "inactive")',
        },
      },
    },
  },
  {
    name: 'list_templates',
    description: 'List available checklist templates (including starter packages for tax returns, bookkeeping, mortgages, and KYC).',
    inputSchema: {
      type: 'object',
      properties: {
        includeStarters: { type: 'boolean', description: 'Whether to include built-in starter templates (default: true)' },
      },
    },
  },
  {
    name: 'get_template',
    description: 'Get full details and checklist items for a specific reusable template.',
    inputSchema: {
      type: 'object',
      properties: {
        templateId: { type: 'string', description: 'The UUID or starter identifier of the template' },
      },
      required: ['templateId'],
    },
  },
  {
    name: 'create_template',
    description: 'Create a new reusable document checklist template with predefined items and categories.',
    inputSchema: {
      type: 'object',
      properties: {
        name: { type: 'string', description: 'Template title (e.g. "Q1 Bookkeeping Review")' },
        description: { type: 'string', description: 'Description of when to use this checklist' },
        isShared: {
          type: 'boolean',
          description: 'Whether the whole workspace team can see the template (default: true). Set false to keep it out of the dashboard; it stays available through the API and MCP.',
        },
        items: { type: 'array', description: 'Checklist items', items: TEMPLATE_ITEM },
      },
      required: ['name', 'items'],
    },
  },
  {
    name: 'update_template',
    description: 'Edit an existing custom checklist template (name, description, team visibility, or checklist items). Built-in starter templates cannot be edited.',
    inputSchema: {
      type: 'object',
      properties: {
        templateId: { type: 'string', description: 'The UUID of the template to edit' },
        name: { type: 'string', description: 'Updated template name' },
        description: { type: 'string', description: 'Updated description' },
        isShared: { type: 'boolean', description: 'Whether the whole workspace team can see the template in the dashboard' },
        items: { type: 'array', description: 'Updated checklist items. Replaces the whole list.', items: TEMPLATE_ITEM },
      },
      required: ['templateId'],
    },
  },
];
