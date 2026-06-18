export const slotSizeMinutes = 10;
export const baseLeadTimeMinutes = 10;
export const slotCapacity = 6;

export const addMinutes = (date: Date, minutes: number) => new Date(date.getTime() + minutes * 60_000);

export const formatSlotLabel = (date: Date) =>
  date.toLocaleTimeString("ru-RU", {
    hour: "2-digit",
    minute: "2-digit"
  });

export const startOfSlot = (date: Date) => {
  const copy = new Date(date);
  copy.setSeconds(0, 0);
  const minutes = copy.getMinutes();
  copy.setMinutes(minutes + (slotSizeMinutes - (minutes % slotSizeMinutes || slotSizeMinutes)));
  return copy;
};
