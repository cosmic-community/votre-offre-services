import { createBucketClient } from '@cosmicjs/sdk'
import { Prospect, ServiceOffering, StrategicNote, hasStatus } from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return '';
  if (typeof field === 'string') return field;
  if (typeof field === 'number' || typeof field === 'boolean') return String(field);
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value);
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key);
  }
  return '';
}

export async function getProspects(): Promise<Prospect[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'prospects' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return response.objects as Prospect[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw error
  }
}

export async function getProspect(slug: string): Promise<Prospect | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'prospects', slug })
      .depth(1)
    return response.object as Prospect
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw error
  }
}

export async function getServiceOfferings(): Promise<ServiceOffering[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'service-offerings' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return response.objects as ServiceOffering[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw error
  }
}

export async function getServiceOffering(slug: string): Promise<ServiceOffering | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'service-offerings', slug })
      .depth(1)
    return response.object as ServiceOffering
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw error
  }
}

export async function getStrategicNotes(): Promise<StrategicNote[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'strategic-notes' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return response.objects as StrategicNote[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw error
  }
}

export async function getStrategicNote(slug: string): Promise<StrategicNote | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'strategic-notes', slug })
      .depth(1)
    return response.object as StrategicNote
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw error
  }
}