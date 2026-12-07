export type MissionId = 'proteger' | 'prevenir' | 'salvar';
export interface Mission {
  id: MissionId;
  verb: string;
  color: string;
  image: { src: string; alt: string };
  lead: string;
  topics: string[];
}
export type GraphicsTier = 'low' | 'medium' | 'high';
