export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface Prospect extends CosmicObject {
  type: 'prospects';
  metadata: {
    company_name?: string;
    profile_category?: { key: string; value: string } | string;
    logo?: { url: string; imgix_url: string };
    description?: string;
    has_morocco_subsidiary?: boolean;
    morocco_subsidiary_name?: string;
    key_sectors?: string[];
    interest_level?: { key: string; value: string } | string;
    strategic_rationale?: string;
    recommended_services?: ServiceOffering[];
    website?: string;
  };
}

export interface ServiceOffering extends CosmicObject {
  type: 'service-offerings';
  metadata: {
    service_name?: string;
    tagline?: string;
    icon?: { url: string; imgix_url: string };
    service_description?: string;
    key_benefits?: string[];
    location?: { key: string; value: string } | string;
  };
}

export interface StrategicNote extends CosmicObject {
  type: 'strategic-notes';
  metadata: {
    note_title?: string;
    category?: { key: string; value: string } | string;
    cover_image?: { url: string; imgix_url: string };
    content?: string;
    related_prospects?: Prospect[];
  };
}

export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}