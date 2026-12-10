export type QuoteTheme = 'default' | 'black-gold';

// Class strings for the default and black-gold quote themes. Both theme
// objects in QuoteDisplay must provide every field.
export interface QuoteThemeClasses {
  isPremium: boolean;
  bg: string;
  text: string;
  primary: string;
  secondary: string;
  tableHeaderBg: string;
  tableBorder: string;
  separator: string;
  totalBoxBg: string;
  totalBoxText: string;
  tableText: string;
  cardBg: string;
  inputBg: string;
  inputBorder: string;
  primaryText: string;
  primaryHoverBg: string;
}

// A quote item as read back from stored draft/version JSON, where the
// display-toggle booleans and quantity may be absent.
export type QuoteItemInput = Partial<QuoteItem> & { name: string };

export interface QuoteItem {
  id: string;
  name: string;
  description?: string; // Changed to optional
  quantity: number;
  price: number; // Unit price/cost (replaces 'amount' and 'cost' from form context)
  scheduleDates?: string; // NEW: Schedule/Dates field
  // NEW: Item-level visibility toggles
  showScheduleDates: boolean;
  showQuantity: boolean;
  showRate: boolean;
  maxQuantity?: number; // NEW: Optional limit on quantity
}

export interface QuoteVersion {
  versionId: string; // e.g., 'v1', 'v2'
  versionName: string; // e.g., 'Initial Proposal', 'Revision 1 (Client Request)'
  created_at: string;
  is_active: boolean; // Only one version can be active at a time
  status: 'Draft' | 'Created' | 'Sent' | 'Accepted' | 'Rejected';
  accepted_at: string | null;
  rejected_at: string | null;
  
  // Core content of the quote version
  total_amount: number; // Final amount after all calculations
  
  // --- Discount Fields ---
  discountPercentage: number;
  discountAmount: number;
  // -----------------------
  
  depositPercentage: number;
  paymentTerms: string;
  bankDetails: {
    bsb: string;
    acc: string;
  };
  addOns: QuoteItem[];
  compulsoryItems: QuoteItem[];
  currencySymbol: string;
  eventTime: string;
  theme: QuoteTheme;
  headerImageUrl: string;
  headerImagePosition?: string;
  preparationNotes: string;
  scopeOfWorkUrl?: string;
  client_selected_add_ons?: QuoteItem[]; // Final selected items list (only if accepted)
}

export interface QuoteDetails {
  // The main quote record now holds an array of versions
  versions: QuoteVersion[];
}

// The main Quote interface is simplified, as most details are now inside the active version
export interface Quote {
  id: string;
  slug: string;
  client_name: string;
  client_email: string;
  event_title: string;
  invoice_type: string;
  event_date: string;
  event_location: string;
  prepared_by: string;
  
  total_amount: number; 
  accepted_at: string | null;
  rejected_at: string | null;
  created_at: string;
  status: string;
  
  details: QuoteDetails;
}