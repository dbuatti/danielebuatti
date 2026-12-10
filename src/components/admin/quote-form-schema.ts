import { z } from 'zod';

// Define the schema for a single item (compulsory or add-on)
const ItemSchema = z.object({
  id: z.string().min(1, 'ID is required.'), // Changed to required string
  name: z.string().min(1, 'Item name is required.'),
  description: z.string().optional(),
  price: z.number().min(0, 'Price must be non-negative.'), // Consolidated field
  quantity: z.number().min(1, 'Quantity must be at least 1.').optional(), // Made optional here, but enforced below for compulsory items
  scheduleDates: z.string().optional(), // NEW: Schedule/Dates field
  // NEW: Item-level visibility toggles
  showScheduleDates: z.boolean().default(false), // Default to false
  showQuantity: z.boolean().default(true),
  showRate: z.boolean().default(true),
  maxQuantity: z.number().min(1).optional(), // NEW: Max quantity limit
});

// Define the main form schema
export const QuoteFormSchema = z.object({
  clientName: z.string().min(1, 'Client Name is required.'),
  clientEmail: z.string().email('Must be a valid email address.'),
  invoiceType: z.enum(['Quote', 'Invoice']),
  eventTitle: z.string().min(1, 'Event Title is required.'),
  eventDate: z.string().min(1, 'Event Date is required.'),
  eventTime: z.string().optional(),
  eventLocation: z.string().min(1, 'Event Location is required.'),
  preparedBy: z.string().min(1, 'Prepared By is required.'),
  currencySymbol: z.string().min(1, 'Currency symbol is required.'),
  depositPercentage: z.number().min(0).max(100, 'Deposit must be between 0 and 100.'),
  
  // --- Discount Fields ---
  discountPercentage: z.number().min(0).max(100, 'Discount percentage must be between 0 and 100.').default(0),
  discountAmount: z.number().min(0, 'Discount amount must be non-negative.').default(0),
  // -----------------------
  
  paymentTerms: z.string().optional(),
  bankBSB: z.string().min(1, 'BSB is required.'),
  bankACC: z.string().min(1, 'Account Number is required.'),
  theme: z.enum(['default', 'black-gold']),
  headerImageUrl: z.string().optional(),
  headerImagePosition: z.string().optional(),

  preparationNotes: z.string().optional(),
  scopeOfWorkUrl: z.string().url('Must be a valid URL.').optional().or(z.literal('')), // NEW FIELD

  // Ensure compulsory items have a quantity of at least 1
  compulsoryItems: z.array(ItemSchema.extend({
    quantity: z.number().min(1, 'Quantity must be at least 1.'),
  })).min(1, 'At least one compulsory item is required.'),
  
  // Add-ons can have a quantity of 0
  addOns: z.array(ItemSchema.extend({
    quantity: z.number().min(0, 'Quantity must be non-negative.'),
  })),
});

export type QuoteFormValues = z.infer<typeof QuoteFormSchema>;
