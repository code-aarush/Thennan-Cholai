import { RESTAURANT_PROFILE } from '@/data/restaurant';
import type {
  BusinessInquiryPayload,
  BusinessInquiryType,
  EndpointDispatchStatus,
  ReservationPayload,
  SeatingZone,
} from '@/types';

export function formatSeatingZone(zone: SeatingZone): string {
  switch (zone) {
    case 'private-tent':
      return 'Private Tent Pavilion';
    case 'group-tent':
      return 'Group Tent Pavilion (8+ Guests)';
    case 'covered-veranda':
      return 'Covered Veranda Seating';
    case 'garden-lawn':
      return 'Open-Air Coconut Lawn';
    default:
      return 'No Preference';
  }
}

export function formatInquiryType(type: BusinessInquiryType): string {
  switch (type) {
    case 'private-event':
      return 'Private Lawn Event';
    case 'corporate-group':
      return 'Corporate / Team Meet';
    case 'catering':
      return 'Catering & Bulk Order';
    default:
      return 'General Inquiry';
  }
}

export function buildReservationMessage(payload: ReservationPayload): string {
  const lines = [
    `Vanakkam ${RESTAURANT_PROFILE.name}!`,
    'Table / Tent Reservation Request (Frontend Demo Preview):',
    `- Name: ${payload.name.trim()}`,
    `- Phone: ${payload.phone.trim()}`,
    `- Date: ${payload.date}`,
    `- Time: ${payload.time}`,
    `- Guests: ${payload.guests}`,
    `- Seating: ${formatSeatingZone(payload.zone)}`,
  ];
  if (payload.notes?.trim()) {
    lines.push(`- Notes: ${payload.notes.trim()}`);
  }
  return lines.join('\n');
}

export function buildBusinessInquiryMessage(
  payload: BusinessInquiryPayload
): string {
  const lines = [
    `Vanakkam ${RESTAURANT_PROFILE.name}!`,
    `${formatInquiryType(payload.inquiryType)} Request (Frontend Demo Preview):`,
    `- Contact: ${payload.contactName.trim()}`,
    `- Phone: ${payload.phone.trim()}`,
  ];
  if (payload.organizationOrEmail?.trim()) {
    lines.push(`- Org / Email: ${payload.organizationOrEmail.trim()}`);
  }
  if (payload.eventDate) {
    lines.push(`- Preferred Date: ${payload.eventDate}`);
  }
  if (payload.estimatedGuests?.trim()) {
    lines.push(`- Estimated Guests: ${payload.estimatedGuests.trim()}`);
  }
  if (payload.needsProjectorWall) {
    lines.push('- Projector Wall: Requested');
  }
  if (payload.needsCustomMenu) {
    lines.push('- Custom Menu Package: Requested');
  }
  lines.push(`- Details: ${payload.details.trim()}`);
  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${RESTAURANT_PROFILE.whatsappDigits}?text=${encoded}`;
}

export async function dispatchToOptionalEndpoint(
  kind: 'reservation' | 'business-inquiry',
  data: ReservationPayload | BusinessInquiryPayload
): Promise<EndpointDispatchStatus> {
  const endpoint = process.env.NEXT_PUBLIC_INQUIRY_ENDPOINT?.trim();
  if (!endpoint) {
    return { attempted: false, succeeded: false };
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kind, restaurant: RESTAURANT_PROFILE.name, ...data }),
    });
    if (!response.ok) {
      return {
        attempted: true,
        succeeded: false,
        message: 'Could not reach the optional form endpoint. Please send via WhatsApp or copy details below.',
      };
    }
    return {
      attempted: true,
      succeeded: true,
      message: 'Request forwarded to the configured inquiry endpoint.',
    };
  } catch {
    return {
      attempted: true,
      succeeded: false,
      message: 'Network error while reaching the optional endpoint. Please use WhatsApp or direct phone.',
    };
  }
}
