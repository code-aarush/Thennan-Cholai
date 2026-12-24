export type SeatingZone =
  | 'garden-lawn'
  | 'private-tent'
  | 'group-tent'
  | 'covered-veranda'
  | 'no-preference';

export interface ReservationPayload {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  zone: SeatingZone;
  notes?: string;
}

export type BusinessInquiryType =
  | 'private-event'
  | 'catering'
  | 'corporate-group'
  | 'general';

export interface BusinessInquiryPayload {
  inquiryType: BusinessInquiryType;
  contactName: string;
  phone: string;
  organizationOrEmail?: string;
  eventDate?: string;
  estimatedGuests?: string;
  needsProjectorWall?: boolean;
  needsCustomMenu?: boolean;
  details: string;
}

export interface EndpointDispatchStatus {
  attempted: boolean;
  succeeded: boolean;
  message?: string;
}
