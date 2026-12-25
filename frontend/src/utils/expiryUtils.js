
export const getExpiryStatus = (expiryDate) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const expiry = new Date(expiryDate);
  expiry.setHours(0, 0, 0, 0);

  const difference = Math.ceil(
    (expiry - today) / (1000 * 60 * 60 * 24)
  );

  if (difference < 0) {
    return "Expired";
  }

  if (difference <= 3) {
    return "Expiring Soon";
  }

  return "Fresh";
};

export const getDaysRemaining = (expiryDate) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const expiry = new Date(expiryDate);
  expiry.setHours(0, 0, 0, 0);

  return Math.ceil(
    (expiry - today) / (1000 * 60 * 60 * 24)
  );
};
