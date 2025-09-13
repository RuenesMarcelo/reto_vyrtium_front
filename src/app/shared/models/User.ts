export interface User {
  id: string;         
  role: 'lector' | 'fullcontrol';
  token: string;   
}
