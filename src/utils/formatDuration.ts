export const formatDuration = (duration: number, durationType: string): string => {
  if (durationType === 'hour') {
    const hours = Math.floor(duration);
    const minutes = Math.round((duration - hours) * 60);
    
    if (minutes === 0) {
      return `${hours} saat`;
    }
    if(hours === 0){
      return `${minutes} dəqiqə`;
    }
    return `${hours} saat ${minutes} dəqiqə`;
  }
  
  return `${duration} gün`;
};