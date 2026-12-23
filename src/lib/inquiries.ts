import { RESTAURANT_PROFILE } from '@/data/restaurant';
import type {
  BusinessInquiryPayload,
  BusinessInquiryType,
  EndpointDispatchStatus,
  ReservationPayload,
  SeatingZone,
} from '@/types';

const ZONE_LABELS: Record<SeatingZone, string> = {
  'garden-lawn': 'Open-Air Coconut Grove Lawn',
  'private-tent': 'Private Tent Pavilion (4-6 Guests)',
  'group-tent': 'Group Tent Setup (8+ Guests)',
  'covered-veranda': 'Covered Veranda / Reception Seating',
  'no-preference': 'No Seating Preference',
};

const INQUIRY_TYPE_LABELS: Record<BusinessInquiryType, string> = {
  'private-event': 'Private Lawn Event & Celebration',
  catering: 'Catering & Bulk Meal Order',
  'corporate-group': 'Corporate / Doctors / Team Gathering',
  general: 'General Restaurant Inquiry',
};

export function formatSeatingZone(zone: SeatingZone): string {
  return ZONE_LABELS[zone];
}

export function formatInquiryType(type: BusinessInquiryType): string {
  return INQUIRY_TYPE_LABELS[type];
}

export function buildReservationMessage(payload: ReservationPayload): string {
  const lines = [
    `Hello Thennan Cholai, I would like to request a table booking:`,
    `- Name: ${payload.name.trim()}`,
    `- Phone: ${payload.phone.trim()}`,
    `- Date: ${payload.date}`,
    `- Time: ${payload.time}`,
    `- Party Size: ${payload.guests}`,
    `- Seating Area: ${formatSeatingZone(payload.zone)}`,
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
    `Hello Thennan Cholai Team, I have a ${formatInquiryType(payload.inquiryType)}:`,
    `- Contact Name: ${payload.contactName.trim()}`,
    `- Phone: ${payload.phone.trim()}`,
  ];
  if (payload.organizationOrEmail?.trim()) {
    lines.push(`- Organization / Email: ${payload.organizationOrEmail.trim()}`);
  }
  if (payload.eventDate) {
    lines.push(`- Preferred Date: ${payload.eventDate}`);
  }
  if (payload.estimatedGuests?.trim()) {
    lines.push(`- Estimated Guests: ${payload.estimatedGuests.trim()}`);
  }
  if (payload.needsProjectorWall) {
    lines.push(`- Outdoor Lawn Projector Wall Requested: Yes`);
  }
  if (payload.needsCustomMenu) {
    lines.push(`- Custom Veg / Non-Veg Menu Package Needed: Yes`);
  }
  lines.push(`- Details: ${payload.details.trim()}`);
  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${RESTAURANT_PROFILE.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export async function dispatchToOptionalEndpoint(
  kind: 'reservation' | 'business-inquiry',
  data: Record<string, unknown>
): Promise<EndpointDispatchStatus> {
  const endpoint = process.env.NEXT_PUBLIC_INQUIRY_ENDPOINT?.trim();
  if (!endpoint) {
    return { attempted: false, succeeded: false };
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({ kind, ...data }),
    });
    if (!response.ok) {
      return {
        attempted: true,
        succeeded: false,
        message: `Endpoint returned status ${response.status}. Use WhatsApp or direct call below.`,
      };
    }
    return {
      attempted: true,
      succeeded: true,
      message: 'Submitted to configured inquiry endpoint.',
    };
  } catch {
    return {
      attempted: true,
      succeeded: false,
      message: 'Could not reach inquiry endpoint. Use WhatsApp or direct call below.',
    };
  }
}
