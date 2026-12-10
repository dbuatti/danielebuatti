export interface ArrangementKeyVariant {
  key: string;
  file_path?: string | null;
  file_name?: string | null;
}

// A row from the arrangements table, as used by the store, the arrangement
// detail page and the admin store editor. All fields beyond id/title are
// nullable in the database.
export interface Arrangement {
  id: string;
  title: string;
  slug?: string | null;
  composer?: string | null;
  instrumentation?: string | null;
  difficulty?: string | null;
  genre?: string | null;
  lyrics?: string | null;
  duration?: string | null;
  style?: string | null;
  description?: string | null;
  key?: string | null;
  key_variants?: ArrangementKeyVariant[] | null;
  price?: number | null;
  additional_key_price?: number | null;
  is_purchasable?: boolean;
  status?: 'draft' | 'published';
  preview_image_path?: string | null;
  pdf_file_path?: string | null;
  secondary_file_path?: string | null;
  secondary_file_name?: string | null;
  created_at?: string | null;
}
