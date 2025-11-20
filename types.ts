export interface ServiceItem {
  id: string;
  name: string;
  price: string;
  description: string;
  duration: string;
}

export interface Testimonial {
  id: number;
  name: string;
  text: string;
  rating: number;
  image: string;
}

export interface StyleConsultationData {
  hairLength: string;
  hairTexture: string;
  styleGoal: string;
  concern: string;
}

export interface ConsultationResponse {
  suggestion: string;
  reasoning: string;
  maintenanceLevel: string;
}
