export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  color: string;
  behanceUrl?: string;
}

export interface GeometricShapeProps {
  className?: string;
  color?: string;
  rotation?: number;
}
